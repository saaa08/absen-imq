/**
 * Sinkronisasi ABSENSI IMQ dengan Google Sheets.
 *
 * Cara pakai singkat:
 * 1. Buat Google Sheet baru.
 * 2. Extensions > Apps Script, tempel file ini ke Code.gs.
 * 3. Ganti SECRET di bawah dengan kata sandi acak milik Anda.
 * 4. Jalankan fungsi setup() sekali, lalu izinkan akses.
 * 5. Deploy > New deployment > Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Salin URL /exec ke dialog "Sinkron cloud" di aplikasi.
 */

var SPREADSHEET_ID = ''; // kosongkan bila script terikat (bound) ke Google Sheet
var SECRET = 'ganti-token-ini'; // WAJIB diganti dengan kata sandi acak

var SHEET_SISWA = 'Siswa';
var SHEET_ABSEN = 'Absensi';
var SHEET_META = 'Meta';

var HEADER_SISWA = ['id', 'name', 'kelas', 'updatedAt', 'deleted', 'rev'];
var HEADER_ABSEN = ['date', 'studentId', 'status', 'note', 'updatedAt', 'rev'];
var HEADER_META = ['key', 'value'];

var STATUS_VALID = { hadir: true, izin: true, ghoib: true };

/* ---------------- entry point ---------------- */
function doGet(e) {
  var p = (e && e.parameter) || {};
  var callback = String(p.callback || '');
  var out;
  try {
    checkToken(p.token);
    var action = p.action || 'pull';
    if (action === 'pull') {
      out = apiPull(Number(p.since) || 0);
    } else if (action === 'ping') {
      out = { ok: true, now: Date.now() };
    } else {
      throw new Error('Aksi tidak dikenal: ' + action);
    }
  } catch (err) {
    out = { ok: false, error: String((err && err.message) || err) };
  }
  var body = JSON.stringify(out);
  if (callback) {
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callback)) callback = '';
    else {
      var safe = body
        .replace(/&/g, '\\u0026')
        .replace(/</g, '\\u003c')
        .replace(/>/g, '\\u003e')
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');
      return ContentService.createTextOutput(callback + '(' + safe + ');')
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
  }
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var out;
  try {
    var body = parseBody(e);
    checkToken(body.token);
    var action = body.action || 'push';
    if (action === 'push') out = apiPush(body);
    else if (action === 'wipe') out = apiWipe();
    else throw new Error('Aksi tidak dikenal: ' + action);
  } catch (err) {
    out = { ok: false, error: String((err && err.message) || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

function parseBody(e) {
  var raw = (e && e.postData && e.postData.contents) || '';
  if (!raw && e && e.parameter && e.parameter.payload) raw = e.parameter.payload;
  if (!raw) throw new Error('Body kosong.');
  return JSON.parse(raw);
}

function checkToken(token) {
  if (!SECRET) return;
  if (String(token || '') !== SECRET) throw new Error('Token salah.');
}

/* ---------------- setup ---------------- */
function setup() {
  var ss = getSS();
  ensureSheets(ss);
  var url = '';
  try { url = ScriptApp.getService().getUrl() || ''; } catch (e) { /* belum dideploy */ }
  var msg = 'Setup selesai.';
  if (url) msg += '\nURL Web App: ' + url;
  else msg += '\nDeploy dulu sebagai Web app, lalu salin URL /exec.';
  Logger.log(msg);
  return msg;
}

function getSS() {
  if (SPREADSHEET_ID) return SpreadsheetApp.openById(SPREADSHEET_ID);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Script harus terikat ke Google Sheet, atau isi SPREADSHEET_ID.');
  return ss;
}

function ensureSheets(ss) {
  ensureSheet(ss, SHEET_SISWA, HEADER_SISWA);
  ensureSheet(ss, SHEET_ABSEN, HEADER_ABSEN);
  ensureSheet(ss, SHEET_META, HEADER_META);
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('text_formats_v1') !== '1') {
    applyTextFormats(ss);
    props.setProperty('text_formats_v1', '1');
  }
  var meta = readMeta(ss);
  if (!meta.epoch) writeMeta(ss, 'epoch', Utilities.getUuid());
  if (meta.rev === '' || meta.rev == null) writeMeta(ss, 'rev', 0);
}

function applyTextFormats(ss) {
  setTextColumn(ss.getSheetByName(SHEET_SISWA), 1);
  setTextColumn(ss.getSheetByName(SHEET_SISWA), 2);
  setTextColumn(ss.getSheetByName(SHEET_SISWA), 3);
  setTextColumn(ss.getSheetByName(SHEET_ABSEN), 1);
  setTextColumn(ss.getSheetByName(SHEET_ABSEN), 2);
  setTextColumn(ss.getSheetByName(SHEET_ABSEN), 4);
  setTextColumn(ss.getSheetByName(SHEET_META), 2);
}

function setTextColumn(sheet, col) {
  if (!sheet) return;
  var letter = '';
  var n = col;
  while (n > 0) {
    var m = (n - 1) % 26;
    letter = String.fromCharCode(65 + m) + letter;
    n = Math.floor((n - 1) / 26);
  }
  sheet.getRange(letter + ':' + letter).setNumberFormat('@');
}

function cellText(value) {
  if (value instanceof Date) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }
  return String(value == null ? '' : value).trim();
}

function normName(value) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().toLowerCase();
}

function cellBool(value) {
  if (value === true) return true;
  var s = String(value == null ? '' : value).trim().toLowerCase();
  return s === 'true' || s === '1' || s === 'yes';
}

function ensureSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return sheet;
  }
  var current = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  var same = headers.every(function (h, i) { return String(current[i] || '') === h; });
  if (!same) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/* ---------------- meta ---------------- */
function readMeta(ss) {
  var sheet = ss.getSheetByName(SHEET_META);
  var out = {};
  if (!sheet || sheet.getLastRow() < 2) return out;
  var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues();
  rows.forEach(function (row) {
    var key = String(row[0] || '').trim();
    if (key) out[key] = row[1];
  });
  return out;
}

function writeMeta(ss, key, value) {
  var sheet = ss.getSheetByName(SHEET_META);
  var last = sheet.getLastRow();
  if (last >= 2) {
    var keys = sheet.getRange(2, 1, last - 1, 1).getValues();
    for (var i = 0; i < keys.length; i++) {
      if (String(keys[i][0] || '').trim() === key) {
        sheet.getRange(i + 2, 2).setValue(value);
        return;
      }
    }
  }
  sheet.appendRow([key, value]);
}

/* ---------------- pull ---------------- */
function apiPull(since) {
  var ss = getSS();
  ensureSheets(ss);
  var meta = readMeta(ss);
  var students = [];
  var attendance = [];

  var siswaSheet = ss.getSheetByName(SHEET_SISWA);
  if (siswaSheet.getLastRow() >= 2) {
    var sRows = siswaSheet.getRange(2, 1, siswaSheet.getLastRow() - 1, HEADER_SISWA.length).getValues();
    sRows.forEach(function (row) {
      var rev = Number(row[5]) || 0;
      if (rev <= since) return;
      var id = cellText(row[0]);
      if (!id) return;
      students.push({
        id: id,
        name: String(row[1] || ''),
        kelas: String(row[2] || ''),
        updatedAt: Number(row[3]) || 0,
        deleted: row[4] === true || String(row[4]).toLowerCase() === 'true',
        rev: rev
      });
    });
  }

  var absenSheet = ss.getSheetByName(SHEET_ABSEN);
  if (absenSheet.getLastRow() >= 2) {
    var aRows = absenSheet.getRange(2, 1, absenSheet.getLastRow() - 1, HEADER_ABSEN.length).getValues();
    aRows.forEach(function (row) {
      var rev = Number(row[5]) || 0;
      if (rev <= since) return;
      var date = cellText(row[0]);
      var studentId = cellText(row[1]);
      if (!date || !studentId) return;
      attendance.push({
        date: date,
        studentId: studentId,
        status: String(row[2] || ''),
        note: String(row[3] || ''),
        updatedAt: Number(row[4]) || 0,
        rev: rev
      });
    });
  }

  return {
    ok: true,
    epoch: String(meta.epoch || ''),
    school: meta.school
      ? { value: String(meta.school), updatedAt: Number(meta.schoolUpdatedAt) || 0 }
      : null,
    students: students,
    attendance: attendance,
    rev: Number(meta.rev) || 0,
    serverTime: Date.now()
  };
}

/* ---------------- push ---------------- */
function apiPush(body) {
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var ss = getSS();
    ensureSheets(ss);
    var meta = readMeta(ss);
    var rev = Number(meta.rev) || 0;

    if (body.school && body.school.value != null) {
      var schoolTs = Number(body.school.updatedAt) || 0;
      if (schoolTs >= (Number(meta.schoolUpdatedAt) || 0)) {
        writeMeta(ss, 'school', String(body.school.value).slice(0, 60));
        writeMeta(ss, 'schoolUpdatedAt', schoolTs);
      }
    }

    rev = upsertStudents(ss, dedupeNewStudents(ss, body.students || []), rev);
    rev = upsertAttendance(ss, body.attendance || [], rev);
    writeMeta(ss, 'rev', rev);

    return { ok: true, rev: rev, serverTime: Date.now() };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Cegah siswa dobel: jika sebuah perangkat membuat ulang daftar siswa
 * (ID baru, tetapi namanya sama dengan siswa aktif yang sudah ada), ID baru
 * itu diubah menjadi tombstone. Perangkat tersebut lalu menarik data lama
 * dan tidak menambah baris dobel. Nama siswa dianggap unik.
 */
function dedupeNewStudents(ss, list) {
  if (!list.length) return list;
  var sheet = ss.getSheetByName(SHEET_SISWA);
  var last = sheet.getLastRow();
  var rows = last >= 2
    ? sheet.getRange(2, 1, last - 1, HEADER_SISWA.length).getValues()
    : [];
  var knownIds = {};
  var nameToId = {};
  rows.forEach(function (row) {
    var id = cellText(row[0]);
    var name = normName(row[1]);
    if (!id) return;
    knownIds[id] = true;
    if (name && !cellBool(row[4])) nameToId[name] = id;
  });
  return list.map(function (rec) {
    var id = String((rec && rec.id) || '').trim();
    if (!id || (rec && rec.deleted) || knownIds[id]) return rec;
    var name = normName(rec && rec.name);
    var owner = name ? nameToId[name] : '';
    if (owner && owner !== id) {
      return {
        id: id,
        name: rec.name,
        kelas: rec.kelas,
        deleted: true,
        updatedAt: Number(rec.updatedAt) || Date.now()
      };
    }
    if (name) nameToId[name] = id;
    knownIds[id] = true;
    return rec;
  });
}

function upsertStudents(ss, list, rev) {
  if (!list.length) return rev;
  var sheet = ss.getSheetByName(SHEET_SISWA);
  var last = sheet.getLastRow();
  var rows = last >= 2
    ? sheet.getRange(2, 1, last - 1, HEADER_SISWA.length).getValues()
    : [];
  var index = {};
  rows.forEach(function (row, i) {
    var id = cellText(row[0]);
    if (id) index[id] = i + 2;
  });

  var updates = [];
  list.forEach(function (rec) {
    var id = String((rec && rec.id) || '').trim().slice(0, 80);
    if (!id) return;
    var updatedAt = Number(rec.updatedAt) || 0;
    if (!updatedAt) return;
    var deleted = Boolean(rec.deleted);
    var name = deleted ? '' : String(rec.name || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    var kelas = deleted ? '' : String(rec.kelas || '').trim().slice(0, 30);
    if (!name && !deleted) return;
    if (deleted && index[id]) {
      var old = rows[index[id] - 2] || [];
      name = String(old[1] || '');
      kelas = String(old[2] || '');
    }
    rev++;
    var values = [id, name, kelas, updatedAt, deleted, rev];
    if (index[id]) {
      rows[index[id] - 2] = values;
      updates.push({ r: index[id], v: values });
    } else {
      rows.push(values);
      index[id] = rows.length + 1;
      updates.push({ r: index[id], v: values });
    }
  });
  writeUpdates(sheet, rows, updates, HEADER_SISWA.length);
  return rev;
}

function upsertAttendance(ss, list, rev) {
  if (!list.length) return rev;
  var sheet = ss.getSheetByName(SHEET_ABSEN);
  var last = sheet.getLastRow();
  var rows = last >= 2
    ? sheet.getRange(2, 1, last - 1, HEADER_ABSEN.length).getValues()
    : [];
  var index = {};
  rows.forEach(function (row, i) {
    var date = cellText(row[0]);
    var id = cellText(row[1]);
    if (date && id) index[date + '|' + id] = i + 2;
  });

  var updates = [];
  list.forEach(function (rec) {
    var date = String((rec && rec.date) || '').trim();
    var studentId = String((rec && rec.studentId) || '').trim().slice(0, 80);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !studentId) return;
    var updatedAt = Number(rec.updatedAt) || 0;
    if (!updatedAt) return;
    var status = String(rec.status || '');
    if (!STATUS_VALID[status]) status = '';
    var note = status === 'izin'
      ? String(rec.note || '').replace(/\s+/g, ' ').trim().slice(0, 200)
      : '';
    rev++;
    var key = date + '|' + studentId;
    var values = [date, studentId, status, note, updatedAt, rev];
    if (index[key]) {
      rows[index[key] - 2] = values;
      updates.push({ r: index[key], v: values });
    } else {
      rows.push(values);
      index[key] = rows.length + 1;
      updates.push({ r: index[key], v: values });
    }
  });
  writeUpdates(sheet, rows, updates, HEADER_ABSEN.length);
  return rev;
}

/**
 * Perubahan kecil ditulis per baris supaya cepat.
 * Perubahan besar (upload awal / tandai semua) ditulis sekali di akhir.
 */
function writeUpdates(sheet, rows, updates, cols) {
  if (!updates.length) return;
  if (updates.length <= 40) {
    updates.forEach(function (u) {
      sheet.getRange(u.r, 1, 1, cols).setValues([u.v]);
    });
    return;
  }
  sheet.getRange(2, 1, rows.length, cols).setValues(rows.map(function (row) {
    var out = row.slice(0, cols);
    while (out.length < cols) out.push('');
    return out;
  }));
}

/* ---------------- wipe ---------------- */
function apiWipe() {
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var ss = getSS();
    ensureSheets(ss);
    clearData(ss, SHEET_SISWA, HEADER_SISWA);
    clearData(ss, SHEET_ABSEN, HEADER_ABSEN);
    writeMeta(ss, 'epoch', Utilities.getUuid());
    writeMeta(ss, 'rev', 0);
    writeMeta(ss, 'school', '');
    writeMeta(ss, 'schoolUpdatedAt', 0);
    return { ok: true, rev: 0, serverTime: Date.now() };
  } finally {
    lock.releaseLock();
  }
}

function clearData(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.setFrozenRows(1);
}
