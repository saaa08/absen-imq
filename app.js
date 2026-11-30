(function () {
  'use strict';

  var STORAGE_KEY = 'absen-imq-v1';
  var FILTER_KEY = 'absen-imq-kelas';
  var DEFAULT_SCHOOL = 'ABSENSI IMQ 25';
  var CLASSES = ['Manajemen', 'Keguruan'];
  var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var STATUS = {
    hadir: { label: 'Hadir', short: 'H', cls: 'hadir' },
    izin: { label: 'Izin', short: 'I', cls: 'izin' },
    ghoib: { label: 'Ghoib', short: 'G', cls: 'ghoib' }
  };
  var AVATAR_COLORS = ['#6d28d9', '#7c3aed', '#5b21b6', '#9333ea', '#8b5cf6', '#4c1d95', '#a21caf', '#6b21a8'];
  var MAX_IZIN_NOTE = 200;
  var SEED_KEY = 'absen-imq-seed-excel-v1';
  var SYNC_KEY = 'absen-imq-sync-v1';
  var SYNC_REV_KEY = 'absen-imq-sync-rev-v1';
  // URL Web App Google Apps Script bawaan. Isi dialog sync otomatis memakai ini;
  // token tetap diisi manual di tiap perangkat.
  var DEFAULT_SYNC_URL = 'https://script.google.com/macros/s/AKfycbw5Z_8QewR4hRmJHL9TDk3p2Gy8I000Q9E0AvO5H0CMsdomCL9P3Zp1zBJnRtjdu86C/exec';
  var SEED_STUDENTS = [
    { name: "Arifa'i Maulana Yusuf", kelas: 'Keguruan' },
    { name: 'Bahrudin Abdul Mujib', kelas: 'Keguruan' },
    { name: 'Bayu Samudro', kelas: 'Keguruan' },
    { name: 'Faridatul Kholidah', kelas: 'Keguruan' },
    { name: 'Habib Sonna Al Wafa', kelas: 'Keguruan' },
    { name: "Inayah Jamilah Sya'baniyyah", kelas: 'Keguruan' },
    { name: 'Ingrid Pradita Kinanti', kelas: 'Keguruan' },
    { name: 'Iqbal Julyansyah', kelas: 'Keguruan' },
    { name: 'Ismi Tri Agustina', kelas: 'Keguruan' },
    { name: 'M. Asroful Amin', kelas: 'Keguruan' },
    { name: 'M. Asrul Mufadhol', kelas: 'Keguruan' },
    { name: 'M. Fajrul Jamal', kelas: 'Keguruan' },
    { name: 'M. Fakhri Hilal Nurdin', kelas: 'Keguruan' },
    { name: 'M. Jaharul Qoyyum', kelas: 'Keguruan' },
    { name: 'M. Luthfil Kamiil', kelas: 'Keguruan' },
    { name: 'M. Rizki Bimaimmain', kelas: 'Keguruan' },
    { name: 'Maimuna Khoirah', kelas: 'Keguruan' },
    { name: 'Maulana Abdul Aziz', kelas: 'Keguruan' },
    { name: 'Mubarroroh Hashinah', kelas: 'Keguruan' },
    { name: "Na'imatul Maslihah", kelas: 'Keguruan' },
    { name: "Nisaa'ul Fuadati", kelas: 'Keguruan' },
    { name: 'Novela Putri Zahrani', kelas: 'Keguruan' },
    { name: 'Nur Hidayaturrohmah', kelas: 'Keguruan' },
    { name: 'Nurul Istiqomah', kelas: 'Keguruan' },
    { name: 'Purbo Retno Kartika Sari', kelas: 'Keguruan' },
    { name: 'Rahma Fadiyah Rumiyati', kelas: 'Keguruan' },
    { name: 'Sahara Nadin Candra Kirana', kelas: 'Keguruan' },
    { name: 'Saliya Marwa Mufidah', kelas: 'Keguruan' },
    { name: 'Saskia Indah Permatasari', kelas: 'Keguruan' },
    { name: 'Subeqi Fajar Firmansyah', kelas: 'Keguruan' },
    { name: 'Syukria Lutfiani', kelas: 'Keguruan' },
    { name: 'Tsamarotul Kholwat', kelas: 'Keguruan' },
    { name: 'Tsamarotun Naqiyyah', kelas: 'Keguruan' },
    { name: 'Visa Aulia Nugraha', kelas: 'Keguruan' },
    { name: 'Zabrina Nur Ainiyah', kelas: 'Keguruan' },
    { name: 'A. Faril Fitroni', kelas: 'Manajemen' },
    { name: 'A. Fernanda Jalaluddin', kelas: 'Manajemen' },
    { name: 'A. Malik Bintinar', kelas: 'Manajemen' },
    { name: 'Achmad Ashiddiq', kelas: 'Manajemen' },
    { name: 'Andraine Andika', kelas: 'Manajemen' },
    { name: 'Anisha', kelas: 'Manajemen' },
    { name: 'Aprilia Fatur Rohma', kelas: 'Manajemen' },
    { name: 'Churyatul Aliah', kelas: 'Manajemen' },
    { name: 'Danny Rangga Purnomo', kelas: 'Manajemen' },
    { name: 'Dewangga Putra Ayuditya', kelas: 'Manajemen' },
    { name: 'Dhena Bagus Tirta Ananda', kelas: 'Manajemen' },
    { name: 'Elan Hadi Guritno', kelas: 'Manajemen' },
    { name: 'Fahmi Adiansyah', kelas: 'Manajemen' },
    { name: "Hikmatul Muba'asa Azmi", kelas: 'Manajemen' },
    { name: 'Khoirul Umam Okfransyah', kelas: 'Manajemen' },
    { name: "Lailatun May Ni'ma", kelas: 'Manajemen' },
    { name: 'M. Abdul Fajar', kelas: 'Manajemen' },
    { name: 'M. Fajar Wahyu', kelas: 'Manajemen' },
    { name: "M. Ja'far Shodiq", kelas: 'Manajemen' },
    { name: 'M. Khodimul Falakh', kelas: 'Manajemen' },
    { name: 'M. Khoirul Muzakkir', kelas: 'Manajemen' },
    { name: 'M. Kholasol Muiz', kelas: 'Manajemen' },
    { name: 'M. Noor Rohman Al Banjari', kelas: 'Manajemen' },
    { name: 'M. Wahyu Adriansyah', kelas: 'Manajemen' },
    { name: 'Maulana Hilal Ahmad', kelas: 'Manajemen' },
    { name: 'Nabella Kholifi Zahra', kelas: 'Manajemen' },
    { name: 'Najwa Hanifah', kelas: 'Manajemen' },
    { name: 'Nazwa Qurotul Aini', kelas: 'Manajemen' },
    { name: "Niswatusy Syafi'ah", kelas: 'Manajemen' },
    { name: 'Nova Elia Pratomo', kelas: 'Manajemen' },
    { name: 'Nur Aini', kelas: 'Manajemen' },
    { name: 'Nurul Latifatus Shofi', kelas: 'Manajemen' },
    { name: 'Putri Eka Aminatun', kelas: 'Manajemen' },
    { name: 'Refan Risky Maulana', kelas: 'Manajemen' },
    { name: 'Reni Susanti', kelas: 'Manajemen' },
    { name: 'Shoidatul Mukarromah', kelas: 'Manajemen' },
    { name: 'Umar Shiddiqin', kelas: 'Manajemen' },
    { name: 'Wahyu Widiono', kelas: 'Manajemen' },
    { name: 'Wisnu Kalamul Khaq Tsani', kelas: 'Manajemen' },
    { name: 'Zacky Frizzy Fernanda', kelas: 'Manajemen' },
    { name: 'Zumrotul Hamida', kelas: 'Manajemen' }
  ];

  /* ---------------- helpers ---------------- */
  function pad(n) { return String(n).padStart(2, '0'); }
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function toKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function fromKey(k) {
    var p = String(k).split('-');
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function isSchoolDay(d) { var w = d.getDay(); return w >= 1 && w <= 3; }
  function shiftSchoolDay(d, dir) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    for (var i = 0; i < 14; i++) {
      x.setDate(x.getDate() + dir);
      if (isSchoolDay(x)) return x;
    }
    return x;
  }
  function nearestSchoolDay(d) {
    for (var step = 1; step <= 7; step++) {
      var plus = new Date(d.getFullYear(), d.getMonth(), d.getDate() + step);
      if (isSchoolDay(plus)) return plus;
      var minus = new Date(d.getFullYear(), d.getMonth(), d.getDate() - step);
      if (isSchoolDay(minus)) return minus;
    }
    return d;
  }
  function weekSchoolDays(d) {
    var dow = d.getDay();
    var mondayOffset = dow === 0 ? 1 : 1 - dow;
    var mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() + mondayOffset);
    return [0, 1, 2].map(function (i) {
      return new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i);
    });
  }
  function schoolDatesInMonth(y, m) {
    var d = new Date(y, m, 1);
    var out = [];
    while (d.getMonth() === m) {
      if (isSchoolDay(d)) out.push(toKey(d));
      d.setDate(d.getDate() + 1);
    }
    return out;
  }
  function fmtLong(d) {
    var s = new Intl.DateTimeFormat('id-ID', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }).format(d);
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function fmtShort(d) {
    return HARI[d.getDay()].slice(0, 3) + ', ' + d.getDate() + ' ' + BULAN[d.getMonth()].slice(0, 3) + ' ' + d.getFullYear();
  }
  function initials(name) {
    var parts = String(name).trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }
  function avatarColor(name) {
    var h = 0;
    for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 9973;
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
  }
  var uidCounter = 0;
  function uid() {
    uidCounter++;
    return 's' + Date.now().toString(36) + uidCounter.toString(36) + Math.random().toString(36).slice(2, 6);
  }
  // ID tetap untuk daftar siswa bawaan: perangkat berbeda menghasilkan ID yang
  // sama, sehingga daftar bawaan tidak berlipat saat disinkronkan.
  function seedStudentId(name, kelas) {
    var s = String(name || '').toLowerCase() + '|' + String(kelas || '').toLowerCase();
    var h1 = 2166136261;
    var h2 = 5381;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 = ((h1 ^ c) * 16777619) >>> 0;
      h2 = (((h2 << 5) + h2) ^ c) >>> 0;
    }
    return 'sm' + h1.toString(36) + h2.toString(36);
  }
  var lastStamp = 0;
  function nextTs() {
    var t = Date.now();
    if (t <= lastStamp) t = lastStamp + 1;
    lastStamp = t;
    return t;
  }
  function attKey(date, id) { return date + '|' + id; }
  function maxRev(src) {
    var max = Number(src && src.school) || 0;
    ['students', 'attendance'].forEach(function (group) {
      var map = src && src[group];
      if (!map || typeof map !== 'object') return;
      Object.keys(map).forEach(function (k) {
        var n = Number(map[k]) || 0;
        if (n > max) max = n;
      });
    });
    return max;
  }
  function checkLogin() {
    try {
      var remember = localStorage.getItem('absen-imq-logged-in');
      if (remember === '1') {
        return true;
      }
    } catch (e) { /* abaikan */ }
    return false;
  }
  function showLoginDialog() {
    if (loggedIn) return;
    // Create login overlay
    var overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.background = 'rgba(0,0,0,0.8)';
    overlay.style.zIndex = '9999';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.innerHTML = '\n      <div style="background:#fff; padding:2rem; border-radius:10px; min-width:300px; text-align:center;">\n        <h3>Login Admin</h3>\n        <p style="margin-bottom:1rem; color:#666;">Masuk sebagai admin untuk melacak siapa yang mengabsen</p>\n        <input type="text" id="loginUsername" placeholder="Username" style="width:100%; padding:8px; margin-bottom:8px; border:1px solid #ddd; border-radius:4px;">\n        <input type="password" id="loginPassword" placeholder="Password" style="width:100%; padding:8px; margin-bottom:8px; border:1px solid #ddd; border-radius:4px;">\n        <div style="margin-top:1rem;">\n          <button type="button" id="loginBtn" style="background:#7c3aed; color:#fff; border:none; padding:8px 16px; border-radius:4px; cursor:pointer;">Masuk</button>\n          <button type="button" id="loginCancel" style="margin-left:8px; background:#eee; color:#000; border:none; padding:8px 16px; border-radius:4px; cursor:pointer;">Batal</button>\n        </div>\n      </div>\n    ';
    document.body.appendChild(overlay);
    
    document.getElementById('loginCancel').addEventListener('click', function() {
      document.body.removeChild(overlay);
    });
    
    document.getElementById('loginBtn').addEventListener('click', function() {
      var username = document.getElementById('loginUsername').value || 'admin';
      var password = document.getElementById('loginPassword').value;
      // Kredensial admin: admin / keilmuan123 (tersimpan di app.js)
      if (username === 'admin' && password === 'keilmuan123') {
        loggedIn = true;
        adminName = username;
        localStorage.setItem('absen-imq-logged-in', '1');
        localStorage.setItem('admin_name', username);
        document.body.removeChild(overlay);
        toast('Login berhasil sebagai: ' + adminName);
        renderAll();
      } else {
        toast('Username atau password salah.');
        document.getElementById('loginPassword').value = '';
      }
    });
  }
  function initialDate() {
    var now = new Date();
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var guard = 0;
    while (!isSchoolDay(d) && guard++ < 7) d = shiftSchoolDay(d, -1);
    return toKey(d);
  }
  function normalizeKelas(v) {
    var s = String(v == null ? '' : v).trim().replace(/\s+/g, ' ').slice(0, 30);
    if (!s) return '';
    var low = s.toLowerCase();
    if (low.indexOf('manajemen') !== -1 || low.indexOf('management') !== -1) return 'Manajemen';
    if (low.indexOf('keguruan') !== -1 || low.indexOf('guru') !== -1) return 'Keguruan';
    return s;
  }
  function classLabel() {
    return kelasFilter === 'Semua' ? 'Semua kelas' : 'Kelas ' + kelasFilter;
  }
  function kelasTag(kelas) {
    if (!kelas) return '<span class="class-tag empty">Belum ada kelas</span>';
    return '<span class="class-tag' + (kelas === 'Keguruan' ? ' keguruan' : '') + '">' + esc(kelas) + '</span>';
  }
  function mergeSeedStudents() {
    var existing = {};
    state.students.forEach(function (s) {
      existing[(s.name || '').trim().toLowerCase() + '|' + (s.kelas || '')] = true;
    });
    var added = 0;
    SEED_STUDENTS.forEach(function (entry) {
      var name = String(entry.name || '').trim().replace(/\s+/g, ' ').slice(0, 60);
      var kelas = normalizeKelas(entry.kelas);
      if (!name || CLASSES.indexOf(kelas) === -1) return;
      var key = name.toLowerCase() + '|' + kelas;
      if (existing[key]) return;
      var id = seedStudentId(name, kelas);
      state.students.push({ id: id, name: name, kelas: kelas });
      touchStudent(id);
      existing[key] = true;
      added++;
    });
    if (added) save();
    return added;
  }
  function applySeedOnce() {
    try {
      if (localStorage.getItem(SEED_KEY) === '1') return 0;
    } catch (e) { /* abaikan */ }
    var added = mergeSeedStudents();
    try { localStorage.setItem(SEED_KEY, '1'); } catch (e) { /* abaikan */ }
    return added;
  }
  function izinNoteFor(key, id) {
    var notes = state.izinNotes && state.izinNotes[key];
    return notes && notes[id] ? notes[id] : '';
  }
  function clearIzinNote(key, id) {
    var notes = state.izinNotes && state.izinNotes[key];
    if (!notes) return;
    delete notes[id];
    if (!Object.keys(notes).length) delete state.izinNotes[key];
  }
  function clearIzinNotes(key, ids) {
    var notes = state.izinNotes && state.izinNotes[key];
    if (!notes) return;
    ids.forEach(function (id) { delete notes[id]; });
    if (!Object.keys(notes).length) delete state.izinNotes[key];
  }
  function setIzinNote(key, id, value) {
    var text = String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, MAX_IZIN_NOTE);
    var rec = state.attendance[key] || {};
    var old = izinNoteFor(key, id);
    if (rec[id] !== 'izin' || !text) {
      if (old) {
        clearIzinNote(key, id);
        touchAttendance(key, id);
      }
      return '';
    }
    if (text === old) return text;
    if (!state.izinNotes) state.izinNotes = {};
    if (!state.izinNotes[key]) state.izinNotes[key] = {};
    state.izinNotes[key][id] = text;
    touchAttendance(key, id);
    return text;
  }

  /* ---------------- penanda perubahan untuk sinkronisasi ---------------- */
  function touchSchool() {
    var t = nextTs();
    state.rev.school = t;
    state.dirty.school = true;
    return t;
  }
  function touchStudent(id) {
    var t = nextTs();
    state.rev.students[id] = t;
    state.dirty.students[id] = true;
    return t;
  }
  function touchAttendance(date, id) {
    var k = attKey(date, id);
    var t = nextTs();
    state.rev.attendance[k] = t;
    state.dirty.attendance[k] = true;
    return t;
  }
  function markAllDirty() {
    var t = nextTs();
    state.rev.school = t;
    state.dirty.school = true;
    state.students.forEach(function (s) {
      state.rev.students[s.id] = t;
      state.dirty.students[s.id] = true;
    });
    Object.keys(state.attendance).forEach(function (date) {
      var rec = state.attendance[date];
      Object.keys(rec).forEach(function (id) {
        var k = attKey(date, id);
        state.rev.attendance[k] = t;
        state.dirty.attendance[k] = true;
      });
    });
    Object.keys(state.rev.students).forEach(function (id) {
      var exists = state.students.some(function (s) { return s.id === id; });
      if (!exists) {
        state.rev.students[id] = t;
        state.dirty.students[id] = true;
      }
    });
  }

  /* ---------------- pembaca file .xlsx (tanpa internet/library) ---------------- */
  function xmlParse(text) {
    var doc = new DOMParser().parseFromString(text, 'application/xml');
    if (doc.getElementsByTagName('parsererror').length) throw new Error('xml');
    return doc;
  }
  function xmlNodes(el, name) {
    return el ? Array.prototype.slice.call(el.getElementsByTagNameNS('*', name)) : [];
  }
  function xmlAttr(el, name) { return el ? (el.getAttribute(name) || '') : ''; }
  function sheetRelId(el) {
    var direct = xmlAttr(el, 'r:id');
    if (direct) return direct;
    var attrs = el && el.attributes ? el.attributes : [];
    for (var i = 0; i < attrs.length; i++) {
      if (attrs[i].localName === 'id') return attrs[i].value;
    }
    return '';
  }
  function normZipPath(p) {
    var out = [];
    String(p || '').split('/').forEach(function (part) {
      if (!part || part === '.') return;
      if (part === '..') out.pop();
      else out.push(part);
    });
    return out.join('/');
  }
  function colIndex(ref) {
    var m = /^([A-Z]+)/.exec(String(ref || '').toUpperCase());
    if (!m) return 0;
    var n = 0;
    for (var i = 0; i < m[1].length; i++) n = n * 26 + (m[1].charCodeAt(i) - 64);
    return n - 1;
  }
  function zipEntries(buffer) {
    var dv = new DataView(buffer);
    var floor = Math.max(0, buffer.byteLength - 22 - 65535);
    var eocd = -1;
    for (var i = buffer.byteLength - 22; i >= floor; i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('zip');
    var count = dv.getUint16(eocd + 10, true);
    var p = dv.getUint32(eocd + 16, true);
    var map = {};
    for (var j = 0; j < count; j++) {
      if (p + 46 > buffer.byteLength || dv.getUint32(p, true) !== 0x02014b50) break;
      var nameLen = dv.getUint16(p + 28, true);
      var extraLen = dv.getUint16(p + 30, true);
      var commentLen = dv.getUint16(p + 32, true);
      var local = dv.getUint32(p + 42, true);
      map[new TextDecoder().decode(new Uint8Array(buffer, p + 46, nameLen))] = local;
      p += 46 + nameLen + extraLen + commentLen;
    }
    return { dv: dv, map: map };
  }
  async function zipRead(zip, name) {
    var local = zip.map[name];
    if (local === undefined) throw new Error('Bagian file Excel tidak ditemukan: ' + name);
    var dv = zip.dv;
    if (dv.getUint32(local, true) !== 0x04034b50) throw new Error('File zip rusak.');
    var method = dv.getUint16(local + 8, true);
    var size = dv.getUint32(local + 18, true);
    var nameLen = dv.getUint16(local + 26, true);
    var extraLen = dv.getUint16(local + 28, true);
    var start = local + 30 + nameLen + extraLen;
    var bytes = new Uint8Array(dv.buffer.slice(dv.byteOffset + start, dv.byteOffset + start + size));
    if (method === 0) return new TextDecoder().decode(bytes);
    if (method === 8) {
      if (typeof DecompressionStream === 'undefined') throw new Error('Browser tidak mendukung .xlsx.');
      var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return new TextDecoder().decode(await new Response(stream).arrayBuffer());
    }
    throw new Error('Kompresi .xlsx tidak didukung.');
  }
  function sharedStringList(doc) {
    return xmlNodes(doc, 'si').map(function (si) {
      return xmlNodes(si, 't').map(function (t) { return t.textContent || ''; }).join('');
    });
  }
  function sheetNames(doc, shared) {
    var out = [];
    var nameCol = -1;
    xmlNodes(doc, 'row').forEach(function (row) {
      var vals = {};
      xmlNodes(row, 'c').forEach(function (c) {
        var col = colIndex(xmlAttr(c, 'r'));
        var type = xmlAttr(c, 't');
        var value = '';
        if (type === 'inlineStr') {
          value = xmlNodes(c, 'is').map(function (isEl) {
            return xmlNodes(isEl, 't').map(function (t) { return t.textContent || ''; }).join('');
          }).join('');
        } else {
          var v = xmlNodes(c, 'v')[0];
          value = v ? (v.textContent || '') : '';
          if (type === 's' && value !== '') value = shared[Number(value)] || '';
        }
        vals[col] = String(value).trim();
      });
      if (nameCol < 0) {
        Object.keys(vals).forEach(function (k) {
          if (/nama|name/i.test(vals[k])) nameCol = Number(k);
        });
        return;
      }
      var name = vals[nameCol] || '';
      if (name && !/^\d+$/.test(name) && !/^nama$/i.test(name)) out.push(name.slice(0, 60));
    });
    return out;
  }
  async function readXlsxStudents(file) {
    var zip = zipEntries(await file.arrayBuffer());
    var wb = xmlParse(await zipRead(zip, 'xl/workbook.xml'));
    var rels = xmlParse(await zipRead(zip, 'xl/_rels/workbook.xml.rels'));
    var rel = {};
    xmlNodes(rels, 'Relationship').forEach(function (r) {
      rel[xmlAttr(r, 'Id')] = xmlAttr(r, 'Target');
    });
    var shared = [];
    if (zip.map['xl/sharedStrings.xml'] !== undefined) {
      shared = sharedStringList(xmlParse(await zipRead(zip, 'xl/sharedStrings.xml')));
    }
    var entries = [];
    var sheets = xmlNodes(wb, 'sheet');
    for (var i = 0; i < sheets.length; i++) {
      var target = rel[sheetRelId(sheets[i])] || '';
      var path = normZipPath(target.charAt(0) === '/' ? target.slice(1) : 'xl/' + target);
      if (zip.map[path] === undefined) continue;
      var kelas = normalizeKelas(xmlAttr(sheets[i], 'name'));
      if (CLASSES.indexOf(kelas) === -1) kelas = CLASSES[Math.min(i, CLASSES.length - 1)];
      sheetNames(xmlParse(await zipRead(zip, path)), shared).forEach(function (name) {
        entries.push({ name: name, kelas: kelas });
      });
    }
    return entries;
  }
  function addStudentsFromList(entries) {
    var existing = {};
    state.students.forEach(function (s) {
      existing[String(s.name || '').trim().toLowerCase() + '|' + (s.kelas || '')] = true;
    });
    var added = 0;
    entries.forEach(function (entry) {
      var name = String(entry.name || '').trim().replace(/\s+/g, ' ').slice(0, 60);
      var kelas = normalizeKelas(entry.kelas);
      if (!name || CLASSES.indexOf(kelas) === -1) return;
      var key = name.toLowerCase() + '|' + kelas;
      if (existing[key]) return;
      var id = uid();
      state.students.push({ id: id, name: name, kelas: kelas });
      touchStudent(id);
      existing[key] = true;
      added++;
    });
    if (added) {
      save();
      renderAll();
    }
    return added;
  }

  /* ---------------- data / storage ---------------- */
  function defaultState() {
    return {
      school: DEFAULT_SCHOOL,
      students: [],
      attendance: {},
      izinNotes: {},
      rev: { school: 0, students: {}, attendance: {} },
      dirty: { school: false, students: {}, attendance: {} }
    };
  }
  function sanitize(raw) {
    var src = raw && typeof raw === 'object' ? raw : {};
    var students = [];
    var seen = new Set();
    if (Array.isArray(src.students)) {
      src.students.forEach(function (s) {
        if (!s || typeof s !== 'object') return;
        var name = String(s.name || '').trim().slice(0, 60);
        if (!name) return;
        var id = s.id ? String(s.id) : uid();
        if (seen.has(id)) id = uid();
        seen.add(id);
        students.push({ id: id, name: name, kelas: normalizeKelas(s.kelas) });
      });
    }
    var attendance = {};
    if (src.attendance && typeof src.attendance === 'object') {
      Object.keys(src.attendance).forEach(function (key) {
        var rec = src.attendance[key];
        if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || !rec || typeof rec !== 'object') return;
        var clean = {};
        Object.keys(rec).forEach(function (id) {
          var st = rec[id];
          if (seen.has(id) && STATUS[st]) clean[id] = st;
        });
        if (Object.keys(clean).length) attendance[key] = clean;
      });
    }
    var izinNotes = {};
    if (src.izinNotes && typeof src.izinNotes === 'object') {
      Object.keys(src.izinNotes).forEach(function (key) {
        var rec = src.izinNotes[key];
        if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || !rec || typeof rec !== 'object') return;
        var clean = {};
        Object.keys(rec).forEach(function (id) {
          if (!seen.has(id) || !attendance[key] || attendance[key][id] !== 'izin') return;
          var text = String(rec[id] == null ? '' : rec[id]).trim().slice(0, MAX_IZIN_NOTE);
          if (text) clean[id] = text;
        });
        if (Object.keys(clean).length) izinNotes[key] = clean;
      });
    }
    return {
      school: String(src.school || '').trim().slice(0, 60) || DEFAULT_SCHOOL,
      students: students,
      attendance: attendance,
      izinNotes: izinNotes,
      rev: sanitizeRev(src.rev, seen),
      dirty: sanitizeDirty(src.dirty, seen)
    };
  }
  function sanitizeRev(raw, seen) {
    var out = { school: 0, students: {}, attendance: {} };
    var src = raw && typeof raw === 'object' ? raw : {};
    out.school = Number(src.school) || 0;
    ['students', 'attendance'].forEach(function (group) {
      var map = src[group];
      if (!map || typeof map !== 'object') return;
      Object.keys(map).forEach(function (k) {
        var n = Number(map[k]) || 0;
        if (!n) return;
        if (group === 'students') {
          if (k) out.students[k] = n;
          return;
        }
        var cut = k.indexOf('|');
        if (cut < 0) return;
        var date = k.slice(0, cut);
        var id = k.slice(cut + 1);
        if (/^\d{4}-\d{2}-\d{2}$/.test(date) && seen.has(id)) out.attendance[k] = n;
      });
    });
    return out;
  }
  function sanitizeDirty(raw, seen) {
    var out = { school: false, students: {}, attendance: {} };
    var src = raw && typeof raw === 'object' ? raw : {};
    out.school = Boolean(src.school);
    ['students', 'attendance'].forEach(function (group) {
      var map = src[group];
      if (!map || typeof map !== 'object') return;
      Object.keys(map).forEach(function (k) {
        if (!map[k]) return;
        if (group === 'students') {
          if (k) out.students[k] = true;
          return;
        }
        var cut = k.indexOf('|');
        if (cut < 0) return;
        var date = k.slice(0, cut);
        var id = k.slice(cut + 1);
        if (/^\d{4}-\d{2}-\d{2}$/.test(date) && seen.has(id)) out.attendance[k] = true;
      });
    });
    return out;
  }
  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var data = sanitize(JSON.parse(raw));
      if (data.school === 'Sekolah IMQ') data.school = DEFAULT_SCHOOL;
      return data;
    } catch (e) {
      return defaultState();
    }
  }
  function loadKelasFilter() {
    try {
      var v = localStorage.getItem(FILTER_KEY);
      if (v === 'Semua' || CLASSES.indexOf(v) !== -1) return v;
    } catch (e) { /* abaikan */ }
    return 'Semua';
  }

  var state = loadState();
  lastStamp = maxRev(state.rev);
  var selectedKey = initialDate();
  var kelasFilter = loadKelasFilter();
  var editingId = null;
  var activeTab = 'absen';
  var toastTimer = null;
  var noteTimer = null;
  var deleteMode = false;
  var selectedIds = new Set();
  var shareState = { canvas: null, blob: null, text: '', filename: '' };
  var loggedIn = false;
  var adminName = '';
  var syncCfg = loadSyncConfig();
  var syncRev = loadSyncRev();
  var syncEpoch = loadSyncEpoch();
  var syncTimer = null;
  var syncBusy = false;
  var syncQueued = false;
  var applyingRemote = false;
  var syncState = 'off';

  function visibleStudents() {
    if (kelasFilter === 'Semua') return state.students;
    return state.students.filter(function (s) { return s.kelas === kelasFilter; });
  }

  /* ---------------- elements ---------------- */
  var els = {
    schoolName: document.getElementById('schoolName'),
    studentBadge: document.getElementById('studentBadge'),
    classChips: document.getElementById('classChips'),
    prevDay: document.getElementById('prevDay'),
    nextDay: document.getElementById('nextDay'),
    dateInput: document.getElementById('dateInput'),
    todayBtn: document.getElementById('todayBtn'),
    dayLabel: document.getElementById('dayLabel'),
    weekChips: document.getElementById('weekChips'),
    dayNotice: document.getElementById('dayNotice'),
    snapBtn: document.getElementById('snapBtn'),
    stats: document.getElementById('stats'),
    progress: document.getElementById('progress'),
    listHint: document.getElementById('listHint'),
    markAll: document.getElementById('markAll'),
    clearDay: document.getElementById('clearDay'),
    shareBtn: document.getElementById('shareBtn'),
    printBtn: document.getElementById('printBtn'),
    csvDay: document.getElementById('csvDay'),
    studentList: document.getElementById('studentList'),
    emptyAbsen: document.getElementById('emptyAbsen'),
    emptyAbsenTitle: document.getElementById('emptyAbsenTitle'),
    emptyAbsenText: document.getElementById('emptyAbsenText'),
    emptyAddBtn: document.getElementById('emptyAddBtn'),
    emptyAddBtn2: document.getElementById('emptyAddBtn2'),
    addStudent: document.getElementById('addStudent'),
    importExcel: document.getElementById('importExcel'),
    excelFile: document.getElementById('excelFile'),
    seedListBtn: document.getElementById('seedListBtn'),
    deleteModeBtn: document.getElementById('deleteModeBtn'),
    deleteBar: document.getElementById('deleteBar'),
    deleteCount: document.getElementById('deleteCount'),
    selectAllBtn: document.getElementById('selectAllBtn'),
    deleteSelectedBtn: document.getElementById('deleteSelectedBtn'),
    cancelDeleteBtn: document.getElementById('cancelDeleteBtn'),
    studentSearch: document.getElementById('studentSearch'),
    studentCount: document.getElementById('studentCount'),
    studentAdmin: document.getElementById('studentAdmin'),
    emptySiswa: document.getElementById('emptySiswa'),
    emptySiswaTitle: document.getElementById('emptySiswaTitle'),
    emptySiswaText: document.getElementById('emptySiswaText'),
    bulkBox: document.getElementById('bulkBox'),
    bulkInput: document.getElementById('bulkInput'),
    bulkKelas: document.getElementById('bulkKelas'),
    bulkAdd: document.getElementById('bulkAdd'),
    monthInput: document.getElementById('monthInput'),
    overviewSub: document.getElementById('overviewSub'),
    rekapOverview: document.getElementById('rekapOverview'),
    rekapSub: document.getElementById('rekapSub'),
    rekapTable: document.getElementById('rekapTable'),
    csvMonth: document.getElementById('csvMonth'),
    saveNote: document.getElementById('saveNote'),
    backupBtn: document.getElementById('backupBtn'),
    restoreBtn: document.getElementById('restoreBtn'),
    restoreFile: document.getElementById('restoreFile'),
    wipeBtn: document.getElementById('wipeBtn'),
    syncBtn: document.getElementById('syncBtn'),
    syncStatus: document.getElementById('syncStatus'),
    syncDialog: document.getElementById('syncDialog'),
    syncForm: document.getElementById('syncForm'),
    syncUrl: document.getElementById('syncUrl'),
    syncTest: document.getElementById('syncTest'),
    syncResetUrl: document.getElementById('syncResetUrl'),
    syncToken: document.getElementById('syncToken'),
    syncModeBox: document.getElementById('syncModeBox'),
    syncModeUpload: document.getElementById('syncModeUpload'),
    syncModeDownload: document.getElementById('syncModeDownload'),
    syncSave: document.getElementById('syncSave'),
    syncNowBtn: document.getElementById('syncNowBtn'),
    syncDisconnect: document.getElementById('syncDisconnect'),
    syncClose: document.getElementById('syncClose'),
    syncDialogStatus: document.getElementById('syncDialogStatus'),
    studentDialog: document.getElementById('studentDialog'),
    studentForm: document.getElementById('studentForm'),
    dialogTitle: document.getElementById('dialogTitle'),
    fName: document.getElementById('fName'),
    fKelas: document.getElementById('fKelas'),
    formError: document.getElementById('formError'),
    cancelDialog: document.getElementById('cancelDialog'),
    dialogDelete: document.getElementById('dialogDelete'),
    shareDialog: document.getElementById('shareDialog'),
    shareSub: document.getElementById('shareSub'),
    sharePreview: document.getElementById('sharePreview'),
    shareClose: document.getElementById('shareClose'),
    shareCopyText: document.getElementById('shareCopyText'),
    shareCopyImg: document.getElementById('shareCopyImg'),
    shareDownload: document.getElementById('shareDownload'),
    shareNative: document.getElementById('shareNative'),
    printArea: document.getElementById('printArea'),
    toast: document.getElementById('toast')
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      toast('Gagal menyimpan: penyimpanan browser penuh.');
    }
    var t = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    els.saveNote.textContent = 'Tersimpan di perangkat ini · ' + t;
  }
  function save() {
    persist();
    if (!applyingRemote) scheduleSync();
  }
  function setSyncNote(text) {
    if (els.syncStatus) els.syncStatus.textContent = text;
  }
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.remove('show'); }, 2400);
  }

  /* ---------------- sinkronisasi Google Sheets (Apps Script) ---------------- */
  function loadSyncConfig() {
    try {
      var raw = localStorage.getItem(SYNC_KEY);
      if (!raw) return { url: '', token: '' };
      var data = JSON.parse(raw);
      return {
        url: String((data && data.url) || '').trim(),
        token: String((data && data.token) || '').trim()
      };
    } catch (e) {
      return { url: '', token: '' };
    }
  }
  function saveSyncConfig() {
    try { localStorage.setItem(SYNC_KEY, JSON.stringify(syncCfg)); } catch (e) { /* abaikan */ }
  }
  function loadSyncRev() {
    try { return Number(localStorage.getItem(SYNC_REV_KEY)) || 0; } catch (e) { return 0; }
  }
  function saveSyncRev() {
    try { localStorage.setItem(SYNC_REV_KEY, String(syncRev || 0)); } catch (e) { /* abaikan */ }
  }
  function loadSyncEpoch() {
    try { return localStorage.getItem(SYNC_REV_KEY + '-epoch') || ''; } catch (e) { return ''; }
  }
  function saveSyncEpoch() {
    try { localStorage.setItem(SYNC_REV_KEY + '-epoch', syncEpoch || ''); } catch (e) { /* abaikan */ }
  }
  function ensureSyncState() {
    if (!state.rev || typeof state.rev !== 'object') state.rev = { school: 0, students: {}, attendance: {} };
    if (!state.rev.students) state.rev.students = {};
    if (!state.rev.attendance) state.rev.attendance = {};
    if (!state.dirty || typeof state.dirty !== 'object') state.dirty = { school: false, students: {}, attendance: {} };
    if (!state.dirty.students) state.dirty.students = {};
    if (!state.dirty.attendance) state.dirty.attendance = {};
  }
  function syncEnabled() { return Boolean(syncCfg && syncCfg.url); }
  function renderSyncStatus() {
    if (!els.syncStatus) return;
    var label = 'Cloud: nonaktif';
    if (syncEnabled()) {
      if (syncState === 'syncing') label = 'Cloud: menyinkron…';
      else if (syncState === 'pending') label = 'Cloud: menunggu…';
      else if (syncState === 'error') label = 'Cloud: gagal — klik untuk coba lagi';
      else label = 'Cloud: aktif';
    }
    els.syncStatus.textContent = label;
    els.syncStatus.classList.toggle('is-on', syncEnabled() && syncState !== 'error');
    els.syncStatus.classList.toggle('is-error', syncState === 'error');
  }
  function setSyncState(kind) {
    syncState = kind;
    renderSyncStatus();
  }
  function setDialogSyncStatus(text, isError) {
    if (!els.syncDialogStatus) return;
    els.syncDialogStatus.hidden = !text;
    els.syncDialogStatus.textContent = text || '';
    els.syncDialogStatus.classList.toggle('is-error', Boolean(isError));
  }
  function hasDirtyChanges() {
    ensureSyncState();
    if (state.dirty.school) return true;
    return Object.keys(state.dirty.students).some(function (k) { return state.dirty.students[k]; }) ||
      Object.keys(state.dirty.attendance).some(function (k) { return state.dirty.attendance[k]; });
  }
  function buildPushPayload() {
    ensureSyncState();
    var students = [];
    Object.keys(state.dirty.students).forEach(function (id) {
      if (!state.dirty.students[id]) return;
      var ts = Number(state.rev.students[id]) || 0;
      if (!ts) return;
      var student = state.students.find(function (s) { return s.id === id; });
      if (student) {
        students.push({ id: id, name: student.name, kelas: student.kelas || '', updatedAt: ts, deleted: false });
      } else {
        students.push({ id: id, name: '', kelas: '', updatedAt: ts, deleted: true });
      }
    });
    var attendance = [];
    Object.keys(state.dirty.attendance).forEach(function (key) {
      if (!state.dirty.attendance[key]) return;
      var cut = key.indexOf('|');
      if (cut < 0) return;
      var date = key.slice(0, cut);
      var id = key.slice(cut + 1);
      var ts = Number(state.rev.attendance[key]) || 0;
      if (!ts) return;
      var status = (state.attendance[date] || {})[id] || '';
      attendance.push({
        date: date,
        studentId: id,
        status: STATUS[status] ? status : '',
        note: status === 'izin' ? izinNoteFor(date, id) : '',
        updatedAt: ts
      });
    });
    var school = state.dirty.school && state.rev.school
      ? { value: state.school, updatedAt: state.rev.school }
      : null;
    if (!school && !students.length && !attendance.length) return null;
    return {
      action: 'push',
      token: syncCfg.token,
      school: school,
      students: students,
      attendance: attendance
    };
  }
  function httpGetJson(url) {
    var full = url + (url.indexOf('?') === -1 ? '?' : '&') + '_=' + Date.now();
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 12000) : 0;
    var opts = { mode: 'cors', redirect: 'follow', cache: 'no-store' };
    if (ctrl) opts.signal = ctrl.signal;
    function done(err, data) {
      clearTimeout(timer);
      if (err) throw err;
      return data;
    }
    return fetch(full, opts).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.text();
    }).then(function (text) {
      var data;
      try { data = JSON.parse(text); }
      catch (e) { throw new Error('Respon bukan JSON (kemungkinan halaman login).'); }
      return done(null, data);
    }).catch(function (err) {
      return done(err);
    });
  }
  function getJsonWithFallback(url) {
    // CORS terbukti didukung Apps Script; JSONP dipakai sebagai cadangan untuk
    // browser yang memblokir skrip lintas situs.
    return httpGetJson(url).catch(function (err) {
      return jsonpRequest(url).catch(function (err2) {
        console.error('GET CORS gagal:', err);
        console.error('GET JSONP gagal:', err2);
        throw new Error('Tidak bisa menghubungi Google Sheets. Periksa internet, Execute as = Me, dan Who has access = Anyone.');
      });
    });
  }
  function jsonpRequest(url) {
    return new Promise(function (resolve, reject) {
      var cb = '__absenSync' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      var script = document.createElement('script');
      var timer = setTimeout(function () {
        cleanup();
        reject(new Error('Koneksi ke Google Sheets timeout.'));
      }, 25000);
      function cleanup() {
        clearTimeout(timer);
        try { delete window[cb]; } catch (e) { window[cb] = undefined; }
        if (script.parentNode) script.parentNode.removeChild(script);
      }
      window[cb] = function (data) { cleanup(); resolve(data); };
      script.onerror = function () {
        cleanup();
        reject(new Error('Tidak bisa menghubungi Google Sheets. Periksa internet, lalu pastikan deployment: Execute as = Me dan Who has access = Anyone.'));
      };
      script.src = url + (url.indexOf('?') === -1 ? '?' : '&') + 'callback=' + cb + '&_=' + Date.now();
      document.head.appendChild(script);
    });
  }
  function removeStudentLocal(id) {
    state.students = state.students.filter(function (s) { return s.id !== id; });
    Object.keys(state.attendance).forEach(function (date) {
      var rec = state.attendance[date];
      if (!rec || !rec[id]) return;
      delete rec[id];
      if (!Object.keys(rec).length) delete state.attendance[date];
    });
    Object.keys(state.izinNotes || {}).forEach(function (date) {
      var notes = state.izinNotes[date];
      if (!notes || !notes[id]) return;
      delete notes[id];
      if (!Object.keys(notes).length) delete state.izinNotes[date];
    });
    Object.keys(state.rev.attendance).forEach(function (key) {
      if (key.slice(key.indexOf('|') + 1) === id) delete state.rev.attendance[key];
    });
    delete state.dirty.students[id];
  }
  function resetLocalForCloud() {
    state.students = [];
    state.attendance = {};
    state.izinNotes = {};
    state.rev = { school: 0, students: {}, attendance: {} };
    state.dirty = { school: false, students: {}, attendance: {} };
    lastStamp = 0;
    selectedIds.clear();
  }
  function applyPull(data) {
    ensureSyncState();
    var changed = false;
    var touched = false;
    if (data.epoch && !syncEpoch) {
      syncEpoch = String(data.epoch);
      saveSyncEpoch();
    }
    if (data.school && Number(data.school.updatedAt) >= (Number(state.rev.school) || 0)) {
      var school = String(data.school.value || '').trim().slice(0, 60);
      var schoolRev = Number(data.school.updatedAt) || 0;
      if (school && school !== state.school) {
        state.school = school;
        if (els.schoolName) els.schoolName.value = school;
        changed = true;
        touched = true;
      }
      if (schoolRev !== (Number(state.rev.school) || 0) || state.dirty.school) touched = true;
      state.rev.school = schoolRev;
      state.dirty.school = false;
    }
    (data.students || []).forEach(function (rec) {
      var id = String((rec && rec.id) || '');
      if (!id) return;
      var ts = Number(rec.updatedAt) || 0;
      if (ts < (Number(state.rev.students[id]) || 0)) return;
      touched = true;
      if (rec.deleted) {
        if (state.students.some(function (s) { return s.id === id; })) changed = true;
        removeStudentLocal(id);
        state.rev.students[id] = ts;
        return;
      }
      var name = String(rec.name || '').trim().replace(/\s+/g, ' ').slice(0, 60);
      if (!name) return;
      var kelas = normalizeKelas(rec.kelas);
      var student = state.students.find(function (s) { return s.id === id; });
      if (student) {
        if (student.name !== name || student.kelas !== kelas) {
          student.name = name;
          student.kelas = kelas;
          changed = true;
        }
      } else {
        state.students.push({ id: id, name: name, kelas: kelas });
        changed = true;
      }
      state.rev.students[id] = ts;
      delete state.dirty.students[id];
    });
    (data.attendance || []).forEach(function (rec) {
      var date = String((rec && rec.date) || '');
      var id = String((rec && rec.studentId) || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !id) return;
      if (!state.students.some(function (s) { return s.id === id; })) return;
      var key = attKey(date, id);
      var ts = Number(rec.updatedAt) || 0;
      if (ts < (Number(state.rev.attendance[key]) || 0)) return;
      touched = true;
      var status = STATUS[rec.status] ? rec.status : '';
      var note = status === 'izin'
        ? String(rec.note || '').replace(/\s+/g, ' ').trim().slice(0, MAX_IZIN_NOTE)
        : '';
      var day = state.attendance[date];
      if (!status) {
        if (day && day[id]) {
          delete day[id];
          if (!Object.keys(day).length) delete state.attendance[date];
          changed = true;
        }
        if (state.izinNotes && state.izinNotes[date] && state.izinNotes[date][id]) {
          delete state.izinNotes[date][id];
          if (!Object.keys(state.izinNotes[date]).length) delete state.izinNotes[date];
          changed = true;
        }
      } else {
        if (!state.attendance[date]) state.attendance[date] = {};
        if (state.attendance[date][id] !== status) {
          state.attendance[date][id] = status;
          changed = true;
        }
        var oldNote = izinNoteFor(date, id);
        if (note) {
          if (!state.izinNotes) state.izinNotes = {};
          if (!state.izinNotes[date]) state.izinNotes[date] = {};
          if (oldNote !== note) {
            state.izinNotes[date][id] = note;
            changed = true;
          }
        } else if (oldNote) {
          clearIzinNote(date, id);
          changed = true;
        }
      }
      state.rev.attendance[key] = ts;
      delete state.dirty.attendance[key];
    });
    var rev = Number(data.rev) || 0;
    if (rev > syncRev) syncRev = rev;
    saveSyncRev();
    lastStamp = Math.max(lastStamp, maxRev(state.rev));
    if (touched) {
      applyingRemote = true;
      try { persist(); } finally { applyingRemote = false; }
    }
    if (changed) renderAll();
    return changed;
  }
  function pullChanges() {
    var sep = syncCfg.url.indexOf('?') === -1 ? '?' : '&';
    var url = syncCfg.url + sep + 'action=pull&since=' + encodeURIComponent(syncRev) +
      '&token=' + encodeURIComponent(syncCfg.token);
    return getJsonWithFallback(url).then(function (data) {
      if (!data || data.ok !== true) {
        throw new Error(data && data.error ? data.error : 'Respon Google Sheets tidak dikenali.');
      }
      if (data.epoch && syncEpoch && String(data.epoch) !== syncEpoch) {
        syncEpoch = String(data.epoch);
        saveSyncEpoch();
        syncRev = 0;
        saveSyncRev();
        resetLocalForCloud();
        applyingRemote = true;
        try { persist(); } finally { applyingRemote = false; }
        renderAll();
        return pullChanges();
      }
      applyPull(data);
      return true;
    });
  }
  function pushChanges() {
    var payload = buildPushPayload();
    if (!payload) return Promise.resolve(false);
    return fetch(syncCfg.url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).then(function () { return true; });
  }
  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }
  function syncNow(opts) {
    opts = opts || {};
    if (!syncEnabled()) {
      renderSyncStatus();
      return Promise.resolve(false);
    }
    if (syncBusy) {
      syncQueued = true;
      return Promise.resolve(false);
    }
    syncBusy = true;
    setSyncState('syncing');
    if (els.syncDialog && els.syncDialog.open) setDialogSyncStatus('Menyinkronkan…');
    var work;
    if (opts.pushFirst) {
      work = pushChanges()
        .then(function (pushed) { return pushed ? wait(350) : null; })
        .then(pullChanges);
    } else {
      work = pullChanges()
        .then(pushChanges)
        .then(function (pushed) { return pushed ? wait(350).then(pullChanges) : null; });
    }
    return work
      .then(function () {
        syncBusy = false;
        var dirty = hasDirtyChanges();
        setSyncState(dirty ? 'pending' : 'ok');
        if (els.syncDialog && els.syncDialog.open) {
          if (dirty) setDialogSyncStatus('Sebagian data belum terkirim, mencoba lagi…');
          else setDialogSyncStatus('Tersinkron pukul ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + '.');
        }
        clearTimeout(syncTimer);
        if (dirty) syncTimer = setTimeout(syncNow, 4000);
        if (syncQueued) {
          syncQueued = false;
          return syncNow();
        }
        return true;
      })
      .catch(function (err) {
        syncBusy = false;
        setSyncState('error');
        console.error('Sinkronisasi gagal:', err);
        setDialogSyncStatus((err && err.message) ? err.message : 'Sinkronisasi gagal.', true);
        clearTimeout(syncTimer);
        syncTimer = setTimeout(syncNow, 15000);
        return false;
      });
  }
  function scheduleSync() {
    if (!syncEnabled() || applyingRemote) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncNow, 1800);
  }
  function normSyncUrl(url) {
    var v = String(url || '').trim().replace(/\s+/g, '');
    if (!v) return '';
    // Terima ID deployment saja, lalu ubah jadi URL Web App yang lengkap.
    if (/^[A-Za-z0-9_-]{20,}$/.test(v)) {
      return 'https://script.google.com/macros/s/' + v + '/exec';
    }
    return v;
  }
  function startSyncSetup(url, token, mode) {
    syncCfg = { url: normSyncUrl(url), token: String(token || '').trim() };
    saveSyncConfig();
    syncRev = 0;
    saveSyncRev();
    syncEpoch = '';
    saveSyncEpoch();
    if (mode === 'upload') {
      markAllDirty();
      persist();
    } else {
      resetLocalForCloud();
      persist();
    }
    renderAll();
    return syncNow({ pushFirst: mode === 'upload' });
  }
  function disconnectSync() {
    syncCfg = { url: '', token: '' };
    try { localStorage.removeItem(SYNC_KEY); } catch (e) { /* abaikan */ }
    syncRev = 0;
    saveSyncRev();
    syncEpoch = '';
    saveSyncEpoch();
    clearTimeout(syncTimer);
    syncState = 'off';
    renderSyncStatus();
  }
  function wipeCloud() {
    if (!syncEnabled()) return Promise.resolve(false);
    return fetch(syncCfg.url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'wipe', token: syncCfg.token })
    }).then(function () {
      syncRev = 0;
      saveSyncRev();
      syncEpoch = '';
      saveSyncEpoch();
      return wait(400);
    }).then(pullChanges).catch(function (err) {
      console.error('Gagal menghapus data cloud:', err);
    });
  }
  function openSyncDialog() {
    if (!els.syncDialog) return;
    var configured = syncEnabled();
    els.syncUrl.value = syncCfg.url || DEFAULT_SYNC_URL;
    els.syncToken.value = syncCfg.token;
    els.syncModeBox.hidden = configured;
    els.syncSave.textContent = configured ? 'Simpan' : 'Simpan & sinkronkan';
    els.syncDisconnect.hidden = !configured;
    setDialogSyncStatus('');
    renderSyncStatus();
    if (!els.syncDialog.open) els.syncDialog.showModal();
  }
  function submitSyncForm() {
    var raw = String(els.syncUrl.value || '').trim();
    var url = normSyncUrl(raw);
    var token = els.syncToken.value.trim();
    if (!url) {
      setDialogSyncStatus('URL Web App atau ID deployment wajib diisi.', true);
      els.syncUrl.focus();
      return;
    }
    if (!/^https?:/i.test(raw) && /^[A-Za-z0-9_-]{20,}$/.test(raw) && !/^AKfycb/.test(raw)) {
      setDialogSyncStatus('Itu sepertinya Script ID, bukan ID deployment. Ambil dari Deploy → Manage deployments; ID deployment berawalan "AKfycb".', true);
      els.syncUrl.focus();
      return;
    }
    if (!/^https?:\/\/script\.google\.com\/.+\/exec(\?.*)?$/.test(url)) {
      setDialogSyncStatus('Isi URL Web App yang berakhiran /exec, atau tempel ID deployment-nya saja.', true);
      els.syncUrl.focus();
      return;
    }
    var changed = url !== syncCfg.url || token !== syncCfg.token;
    if (!syncEnabled() || changed) {
      var mode = els.syncModeDownload.checked ? 'download' : 'upload';
      var warning = mode === 'download'
        ? 'Data siswa dan absensi di perangkat ini akan DIGANTI dengan data dari Google Sheets. Lanjut?'
        : 'Data siswa dan absensi di perangkat ini akan dikirim ke Google Sheets. Data cloud dengan ID yang sama akan ditimpa. Lanjut?';
      if (!confirm(warning)) return;
      els.syncModeBox.hidden = true;
      els.syncSave.textContent = 'Simpan';
      els.syncDisconnect.hidden = false;
      startSyncSetup(url, token, mode).then(function (ok) {
        if (ok) toast('Sinkronisasi cloud aktif.');
      });
    } else {
      syncNow().then(function (ok) {
        if (ok) toast('Sinkronisasi selesai.');
      });
    }
  }

  function countEntries(key, students) {
    var rec = state.attendance[key];
    if (!rec) return 0;
    if (!students) return Object.keys(rec).length;
    return students.reduce(function (n, s) { return n + (STATUS[rec[s.id]] ? 1 : 0); }, 0);
  }
  function summaryCounts(key) {
    var rec = state.attendance[key] || {};
    var c = { hadir: 0, izin: 0, ghoib: 0, belum: 0 };
    visibleStudents().forEach(function (s) {
      if (STATUS[rec[s.id]]) c[rec[s.id]]++;
      else c.belum++;
    });
    return c;
  }

  /* ---------------- rendering ---------------- */
  function renderClassChips() {
    var opts = [{ value: 'Semua', label: 'Semua', count: state.students.length }];
    CLASSES.forEach(function (c) {
      opts.push({
        value: c,
        label: c,
        count: state.students.filter(function (s) { return s.kelas === c; }).length
      });
    });
    els.classChips.innerHTML = opts.map(function (o) {
      var active = o.value === kelasFilter;
      return '<button type="button" class="class-chip' + (active ? ' is-active' : '') +
        '" data-kelas="' + esc(o.value) + '" aria-pressed="' + active + '">' +
        esc(o.label) + '<span class="chip-count">' + o.count + '</span></button>';
    }).join('');
  }

  function renderStats() {
    var c = summaryCounts(selectedKey);
    els.stats.innerHTML =
      '<div class="stat s-hadir"><span class="stat-label">Hadir</span><strong>' + c.hadir + '</strong></div>' +
      '<div class="stat s-izin"><span class="stat-label">Izin</span><strong>' + c.izin + '</strong></div>' +
      '<div class="stat s-ghoib"><span class="stat-label">Ghoib</span><strong>' + c.ghoib + '</strong></div>' +
      '<div class="stat s-belum"><span class="stat-label">Belum</span><strong>' + c.belum + '</strong></div>';

    var total = visibleStudents().length;
    if (!total) {
      els.progress.hidden = true;
      return;
    }
    var filled = total - c.belum;
    els.progress.hidden = false;
    els.progress.querySelector('.bar i').style.width = Math.round((filled / total) * 100) + '%';
    els.progress.querySelector('span').textContent = filled + ' dari ' + total + ' siswa terisi';
  }

  function renderWeek() {
    var students = visibleStudents();
    var chips = weekSchoolDays(fromKey(selectedKey)).map(function (d) {
      var k = toKey(d);
      var active = k === selectedKey;
      var hasData = countEntries(k, students) > 0;
      return '<button type="button" class="chip' + (active ? ' is-active' : '') + '" data-date="' + k + '" aria-pressed="' + active + '">' +
        HARI[d.getDay()].slice(0, 3) + ' ' + d.getDate() +
        (hasData ? '<span class="chip-dot" title="Sudah ada data"></span>' : '') +
        '</button>';
    });
    els.weekChips.innerHTML = chips.join('');
  }

  function renderList() {
    var rec = state.attendance[selectedKey] || {};
    var locked = !isSchoolDay(fromKey(selectedKey));
    var students = visibleStudents();
    var has = students.length > 0;

    els.studentList.hidden = !has;
    els.emptyAbsen.hidden = has;
    els.emptyAbsenTitle.textContent = state.students.length ? 'Belum ada siswa di kelas ini' : 'Belum ada siswa';
    els.emptyAbsenText.textContent = state.students.length
      ? 'Kelas ' + kelasFilter + ' masih kosong. Tambahkan siswa atau pilih kelas lain.'
      : 'Tambahkan nama siswa dulu untuk mulai mengisi absensi.';
    if (!has) {
      els.studentList.innerHTML = '';
      return;
    }

    els.studentList.innerHTML = students.map(function (s) {
      var st = rec[s.id] || '';
      var note = st === 'izin' ? izinNoteFor(selectedKey, s.id) : '';
      var buttons = ['hadir', 'izin', 'ghoib'].map(function (k) {
        return '<button type="button" class="status-btn ' + k + '" data-id="' + esc(s.id) + '" data-status="' + k +
          '" aria-pressed="' + (st === k) + '"' + (locked ? ' disabled' : '') + '>' + STATUS[k].label + '</button>';
      }).join('');
      var reason = st === 'izin'
        ? '<label class="izin-note">' +
            '<span class="izin-note-label">Alasan izin</span>' +
            '<input type="text" class="izin-note-input" data-izin-note="' + esc(s.id) + '" value="' + esc(note) +
              '" maxlength="' + MAX_IZIN_NOTE + '" placeholder="Tulis alasan izin (opsional)" autocomplete="off"' +
              (locked ? ' disabled' : '') + ' aria-label="Alasan izin untuk ' + esc(s.name) + '">' +
          '</label>'
        : '';
      return '<div class="row' + (st === 'izin' ? ' is-izin' : '') + '" data-st="' + st + '">' +
        '<div class="who">' +
          '<span class="avatar" style="background:' + avatarColor(s.name) + '">' + esc(initials(s.name)) + '</span>' +
          '<div class="who-text"><span class="name">' + esc(s.name) + '</span>' +
          '<span class="meta">' + kelasTag(s.kelas) + '</span></div>' +
          '<button type="button" class="icon-btn sm row-edit" data-edit="' + esc(s.id) + '" title="Ubah nama/kelas" aria-label="Ubah nama atau kelas ' + esc(s.name) + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10-10a2.8 2.8 0 0 0-4-4L4 16v4Z"></path><path d="m13.5 6.5 4 4"></path></svg>' +
          '</button>' +
        '</div>' +
        '<div class="status-group" role="group" aria-label="Status ' + esc(s.name) + '">' + buttons + '</div>' +
        reason +
      '</div>';
    }).join('');
  }

  function renderDay() {
    var d = fromKey(selectedKey);
    var school = isSchoolDay(d);
    var students = visibleStudents();

    els.dateInput.value = selectedKey;
    els.dayLabel.textContent = fmtLong(d);
    els.dayLabel.classList.toggle('off', !school);
    els.dayNotice.hidden = school;
    if (!school) {
      els.snapBtn.textContent = 'Pindah ke ' + fmtShort(nearestSchoolDay(d));
    }
    els.listHint.textContent = school
      ? students.length + ' siswa · ' + classLabel() + ' · klik status untuk mengisi atau mengubah.'
      : 'Hanya hari Senin, Selasa, dan Rabu yang bisa diisi.';

    els.markAll.disabled = !school || !students.length;
    els.clearDay.disabled = !school || countEntries(selectedKey, students) === 0;
    els.shareBtn.disabled = !school || !students.length;
    els.printBtn.disabled = !students.length;
    els.csvDay.disabled = !students.length;

    renderWeek();
    renderStats();
    renderList();
  }

  function studentQueryList() {
    var q = els.studentSearch.value.trim().toLowerCase();
    return visibleStudents().filter(function (s) {
      return !q || s.name.toLowerCase().indexOf(q) !== -1 || (s.kelas || '').toLowerCase().indexOf(q) !== -1;
    });
  }

  function renderStudents() {
    var base = visibleStudents();
    var list = studentQueryList();
    var selectedVisible = list.filter(function (s) { return selectedIds.has(s.id); });
    var allSelected = list.length > 0 && selectedVisible.length === list.length;

    els.studentBadge.textContent = state.students.length;
    els.studentCount.textContent = base.length + ' siswa · ' + classLabel() +
      (deleteMode ? ' · mode hapus' : '') +
      (els.studentSearch.value.trim() ? ' · ' + list.length + ' cocok' : '');
    els.emptySiswa.hidden = base.length > 0;
    els.emptySiswaTitle.textContent = state.students.length ? 'Belum ada siswa di kelas ini' : 'Daftar siswa masih kosong';
    els.emptySiswaText.textContent = state.students.length
      ? 'Kelas ' + kelasFilter + ' masih kosong. Tambahkan siswa atau pilih kelas lain.'
      : 'Tambahkan satu per satu, atau tempel daftar kelas sekaligus di bawah.';

    els.deleteBar.hidden = !deleteMode;
    els.deleteModeBtn.hidden = deleteMode;
    els.deleteCount.textContent = selectedVisible.length + ' dipilih';
    els.deleteSelectedBtn.disabled = selectedVisible.length === 0;
    els.deleteSelectedBtn.textContent = selectedVisible.length
      ? 'Hapus terpilih (' + selectedVisible.length + ')'
      : 'Hapus terpilih';
    els.selectAllBtn.textContent = allSelected ? 'Batal pilih semua' : 'Pilih semua';

    if (!base.length) {
      els.studentAdmin.innerHTML = '';
      return;
    }

    els.studentAdmin.innerHTML = list.map(function (s, i) {
      var checked = selectedIds.has(s.id);
      var lead = deleteMode
        ? '<input type="checkbox" class="row-check" data-check="' + esc(s.id) + '"' +
          (checked ? ' checked' : '') + ' aria-label="Pilih ' + esc(s.name) + '">'
        : '<span class="num">' + (i + 1) + '</span>';
      var actions = deleteMode ? '' :
        '<div class="row-actions">' +
          '<button type="button" class="icon-btn sm" data-edit="' + esc(s.id) + '" aria-label="Edit ' + esc(s.name) + '" title="Edit">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10-10a2.8 2.8 0 0 0-4-4L4 16v4Z"></path><path d="m13.5 6.5 4 4"></path></svg>' +
          '</button>' +
          '<button type="button" class="icon-btn sm danger" data-del="' + esc(s.id) + '" aria-label="Hapus ' + esc(s.name) + '" title="Hapus">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5h6v2M6.5 7l1 12h9l1-12"></path><path d="M10 11v4M14 11v4"></path></svg>' +
          '</button>' +
        '</div>';
      return '<div class="admin-row' + (deleteMode ? ' is-selectable' : '') +
        (checked ? ' is-selected' : '') + '" data-row="' + esc(s.id) + '">' +
        lead +
        '<span class="avatar" style="background:' + avatarColor(s.name) + '">' + esc(initials(s.name)) + '</span>' +
        '<div class="admin-who"><span class="name">' + esc(s.name) + '</span>' +
        '<span class="meta">' + kelasTag(s.kelas) + '</span></div>' +
        actions +
      '</div>';
    }).join('');
    if (!list.length) {
      els.studentAdmin.innerHTML = '<p class="center muted">Tidak ada siswa yang cocok dengan pencarian.</p>';
    }
  }

  function rekapContext() {
    var v = els.monthInput.value;
    var y, m;
    if (/^\d{4}-\d{2}$/.test(v)) {
      y = Number(v.slice(0, 4));
      m = Number(v.slice(5, 7)) - 1;
    } else {
      var d = fromKey(selectedKey);
      y = d.getFullYear();
      m = d.getMonth();
    }
    return { y: y, m: m, dates: schoolDatesInMonth(y, m) };
  }

  function monthlyStats(students, dates) {
    var h = 0, i = 0, g = 0;
    students.forEach(function (s) {
      dates.forEach(function (k) {
        var rec = state.attendance[k] || {};
        var st = rec[s.id];
        if (st === 'hadir') h++;
        else if (st === 'izin') i++;
        else if (st === 'ghoib') g++;
      });
    });
    var recorded = h + i + g;
    var possible = students.length * dates.length;
    return {
      h: h, i: i, g: g,
      recorded: recorded,
      possible: possible,
      hadirPct: recorded ? Math.round((h / recorded) * 100) : 0,
      izinPct: recorded ? Math.round((i / recorded) * 100) : 0,
      ghoibPct: recorded ? Math.round((g / recorded) * 100) : 0,
      coveragePct: possible ? Math.round((recorded / possible) * 100) : 0
    };
  }

  function splitPct(parts) {
    var total = 0;
    parts.forEach(function (n) { total += n; });
    if (!total) return null;
    var raw = parts.map(function (n) { return (n / total) * 100; });
    var out = raw.map(Math.floor);
    var rest = 100 - out.reduce(function (a, b) { return a + b; }, 0);
    var order = raw.map(function (v, idx) { return { idx: idx, frac: v - Math.floor(v) }; })
      .sort(function (a, b) { return b.frac - a.frac; });
    for (var i = 0; i < rest; i++) out[order[i % order.length].idx]++;
    return out;
  }

  function renderRekapOverview(ctx, dates) {
    var groups = [
      { value: 'Manajemen', label: 'Manajemen', students: state.students.filter(function (s) { return s.kelas === 'Manajemen'; }) },
      { value: 'Keguruan', label: 'Keguruan', students: state.students.filter(function (s) { return s.kelas === 'Keguruan'; }) },
      { value: 'Semua', label: 'Keseluruhan', students: state.students }
    ];

    els.overviewSub.textContent = BULAN[ctx.m] + ' ' + ctx.y + ' · ' + dates.length +
      ' hari sekolah · persentase dihitung dari absensi yang sudah diisi.';

    els.rekapOverview.innerHTML = groups.map(function (g) {
      var s = monthlyStats(g.students, dates);
      var active = kelasFilter === g.value;
      var hasStudents = g.students.length > 0;
      var hasData = s.recorded > 0;
      var bar = hasData
        ? '<span class="rc-bar">' +
            '<i class="h" style="width:' + ((s.h / s.recorded) * 100).toFixed(2) + '%"></i>' +
            '<i class="i" style="width:' + ((s.i / s.recorded) * 100).toFixed(2) + '%"></i>' +
            '<i class="g" style="width:' + ((s.g / s.recorded) * 100).toFixed(2) + '%"></i>' +
          '</span>'
        : '<span class="rc-bar"></span>';
      var sub = !hasStudents
        ? 'Belum ada siswa'
        : (hasData ? 'dari ' + s.recorded + ' absensi terisi' : 'Belum ada absensi');
      var note;
      if (!hasStudents) note = 'Tambah siswa untuk mulai mengisi absensi.';
      else if (!dates.length) note = 'Tidak ada hari sekolah di bulan ini.';
      else note = s.recorded + ' dari ' + s.possible + ' catatan terisi (' + s.coveragePct + '%)';

      return '<button type="button" class="rekap-class-card' +
        (g.value === 'Semua' ? ' is-overall' : '') +
        (active ? ' is-active' : '') +
        '" data-rekap-kelas="' + esc(g.value) + '" aria-pressed="' + active + '">' +
        '<span class="rc-top"><span class="rc-name">' + esc(g.label) + '</span>' +
          '<span class="rc-count">' + g.students.length + ' siswa</span></span>' +
        '<span class="rc-main"><strong>' + (hasData ? s.hadirPct + '%' : '—') + '</strong><span>Hadir</span></span>' +
        '<span class="rc-sub">' + sub + '</span>' +
        bar +
        '<span class="rc-legend">' +
          '<span class="i"><i class="dot i"></i>Izin <b>' + (hasData ? s.izinPct + '%' : '—') + '</b></span>' +
          '<span class="g"><i class="dot g"></i>Ghoib <b>' + (hasData ? s.ghoibPct + '%' : '—') + '</b></span>' +
        '</span>' +
        '<span class="rc-note">' + note + '</span>' +
      '</button>';
    }).join('');
  }

  function renderRekap() {
    var ctx = rekapContext();
    var dates = ctx.dates;
    var students = visibleStudents();
    renderRekapOverview(ctx, dates);
    els.rekapSub.textContent = BULAN[ctx.m] + ' ' + ctx.y + ' · ' + dates.length + ' hari sekolah · ' + classLabel();

    if (!students.length || !dates.length) {
      var msg;
      if (!students.length) {
        msg = state.students.length
          ? 'Belum ada siswa di kelas ini. Tambahkan lewat tab Data siswa atau pilih kelas lain.'
          : 'Belum ada siswa. Tambahkan lewat tab Data siswa.';
      } else {
        msg = 'Tidak ada hari sekolah di bulan ini.';
      }
      els.rekapTable.innerHTML = '<p class="empty-inline">' + msg + '</p>';
      return;
    }

    var html = '<table class="rekap"><thead><tr>' +
      '<th class="name-col">Nama</th><th>Kelas</th>' +
      '<th class="pct-col h" title="Persentase hadir dari absensi yang sudah diisi">% Hadir</th>' +
      '<th class="pct-col i" title="Persentase izin dari absensi yang sudah diisi">% Izin</th>' +
      '<th class="pct-col g" title="Persentase ghoib dari absensi yang sudah diisi">% Ghoib</th>';

    dates.forEach(function (k) {
      var d = fromKey(k);
      html += '<th class="date-col"><span>' + HARI[d.getDay()].slice(0, 3) + '</span><b>' +
        d.getDate() + '/' + (ctx.m + 1) + '</b></th>';
    });
    html += '<th>H</th><th>I</th><th>G</th></tr></thead><tbody>';

    students.forEach(function (s) {
      var total = { hadir: 0, izin: 0, ghoib: 0 };
      var cells = dates.map(function (k) {
        var rec = state.attendance[k] || {};
        var st = rec[s.id];
        if (STATUS[st]) total[st]++;
        var note = st === 'izin' ? izinNoteFor(k, s.id) : '';
        var title = s.name + ' · ' + fmtShort(fromKey(k)) + ' · ' + (STATUS[st] ? STATUS[st].label : 'Belum diisi') +
          (note ? ' · Alasan: ' + note : '');
        return '<td class="cell-td"><button type="button" class="cell ' + (st || '') + (note ? ' has-note' : '') +
          '" data-date="' + k + '" title="' + esc(title) + '">' + (st ? STATUS[st].short : '·') +
          (note ? '<span class="cell-note-dot" aria-hidden="true"></span>' : '') + '</button></td>';
      }).join('');
      var recorded = total.hadir + total.izin + total.ghoib;
      var pctCells;
      if (!recorded) {
        pctCells = '<td class="tot pct h" title="Belum ada absensi">—</td>' +
          '<td class="tot pct i" title="Belum ada absensi">—</td>' +
          '<td class="tot pct g" title="Belum ada absensi">—</td>';
      } else {
        var pct = splitPct([total.hadir, total.izin, total.ghoib]);
        pctCells =
          '<td class="tot pct h" title="' + esc(total.hadir + ' hadir dari ' + recorded + ' absensi terisi') + '">' + pct[0] + '%</td>' +
          '<td class="tot pct i" title="' + esc(total.izin + ' izin dari ' + recorded + ' absensi terisi') + '">' + pct[1] + '%</td>' +
          '<td class="tot pct g" title="' + esc(total.ghoib + ' ghoib dari ' + recorded + ' absensi terisi') + '">' + pct[2] + '%</td>';
      }
      html += '<tr><td class="name-col">' + esc(s.name) + '</td><td>' + (s.kelas ? esc(s.kelas) : '—') + '</td>' +
        pctCells +
        cells +
        '<td class="tot h">' + total.hadir + '</td>' +
        '<td class="tot i">' + total.izin + '</td>' +
        '<td class="tot g">' + total.ghoib + '</td></tr>';
    });

    html += '</tbody><tfoot><tr><td class="name-col">Terisi</td><td></td><td></td><td></td><td></td>';
    dates.forEach(function (k) {
      var rec = state.attendance[k] || {};
      var n = students.filter(function (s) { return STATUS[rec[s.id]]; }).length;
      html += '<td class="tot">' + n + '</td>';
    });
    html += '<td></td><td></td><td></td></tr></tfoot></table>';

    els.rekapTable.innerHTML = html;
  }

  function showTab(name) {
    if (name !== 'siswa' && deleteMode) setDeleteMode(false);
    activeTab = name;
    document.querySelectorAll('.tab').forEach(function (b) {
      var on = b.dataset.tab === name;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    document.querySelectorAll('.panel').forEach(function (p) {
      p.hidden = p.dataset.panel !== name;
    });
    if (name === 'siswa') renderStudents();
    if (name === 'rekap') renderRekap();
  }

  function renderAll() {
    renderClassChips();
    renderDay();
    renderStudents();
    renderRekap();
  }

  function setKelasFilter(value) {
    if (value !== 'Semua' && CLASSES.indexOf(value) === -1) return;
    kelasFilter = value;
    selectedIds.clear();
    try { localStorage.setItem(FILTER_KEY, value); } catch (e) { /* abaikan */ }
    els.bulkKelas.value = value === 'Semua' ? 'Manajemen' : value;
    renderAll();
  }

  /* ---------------- actions ---------------- */
  function setSelectedDate(key) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return;
    selectedKey = key;
    renderDay();
  }

  function goToDate(key) {
    setSelectedDate(key);
    showTab('absen');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setStatus(id, st) {
    if (!STATUS[st]) return;
    if (!isSchoolDay(fromKey(selectedKey))) {
      toast('Absensi hanya untuk Senin–Rabu.');
      return;
    }
    var rec = state.attendance[selectedKey];
    if (!rec) rec = state.attendance[selectedKey] = {};
    if (rec[id] === st) delete rec[id];
    else rec[id] = st;
    if (rec[id] !== 'izin') clearIzinNote(selectedKey, id);
    touchAttendance(selectedKey, id);
    if (!Object.keys(rec).length) delete state.attendance[selectedKey];

    save();
    renderDay();
    renderRekap();

    var btn = els.studentList.querySelector('[data-id="' + id + '"][data-status="' + st + '"]');
    if (btn) btn.focus({ preventScroll: true });
  }

  function fillKelasOptions(value) {
    var opts = ['<option value="">— Pilih kelas —</option>'];
    CLASSES.forEach(function (c) {
      opts.push('<option value="' + c + '">' + c + '</option>');
    });
    if (value && CLASSES.indexOf(value) === -1) {
      opts.push('<option value="' + esc(value) + '">' + esc(value) + ' (lama)</option>');
    }
    els.fKelas.innerHTML = opts.join('');
    els.fKelas.value = value || '';
  }

  function openStudentDialog(student) {
    editingId = student ? student.id : null;
    els.dialogTitle.textContent = student ? 'Edit siswa' : 'Tambah siswa';
    els.fName.value = student ? student.name : '';
    els.dialogDelete.hidden = !student;
    fillKelasOptions(student ? student.kelas : (kelasFilter === 'Semua' ? 'Manajemen' : kelasFilter));
    els.formError.hidden = true;
    if (!els.studentDialog.open) els.studentDialog.showModal();
    setTimeout(function () { els.fName.focus(); }, 40);
  }

  function removeStudents(ids) {
    var remove = new Set(ids);
    state.students = state.students.filter(function (s) { return !remove.has(s.id); });
    Object.keys(state.attendance).forEach(function (k) {
      var rec = state.attendance[k];
      remove.forEach(function (id) { delete rec[id]; });
      if (!Object.keys(rec).length) delete state.attendance[k];
    });
    if (state.izinNotes) {
      Object.keys(state.izinNotes).forEach(function (k) {
        var notes = state.izinNotes[k];
        remove.forEach(function (id) { delete notes[id]; });
        if (!Object.keys(notes).length) delete state.izinNotes[k];
      });
    }
    remove.forEach(function (id) {
      touchStudent(id);
      Object.keys(state.rev.attendance).forEach(function (k) {
        if (k.slice(k.indexOf('|') + 1) === id) {
          delete state.rev.attendance[k];
          delete state.dirty.attendance[k];
        }
      });
    });
    selectedIds.clear();
    save();
    renderAll();
  }

  function deleteStudent(id) {
    var student = state.students.find(function (s) { return s.id === id; });
    if (!student) return;
    if (!confirm('Hapus ' + student.name + '? Semua catatan absensinya juga akan dihapus.')) return;
    removeStudents([id]);
    toast('Siswa dihapus.');
  }

  function setDeleteMode(on) {
    deleteMode = Boolean(on);
    selectedIds.clear();
    els.deleteModeBtn.hidden = deleteMode;
    els.deleteBar.hidden = !deleteMode;
    renderStudents();
  }

  function toggleSelect(id) {
    if (!deleteMode || !id) return;
    if (selectedIds.has(id)) selectedIds.delete(id);
    else selectedIds.add(id);
    renderStudents();
  }

  function toggleSelectAll() {
    var list = studentQueryList();
    var all = list.length > 0 && list.every(function (s) { return selectedIds.has(s.id); });
    list.forEach(function (s) {
      if (all) selectedIds.delete(s.id);
      else selectedIds.add(s.id);
    });
    renderStudents();
  }

  function deleteSelected() {
    var ids = Array.from(selectedIds);
    if (!ids.length) return;
    if (!confirm('Hapus ' + ids.length + ' siswa terpilih? Semua catatan absensinya juga akan dihapus.')) return;
    removeStudents(ids);
    setDeleteMode(false);
    toast(ids.length + ' siswa dihapus.');
  }

  function addBulk() {
    var lines = els.bulkInput.value.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    if (!lines.length) {
      toast('Tuliskan nama siswa dulu.');
      return;
    }
    var defaultKelas = normalizeKelas(els.bulkKelas.value) || 'Manajemen';
    var added = 0;
    lines.slice(0, 300).forEach(function (line) {
      var parts = line.split(/\s*[,\t;]\s*/);
      var name = (parts.shift() || '').trim().slice(0, 60);
      if (!name) return;
      var kelas = parts.length ? normalizeKelas(parts.join(', ')) : defaultKelas;
      var id = uid();
      state.students.push({ id: id, name: name, kelas: (kelas || defaultKelas).slice(0, 30) });
      touchStudent(id);
      added++;
    });
    if (!added) {
      toast('Tidak ada nama yang bisa ditambahkan.');
      return;
    }
    els.bulkInput.value = '';
    els.bulkBox.open = false;
    save();
    renderAll();
    toast(added + ' siswa ditambahkan.');
  }

  function download(filename, content, mime) {
    var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    return /[";\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCsv(rows) {
    return '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(';'); }).join('\r\n');
  }

  function kelasSlug() {
    return kelasFilter === 'Semua' ? 'semua-kelas' : kelasFilter.toLowerCase().replace(/\s+/g, '-');
  }

  function exportDayCsv() {
    var rec = state.attendance[selectedKey] || {};
    var rows = [['No', 'Nama', 'Kelas', 'Status', 'Alasan Izin']];
    visibleStudents().forEach(function (s, i) {
      var st = rec[s.id];
      rows.push([
        i + 1, s.name, s.kelas || '', STATUS[st] ? STATUS[st].label : 'Belum diisi',
        st === 'izin' ? izinNoteFor(selectedKey, s.id) : ''
      ]);
    });
    download('absen-' + selectedKey + '-' + kelasSlug() + '.csv', toCsv(rows), 'text/csv;charset=utf-8');
    toast('CSV absensi diunduh.');
  }

  function exportMonthCsv() {
    if (!visibleStudents().length) {
      toast('Belum ada siswa di kelas ini.');
      return;
    }
    var ctx = rekapContext();
    var students = visibleStudents();
    var header = ['Nama', 'Kelas'];
    ctx.dates.forEach(function (k) {
      var d = fromKey(k);
      header.push(HARI[d.getDay()].slice(0, 3) + ' ' + d.getDate() + '/' + (ctx.m + 1) + '/' + ctx.y);
    });
    header.push('Hadir', 'Izin', 'Ghoib', 'Hadir %', 'Izin %', 'Ghoib %');

    var rows = [header];
    students.forEach(function (s) {
      var total = { hadir: 0, izin: 0, ghoib: 0 };
      var row = [s.name, s.kelas || ''];
      ctx.dates.forEach(function (k) {
        var rec = state.attendance[k] || {};
        var st = rec[s.id];
        if (STATUS[st]) total[st]++;
        row.push(STATUS[st] ? STATUS[st].short : '');
      });
      var pct = splitPct([total.hadir, total.izin, total.ghoib]);
      row.push(total.hadir, total.izin, total.ghoib);
      row.push(pct ? pct[0] : '', pct ? pct[1] : '', pct ? pct[2] : '');
      rows.push(row);
    });

    download('rekap-absen-' + ctx.y + '-' + pad(ctx.m + 1) + '-' + kelasSlug() + '.csv', toCsv(rows), 'text/csv;charset=utf-8');
    toast('Rekap CSV diunduh.');
  }

  /* ---------------- share card ---------------- */
  var SHARE_STATUS = {
    hadir: { label: 'Hadir', bg: '#e6f7f0', fg: '#06805a' },
    izin: { label: 'Izin', bg: '#fdf4de', fg: '#a06a06' },
    ghoib: { label: 'Ghoib', bg: '#fdecec', fg: '#bf363d' }
  };

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function fitText(ctx, text, maxWidth) {
    text = String(text == null ? '' : text);
    if (ctx.measureText(text).width <= maxWidth) return text;
    var t = text;
    while (t.length > 1 && ctx.measureText(t + '…').width > maxWidth) t = t.slice(0, -1);
    return t + '…';
  }

  function drawShareCard() {
    var W = 1080;
    var PX = 64;
    var ROW = 48;
    var ROWS_TOP = 360;
    var d = fromKey(selectedKey);
    var rec = state.attendance[selectedKey] || {};
    var c = summaryCounts(selectedKey);
    var students = visibleStudents();
    var footY = students.length ? ROWS_TOP + students.length * ROW + 34 : 404;
    var H = footY + 62;

    var cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    var x = cv.getContext('2d');
    x.textBaseline = 'alphabetic';
    x.fillStyle = '#ffffff';
    x.fillRect(0, 0, W, H);

    var logoX = PX;
    var logoY = 56;
    var logoS = 62;
    var grad = x.createLinearGradient(logoX, logoY, logoX + logoS, logoY + logoS);
    grad.addColorStop(0, '#a78bfa');
    grad.addColorStop(1, '#6d28d9');
    x.fillStyle = grad;
    roundRect(x, logoX, logoY, logoS, logoS, 16);
    x.fill();
    x.strokeStyle = '#ffffff';
    x.lineWidth = 5;
    x.lineCap = 'round';
    x.lineJoin = 'round';
    x.beginPath();
    x.moveTo(logoX + 17, logoY + 33);
    x.lineTo(logoX + 27, logoY + 43);
    x.lineTo(logoX + 45, logoY + 22);
    x.stroke();

    x.textAlign = 'left';
    x.fillStyle = '#211a2e';
    x.font = '700 36px "Segoe UI", Arial, sans-serif';
    x.fillText(fitText(x, state.school || 'Sekolah', W - PX * 2 - 90 - 320), PX + 80, 84);
    x.fillStyle = '#7c748b';
    x.font = '500 19px "Segoe UI", Arial, sans-serif';
    x.fillText('Rekap absensi sekolah · ' + classLabel(), PX + 80, 116);

    x.textAlign = 'right';
    x.fillStyle = '#211a2e';
    x.font = '700 22px "Segoe UI", Arial, sans-serif';
    x.fillText(fmtLong(d), W - PX, 84);
    x.fillStyle = '#7c748b';
    x.font = '500 17px "Segoe UI", Arial, sans-serif';
    x.fillText('Daftar kehadiran siswa', W - PX, 116);

    x.strokeStyle = '#eeeaf7';
    x.lineWidth = 1;
    x.beginPath();
    x.moveTo(PX, 150.5);
    x.lineTo(W - PX, 150.5);
    x.stroke();

    var stats = [
      ['HADIR', c.hadir, '#e6f7f0', '#0b8f63'],
      ['IZIN', c.izin, '#fdf4de', '#b97a08'],
      ['GHOIB', c.ghoib, '#fdecec', '#cf3f46'],
      ['BELUM', c.belum, '#f3effa', '#7c748b']
    ];
    var gap = 16;
    var boxW = (W - PX * 2 - gap * 3) / 4;
    var boxTop = 186;
    var boxH = 104;
    stats.forEach(function (s, i) {
      var bx = PX + i * (boxW + gap);
      x.fillStyle = s[2];
      roundRect(x, bx, boxTop, boxW, boxH, 18);
      x.fill();
      x.fillStyle = s[3];
      x.textAlign = 'left';
      x.font = '700 15px "Segoe UI", Arial, sans-serif';
      x.fillText(s[0], bx + 22, boxTop + 34);
      x.font = '800 42px "Segoe UI", Arial, sans-serif';
      x.fillText(String(s[1]), bx + 22, boxTop + 80);
    });

    x.textAlign = 'left';
    x.fillStyle = '#211a2e';
    x.font = '700 24px "Segoe UI", Arial, sans-serif';
    x.fillText('Daftar siswa', PX, 338);
    x.textAlign = 'right';
    x.fillStyle = '#7c748b';
    x.font = '500 18px "Segoe UI", Arial, sans-serif';
    x.fillText(students.length + ' siswa', W - PX, 338);

    if (!students.length) {
      x.textAlign = 'center';
      x.fillStyle = '#7c748b';
      x.font = '500 20px "Segoe UI", Arial, sans-serif';
      x.fillText('Belum ada data siswa.', W / 2, 404);
    }

    students.forEach(function (s, i) {
      var y0 = ROWS_TOP + i * ROW;
      var st = rec[s.id];

      x.textBaseline = 'alphabetic';
      x.textAlign = 'left';
      x.fillStyle = '#b7afc6';
      x.font = '600 16px "Segoe UI", Arial, sans-serif';
      x.fillText(String(i + 1).padStart(2, '0'), PX + 2, y0 + 31);

      x.fillStyle = '#211a2e';
      x.font = '600 22px "Segoe UI", Arial, sans-serif';
      x.fillText(fitText(x, s.name, 520), PX + 46, y0 + 31);

      if (s.kelas) {
        x.textAlign = 'right';
        x.fillStyle = '#8a8198';
        x.font = '500 18px "Segoe UI", Arial, sans-serif';
        x.fillText(fitText(x, s.kelas, 130), W - PX - 152, y0 + 31);
      }

      var meta = SHARE_STATUS[st] || { label: 'Belum', bg: '#f3effa', fg: '#7c748b' };
      var pw = 124;
      var ph = 32;
      var bx = W - PX - pw;
      var by = y0 + 8;
      x.fillStyle = meta.bg;
      roundRect(x, bx, by, pw, ph, 16);
      x.fill();
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillStyle = meta.fg;
      x.font = '700 17px "Segoe UI", Arial, sans-serif';
      x.fillText(meta.label, bx + pw / 2, by + ph / 2 + 1);

      if (i < students.length - 1) {
        x.strokeStyle = '#f3effa';
        x.lineWidth = 1;
        x.beginPath();
        x.moveTo(PX, y0 + ROW + 0.5);
        x.lineTo(W - PX, y0 + ROW + 0.5);
        x.stroke();
      }
    });

    x.strokeStyle = '#e9e4f2';
    x.lineWidth = 1;
    x.beginPath();
    x.moveTo(PX, footY + 0.5);
    x.lineTo(W - PX, footY + 0.5);
    x.stroke();

    x.textBaseline = 'alphabetic';
    x.textAlign = 'left';
    x.fillStyle = '#8a8198';
    x.font = '500 15px "Segoe UI", Arial, sans-serif';
    var stamp = new Date().toLocaleString('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    x.fillText('Dibuat ' + stamp, PX, footY + 30);
    x.textAlign = 'right';
    x.fillText('Total ' + students.length + ' siswa', W - PX, footY + 30);

    return cv;
  }

  function buildShareText() {
    var c = summaryCounts(selectedKey);
    var rec = state.attendance[selectedKey] || {};
    var students = visibleStudents();
    var showKelas = kelasFilter === 'Semua';
    var groups = { hadir: [], izin: [], ghoib: [], belum: [] };

    students.forEach(function (s) {
      var st = rec[s.id];
      groups[STATUS[st] ? st : 'belum'].push(s.name + (showKelas && s.kelas ? ' (' + s.kelas + ')' : ''));
    });

    var lines = [state.school, fmtLong(fromKey(selectedKey)), 'Kelas: ' + (kelasFilter === 'Semua' ? 'Semua' : kelasFilter), ''];
    lines.push('Hadir: ' + c.hadir);
    lines.push('Izin: ' + c.izin);
    lines.push('Ghoib: ' + c.ghoib);
    if (c.belum) lines.push('Belum diisi: ' + c.belum);

    [['hadir', 'Hadir'], ['izin', 'Izin'], ['ghoib', 'Ghoib'], ['belum', 'Belum diisi']].forEach(function (g) {
      if (!groups[g[0]].length) return;
      lines.push('', g[1] + ' (' + groups[g[0]].length + '):', groups[g[0]].join(', '));
    });

    return lines.join('\n');
  }

  function getShareBlob() {
    if (shareState.blob) return Promise.resolve(shareState.blob);
    return new Promise(function (resolve) {
      if (!shareState.canvas) {
        resolve(null);
        return;
      }
      shareState.canvas.toBlob(function (blob) {
        shareState.blob = blob;
        resolve(blob);
      }, 'image/png');
    });
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    toast(ok ? 'Teks absensi disalin.' : 'Gagal menyalin teks.');
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { toast('Teks absensi disalin.'); },
        function () { fallbackCopy(text); }
      );
    } else {
      fallbackCopy(text);
    }
  }

  function downloadShareImage() {
    getShareBlob().then(function (blob) {
      if (!blob) {
        toast('Gagal membuat gambar.');
        return;
      }
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = shareState.filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      toast('Gambar absensi diunduh.');
    });
  }

  function copyShareImage() {
    getShareBlob().then(function (blob) {
      if (!blob) {
        toast('Gagal membuat gambar.');
        return;
      }
      if (!navigator.clipboard || !navigator.clipboard.write || typeof ClipboardItem === 'undefined') {
        toast('Perangkat ini tidak mendukung salin gambar. Gunakan Unduh gambar.');
        return;
      }
      navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(
        function () { toast('Gambar disalin. Tempel di WhatsApp atau chat.'); },
        function () { toast('Gagal menyalin gambar. Gunakan Unduh gambar.'); }
      );
    });
  }

  function nativeShare() {
    getShareBlob().then(function (blob) {
      var text = shareState.text;
      if (!navigator.share) {
        copyText(text);
        return;
      }
      var data = { title: 'Absensi ' + state.school, text: text };
      if (blob && typeof File !== 'undefined' && navigator.canShare) {
        try {
          var file = new File([blob], shareState.filename, { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) data.files = [file];
        } catch (e) { /* pakai teks saja */ }
      }
      navigator.share(data).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(text);
      });
    });
  }

  function openShare() {
    var students = visibleStudents();
    if (!students.length) {
      toast('Belum ada siswa di kelas ini.');
      return;
    }
    var canvas = drawShareCard();
    shareState.canvas = canvas;
    shareState.blob = null;
    shareState.text = buildShareText();
    shareState.filename = 'absensi-' + selectedKey + '-' + kelasSlug() + '.png';

    canvas.className = 'share-canvas';
    els.sharePreview.innerHTML = '';
    els.sharePreview.appendChild(canvas);
    els.shareSub.textContent = fmtLong(fromKey(selectedKey)) + ' · ' + classLabel();

    var canCopyImg = typeof ClipboardItem !== 'undefined' && !!(navigator.clipboard && navigator.clipboard.write);
    els.shareCopyImg.hidden = !canCopyImg;

    if (navigator.share) {
      els.shareNative.hidden = false;
      els.shareNative.classList.add('btn-primary');
      els.shareDownload.classList.remove('btn-primary');
    } else {
      els.shareNative.hidden = true;
      els.shareDownload.classList.add('btn-primary');
    }

    if (!els.shareDialog.open) els.shareDialog.showModal();
  }

  function printDay() {
    var d = fromKey(selectedKey);
    var rec = state.attendance[selectedKey] || {};
    var c = summaryCounts(selectedKey);
    var students = visibleStudents();
    var rows = students.map(function (s, i) {
      var st = rec[s.id];
      var note = st === 'izin' ? izinNoteFor(selectedKey, s.id) : '';
      return '<tr><td class="c">' + (i + 1) + '</td><td>' + esc(s.name) + '</td><td>' +
        (s.kelas ? esc(s.kelas) : '-') + '</td><td class="c st-' + (st || 'none') + '">' +
        (STATUS[st] ? STATUS[st].label : 'Belum diisi') + '</td><td class="ket">' + esc(note) + '</td></tr>';
    }).join('');

    els.printArea.innerHTML =
      '<div class="print-head"><h1>' + esc(state.school) + '</h1>' +
      '<p>Daftar Absensi Siswa · ' + esc(classLabel()) + '</p><p class="print-date">' + fmtLong(d) + '</p></div>' +
      '<table class="print-table"><thead><tr><th class="c">No</th><th>Nama</th><th>Kelas</th>' +
      '<th class="c">Status</th><th>Keterangan</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="print-sum">Hadir: ' + c.hadir + ' &nbsp;·&nbsp; Izin: ' + c.izin +
      ' &nbsp;·&nbsp; Ghoib: ' + c.ghoib + ' &nbsp;·&nbsp; Belum diisi: ' + c.belum + '</p>' +
      '<div class="print-sign"><div>Mengetahui,<br>Kepala Sekolah<div class="line"></div></div>' +
      '<div>Guru / Wali Kelas<div class="line"></div></div></div>';

    window.print();
  }

  /* ---------------- events ---------------- */
  function bind() {
    els.schoolName.addEventListener('input', function () {
      if (els.schoolName.value !== state.school) {
        state.school = els.schoolName.value;
        touchSchool();
        save();
      }
    });
    els.schoolName.addEventListener('blur', function () {
      if (!els.schoolName.value.trim()) {
        els.schoolName.value = DEFAULT_SCHOOL;
        if (state.school !== DEFAULT_SCHOOL) {
          state.school = DEFAULT_SCHOOL;
          touchSchool();
          save();
        }
      }
    });

    if (els.syncBtn) els.syncBtn.addEventListener('click', openSyncDialog);
    if (els.syncStatus) els.syncStatus.addEventListener('click', openSyncDialog);
    if (els.syncTest) {
      els.syncTest.addEventListener('click', function () {
        var url = normSyncUrl(els.syncUrl.value);
        if (!/^https?:\/\/script\.google\.com\//.test(url)) {
          setDialogSyncStatus('Isi URL Web App dulu sebelum tes koneksi.', true);
          els.syncUrl.focus();
          return;
        }
        var token = els.syncToken.value.trim();
        window.open(url + (url.indexOf('?') === -1 ? '?' : '&') + 'action=ping&token=' + encodeURIComponent(token), '_blank', 'noopener');
      });
    }
    if (els.syncForm) {
      els.syncForm.addEventListener('submit', function (e) {
        e.preventDefault();
        submitSyncForm();
      });
    }
    [els.syncUrl, els.syncToken].forEach(function (input) {
      if (!input) return;
      input.addEventListener('input', function () {
        if (!els.syncModeBox) return;
        var changed = normSyncUrl(els.syncUrl.value) !== syncCfg.url ||
          els.syncToken.value.trim() !== syncCfg.token;
        els.syncModeBox.hidden = syncEnabled() && !changed;
      });
    });
    if (els.syncResetUrl) {
      els.syncResetUrl.addEventListener('click', function () {
        els.syncUrl.value = DEFAULT_SYNC_URL;
        setDialogSyncStatus('URL bawaan dipakai. Klik "Simpan & sinkronkan".');
      });
    }
    if (els.syncNowBtn) {
      els.syncNowBtn.addEventListener('click', function () {
        if (!syncEnabled()) {
          setDialogSyncStatus('Isi URL dan simpan dulu.', true);
          els.syncUrl.focus();
          return;
        }
        syncNow().then(function (ok) {
          if (ok) toast('Sinkronisasi selesai.');
        });
      });
    }
    if (els.syncClose) {
      els.syncClose.addEventListener('click', function () { els.syncDialog.close(); });
    }
    if (els.syncDisconnect) {
      els.syncDisconnect.addEventListener('click', function () {
        if (!confirm('Putuskan sinkronisasi cloud di perangkat ini? Data lokal tetap ada.')) return;
        disconnectSync();
        els.syncUrl.value = DEFAULT_SYNC_URL;
        els.syncToken.value = '';
        els.syncModeBox.hidden = false;
        els.syncSave.textContent = 'Simpan & sinkronkan';
        els.syncDisconnect.hidden = true;
        setDialogSyncStatus('Sinkronisasi cloud diputuskan di perangkat ini.');
      });
    }
    window.addEventListener('online', function () { if (syncEnabled()) syncNow(); });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && syncEnabled()) syncNow();
    });

    document.querySelectorAll('.tab').forEach(function (btn) {
      btn.addEventListener('click', function () { showTab(btn.dataset.tab); });
    });

    els.classChips.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-kelas]');
      if (chip) setKelasFilter(chip.dataset.kelas);
    });

    els.rekapOverview.addEventListener('click', function (e) {
      var card = e.target.closest('[data-rekap-kelas]');
      if (card) setKelasFilter(card.dataset.rekapKelas);
    });

    els.prevDay.addEventListener('click', function () {
      setSelectedDate(toKey(shiftSchoolDay(fromKey(selectedKey), -1)));
    });
    els.nextDay.addEventListener('click', function () {
      setSelectedDate(toKey(shiftSchoolDay(fromKey(selectedKey), 1)));
    });
    els.todayBtn.addEventListener('click', function () {
      var now = new Date();
      var todayKey = toKey(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
      setSelectedDate(initialDate());
      if (todayKey !== selectedKey) {
        toast('Hari ini bukan hari sekolah — menampilkan hari sekolah terakhir.');
      }
    });
    els.dateInput.addEventListener('change', function () {
      if (els.dateInput.value) setSelectedDate(els.dateInput.value);
      else els.dateInput.value = selectedKey;
    });
    els.weekChips.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-date]');
      if (chip) setSelectedDate(chip.dataset.date);
    });
    els.snapBtn.addEventListener('click', function () {
      setSelectedDate(toKey(nearestSchoolDay(fromKey(selectedKey))));
    });

    els.studentList.addEventListener('click', function (e) {
      var edit = e.target.closest('[data-edit]');
      if (edit) {
        var student = state.students.find(function (s) { return s.id === edit.dataset.edit; });
        if (student) openStudentDialog(student);
        return;
      }
      var btn = e.target.closest('[data-status]');
      if (btn) setStatus(btn.dataset.id, btn.dataset.status);
    });

    function saveNoteInput(input) {
      if (!input || !input.dataset.izinNote) return;
      clearTimeout(noteTimer);
      setIzinNote(selectedKey, input.dataset.izinNote, input.value);
      save();
    }
    els.studentList.addEventListener('input', function (e) {
      var input = e.target.closest('[data-izin-note]');
      if (!input) return;
      clearTimeout(noteTimer);
      noteTimer = setTimeout(function () { saveNoteInput(input); }, 350);
    });
    els.studentList.addEventListener('change', function (e) {
      var input = e.target.closest('[data-izin-note]');
      if (input) saveNoteInput(input);
    });
    els.studentList.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.closest('[data-izin-note]')) {
        e.preventDefault();
        e.target.blur();
      }
    });

    els.markAll.addEventListener('click', function () {
      var students = visibleStudents();
      if (!students.length) return;
      var rec = state.attendance[selectedKey] || {};
      var overwrite = students.some(function (s) {
        return rec[s.id] && rec[s.id] !== 'hadir';
      });
      var label = kelasFilter === 'Semua' ? 'semua siswa' : 'semua siswa kelas ' + kelasFilter;
      if (overwrite && !confirm('Tandai ' + label + ' hadir? Status izin/ghoib yang sudah diisi akan ditimpa.')) return;

      var visibleIds = new Set(students.map(function (s) { return s.id; }));
      var next = {};
      Object.keys(rec).forEach(function (id) {
        if (!visibleIds.has(id)) next[id] = rec[id];
      });
      students.forEach(function (s) {
        if (rec[s.id] !== 'hadir') touchAttendance(selectedKey, s.id);
        next[s.id] = 'hadir';
      });
      state.attendance[selectedKey] = next;
      clearIzinNotes(selectedKey, students.map(function (s) { return s.id; }));

      save();
      renderDay();
      renderRekap();
      toast(students.length + ' siswa ditandai hadir.');
    });

    els.clearDay.addEventListener('click', function () {
      var students = visibleStudents();
      var rec = state.attendance[selectedKey] || {};
      var filled = students.filter(function (s) { return STATUS[rec[s.id]]; }).length;
      if (!filled) return;
      var label = kelasFilter === 'Semua' ? 'semua kelas' : 'kelas ' + kelasFilter;
      if (!confirm('Kosongkan status absensi ' + label + ' pada tanggal ini?')) return;

      students.forEach(function (s) {
        var had = rec[s.id] || izinNoteFor(selectedKey, s.id);
        delete rec[s.id];
        if (had) touchAttendance(selectedKey, s.id);
      });
      if (!Object.keys(rec).length) delete state.attendance[selectedKey];
      clearIzinNotes(selectedKey, students.map(function (s) { return s.id; }));
      save();
      renderDay();
      renderRekap();
      toast('Absensi tanggal ini dikosongkan.');
    });

    els.printBtn.addEventListener('click', printDay);
    els.csvDay.addEventListener('click', exportDayCsv);

    els.shareBtn.addEventListener('click', openShare);
    els.shareClose.addEventListener('click', function () { els.shareDialog.close(); });
    els.shareCopyText.addEventListener('click', function () { copyText(shareState.text); });
    els.shareCopyImg.addEventListener('click', copyShareImage);
    els.shareDownload.addEventListener('click', downloadShareImage);
    els.shareNative.addEventListener('click', nativeShare);

    [els.emptyAddBtn, els.emptyAddBtn2, els.addStudent].forEach(function (btn) {
      btn.addEventListener('click', function () { openStudentDialog(null); });
    });

    els.importExcel.addEventListener('click', function () { els.excelFile.click(); });
    els.excelFile.addEventListener('change', function () {
      var file = els.excelFile.files && els.excelFile.files[0];
      if (!file) return;
      readXlsxStudents(file).then(function (entries) {
        var added = addStudentsFromList(entries);
        if (!entries.length) toast('File Excel tidak berisi daftar nama yang dikenali.');
        else if (added) toast(added + ' siswa dari Excel ditambahkan.');
        else toast('Semua siswa di file Excel sudah ada.');
      }).catch(function (err) {
        console.error(err);
        toast('Gagal membaca Excel. Pakai file .xlsx dengan Chrome/Edge terbaru.');
      }).finally(function () {
        els.excelFile.value = '';
      });
    });
    els.seedListBtn.addEventListener('click', function () {
      var added = mergeSeedStudents();
      if (added) {
        renderAll();
        toast(added + ' siswa dari daftar bawaan ditambahkan.');
      } else {
        toast('Semua siswa dari daftar bawaan sudah ada.');
      }
    });

    els.studentSearch.addEventListener('input', function () {
      if (deleteMode) selectedIds.clear();
      renderStudents();
    });

    els.deleteModeBtn.addEventListener('click', function () { setDeleteMode(true); });
    els.cancelDeleteBtn.addEventListener('click', function () { setDeleteMode(false); });
    els.selectAllBtn.addEventListener('click', toggleSelectAll);
    els.deleteSelectedBtn.addEventListener('click', deleteSelected);

    els.studentAdmin.addEventListener('click', function (e) {
      if (deleteMode) {
        var row = e.target.closest('.admin-row');
        if (row && !e.target.closest('input')) toggleSelect(row.dataset.row);
        return;
      }
      var edit = e.target.closest('[data-edit]');
      if (edit) {
        var student = state.students.find(function (s) { return s.id === edit.dataset.edit; });
        if (student) openStudentDialog(student);
        return;
      }
      var del = e.target.closest('[data-del]');
      if (del) deleteStudent(del.dataset.del);
    });

    els.studentAdmin.addEventListener('change', function (e) {
      var cb = e.target.closest('[data-check]');
      if (cb) toggleSelect(cb.dataset.check);
    });

    els.bulkAdd.addEventListener('click', addBulk);

    els.monthInput.addEventListener('change', renderRekap);
    els.csvMonth.addEventListener('click', exportMonthCsv);

    els.rekapTable.addEventListener('click', function (e) {
      var cell = e.target.closest('[data-date]');
      if (cell) goToDate(cell.dataset.date);
    });

    els.studentForm.addEventListener('submit', function (e) {
      e.preventDefault();
      els.formError.hidden = true;
      var name = els.fName.value.trim().replace(/\s+/g, ' ');
      var kelas = normalizeKelas(els.fKelas.value);
      if (!name) {
        els.formError.textContent = 'Nama siswa wajib diisi.';
        els.formError.hidden = false;
        els.fName.focus();
        return;
      }
      if (!kelas) {
        els.formError.textContent = 'Pilih kelas Manajemen atau Keguruan.';
        els.formError.hidden = false;
        els.fKelas.focus();
        return;
      }
      var isEdit = Boolean(editingId);
      var movedTo = '';
      if (isEdit) {
        var student = state.students.find(function (s) { return s.id === editingId; });
        if (student) {
          if (student.kelas !== kelas) movedTo = kelas;
          student.name = name.slice(0, 60);
          student.kelas = kelas.slice(0, 30);
          touchStudent(student.id);
        }
      } else {
        var newId = uid();
        state.students.push({ id: newId, name: name.slice(0, 60), kelas: kelas.slice(0, 30) });
        touchStudent(newId);
      }
      save();
      els.studentDialog.close();
      els.formError.hidden = true;
      editingId = null;
      renderAll();
      toast(movedTo ? 'Siswa dipindah ke kelas ' + movedTo + '.' : (isEdit ? 'Perubahan disimpan.' : 'Siswa ditambahkan.'));
    });
    els.cancelDialog.addEventListener('click', function () { els.studentDialog.close(); });
    els.dialogDelete.addEventListener('click', function () {
      if (!editingId) return;
      var student = state.students.find(function (s) { return s.id === editingId; });
      if (!student) return;
      if (!confirm('Hapus ' + student.name + '? Semua catatan absensinya juga akan dihapus.')) return;
      var id = editingId;
      els.studentDialog.close();
      removeStudents([id]);
      toast('Siswa dihapus.');
    });
    els.studentDialog.addEventListener('close', function () {
      editingId = null;
      els.formError.hidden = true;
    });

    els.backupBtn.addEventListener('click', function () {
      var payload = {
        version: 2,
        exportedAt: new Date().toISOString(),
        school: state.school,
        students: state.students,
        attendance: state.attendance,
        izinNotes: state.izinNotes || {}
      };
      download('cadangan-absen-' + toKey(new Date()) + '.json', JSON.stringify(payload, null, 2), 'application/json');
      toast('Cadangan data diunduh.');
    });

    els.restoreBtn.addEventListener('click', function () { els.restoreFile.click(); });
    els.restoreFile.addEventListener('change', function () {
      var file = els.restoreFile.files && els.restoreFile.files[0];
      if (!file) return;
      file.text().then(function (text) {
        var data = JSON.parse(text);
        if (!data || !Array.isArray(data.students)) throw new Error('format');
        var restored = sanitize(data);
        var restoreMsg = 'Pulihkan ' + restored.students.length + ' siswa dari cadangan? Data saat ini akan diganti.';
        if (syncEnabled()) restoreMsg += ' Data di Google Sheets juga akan ditimpa dengan isi cadangan.';
        if (!confirm(restoreMsg)) {
          return;
        }
        state = restored;
        lastStamp = maxRev(state.rev);
        markAllDirty();
        selectedIds.clear();
        deleteMode = false;
        els.schoolName.value = state.school;
        els.studentSearch.value = '';
        save();
        renderAll();
        toast('Data berhasil dipulihkan.');
      }).catch(function () {
        alert('File cadangan tidak dikenali. Pastikan file JSON dari tombol "Cadangkan data".');
      }).finally(function () {
        els.restoreFile.value = '';
      });
    });

    els.wipeBtn.addEventListener('click', function () {
      var cloud = syncEnabled();
      var msg = cloud
        ? 'Hapus semua siswa dan seluruh catatan absensi di perangkat ini DAN di Google Sheets? Tindakan ini tidak bisa dibatalkan.'
        : 'Hapus semua siswa dan seluruh catatan absensi? Tindakan ini tidak bisa dibatalkan.';
      if (!confirm(msg)) return;
      var school = state.school;
      var schoolRev = (state.rev && state.rev.school) || 0;
      state = {
        school: school,
        students: [],
        attendance: {},
        izinNotes: {},
        rev: { school: schoolRev, students: {}, attendance: {} },
        dirty: { school: false, students: {}, attendance: {} }
      };
      selectedIds.clear();
      deleteMode = false;
      save();
      renderAll();
      toast('Semua data dihapus.');
      if (cloud) {
        wipeCloud().then(function () {
          toast('Data cloud juga sudah dihapus.');
        });
      }
    });
  }

  /* ---------------- init ---------------- */
  var seeded = applySeedOnce();
  var loggedIn = checkLogin();
  var adminName = '';
  if (loggedIn) {
    adminName = localStorage.getItem('admin_name') || '';
  }
  showLoginDialog();
  els.schoolName.value = state.school;
  els.dateInput.value = selectedKey;
  els.monthInput.value = selectedKey.slice(0, 7);
  els.bulkKelas.value = kelasFilter === 'Semua' ? 'Manajemen' : kelasFilter;
  bind();
  renderAll();
  renderSyncStatus();
  if (syncEnabled()) {
    setTimeout(function () { syncNow(); }, 400);
  }
  if (seeded) toast(seeded + ' siswa dari daftar Excel ditambahkan.');
  if (loggedIn) toast('Login sebagai admin: ' + adminName + ' - Anda dapat mengedit catatan absensi.');
})();
