/* =====================================================================
   1. SETTINGS
   ===================================================================== */

var OPEN_TIME = 13 * 60;      // 1:00 PM
var CLOSE_TIME = 21 * 60;     // 9:00 PM
var CLEANING_GAP = 30;        // minutes of cleaning after each session
var ARRIVE_EARLY = 15;        // customers arrive 15 minutes early
var SLOT_STEP = 30;           // a session can start every 30 minutes

var PAGES = ['home', 'about', 'services', 'gallery', 'visit', 'book'];   // the customer pages, in order

var DB_KEY = 'spa_database_v2';             // where the database is saved in the browser
var LOGIN_KEY = 'spa_logged_in_user_id';    // who is logged in (admin page)
var CUSTOMER_KEY = 'spa_customer_id';       // which customer is logged in (website)
var LANG_KEY = 'spa_language';              // 'en' or 'fil' (remembered in the browser)

// Extra text for each service (the ERD does not store these, so we keep them here)
var SERVICE_FEATURES = {
  SR: ['Private single treatment room', 'Dedicated therapist', 'Good for 1 person'],
  CS: ['Complimentary herbal tea', 'Private room access for two', 'Good for 2 persons'],
  FL: ['Good for up to 4 persons (max 6)', '+₱750 per extra person (5th–6th)', 'Private lounge experience']
};

// Small extra styles for the admin fixes (so you only need to replace script.js)
(function addAdminFixStyles() {
  var style = document.createElement('style');
  style.textContent =
    '.chip-x button{padding:2px 9px;font-size:1.5rem;font-weight:700;cursor:pointer}' +
    '.chip-x button:hover{background:rgba(162,66,56,.15);border-radius:50%}' +
    '.status-select{min-width:150px}';
  document.head.appendChild(style);
})();

/* =====================================================================
   2. LANGUAGE (English / Filipino)
   ---------------------------------------------------------------------
   - Text written directly in index.html has data-i18n="key".
     The English stays in the HTML; the Filipino version is in FIL below.
   - Text made by this script uses L('English', 'Filipino').
   ===================================================================== */

var lang = localStorage.getItem(LANG_KEY) === 'fil' ? 'fil' : 'en';

// Pick the English or Filipino text depending on the chosen language
function L(english, filipino) {
  return (lang === 'fil') ? filipino : english;
}

// Filipino texts for everything inside index.html (key -> text)
var FIL = {
  nav_home: 'Tahanan', nav_about: 'Tungkol', nav_services: 'Serbisyo', nav_gallery: 'Galeriya', nav_visit: 'Bisitahin', nav_book: 'Mag-book Na',

  h_eyebrow: 'Holistic na wellness · Mula 2021',
  h_title: 'Pahinga, <em>muling idinisenyo</em> para sa katawan at isip.',
  h_p: 'Isang payapang santuwaryo ng premium na masahe, therapeutic na paggamot at pribadong lounge — idinisenyo upang tunawin ang stress at ganap kang ibalik sa sigla.',
  h_cta1: 'Mag-book ng Appointment', h_cta2: 'Tingnan ang Serbisyo',
  h_chip1: 'Bukas araw-araw <b>1:00 PM – 9:00 PM</b>', h_chip2: '<b>7</b> pribadong silid', h_chip3: 'Mula <b>₱800</b> / oras',
  h_open: 'Bukas · Lun – Linggo', h_tag: '◆ MAGPAHINGA ◆ MAGBALIK-LAKAS ◆',

  a_eyebrow: 'Tungkol sa amin',
  a_title: 'Isang santuwaryo <span>na napapalibutan ng kalikasan</span>',
  a_story: 'AMING KWENTO',
  a_story_p: 'Ang Bella Vista Oasis Spa ay isang payapang santuwaryo na nakatuon sa holistic na wellness, pisikal na pagpapanibago, at malalim na pagpapahinga. Napapalibutan ng kalikasan at nakagagaan na kapaligiran, nag-aalok ito ng premium na masahe, therapeutic na paggamot, at pribadong lounge na idinisenyo upang tunawin ang stress at ibalik ang katawan at isip.',
  a_s1: 'Itinatag', a_s2: 'Pribadong silid', a_s3: 'Araw na bukas',
  a_hist: 'KASAYSAYAN NG KUMPANYA',
  a_p1: 'Itinatag bilang mahalagang karugtong ng Bella Vista estate, upang ibigay sa mga bisita ang walang kapantay na nakagagaling na haplos.',
  a_b2: 'PAGLAGO',
  a_p2: 'Dahil sa mataas na demand sa aming therapeutic na sesyon at kalmadong kapaligiran, ang spa ay naging isang destinasyon na sa sarili nito.',
  a_b3: 'NGAYON',
  a_p3: 'Isang nangungunang standalone na wellness center na pinagkakatiwalaan ng mga lokal na residente at turistang naghahanap ng propesyonal na pampahingang terapiya.',

  s_eyebrow: 'Listahan ng serbisyo',
  s_title: 'Piliin ang iyong <span>karanasan</span>',
  s_lead: 'Bawat sesyon ay may sapilitang 30 minutong paglilinis at sanitasyon ng iyong silid bago ang susunod na bisita.',

  g_eyebrow: 'Galeriya',
  g_title: 'Mga silid at <span>paggamot</span>',
  g1t: 'FAMILY SPA LOUNGE', g2t: 'SUITE PARA SA DALAWA', g3t: 'SOLONG SILID',
  g4t: 'SWEDISH AT DEEP-TISSUE NA MASAHE', g4s: 'THERAPEUTIC NA PAGGAMOT',
  g5t: 'RITWAL NG HERBAL NA TSAA', g5s: 'SUITE PARA SA DALAWA',
  g6t: 'TAHIMIK NA HARDIN',

  v_eyebrow: 'Planuhin ang iyong pagbisita',
  v_title: 'Oras at <span>patakaran ng bahay</span>',
  v_open: 'BUKAS ARAW-ARAW',
  v_open_p: 'Lunes hanggang Linggo. Ang mga sesyon ay tumatagal ng 1 oras o 1.5 oras, may 30 minutong paglilinis pagkatapos ng bawat isa.',
  v_arr: 'PAGDATING AT PAGKANSELA',
  v_arr_p: 'Dumating nang 15 minuto nang mas maaga — ang mga huling dumating ay magkakaroon ng pinaikling sesyon. Magkansela o mag-reschedule nang 6+ oras bago ang oras; mawawala ang downpayment kapag huli ang pagkansela.',
  v_quiet: 'TAHIMIK NA KAPALIGIRAN',
  v_quiet_p: 'Pinapanatili ang ganap na katahimikan at mababang volume sa loob ng lugar upang mapangalagaan ang payapang ambiance.',
  v_book: 'Mag-book Na',

  b_eyebrow: 'Online na pag-book ng appointment',
  b_title: 'I-reserba ang iyong <span>sesyon</span>',
  w1: '1 · Piliin ang iyong serbisyo',
  w2: '2 · Pumili ng petsa, bisita at oras',
  w2_date: 'Petsa ng appointment', w2_guests: 'Bilang ng bisita', w2_time: 'Oras (1:00 PM – 9:00 PM)',
  w3: '3 · Pumili ng bakanteng silid',
  w4: '4 · Deklarasyon sa kalusugan',
  w4_hint: 'Pakisabi sa amin ang anumang kondisyong medikal, pinsala o pagbubuntis.',
  hv1: 'Pagbubuntis', hv2: 'Kamakailang pinsala / operasyon', hv3: 'Puso / presyon ng dugo', hv4: 'Kondisyon sa balat / allergy', hv5: 'Iba pang kondisyong medikal', hv6: 'Walang idedeklara',
  w4_notes: 'Mga tala para sa iyong therapist (opsyonal)',
  ph_notes: 'Mga bahaging iiwasan, gustong diin ng masahe, allergy…',
  w5: '5 · Iyong detalye at pangalan ng mga bisita',
  w5_name: 'Buong pangalan', w5_phone: 'Mobile number',
  w5_guests: 'Pangalan ng mga bisita (isang kahon bawat bisita)',
  w6: '6 · Suriin ang iyong appointment',
  w6_hint: 'Susunod, hihilingin sa iyong tanggapin ang Mga Tuntunin at Kundisyon.',
  back: '← Bumalik',
  sum_title: '◆ BUOD NG BOOKING', sum_total: 'KABUUAN',
  sum_hint: 'Magkansela o mag-reschedule nang hindi bababa sa 6 na oras bago ang iyong appointment.',
  foot_staff: 'Pag-login ng Staff / Admin',

  t_title: 'Mga Tuntunin at Kundisyon',
  t_hint: 'Pakibasa at tanggapin bago ang huling checkout.',
  t1b: '1 · PAGDATING AT GRACE PERIOD',
  t1s: 'Dumating nang hindi bababa sa 15 minuto bago ang iyong oras. Ang mga huling dumating ay magkakaroon ng pinaikling sesyon upang manatiling nasa oras ang mga susunod na booking.',
  t2b: '2 · PATAKARAN SA PAGKANSELA',
  t2s: 'Magkansela o mag-reschedule nang hindi bababa sa 6 na oras bago ang appointment. Ang huling pagkansela ay mawawalan ng anumang ibinayad na downpayment.',
  t3b: '3 · DEKLARASYON SA KALUSUGAN',
  t3s: 'Ibinunyag mo na ang anumang kondisyong medikal, pinsala o pagbubuntis sa booking na ito.',
  t4b: '4 · TAHIMIK NA KAPALIGIRAN',
  t4s: 'Dapat panatilihin ang ganap na katahimikan at mababang volume sa loob ng spa.',
  t_agree: 'Nabasa ko at sumasang-ayon ako sa Mga Tuntunin at Kundisyon.',
  t_confirm: 'Kumpirmahin ang Booking', t_back: 'Bumalik',
  d_title: 'Nakumpirma ang Appointment', d_home: 'Bumalik sa Tahanan'
};

// Names of services and rooms (the database keeps the English names)
var SERVICE_NAMES_FIL = { SR: 'Masahe sa Solong Silid', CS: 'Suite para sa Magkapareha', FL: 'Barkada / Family Spa Lounge' };
var SERVICE_FEATURES_FIL = {
  SR: ['Pribadong silid para sa isang tao', 'Nakalaang therapist', 'Angkop para sa 1 tao'],
  CS: ['Libreng herbal na tsaa', 'Pribadong silid para sa dalawa', 'Angkop para sa 2 tao'],
  FL: ['Angkop hanggang 4 na tao (max 6)', '+₱750 bawat dagdag na tao (ika-5–6)', 'Pribadong lounge experience']
};
var ROOM_NAMES_FIL = { SR: 'Solong Silid ', CS: 'Suite para sa Magkapareha ', FL: 'Family Lounge ' };
var HEALTH_FIL = {
  'Pregnancy': 'Pagbubuntis',
  'Recent injury / surgery': 'Kamakailang pinsala / operasyon',
  'Heart / blood pressure condition': 'Kondisyon sa puso / presyon ng dugo',
  'Skin condition / allergies': 'Kondisyon sa balat / allergy',
  'Other medical condition': 'Iba pang kondisyong medikal',
  'None to declare': 'Walang idedeklara'
};

function serviceName(service) {
  return (lang === 'fil') ? SERVICE_NAMES_FIL[service.service_code] : service.service_name;
}
function serviceFeatures(service) {
  var source = (lang === 'fil') ? SERVICE_FEATURES_FIL : SERVICE_FEATURES;
  return source[service.service_code] || [];
}
function roomName(room) {
  if (lang !== 'fil') return room.room_name;
  return ROOM_NAMES_FIL[room.room_type] + room.room_code.split('-')[1];
}
function healthText(value) {
  return (lang === 'fil' && HEALTH_FIL[value]) ? HEALTH_FIL[value] : value;
}
function stepName(number) {
  var english = ['Service', 'Date & Time', 'Room', 'Health', 'Details', 'Review'];
  var filipino = ['Serbisyo', 'Petsa at Oras', 'Silid', 'Kalusugan', 'Detalye', 'Suriin'];
  return (lang === 'fil' ? filipino : english)[number - 1];
}

// Put the chosen language on every [data-i18n] element of the page
function applyStaticText() {
  document.documentElement.lang = (lang === 'fil') ? 'fil' : 'en';

  var items = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < items.length; i++) {
    var el = items[i];
    if (el.getAttribute('data-en') === null) el.setAttribute('data-en', el.innerHTML);   // remember the English
    var key = el.getAttribute('data-i18n');
    el.innerHTML = (lang === 'fil' && FIL[key] !== undefined) ? FIL[key] : el.getAttribute('data-en');
  }

  var holders = document.querySelectorAll('[data-i18n-ph]');
  for (var p = 0; p < holders.length; p++) {
    var box = holders[p];
    if (box.getAttribute('data-en-ph') === null) box.setAttribute('data-en-ph', box.placeholder);
    var phKey = box.getAttribute('data-i18n-ph');
    box.placeholder = (lang === 'fil' && FIL[phKey] !== undefined) ? FIL[phKey] : box.getAttribute('data-en-ph');
  }

  var buttons = document.querySelectorAll('#langSwitch button');
  for (var b = 0; b < buttons.length; b++) {
    buttons[b].classList.toggle('on', buttons[b].getAttribute('data-lang') === lang);
  }
}

function setLanguage(newLang) {
  lang = (newLang === 'fil') ? 'fil' : 'en';
  localStorage.setItem(LANG_KEY, lang);
  applyStaticText();
  drawServiceCards();
  redrawBooking();
  drawAccountButton();
  if (byId('accountModal').classList.contains('open')) drawAccountModal();
  if (openGalleryIndex !== -1) drawGalleryModal();
  if (byId('detailModal') && typeof redrawAdmin === 'function') redrawAdmin();
}

/* =====================================================================
   DATABASE (saved in the browser)
   ===================================================================== */

// table name -> name of its primary key field  (null = the key is made of two fields)
var PRIMARY_KEYS = {
  customer: 'customer_id',
  user: 'user_id',
  service: 'service_id',
  room: 'room_id',
  appointment: 'appointment_id',
  appointment_guest: 'guest_id',
  therapist: 'therapist_id',
  appointment_therapist: null,          // PK = appointment_id + therapist_id
  health_declaration: 'declaration_id',
  payment: 'payment_id',
  cleaning_task: 'cleaning_id'
};

var db = null;      // the whole database lives in this variable

// ----- Load / save -----

function createEmptyDatabase() {
  var empty = { _counters: {} };            // _counters remembers the last id of each table
  for (var table in PRIMARY_KEYS) {
    empty[table] = [];
  }
  return empty;
}

function saveDatabase() {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function loadDatabase() {
  var text = localStorage.getItem(DB_KEY);
  if (text) {
    try {
      db = JSON.parse(text);
      // the front desk account was removed: delete it from older saved data too
      db.user = db.user.filter(function (u) { return u.role !== 'front_desk'; });
      saveDatabase();
      return;
    } catch (error) {
      // the saved text was broken -> start again below
    }
  }
  db = createEmptyDatabase();
  seedDatabase();                           // fill the starter data
}

// ----- MySQL (through the PHP files in the "api" folder) -----

var serverBooked = [];       // times already booked in MySQL (used only to block rooms for customers)

// services + rooms come from MySQL
async function loadCatalogFromServer() {
  try {
    var response = await fetch('api/catalog.php');
    var text = await response.text();
    var result;
    try {
      result = JSON.parse(text);
    } catch (parseError) {
      // PHP printed an error message instead of JSON
      throw new Error('catalog.php did not return JSON. It said: ' + text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200));
    }
    if (!response.ok || !result.success) throw new Error(result.message || ('HTTP ' + response.status));
    if (!result.services.length || !result.rooms.length) throw new Error('The service or room table in MySQL is empty. Add the services and rooms first.');

    var oldCode = selectedService ? selectedService.service_code : null;
    db.service = result.services;
    db.room = result.rooms;

    selectedService = null;
    if (oldCode) selectedService = findRows('service', function (x) { return x.service_code === oldCode && x.is_active; })[0] || null;
    if (!selectedService) {
      selectedService = getActiveServices()[0];
      guestNumber = selectedService.base_capacity;
    }

    drawServiceCards();
    redrawBooking();
    loadDayFromServer(selectedDate);
    if (typeof redrawAdmin === 'function') redrawAdmin();
  } catch (error) {
    console.error('MySQL catalog error:', error);
    // show the reason once per browser session (not on every refresh); the site keeps working with its built-in list
    if (!sessionStorage.getItem('spa_catalog_warned')) {
      sessionStorage.setItem('spa_catalog_warned', '1');
      alert('Unable to load services and rooms from the database.\n\nReason: ' + error.message);
    }
  }
}

// which rooms are already taken on a date
async function loadDayFromServer(date) {
  try {
    var res = await fetch('api/appointments.php?date=' + encodeURIComponent(date));
    var data = await res.json();
    if (data.success) {
      serverBooked = serverBooked.filter(function (a) { return apptDate(a) !== date; }).concat(data.appointments);
    }
  } catch (error) { console.error('MySQL appointments error:', error); }
  redrawBooking();
}

// ----- Basic row tools (like simple SQL commands) -----

// INSERT: add a row. The primary key is created automatically (1, 2, 3 ...)
function insertRow(table, row) {
  var pk = PRIMARY_KEYS[table];
  if (pk) {
    db._counters[table] = (db._counters[table] || 0) + 1;
    row[pk] = db._counters[table];
  }
  db[table].push(row);
  saveDatabase();
  return row;
}

// SELECT one row by its id
function findById(table, id) {
  var pk = PRIMARY_KEYS[table];
  var rows = db[table];
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][pk] === id) {
      return rows[i];
    }
  }
  return null;
}

// SELECT many rows. testFunction(row) must return true for the rows you want
function findRows(table, testFunction) {
  var result = [];
  var rows = db[table];
  for (var i = 0; i < rows.length; i++) {
    if (testFunction(rows[i])) {
      result.push(rows[i]);
    }
  }
  return result;
}

// UPDATE: change fields of one row
function updateRow(table, id, changes) {
  var row = findById(table, id);
  if (!row) return;
  for (var field in changes) {
    row[field] = changes[field];
  }
  saveDatabase();
}

// DELETE rows
function deleteRows(table, testFunction) {
  db[table] = db[table].filter(function (row) {
    return !testFunction(row);
  });
  saveDatabase();
}

// ----- Starter data (created only the first time) -----

// A tiny "scrambler" for passwords. For practice only — real websites hash on a server.
function simpleHash(text) {
  var hash = 5381;
  for (var i = 0; i < text.length; i++) {
    hash = (hash * 33 + text.charCodeAt(i)) % 4294967296;
  }
  return 'demo$' + hash.toString(16);
}

function nowIso() {
  return new Date().toISOString();
}

function seedDatabase() {
  // USER table: the staff accounts (role is 'manager' or 'front_desk')
  insertRow('user', { full_name: 'Spa Manager', username: 'admin', email: 'admin@bellavista.test', password_hash: simpleHash('bella2026'), role: 'manager', is_active: true, created_at: nowIso() });

  // SERVICE table
  insertRow('service', { service_code: 'SR', service_name: 'Single Room Massage', duration_minutes: 60, base_price: 800, base_capacity: 1, max_capacity: 1, extra_person_fee: 0, is_active: true });
  insertRow('service', { service_code: 'CS', service_name: 'Couples Suite', duration_minutes: 60, base_price: 1800, base_capacity: 2, max_capacity: 2, extra_person_fee: 0, is_active: true });
  insertRow('service', { service_code: 'FL', service_name: 'Barkada / Family Spa Lounge', duration_minutes: 90, base_price: 4000, base_capacity: 4, max_capacity: 6, extra_person_fee: 750, is_active: true });

  // ROOM table (room_type matches the service_code of the service it is used for)
  var rooms = [
    ['SR-1', 'Single Room 1', 'SR'], ['SR-2', 'Single Room 2', 'SR'], ['SR-3', 'Single Room 3', 'SR'],
    ['CS-1', 'Couples Suite 1', 'CS'], ['CS-2', 'Couples Suite 2', 'CS'],
    ['FL-1', 'Family Lounge 1', 'FL'], ['FL-2', 'Family Lounge 2', 'FL']
  ];
  for (var i = 0; i < rooms.length; i++) {
    insertRow('room', { room_code: rooms[i][0], room_name: rooms[i][1], room_type: rooms[i][2], is_active: true });
  }

  // THERAPIST table
  var therapists = ['Maya Santos', 'Liza Reyes', 'Ramon Cruz', 'Joy Mendoza', 'Ana Villanueva', 'Carlo Dizon'];
  for (var t = 0; t < therapists.length; t++) {
    insertRow('therapist', { full_name: therapists[t], phone: '0917 100 00' + (10 + t), is_active: true, on_duty: true });
  }
}

/* =====================================================================
   3. HELPER FUNCTIONS
   ===================================================================== */

function byId(id) {
  return document.getElementById(id);
}

// pad(5) -> "05"      pad(7, 5) -> "00007"
function pad(number, length) {
  var text = '' + number;
  while (text.length < (length || 2)) {
    text = '0' + text;
  }
  return text;
}

// 810 -> "1:30 PM"
function formatTime(totalMinutes) {
  var hours = Math.floor(totalMinutes / 60);
  var minutes = totalMinutes % 60;
  var ampm = (hours >= 12) ? 'PM' : 'AM';
  var hours12 = hours % 12;
  if (hours12 === 0) hours12 = 12;
  return hours12 + ':' + pad(minutes) + ' ' + ampm;
}

// 1800 -> "₱1,800"
function formatPeso(amount) {
  return '₱' + Number(amount).toLocaleString('en-PH');
}

// "13:30" -> 810
function timeToMinutes(text) {
  var parts = text.split(':');
  return Number(parts[0]) * 60 + Number(parts[1]);
}

// Date object -> "2026-11-08"
function dateToText(date) {
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}

function getTodayText() {
  return dateToText(new Date());
}

function getNowMinutes() {
  var now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

// "2026-11-08" -> "Sunday, November 8, 2026"   (or in Filipino)
function prettyDate(text) {
  var parts = text.split('-');
  var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  var locale = (lang === 'fil') ? 'fil-PH' : 'en-PH';
  return date.toLocaleDateString(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

// "2026-11-08" + 810  ->  "2026-11-08T13:30"   (this is what start_at / end_at store)
function makeDateTime(dateText, minutes) {
  return dateText + 'T' + pad(Math.floor(minutes / 60)) + ':' + pad(minutes % 60);
}

// Make text safe to put inside HTML
function safeText(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// "1.5 HOURS"
function durationText(minutes) {
  var hours = minutes / 60;
  if (hours === 1) return L('1 HOUR', '1 ORAS');
  return hours + L(' HOURS', ' ORAS');
}

// ----- INPUT CHECKS (email / phone / names) -----
var EMAIL_TYPOS = {
  'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com',
  'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmail.comm': 'gmail.com',
  'yahoo.co': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'yaho.com': 'yahoo.com',
  'hotmail.co': 'hotmail.com', 'hotmail.con': 'hotmail.com',
  'outlook.co': 'outlook.com', 'outlook.con': 'outlook.com'
};

// returns '' if OK, otherwise the error message
function checkEmail(value) {
  var email = value.trim().toLowerCase();
  if (email.length > 100) return L('Email is too long.', 'Masyadong mahaba ang email.');
  if (!/^[a-z0-9._%+\-]+@[a-z0-9\-]+(\.[a-z0-9\-]+)*\.[a-z]{2,}$/.test(email) || email.indexOf('..') !== -1) {
    return L('Please enter a valid email (example: name@gmail.com).', 'Maglagay ng wastong email (halimbawa: name@gmail.com).');
  }
  var domain = email.split('@')[1];
  if (EMAIL_TYPOS[domain]) {
    return L('Did you mean ' + email.split('@')[0] + '@' + EMAIL_TYPOS[domain] + '?',
             'Ang ibig mo bang sabihin ay ' + email.split('@')[0] + '@' + EMAIL_TYPOS[domain] + '?');
  }
  return '';
}

// Philippine mobile number: 09XXXXXXXXX or +639XXXXXXXXX
function cleanPhone(value) {
  return value.replace(/[\s\-()]/g, '');
}
function checkPhone(value) {
  if (!/^(09\d{9}|\+639\d{9})$/.test(cleanPhone(value))) {
    return L('Enter a valid PH mobile number (09XX XXX XXXX).', 'Maglagay ng wastong mobile number (09XX XXX XXXX).');
  }
  return '';
}

// Names: letters, spaces and . ' - only (no numbers or symbols)
function checkPersonName(value, errorText) {
  if (!/^[\p{L}][\p{L}\s.'\-]{1,59}$/u.test(value.trim())) return errorText;
  return '';
}

// ----- Read data of an appointment (these follow the ERD arrows) -----

function apptDate(a) { return a.start_at.slice(0, 10); }
function apptStart(a) { return timeToMinutes(a.start_at.slice(11, 16)); }
function apptEnd(a) { return timeToMinutes(a.end_at.slice(11, 16)); }
function apptCode(a) { return 'APT-' + pad(a.server_id || a.appointment_id, 5); }

function getCustomer(a) { return findById('customer', a.customer_id); }
function getService(a) { return findById('service', a.service_id); }
function getRoom(a) { return findById('room', a.room_id); }
function getManager(a) { return a.managed_by ? findById('user', a.managed_by) : null; }

function getGuests(a) {
  return findRows('appointment_guest', function (g) { return g.appointment_id === a.appointment_id; });
}
function getHealth(a) {
  var rows = findRows('health_declaration', function (h) { return h.appointment_id === a.appointment_id; });
  return rows.length > 0 ? rows[0] : null;
}
function getPayments(a) {
  return findRows('payment', function (p) { return p.appointment_id === a.appointment_id; });
}
function getCleaningTask(a) {
  var rows = findRows('cleaning_task', function (c) { return c.appointment_id === a.appointment_id; });
  return rows.length > 0 ? rows[0] : null;
}

// Therapists assigned to an appointment (goes through the APPOINTMENT_THERAPIST table)
function getTherapistsOf(a) {
  var links = findRows('appointment_therapist', function (l) { return l.appointment_id === a.appointment_id; });
  var result = [];
  for (var i = 0; i < links.length; i++) {
    var therapist = findById('therapist', links[i].therapist_id);
    if (therapist) result.push(therapist);
  }
  return result;
}

// Money that was really paid (payments with status 'paid')
function getPaidAmount(a) {
  var total = 0;
  var payments = getPayments(a);
  for (var i = 0; i < payments.length; i++) {
    if (payments[i].payment_status === 'paid') total += payments[i].amount;
  }
  return total;
}

/* =====================================================================
   4. BOOKING RULES
   ===================================================================== */

// base price + extra fee for every guest above the base capacity
function calculatePrice(service, guests) {
  var extraGuests = guests - service.base_capacity;
  if (extraGuests < 0) extraGuests = 0;
  return service.base_price + extraGuests * service.extra_person_fee;
}

// Rooms that belong to a service (match room_type with service_code)
function getRoomsOfService(service) {
  return findRows('room', function (r) {
    return r.room_type === service.service_code && r.is_active;
  });
}

// Is this room free? A session blocks the room until its end + 30 min cleaning.
function isRoomFree(roomId, date, start, minutes, ignoreAppointmentId) {
  var newBlockedUntil = start + minutes + CLEANING_GAP;
  var appointments = db.appointment.concat(serverBooked);     // local bookings + bookings saved in MySQL

  for (var i = 0; i < appointments.length; i++) {
    var a = appointments[i];
    if (a.status === 'cancelled') continue;
    if (a.room_id !== roomId) continue;
    if (apptDate(a) !== date) continue;
    if (a.appointment_id === ignoreAppointmentId) continue;

    var oldBlockedUntil = apptEnd(a) + CLEANING_GAP;
    if (start < oldBlockedUntil && apptStart(a) < newBlockedUntil) {
      return false;
    }
  }
  return true;
}

// List of time slots for a service on a date.
// Each slot: { start: 780, freeRoomIds: [1,2], isPast: false }
function getTimeSlots(service, date) {
  var rooms = getRoomsOfService(service);
  var slots = [];

  for (var start = OPEN_TIME; start + service.duration_minutes <= CLOSE_TIME; start += SLOT_STEP) {
    var freeRoomIds = [];
    for (var i = 0; i < rooms.length; i++) {
      if (isRoomFree(rooms[i].room_id, date, start, service.duration_minutes, null)) {
        freeRoomIds.push(rooms[i].room_id);
      }
    }

    var isPast = false;
    if (date < getTodayText()) {
      isPast = true;
    } else if (date === getTodayText() && start < getNowMinutes() + ARRIVE_EARLY) {
      isPast = true;
    }
    slots.push({ start: start, freeRoomIds: freeRoomIds, isPast: isPast });
  }
  return slots;
}

// Is this therapist already working at that time?
function isTherapistBusy(therapistId, date, start, minutes, ignoreAppointmentId) {
  var links = findRows('appointment_therapist', function (l) { return l.therapist_id === therapistId; });
  for (var i = 0; i < links.length; i++) {
    var a = findById('appointment', links[i].appointment_id);
    if (!a) continue;
    if (a.status === 'cancelled') continue;
    if (a.appointment_id === ignoreAppointmentId) continue;
    if (apptDate(a) !== date) continue;
    if (start < apptEnd(a) && apptStart(a) < start + minutes) {
      return true;
    }
  }
  return false;
}

// 'cancelled', 'booked' (upcoming), 'active', 'cleaning' or 'done'
// If staff chose a status by hand (status_override), that one wins.
function getAppointmentStatus(a) {
  if (a.status === 'cancelled') return 'cancelled';
  if (a.status_override) return a.status_override;

  var date = apptDate(a);
  var today = getTodayText();
  if (date < today) return 'done';
  if (date > today) return 'booked';

  var now = getNowMinutes();
  var start = apptStart(a);
  var end = apptEnd(a);
  if (now < start) return 'booked';
  if (now < end) return 'active';

  var task = getCleaningTask(a);
  var cleaned = (task && task.status === 'done');
  if (now < end + CLEANING_GAP && !cleaned) return 'cleaning';
  return 'done';
}

// ----- Create a full appointment: this fills SEVERAL tables at once -----
// info = { fullName, email, phone, serviceId, roomId, date, start, guestNames, healthItems, notes }
function createAppointment(info) {
  var service = findById('service', info.serviceId);
  var email = info.email.trim().toLowerCase();

  // 1) CUSTOMER: reuse the customer if the email already exists (email is unique)
  var customer = info.customerId ? findById('customer', info.customerId) : findRows('customer', function (c) { return c.email === email; })[0];
  if (customer) {
    updateRow('customer', customer.customer_id, { full_name: info.fullName, phone: info.phone });
  } else {
    customer = insertRow('customer', { full_name: info.fullName, email: email, phone: info.phone, created_at: nowIso() });
  }

  // 2) APPOINTMENT (points to the customer, service and room with foreign keys)
  var guestCount = info.guestNames.length;
  var appointment = insertRow('appointment', {
    customer_id: customer.customer_id,
    service_id: service.service_id,
    room_id: info.roomId,
    managed_by: null,                                          // a staff user is set later
    start_at: makeDateTime(info.date, info.start),
    end_at: makeDateTime(info.date, info.start + service.duration_minutes),
    guest_count: guestCount,
    total_amount: calculatePrice(service, guestCount),
    status: 'confirmed',
    created_at: nowIso()
  });

  // 3) APPOINTMENT_GUEST: one row per guest
  for (var i = 0; i < info.guestNames.length; i++) {
    insertRow('appointment_guest', { appointment_id: appointment.appointment_id, guest_name: info.guestNames[i] });
  }

  // 4) HEALTH_DECLARATION
  var items = info.healthItems;
  var hasMedical = items.indexOf('Heart / blood pressure condition') !== -1 ||
                   items.indexOf('Skin condition / allergies') !== -1 ||
                   items.indexOf('Other medical condition') !== -1;
  var details = items.join(', ');
  if (info.notes) details += ' — Notes: ' + info.notes;
  insertRow('health_declaration', {
    appointment_id: appointment.appointment_id,
    has_medical_condition: hasMedical,
    has_injury: items.indexOf('Recent injury / surgery') !== -1,
    is_pregnant: items.indexOf('Pregnancy') !== -1,
    details: details,
    submitted_at: nowIso()
  });

  // 5) CLEANING_TASK: the room must be cleaned right after the session
  var end = info.start + service.duration_minutes;
  insertRow('cleaning_task', {
    appointment_id: appointment.appointment_id,
    room_id: info.roomId,
    scheduled_start: makeDateTime(info.date, end),
    scheduled_end: makeDateTime(info.date, end + CLEANING_GAP),
    status: 'scheduled'
  });

  return appointment;
}

// Hours from now until the appointment starts (negative = already started)
function hoursUntilAppointment(a) {
  return (new Date(a.start_at).getTime() - Date.now()) / 3600000;
}

// A therapist is ON duty unless on_duty was set to false
function isTherapistOnDuty(t) {
  return t.on_duty !== false;
}

// CANCEL an appointment (used by the admin AND by the customer).
// staffUserId = the staff user who cancelled it, or null if the customer did it.
function cancelAppointmentRecord(appointmentId, reason, staffUserId) {
  var a = findById('appointment', appointmentId);
  if (!a || a.status === 'cancelled') return false;

  updateRow('appointment', appointmentId, {
    status: 'cancelled',
    cancel_reason: reason || '',
    cancelled_by: staffUserId || null,
    cancelled_by_customer: !staffUserId,
    cancelled_at: nowIso(),
    late_cancellation: hoursUntilAppointment(a) < 6      // under 6 hours = downpayment forfeited
  });

  var task = getCleaningTask(a);                          // no need to clean a room nobody used
  if (task) updateRow('cleaning_task', task.cleaning_id, { status: 'cancelled' });
  return true;
}

// Fake appointments so the admin pages have something to show
function addSampleAppointments(date) {
  // [room code, start minutes, guest names, customer name, customer email]
  var samples = [
    ['SR-1', 780, ['Isabel Cruz'], 'Isabel Cruz', 'isabel@example.com'],
    ['SR-2', 840, ['Marco Reyes'], 'Marco Reyes', 'marco@example.com'],
    ['SR-3', 810, ['Jenny Lim'], 'Jenny Lim', 'jenny@example.com'],
    ['SR-1', 900, ['Noel Bautista'], 'Noel Bautista', 'noel@example.com'],
    ['CS-1', 780, ['Katrina Uy', 'Paolo Uy'], 'Katrina Uy', 'katrina@example.com'],
    ['CS-2', 960, ['Rica Tan', 'Leo Tan'], 'Rica Tan', 'rica@example.com'],
    ['FL-1', 810, ['Ben Dela Rosa', 'Mia Dela Rosa', 'Ana Dela Rosa', 'Rey Dela Rosa', 'Tita Dela Rosa'], 'Ben Dela Rosa', 'ben@example.com'],
    ['FL-2', 1020, ['Gabo', 'Pia', 'Jun', 'Ella'], 'Gabo Santos', 'gabo@example.com'],
    ['SR-2', 1080, ['Sofia Tan'], 'Sofia Tan', 'sofia@example.com'],
    ['CS-1', 1020, ['Lara Go', 'Ivan Go'], 'Lara Go', 'lara@example.com']
  ];
  var firstUser = db.user[0];

  for (var i = 0; i < samples.length; i++) {
    var room = findRows('room', function (r) { return r.room_code === samples[i][0]; })[0];
    var service = findRows('service', function (s) { return s.service_code === room.room_type; })[0];
    var start = samples[i][1];

    if (start + service.duration_minutes > CLOSE_TIME) continue;
    if (!isRoomFree(room.room_id, date, start, service.duration_minutes, null)) continue;

    var appointment = createAppointment({
      fullName: samples[i][3], email: samples[i][4], phone: '0917 000 000' + i,
      serviceId: service.service_id, roomId: room.room_id, date: date, start: start,
      guestNames: samples[i][2], healthItems: ['None to declare'], notes: ''
    });

    // every 3rd appointment gets a therapist
    if (i % 3 === 0) {
      var therapist = db.therapist[i % db.therapist.length];
      insertRow('appointment_therapist', { appointment_id: appointment.appointment_id, therapist_id: therapist.therapist_id });
    }
    // every 2nd appointment is already paid
    if (i % 2 === 0) {
      insertRow('payment', { appointment_id: appointment.appointment_id, recorded_by: firstUser.user_id, amount: appointment.total_amount, payment_method: 'cash', payment_status: 'paid', paid_at: nowIso() });
      updateRow('appointment', appointment.appointment_id, { managed_by: firstUser.user_id });
    }
  }
}

/* =====================================================================
   5. PAGE SWITCHING
   index.html#home ... index.html#book  -> customer pages (one at a time)
   index.html#admin                      -> admin page
   ===================================================================== */

function showCorrectPage() {
  var name = location.hash.replace('#', '');

  // ----- admin page -----
  if (name === 'admin') {
    byId('website').style.display = 'none';
    byId('adminPage').style.display = '';
    checkLogin();
    return;
  }

  // ----- customer pages -----
  sessionStorage.removeItem(LOGIN_KEY);         // leaving the admin area = staff is logged out
  byId('adminPage').style.display = 'none';
  byId('website').style.display = '';
  if (PAGES.indexOf(name) === -1) {
    name = 'home';                              // unknown address -> home
  }

  // show only the chosen page
  var pages = document.querySelectorAll('.page');
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove('active');
  }
  byId('page-' + name).classList.add('active');
  byId('page-' + name).scrollTop = 0;

  // highlight the matching menu link
  var links = document.querySelectorAll('#menu a');
  for (var j = 0; j < links.length; j++) {
    if (links[j].getAttribute('data-page') === name) {
      links[j].classList.add('current');
    } else {
      links[j].classList.remove('current');
    }
  }
  byId('menu').classList.remove('open');

  if (name === 'book') {
    redrawBooking();                            // refresh free rooms every time we open the booking page
  }
}

// Left / Right arrow keys flip through the pages
function handleArrowKeys(event) {
  var tag = event.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (location.hash === '#admin') return;
  if (document.querySelector('.modal.open')) return;

  var current = location.hash.replace('#', '');
  var index = PAGES.indexOf(current);
  if (index === -1) index = 0;

  if (event.key === 'ArrowRight' && index < PAGES.length - 1) {
    location.hash = '#' + PAGES[index + 1];
  } else if (event.key === 'ArrowLeft' && index > 0) {
    location.hash = '#' + PAGES[index - 1];
  }
}

/* =====================================================================
   6. CUSTOMER BOOKING WIZARD
   ===================================================================== */

// What the customer has chosen so far
var currentStep = 1;
var selectedService = null;       // a row of the SERVICE table
var selectedDate = getTodayText();
var guestNumber = 1;
var selectedSlot = null;          // start time in minutes
var selectedRoomId = null;        // room_id
var guestNames = [];              // names typed in step 5
var currentSlots = [];

// Smallest number of guests allowed for a service
function getMinGuests(service) {
  if (service.base_capacity < 2) return service.base_capacity;
  return 2;
}

// ---------- Services (page 3 and wizard step 1) ----------

function getActiveServices() {
  return findRows('service', function (s) { return s.is_active; });
}

function describeCapacity(service) {
  if (service.base_capacity === service.max_capacity) {
    return L('Good for ' + service.max_capacity + (service.max_capacity === 1 ? ' person' : ' persons'),
             'Angkop para sa ' + service.max_capacity + ' tao');
  }
  return L('Up to ' + service.base_capacity + ' (max ' + service.max_capacity + ') persons',
           'Hanggang ' + service.base_capacity + ' (max ' + service.max_capacity + ') na tao');
}

function drawServiceCards() {
  var services = getActiveServices();

  // ----- big cards on the Services page -----
  var html = '';
  for (var i = 0; i < services.length; i++) {
    var s = services[i];
    var roomCodes = [];
    var rooms = getRoomsOfService(s);
    for (var r = 0; r < rooms.length; r++) roomCodes.push(rooms[r].room_code);

    html += '<article class="glass svc">' +
      '<div class="code">' + roomCodes.join(' · ') + '</div>' +
      '<h3>' + serviceName(s) + '</h3>' +
      '<div class="price">' + formatPeso(s.base_price) + ' <small>/ ' + durationText(s.duration_minutes) + '</small></div>' +
      '<ul>';
    var features = serviceFeatures(s);
    for (var f = 0; f < features.length; f++) {
      html += '<li>' + features[f] + '</li>';
    }
    html += '</ul><button type="button" class="btn" data-service="' + s.service_code + '">' + L('Book this', 'I-book ito') + '</button></article>';
  }
  byId('serviceCards').innerHTML = html;

  // clicking "Book this" picks the service and opens the booking page
  var buttons = document.querySelectorAll('#serviceCards [data-service]');
  for (var b = 0; b < buttons.length; b++) {
    buttons[b].onclick = function () {
      chooseService(this.getAttribute('data-service'));
      currentStep = 2;                        // service is chosen, so start at "Date & Time"
      location.hash = '#book';
    };
  }
}

// ---------- Wizard step 1: service choices ----------
function drawServiceChoices() {
  var services = getActiveServices();
  var html = '';
  for (var i = 0; i < services.length; i++) {
    var s = services[i];
    var selected = (selectedService && selectedService.service_id === s.service_id) ? ' sel' : '';
    html += '<button type="button" class="opt-card' + selected + '" data-service="' + s.service_code + '">' +
      '<b>' + serviceName(s).toUpperCase() + '</b>' +
      '<span>' + describeCapacity(s) + ' · ' + durationText(s.duration_minutes).toLowerCase() + '</span>' +
      '<em>' + formatPeso(s.base_price) + '</em></button>';
  }
  byId('serviceChoices').innerHTML = html;

  var buttons = document.querySelectorAll('#serviceChoices [data-service]');
  for (var b = 0; b < buttons.length; b++) {
    buttons[b].onclick = function () {
      chooseService(this.getAttribute('data-service'));
    };
  }
}

// The customer picked a service (by its code: 'SR', 'CS' or 'FL')
function chooseService(code) {
  selectedService = findRows('service', function (s) { return s.service_code === code; })[0];
  guestNumber = selectedService.base_capacity;
  selectedSlot = null;
  selectedRoomId = null;
  guestNames = [];
  redrawBooking();
}

// ---------- Redraw everything in the wizard ----------
function redrawBooking() {
  drawBookingNotice();
  drawProgress();
  drawServiceChoices();
  drawGuests();
  drawSlots();
  drawRooms();
  drawGuestInputs();
  drawSummary();
  drawReview();
  showStepPanel();
}

// Show only the current step and set the Back / Next buttons
function showStepPanel() {
  for (var i = 1; i <= 6; i++) {
    if (i === currentStep) {
      byId('step-' + i).classList.add('active');
    } else {
      byId('step-' + i).classList.remove('active');
    }
  }
  byId('stepBack').disabled = (currentStep === 1);
  byId('stepNext').textContent = (currentStep === 6) ? L('Review Terms & Book', 'Suriin ang Tuntunin at Mag-book') : L('Next →', 'Susunod →');
}

// The little step list at the top (01 Service, 02 Date & Time, ...)
function drawProgress() {
  var html = '';
  for (var i = 1; i <= 6; i++) {
    var css = '';
    if (i < currentStep) css = 'done';
    if (i === currentStep) css = 'active';
    html += '<li class="' + css + '" data-step="' + i + '"><span>0' + i + '</span>' + stepName(i) + '</li>';
  }
  byId('progress').innerHTML = html;

  // you can click a finished step to go back to it
  var items = document.querySelectorAll('#progress li');
  for (var j = 0; j < items.length; j++) {
    items[j].onclick = function () {
      var number = Number(this.getAttribute('data-step'));
      if (number < currentStep) goToStep(number);
    };
  }
}

function goToStep(number) {
  currentStep = number;
  byId('stepError').textContent = '';
  redrawBooking();
}

// ---------- Step 2: guests ----------
function drawGuests() {
  var s = selectedService;
  var minGuests = getMinGuests(s);
  byId('guestCount').textContent = guestNumber;
  byId('guestMinus').disabled = (guestNumber <= minGuests);
  byId('guestPlus').disabled = (guestNumber >= s.max_capacity);

  if (minGuests === s.max_capacity) {
    byId('guestHint').textContent = L('Fixed at ' + s.max_capacity + '.', 'Nakatakda sa ' + s.max_capacity + '.');
  } else {
    byId('guestHint').textContent = L(
      'Up to ' + s.base_capacity + ' included. Extra: ' + formatPeso(s.extra_person_fee) + ' each (max ' + s.max_capacity + ').',
      'Hanggang ' + s.base_capacity + ' kasama. Dagdag: ' + formatPeso(s.extra_person_fee) + ' bawat isa (max ' + s.max_capacity + ').');
  }
}

// ---------- Step 2: time slots ----------
function makeSlotButton(slot) {
  var button = document.createElement('button');
  button.type = 'button';
  button.className = (slot.start === selectedSlot) ? 'slot sel' : 'slot';

  var smallText = '';
  if (slot.isPast) {
    smallText = L('PAST', 'LUMIPAS');
  } else if (slot.freeRoomIds.length === 0) {
    smallText = L('FULL', 'PUNO');
  } else {
    smallText = L(slot.freeRoomIds.length + ' room(s) free', slot.freeRoomIds.length + ' silid ang bakante');
  }
  button.innerHTML = formatTime(slot.start) + '<small>' + smallText + '</small>';
  button.disabled = slot.isPast || slot.freeRoomIds.length === 0;

  button.onclick = function () {
    selectedSlot = slot.start;
    selectedRoomId = null;                    // the customer picks the room in step 3
    redrawBooking();
  };
  return button;
}

function drawSlots() {
  currentSlots = getTimeSlots(selectedService, selectedDate);
  var box = byId('timeSlots');
  box.innerHTML = '';

  var anyLeft = false;
  for (var i = 0; i < currentSlots.length; i++) {
    box.appendChild(makeSlotButton(currentSlots[i]));
    if (!currentSlots[i].isPast && currentSlots[i].freeRoomIds.length > 0) anyLeft = true;
  }

  var message = byId('slotMessage');
  if (anyLeft) {
    message.textContent = L('Please arrive 15 minutes before your time.', 'Pakidating 15 minuto bago ang iyong oras.');
    message.className = 'hint';
  } else {
    message.textContent = L('No slots left on this date — please choose another day.', 'Wala nang bakanteng oras sa petsang ito — pumili ng ibang araw.');
    message.className = 'hint warn';
  }
}

// ---------- Step 3: choose a room ----------
function makeRoomCard(room, isFree, hasSlot) {
  var button = document.createElement('button');
  button.type = 'button';

  var css = 'room-card ' + (isFree ? 'free' : 'taken');
  if (room.room_id === selectedRoomId) css += ' sel';
  button.className = css;
  button.disabled = !isFree;

  var label = L('Available', 'Bakante');
  if (!hasSlot) label = L('Pick a time first', 'Pumili muna ng oras');
  else if (!isFree) label = L('Occupied', 'Okupado');

  button.innerHTML = '<b>' + room.room_code + '</b><span>' + roomName(room) + '</span><em>' + label + '</em>';
  button.onclick = function () {
    selectedRoomId = room.room_id;
    redrawBooking();
  };
  return button;
}

function drawRooms() {
  var box = byId('roomCards');
  box.innerHTML = '';
  var rooms = getRoomsOfService(selectedService);
  var hasSlot = (selectedSlot !== null);

  if (hasSlot) {
    byId('roomIntro').textContent = prettyDate(selectedDate) + ' · ' + formatTime(selectedSlot) + ' – ' +
      formatTime(selectedSlot + selectedService.duration_minutes) + '. ' + L('Tap an available room.', 'Pumili ng bakanteng silid.');
  } else {
    byId('roomIntro').textContent = L('Go back and choose a date and time first.', 'Bumalik at pumili muna ng petsa at oras.');
  }

  var stillSelectedIsFree = false;
  for (var i = 0; i < rooms.length; i++) {
    var isFree = hasSlot && isRoomFree(rooms[i].room_id, selectedDate, selectedSlot, selectedService.duration_minutes, null);
    if (isFree && rooms[i].room_id === selectedRoomId) stillSelectedIsFree = true;
    box.appendChild(makeRoomCard(rooms[i], isFree, hasSlot));
  }
  if (!stillSelectedIsFree) selectedRoomId = null;     // the chosen room is not free anymore
}

// ---------- Step 5: one name box per guest ----------
function makeGuestInput(index) {
  var input = document.createElement('input');
  input.type = 'text';
  input.value = guestNames[index] || '';
  input.placeholder = L('Guest ' + (index + 1) + ' name', 'Pangalan ng bisita ' + (index + 1));
  input.oninput = function () {
    guestNames[index] = input.value;
  };
  return input;
}

function drawGuestInputs() {
  var box = byId('guestNames');
  // don't redraw while the customer is typing in one of the boxes
  if (box.contains(document.activeElement) && box.children.length === guestNumber) return;

  box.innerHTML = '';
  for (var i = 0; i < guestNumber; i++) {
    box.appendChild(makeGuestInput(i));
  }
}

// ---------- Summary box (right side) ----------
function drawSummary() {
  var s = selectedService;
  var extraGuests = Math.max(0, guestNumber - s.base_capacity);

  var timeText = '—';
  var arriveText = '—';
  if (selectedSlot !== null) {
    timeText = formatTime(selectedSlot) + ' – ' + formatTime(selectedSlot + s.duration_minutes);
    arriveText = formatTime(selectedSlot - ARRIVE_EARLY);
  }
  var roomText = '—';
  if (selectedRoomId !== null) roomText = findById('room', selectedRoomId).room_code;

  var rows = [
    [L('Service', 'Serbisyo'), serviceName(s)],
    [L('Date', 'Petsa'), prettyDate(selectedDate)],
    [L('Time', 'Oras'), timeText],
    [L('Arrive by', 'Dumating bago ang'), arriveText],
    [L('Room', 'Silid'), roomText],
    [L('Guests', 'Bisita'), guestNumber],
    [L('Base price', 'Pangunahing presyo'), formatPeso(s.base_price)]
  ];
  if (s.extra_person_fee > 0) {
    rows.push([L('Extra guests (', 'Dagdag na bisita (') + extraGuests + ' × ' + formatPeso(s.extra_person_fee) + ')', formatPeso(extraGuests * s.extra_person_fee)]);
  }

  var html = '';
  for (var i = 0; i < rows.length; i++) {
    html += '<div class="sum-row"><span>' + rows[i][0] + '</span><b>' + rows[i][1] + '</b></div>';
  }
  byId('summaryList').innerHTML = html;
  byId('totalPrice').textContent = formatPeso(calculatePrice(s, guestNumber));
}

// ---------- Step 6: review ----------
function getTickedHealthItems() {
  var boxes = document.querySelectorAll('#healthList input');
  var ticked = [];
  for (var i = 0; i < boxes.length; i++) {
    if (boxes[i].checked) ticked.push(boxes[i].value);
  }
  return ticked;
}

function getCleanGuestNames() {
  var names = [];
  for (var i = 0; i < guestNumber; i++) {
    names.push((guestNames[i] || '').trim());
  }
  return names;
}

function drawReview() {
  var s = selectedService;
  var roomText = '—';
  if (selectedRoomId !== null) {
    var room = findById('room', selectedRoomId);
    roomText = room.room_code + ' (' + roomName(room) + ')';
  }
  var timeText = '—';
  if (selectedSlot !== null) timeText = formatTime(selectedSlot) + ' – ' + formatTime(selectedSlot + s.duration_minutes);

  // health items are shown in the chosen language (the database keeps the English words)
  var healthShown = getTickedHealthItems().map(healthText);

  var rows = [
    [L('Customer', 'Kliyente'), safeText(byId('name').value.trim()) + ' · ' + safeText(byId('phone').value.trim()) + ' · ' + safeText(byId('email').value.trim())],
    [L('Service', 'Serbisyo'), serviceName(s)],
    [L('Date & time', 'Petsa at oras'), prettyDate(selectedDate) + ', ' + timeText],
    [L('Room', 'Silid'), roomText],
    [L('Guests', 'Bisita'), safeText(getCleanGuestNames().join(', '))],
    [L('Health declaration', 'Deklarasyon sa kalusugan'), safeText(healthShown.join(', '))]
  ];
  var html = '';
  for (var i = 0; i < rows.length; i++) {
    html += '<div class="sum-row"><span>' + rows[i][0] + '</span><b>' + rows[i][1] + '</b></div>';
  }
  byId('reviewList').innerHTML = html;
}

// ---------- Moving between steps ----------

// Returns '' if the step is OK, otherwise the error message to show
function validateStep(step) {
  if (step === 2) {
    if (selectedDate < getTodayText()) return L('Please choose today or a future date.', 'Pumili ng petsa ngayon o sa hinaharap.');
    if (selectedSlot === null) return L('Please choose a time slot.', 'Pumili ng oras.');
  }
  if (step === 3) {
    if (selectedRoomId === null) return L('Please select an available room.', 'Pumili ng bakanteng silid.');
  }
  if (step === 4) {
    if (getTickedHealthItems().length === 0) return L(
      'Please complete the health declaration (tick "None to declare" if it does not apply).',
      'Kumpletuhin ang deklarasyon sa kalusugan (lagyan ng tsek ang "Walang idedeklara" kung hindi naaangkop).');
  }
  if (step === 5) {
    var fullName = byId('name').value.trim();
    var e;
    e = checkPersonName(fullName, L('Please enter your full name (letters only).', 'Ilagay ang iyong buong pangalan (letra lang).'));
    if (e) return e;
    e = checkPhone(byId('phone').value);
    if (e) return e;
    e = checkEmail(byId('email').value);
    if (e) return e;

    // if guest 1 is empty, use the customer's name
    if (!(guestNames[0] || '').trim()) {
      guestNames[0] = fullName;
      var firstBox = byId('guestNames').children[0];
      if (firstBox) firstBox.value = fullName;
    }
    var names = getCleanGuestNames();
    for (var i = 0; i < names.length; i++) {
      e = checkPersonName(names[i], L('Please type a valid name for guest ' + (i + 1) + '.', 'Maglagay ng wastong pangalan ng bisita ' + (i + 1) + '.'));
      if (e) return e;
    }
  }
  return '';
}

function handleNext() {
  // customers must have an account before booking
  if (!getCurrentCustomer()) {
    byId('stepError').textContent = L('Please create an account or log in before booking.', 'Gumawa ng account o mag-login bago mag-book.');
    openAccountModal('register');
    return;
  }
  var error = validateStep(currentStep);
  byId('stepError').textContent = error;
  if (error) return;

  if (currentStep < 6) {
    goToStep(currentStep + 1);
  } else {
    byId('agree').checked = false;
    byId('confirmBtn').disabled = true;
    byId('termsModal').classList.add('open');
  }
}

function handleBack() {
  if (currentStep > 1) goToStep(currentStep - 1);
}

// ---------- Final step: save the appointment (MySQL first, then a local copy) ----------
async function confirmBooking() {
  var s = selectedService;
  byId('confirmBtn').disabled = true;

  var info = {
    fullName: byId('name').value.trim(),
    customerId: getCurrentCustomer() ? getCurrentCustomer().customer_id : null,
    email: byId('email').value.trim().toLowerCase(),
    phone: cleanPhone(byId('phone').value),
    serviceId: s.service_id,
    roomId: selectedRoomId,
    date: selectedDate,
    start: selectedSlot,
    guestNames: getCleanGuestNames(),
    healthItems: getTickedHealthItems(),
    notes: byId('healthNotes').value.trim()
  };

  // 1) save in MySQL through api/book.php (the server checks everything again)
  var result;
  try {
    var res = await fetch('api/book.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(info)
    });
    result = await res.json();
  } catch (error) {
    byId('termsModal').classList.remove('open');
    byId('stepError').textContent = L('Cannot reach the server. Please try again.', 'Hindi makonekta sa server. Subukan ulit.');
    return;
  }

  byId('termsModal').classList.remove('open');

  if (!result.success) {
    selectedSlot = null;
    selectedRoomId = null;
    await loadDayFromServer(selectedDate);
    goToStep(2);
    byId('stepError').textContent = result.message;
    return;
  }

  // 2) keep a copy in the browser so "My appointments" and the admin page can still show it
  var appointment = createAppointment(info);
  updateRow('appointment', appointment.appointment_id, { server_id: result.appointment_id });
  appointment.server_id = result.appointment_id;

  byId('doneRef').textContent = apptCode(appointment);

  var rows = [
    [L('Customer', 'Kliyente'), safeText(getCustomer(appointment).full_name)],
    [L('Service', 'Serbisyo'), serviceName(s)],
    [L('Room', 'Silid'), getRoom(appointment).room_code],
    [L('Date', 'Petsa'), prettyDate(selectedDate)],
    [L('Time', 'Oras'), formatTime(selectedSlot) + ' – ' + formatTime(selectedSlot + s.duration_minutes)],
    [L('Please arrive by', 'Pakidating bago ang'), formatTime(selectedSlot - ARRIVE_EARLY)],
    [L('Total', 'Kabuuan'), formatPeso(result.total_amount)]
  ];
  var html = '';
  for (var i = 0; i < rows.length; i++) {
    html += '<div class="sum-row"><span>' + rows[i][0] + '</span><b>' + rows[i][1] + '</b></div>';
  }
  byId('doneInfo').innerHTML = html;
  byId('doneModal').classList.add('open');
  loadDayFromServer(selectedDate);
}

// ---------- Customer accounts (register / login / my appointments) ----------
var accountMode = 'login';        // 'login' or 'register'

function getCurrentCustomer() {
  var id = Number(localStorage.getItem(CUSTOMER_KEY));
  if (!id) return null;
  return findById('customer', id);
}

// Banner on the booking page that asks the customer to create an account first
function drawBookingNotice() {
  var box = byId('bookingNotice');
  if (!box) return;
  if (getCurrentCustomer()) {
    box.style.display = 'none';
    box.innerHTML = '';
    return;
  }
  box.style.display = '';
  box.innerHTML = '<div><b>' + L('Create an account before booking', 'Gumawa ng account bago mag-book') + '</b>' +
    '<span>' + L('Register or log in first so we can save your appointment and let you manage it later.',
                 'Mag-register o mag-login muna upang ma-save ang iyong appointment at ma-manage mo ito mamaya.') + '</span></div>' +
    '<div class="notice-actions">' +
      '<button type="button" class="btn solid" data-action="notice-register">' + L('Create account', 'Gumawa ng account') + '</button>' +
      '<button type="button" class="btn brown" data-action="notice-login">' + L('Login', 'Mag-login') + '</button>' +
    '</div>';
}

function drawAccountButton() {
  drawBookingNotice();
  var c = getCurrentCustomer();
  byId('accountBtn').textContent = c ? '👤 ' + c.full_name.split(' ')[0] : L('Login / Register', 'Mag-login / Mag-register');
}

// When logged in: fill step 5 with the account details (email is locked to the account)
function applyAccountToForm() {
  var c = getCurrentCustomer();
  var emailBox = byId('email');
  if (c) {
    if (!byId('name').value.trim()) byId('name').value = c.full_name;
    if (!byId('phone').value.trim()) byId('phone').value = c.phone || '';
    emailBox.value = c.email;
    emailBox.readOnly = true;
  } else {
    emailBox.readOnly = false;
  }
  drawReview();
}

function openAccountModal(mode) {
  accountMode = (mode === 'register') ? 'register' : 'login';
  drawAccountModal();
  byId('accountModal').classList.add('open');
}

function closeAccountModal() {
  byId('accountModal').classList.remove('open');
}

function field(id, label, type, placeholder) {
  return '<div class="field"><label for="' + id + '">' + label + '</label><input type="' + type + '" id="' + id + '" placeholder="' + (placeholder || '') + '"></div>';
}

function drawAccountModal() {
  var c = getCurrentCustomer();
  var html = '';

  if (!c) {
    // ----- login / register form -----
    var reg = (accountMode === 'register');
    html = '<h2>' + L('Your account', 'Iyong account') + '</h2>' +
      '<div class="acct-tabs">' +
        '<button type="button" data-action="mode-login" class="' + (reg ? '' : 'on') + '">' + L('Login', 'Mag-login') + '</button>' +
        '<button type="button" data-action="mode-register" class="' + (reg ? 'on' : '') + '">' + L('Register', 'Mag-register') + '</button>' +
      '</div>';
    if (reg) html += field('acctName', L('Full name', 'Buong pangalan'), 'text', 'Juan Dela Cruz') + field('acctPhone', L('Mobile number', 'Mobile number'), 'tel', '09XX XXX XXXX');
    html += field('acctEmail', 'Email', 'email', 'you@email.com') + field('acctPass', L('Password (6+ characters)', 'Password (6+ na karakter)'), 'password', '');
    if (reg) html += field('acctPass2', L('Confirm password', 'Kumpirmahin ang password'), 'password', '');
    html += '<div class="err" id="acctError"></div>' +
      '<p class="hint">' + L('An account fills in your details when you book and lets you see or cancel your appointments.',
                              'Pinupunan ng account ang iyong detalye sa pag-book at makikita o makakansela mo ang iyong mga appointment.') + '</p>' +
      '<div class="actions">' +
        '<button type="button" class="btn solid" data-action="acct-submit">' + (reg ? L('Create account', 'Gumawa ng account') : L('Login', 'Mag-login')) + '</button>' +
        '<button type="button" class="btn brown" data-action="acct-close">' + L('Close', 'Isara') + '</button>' +
      '</div>';
  } else {
    // ----- logged in: profile + my appointments -----
    var mine = findRows('appointment', function (a) { return a.customer_id === c.customer_id; });
    mine.sort(function (x, y) { return x.start_at < y.start_at ? 1 : -1; });

    html = '<h2>' + L('Hello, ', 'Kumusta, ') + safeText(c.full_name.split(' ')[0]) + '</h2>' +
      '<p class="hint">' + safeText(c.email) + ' · ' + safeText(c.phone || '') + '</p>' +
      '<h3 style="margin-top:14px">' + L('My appointments', 'Aking mga appointment') + '</h3>';

    if (mine.length === 0) html += '<p class="hint" style="margin-top:8px">' + L('No appointments yet.', 'Wala pang appointment.') + '</p>';

    for (var i = 0; i < mine.length; i++) {
      var a = mine[i];
      var status = getAppointmentStatus(a);
      var label = (status === 'booked') ? L('Upcoming', 'Paparating') : status;
      html += '<div class="my-appt"><div><b>' + apptCode(a) + ' · ' + serviceName(getService(a)) + '</b>' +
        '<small>' + prettyDate(apptDate(a)) + ' · ' + formatTime(apptStart(a)) + ' – ' + formatTime(apptEnd(a)) + ' · ' + getRoom(a).room_code + ' · ' + formatPeso(a.total_amount) + '</small></div>' +
        '<div><span class="pill ' + status + '">' + label + '</span> ';
      if (status === 'booked') {
        html += '<button type="button" class="sbtn danger" data-action="cust-cancel" data-id="' + a.appointment_id + '">' + L('Cancel', 'Kanselahin') + '</button>';
      }
      html += '</div></div>';
    }

    html += '<div class="actions">' +
      '<button type="button" class="btn solid" data-action="acct-book">' + L('Book a session', 'Mag-book ng sesyon') + '</button>' +
      '<button type="button" class="btn brown" data-action="acct-logout">' + L('Log out', 'Mag-logout') + '</button>' +
      '<button type="button" class="btn" data-action="acct-close">' + L('Close', 'Isara') + '</button>' +
    '</div>';
  }
  byId('accountBody').innerHTML = html;
}

function submitAccount() {
  var err = byId('acctError');
  var email = byId('acctEmail').value.trim().toLowerCase();
  var pass = byId('acctPass').value;
  var existing = findRows('customer', function (c) { return c.email === email; })[0];
  var customer;

  var emailError = checkEmail(email);
  if (emailError) { err.textContent = emailError; return; }

  if (accountMode === 'login') {
    if (!existing || !existing.password_hash || existing.password_hash !== simpleHash(pass)) {
      err.textContent = L('Wrong email or password.', 'Maling email o password.');
      return;
    }
    customer = existing;
  } else {
    var fullName = byId('acctName').value.trim();
    var phone = cleanPhone(byId('acctPhone').value);
    var nameError = checkPersonName(fullName, L('Please enter your full name (letters only).', 'Ilagay ang iyong buong pangalan (letra lang).'));
    if (nameError) { err.textContent = nameError; return; }
    var phoneError = checkPhone(phone);
    if (phoneError) { err.textContent = phoneError; return; }
    if (pass.length < 6) { err.textContent = L('Password must be at least 6 characters.', 'Dapat hindi bababa sa 6 na karakter ang password.'); return; }
    if (pass !== byId('acctPass2').value) { err.textContent = L('Passwords do not match.', 'Hindi magkatugma ang mga password.'); return; }
    if (existing && existing.password_hash) { err.textContent = L('This email is already registered. Please log in.', 'Nakarehistro na ang email na ito. Mag-login.'); return; }

    if (existing) {
      // this email booked before as a guest -> turn that customer into an account (keeps old bookings)
      updateRow('customer', existing.customer_id, { full_name: fullName, phone: phone, password_hash: simpleHash(pass) });
      customer = existing;
    } else {
      customer = insertRow('customer', { full_name: fullName, email: email, phone: phone, password_hash: simpleHash(pass), created_at: nowIso() });
    }
  }

  localStorage.setItem(CUSTOMER_KEY, customer.customer_id);
  drawAccountButton();
  applyAccountToForm();
  drawAccountModal();
}

function handleAccountClick(event) {
  var action = event.target.getAttribute('data-action');
  if (!action) return;

  if (action === 'mode-login' || action === 'mode-register') {
    accountMode = (action === 'mode-register') ? 'register' : 'login';
    drawAccountModal();
  }
  if (action === 'acct-submit') submitAccount();
  if (action === 'acct-close') closeAccountModal();
  if (action === 'acct-book') {
    closeAccountModal();
    location.hash = '#book';
  }
  if (action === 'acct-logout') {
    localStorage.removeItem(CUSTOMER_KEY);
    byId('name').value = '';
    byId('phone').value = '';
    byId('email').value = '';
    drawAccountButton();
    applyAccountToForm();
    closeAccountModal();
  }
  if (action === 'cust-cancel') {
    var a = findById('appointment', Number(event.target.getAttribute('data-id')));
    var me = getCurrentCustomer();
    if (!a || !me || a.customer_id !== me.customer_id) return;     // you can only cancel your own
    var late = hoursUntilAppointment(a) < 6;
    var message = late
      ? L('This is less than 6 hours before your appointment, so any downpayment is forfeited. Cancel anyway?',
          'Wala pang 6 oras bago ang iyong appointment, kaya mawawala ang anumang downpayment. Kanselahin pa rin?')
      : L('Cancel this appointment?', 'Kanselahin ang appointment na ito?');
    if (!confirm(message)) return;
    cancelAppointmentRecord(a.appointment_id, 'Cancelled by customer', null);
    drawAccountModal();
    redrawBooking();
  }
}

// ---------- Connect the booking buttons ----------
function setupCustomerSite() {

  // phone menu button
  byId('menuBtn').onclick = function () {
    byId('menu').classList.toggle('open');
  };

  // account button + window
  byId('accountBtn').onclick = function () { openAccountModal('login'); };
  byId('bookingNotice').onclick = function (event) {
    var action = event.target.getAttribute('data-action');
    if (action === 'notice-register') openAccountModal('register');
    if (action === 'notice-login') openAccountModal('login');
  };
  byId('accountBody').onclick = handleAccountClick;
  byId('accountBody').onkeydown = function (event) {
    if (event.key === 'Enter' && event.target.tagName === 'INPUT') submitAccount();
  };
  byId('accountModal').onclick = function (event) {
    if (event.target === byId('accountModal')) closeAccountModal();
  };

  // language buttons (EN / FIL)
  var langButtons = document.querySelectorAll('#langSwitch button');
  for (var lb = 0; lb < langButtons.length; lb++) {
    langButtons[lb].onclick = function () {
      setLanguage(this.getAttribute('data-lang'));
    };
  }

  // first service = the first one in the SERVICE table
  selectedService = getActiveServices()[0];
  guestNumber = selectedService.base_capacity;

  // date input: today up to 60 days ahead
  var dateInput = byId('date');
  var lastDate = new Date();
  lastDate.setDate(lastDate.getDate() + 60);
  dateInput.min = getTodayText();
  dateInput.max = dateToText(lastDate);
  dateInput.value = selectedDate;
  dateInput.onchange = function () {
    selectedDate = dateInput.value || getTodayText();
    selectedSlot = null;
    selectedRoomId = null;
    redrawBooking();
    loadDayFromServer(selectedDate);
  };

  // guest + and -
  byId('guestMinus').onclick = function () {
    if (guestNumber > getMinGuests(selectedService)) guestNumber = guestNumber - 1;
    redrawBooking();
  };
  byId('guestPlus').onclick = function () {
    if (guestNumber < selectedService.max_capacity) guestNumber = guestNumber + 1;
    redrawBooking();
  };

  // health boxes: "None to declare" cannot be ticked together with the others
  var healthBoxes = document.querySelectorAll('#healthList input');
  for (var h = 0; h < healthBoxes.length; h++) {
    healthBoxes[h].onchange = function () {
      if (this.id === 'healthNone' && this.checked) {
        for (var x = 0; x < healthBoxes.length; x++) {
          if (healthBoxes[x] !== this) healthBoxes[x].checked = false;
        }
      } else if (this.id !== 'healthNone' && this.checked) {
        byId('healthNone').checked = false;
      }
      drawReview();
    };
  }

  // update the review when details change
  var detailBoxes = ['name', 'phone', 'email'];
  for (var d = 0; d < detailBoxes.length; d++) {
    byId(detailBoxes[d]).oninput = drawReview;
  }

  // Back / Next
  byId('stepBack').onclick = handleBack;
  byId('stepNext').onclick = handleNext;

  // Terms pop-up
  byId('agree').onchange = function () {
    byId('confirmBtn').disabled = !byId('agree').checked;
  };
  byId('confirmBtn').onclick = confirmBooking;
  byId('termsClose').onclick = function () {
    byId('termsModal').classList.remove('open');
  };
  byId('termsModal').onclick = function (event) {
    if (event.target === byId('termsModal')) byId('termsModal').classList.remove('open');
  };

  // after booking: go home with a fresh empty form
  byId('doneHome').onclick = function (event) {
    event.preventDefault();
    location.hash = '#home';
    location.reload();
  };

  drawServiceCards();
  redrawBooking();
  drawAccountButton();
  applyAccountToForm();                     // logged-in customers get their details filled in
  setupGallery();                           // clicking a gallery picture opens its info
  setInterval(function () { loadDayFromServer(selectedDate); }, 60000);   // refresh once a minute (past slots + new bookings)
}

/* =====================================================================
   GALLERY INFO POP-UP (click a picture to read about it)
   Order matches the 6 tiles in index.html (g1 ... g6).
   service = the service code the "Book this" button will choose ('' = no button)
   ===================================================================== */

var GALLERY_INFO = [
  { service: 'FL',
    title: ['Family Spa Lounge', 'Family Spa Lounge'],
    text: ['A spacious private lounge made for families and barkadas. Relax together on plush sofas with warm lighting, a TV and garden views, while your therapists look after everyone.',
           'Maluwag na pribadong lounge para sa pamilya at barkada. Magpahinga nang sama-sama sa malalambot na sofa na may mainit na ilaw, TV at tanaw na hardin, habang inaalagaan ng aming mga therapist ang lahat.'],
    facts: function () { return factsOfService('FL', ['Rooms: FL-1 · FL-2', 'Silid: FL-1 · FL-2']); } },

  { service: 'CS',
    title: ['Couples Suite', 'Suite para sa Magkapareha'],
    text: ['A romantic private suite for two, with soft glowing lights, a cozy bed setup and a calm, intimate mood. Perfect for anniversaries, dates or simply unwinding side by side.',
           'Romantikong pribadong suite para sa dalawa, na may malambot na ilaw, komportableng higaan at kalmadong kapaligiran. Perpekto para sa anibersaryo, date, o simpleng pagpapahinga nang magkasama.'],
    facts: function () { return factsOfService('CS', ['Rooms: CS-1 · CS-2', 'Silid: CS-1 · CS-2']); } },

  { service: 'SR',
    title: ['Single Room', 'Solong Silid'],
    text: ['A quiet private treatment room for one guest, with natural wood details, warm lamps and fresh greenery. Your own space to switch off completely.',
           'Tahimik na pribadong silid para sa isang bisita, na may kahoy na disenyo, mainit na ilaw at sariwang halaman. Sarili mong espasyo upang tuluyang makapagpahinga.'],
    facts: function () { return factsOfService('SR', ['Rooms: SR-1 · SR-2 · SR-3', 'Silid: SR-1 · SR-2 · SR-3']); } },

  { service: 'SR',
    title: ['Swedish & Deep-Tissue Massage', 'Swedish at Deep-Tissue na Masahe'],
    text: ['Our therapeutic massage treatments. Swedish massage uses long, gentle strokes to relax the whole body, while deep-tissue massage uses firmer pressure to ease tight, tired muscles.',
           'Ang aming therapeutic na masahe. Ang Swedish massage ay gumagamit ng mahahaba at banayad na haplos upang pahingahin ang buong katawan, habang ang deep-tissue ay mas madiin upang paluwagin ang masikip at pagod na kalamnan.'],
    facts: function () {
      return [L('Tell us your pressure preference in the booking notes', 'Sabihin ang gusto mong diin ng masahe sa mga tala ng booking'),
              L('Please declare any injury, pregnancy or condition when booking', 'Pakideklara ang anumang pinsala, pagbubuntis o kondisyon sa pag-book')]
              .concat(factsOfService('SR', ['Available in our Single Room', 'Makukuha sa aming Solong Silid']));
    } },

  { service: 'CS',
    title: ['Herbal Tea Ritual', 'Ritwal ng Herbal na Tsaa'],
    text: ['A warm cup of herbal tea served with chamomile flowers to begin or end your visit. It is a calming little ritual included with our Couples Suite.',
           'Isang mainit na tasa ng herbal na tsaa na may bulaklak ng chamomile para simulan o tapusin ang iyong pagbisita. Isang nakagagaang munting ritwal na kasama sa aming Couples Suite.'],
    facts: function () {
      return [L('Complimentary with the Couples Suite', 'Libre kasama ng Couples Suite')]
              .concat(factsOfService('CS', ['Rooms: CS-1 · CS-2', 'Silid: CS-1 · CS-2']));
    } },

  { service: '',
    title: ['Quiet Garden', 'Tahimik na Hardin'],
    text: ['A peaceful garden with a stone path and a small wooden pavilion, part of the Bella Vista estate. A lovely place to breathe in the fresh air before or after your session.',
           'Payapang hardin na may batong daanan at maliit na kubong kahoy, bahagi ng Bella Vista estate. Magandang lugar upang lumanghap ng sariwang hangin bago o pagkatapos ng iyong sesyon.'],
    facts: function () {
      return [L('Part of the Bella Vista estate', 'Bahagi ng Bella Vista estate'),
              L('Please keep silence and low volume to protect the calm', 'Panatilihin ang katahimikan at mababang volume upang mapangalagaan ang kapayapaan')];
    } }
];

// price / duration / capacity lines taken from the SERVICE table, plus one extra line
function factsOfService(code, extraLine) {
  var s = findRows('service', function (x) { return x.service_code === code; })[0];
  var list = [];
  if (s) {
    list.push(L('Price: ', 'Presyo: ') + formatPeso(s.base_price) + ' / ' + durationText(s.duration_minutes).toLowerCase());
    list.push(describeCapacity(s));
    if (s.extra_person_fee > 0) list.push(L('Extra guest: ', 'Dagdag na bisita: ') + formatPeso(s.extra_person_fee) + L(' each', ' bawat isa'));
  }
  list.push(L(extraLine[0], extraLine[1]));
  return list;
}

var openGalleryIndex = -1;

function drawGalleryModal() {
  var item = GALLERY_INFO[openGalleryIndex];
  if (!item) return;
  var tile = document.querySelectorAll('.gallery .tile')[openGalleryIndex];
  var img = tile ? tile.querySelector('img') : null;

  var html = '';
  if (img) html += '<img class="gal-img" src="' + img.getAttribute('src') + '" alt="' + safeText(L(item.title[0], item.title[1])) + '">';
  html += '<h2>' + L(item.title[0], item.title[1]) + '</h2><p>' + L(item.text[0], item.text[1]) + '</p><ul class="terms">';
  var facts = item.facts();
  for (var i = 0; i < facts.length; i++) html += '<li><span>' + facts[i] + '</span></li>';
  html += '</ul><div class="actions">';
  if (item.service) html += '<button type="button" class="btn solid" data-action="gal-book">' + L('Book this', 'I-book ito') + '</button>';
  html += '<button type="button" class="btn brown" data-action="gal-close">' + L('Close', 'Isara') + '</button></div>';
  byId('galleryBody').innerHTML = html;
}

function openGallery(index) {
  openGalleryIndex = index;
  drawGalleryModal();
  byId('galleryModal').classList.add('open');
}

function closeGallery() {
  byId('galleryModal').classList.remove('open');
  openGalleryIndex = -1;
}

function setupGallery() {
  // small extra styles for the pop-up
  var style = document.createElement('style');
  style.textContent =
    '.gal-img{width:100%;height:260px;object-fit:cover;border-radius:14px;margin-bottom:14px;display:block}' +
    '#galleryBody p{margin-bottom:6px;font-size:1.08rem}';
  document.head.appendChild(style);

  // the pop-up itself
  var modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'galleryModal';
  modal.innerHTML = '<div class="box" id="galleryBody"></div>';
  byId('website').appendChild(modal);

  modal.onclick = function (event) {
    if (event.target === modal) closeGallery();
    var el = event.target.closest ? event.target.closest('[data-action]') : null;
    if (!el) return;
    var action = el.getAttribute('data-action');
    if (action === 'gal-close') closeGallery();
    if (action === 'gal-book') {
      var code = GALLERY_INFO[openGalleryIndex].service;
      closeGallery();
      chooseService(code);
      currentStep = 2;
      location.hash = '#book';
    }
  };
  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modal.classList.contains('open')) closeGallery();
  });

  // make every picture clickable (mouse or keyboard)
  var tiles = document.querySelectorAll('.gallery .tile');
  for (var i = 0; i < tiles.length; i++) {
    (function (index) {
      tiles[index].setAttribute('tabindex', '0');
      tiles[index].setAttribute('role', 'button');
      tiles[index].onclick = function () { openGallery(index); };
      tiles[index].onkeydown = function (event) {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openGallery(index); }
      };
    })(i);
  }
}

/* =====================================================================
   7. ADMIN PAGE  (stays in English — it is for the staff)
   ===================================================================== */

var adminDate = getTodayText();       // the day the admin is looking at
var adminView = 'calendar';           // 'calendar', 'therapists' or 'reports'
var openAppointmentId = null;         // appointment shown in the details pop-up
var cancelling = false;               // true while the cancel form is open in the pop-up

var PAGE_TITLES = {
  calendar: 'Appointment Schedule',
  therapists: 'Therapist Assignment',
  reports: 'Daily Reports'
};

// Finds the nearest element with data-action, even if the click landed on something inside it
function actionEl(event) {
  return (event.target && event.target.closest) ? event.target.closest('[data-action]') : null;
}

// ---------- Login (uses the USER table) ----------

function getCurrentUser() {
  var id = Number(sessionStorage.getItem(LOGIN_KEY));
  if (!id) return null;
  return findById('user', id);
}

function checkLogin() {
  var user = getCurrentUser();
  if (user) {
    byId('loginPage').style.display = 'none';
    byId('dashboard').classList.add('on');
    byId('whoAmI').textContent = user.full_name + ' (' + user.role.replace('_', ' ') + ')';

    // hide things that only a manager may use
    var managerOnly = document.querySelectorAll('[data-role="manager"]');
    for (var i = 0; i < managerOnly.length; i++) {
      managerOnly[i].style.display = (user.role === 'manager') ? '' : 'none';
    }
    redrawAdmin();
  } else {
    byId('username').value = '';                // empty login form every time
    byId('password').value = '';
    byId('loginError').textContent = '';
    byId('loginPage').style.display = 'grid';
    byId('dashboard').classList.remove('on');
  }
}

function handleLogin(event) {
  event.preventDefault();
  var login = byId('username').value.trim().toLowerCase();
  var hash = simpleHash(byId('password').value);

  var matches = findRows('user', function (u) {
    var nameMatches = (u.username.toLowerCase() === login || u.email.toLowerCase() === login);
    return u.is_active && nameMatches && u.password_hash === hash;
  });

  if (matches.length > 0) {
    sessionStorage.setItem(LOGIN_KEY, matches[0].user_id);
    byId('loginError').textContent = '';
    checkLogin();
  } else {
    byId('loginError').textContent = 'Wrong username or password.';
  }
}

// Remember WHICH staff user touched an appointment (appointment.managed_by)
function touchAppointment(appointmentId) {
  var user = getCurrentUser();
  if (user) updateRow('appointment', appointmentId, { managed_by: user.user_id });
}

function redrawAdmin() {
  if (!getCurrentUser()) return;
  if (adminView === 'calendar') drawCalendar();
  else if (adminView === 'therapists') drawTherapists();
  else if (adminView === 'reports') drawReports();
  if (byId('detailModal').classList.contains('open')) drawDetails();
}

var toastTimer = null;
function showToast(message) {
  var toast = byId('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
}

// Appointments of the day the admin is viewing, sorted by time
function getAppointmentsOfDay(includeCancelled) {
  var list = findRows('appointment', function (a) {
    if (apptDate(a) !== adminDate) return false;
    if (a.status === 'cancelled' && !includeCancelled) return false;
    return true;
  });
  list.sort(function (x, y) { return apptStart(x) - apptStart(y); });
  return list;
}

// ---------- Manual status (Booked / Active / Cleaning / Done) ----------

var STATUS_CHOICES = [
  ['', 'Auto (by time)'],
  ['booked', 'Booked'],
  ['active', 'Active'],
  ['cleaning', 'Cleaning'],
  ['done', 'Done']
];

// A dropdown that lets staff set the status by hand
function makeStatusSelect(a) {
  if (a.status === 'cancelled') return '<span class="pill cancelled">cancelled</span>';
  var current = a.status_override || '';
  var html = '<select class="status-select" data-action="set-status" data-appt="' + a.appointment_id + '">';
  for (var i = 0; i < STATUS_CHOICES.length; i++) {
    var value = STATUS_CHOICES[i][0];
    var text = (value === '') ? 'Auto – ' + getAppointmentStatus(Object.assign({}, a, { status_override: null })) : STATUS_CHOICES[i][1];
    html += '<option value="' + value + '"' + (value === current ? ' selected' : '') + '>' + text + '</option>';
  }
  return html + '</select>';
}

function setAppointmentStatus(appointmentId, value) {
  var a = findById('appointment', appointmentId);
  if (!a || a.status === 'cancelled') return;
  updateRow('appointment', appointmentId, { status_override: value || null });

  // keep the cleaning task in step with the status
  var task = getCleaningTask(a);
  if (task && value !== '') {
    updateRow('cleaning_task', task.cleaning_id, { status: (value === 'done') ? 'done' : 'scheduled' });
  }

  touchAppointment(appointmentId);
  showToast('Status set to ' + getAppointmentStatus(a));
  redrawAdmin();
}

// ---------- A. SCHEDULE CALENDAR ----------

function positionPercent(minutes) {
  return (minutes - OPEN_TIME) / (CLOSE_TIME - OPEN_TIME) * 100;
}

function drawCalendar() {
  var appointments = getAppointmentsOfDay(false);
  var isToday = (adminDate === getTodayText());
  var now = getNowMinutes();
  var totalMinutes = CLOSE_TIME - OPEN_TIME;

  // hour labels
  var html = '<div class="cal-head"><div></div><div class="hours">';
  for (var t = OPEN_TIME; t <= CLOSE_TIME; t += 60) {
    html += '<span style="left:' + positionPercent(t) + '%">' + formatTime(t).replace(':00', '') + '</span>';
  }
  html += '</div></div>';

  // one row for every room in the ROOM table
  for (var r = 0; r < db.room.length; r++) {
    var room = db.room[r];
    html += '<div class="cal-row"><div class="rn">' + room.room_code + '<small>' + room.room_name + '</small></div><div class="track">';

    for (var i = 0; i < appointments.length; i++) {
      var a = appointments[i];
      if (a.room_id !== room.room_id) continue;

      var status = getAppointmentStatus(a);
      var start = apptStart(a);
      var end = apptEnd(a);
      var therapists = getTherapistsOf(a);
      var therapistText = '';
      if (therapists.length > 0) therapistText = ' · ' + safeText(therapists[0].full_name.split(' ')[0]);

      html += '<div class="blk ' + status + '" data-id="' + a.appointment_id + '" style="left:' + positionPercent(start) + '%;width:' + ((end - start) / totalMinutes * 100) + '%">' +
        '<b>' + safeText(getCustomer(a).full_name) + '</b>' +
        '<small>' + formatTime(start) + '–' + formatTime(end) + ' · ' + a.guest_count + ' pax' + therapistText + '</small></div>';

      // yellow striped cleaning block after the session
      var cleaningMinutes = Math.min(CLEANING_GAP, CLOSE_TIME - end);
      if (cleaningMinutes > 0) {
        var task = getCleaningTask(a);
        var css = 'blk cleaning';
        var text = '🧹';
        if (status === 'cleaning') { css += ' live'; text = 'CLEANING'; }
        if (task && task.status === 'done') text = '✓';
        html += '<div class="' + css + '" style="left:' + positionPercent(end) + '%;width:' + (cleaningMinutes / totalMinutes * 100) + '%">' + text + '</div>';
      }
    }

    if (isToday && now >= OPEN_TIME && now <= CLOSE_TIME) {
      html += '<div class="nowline" style="left:' + positionPercent(now) + '%"></div>';
    }
    html += '</div></div>';
  }
  var cancelledList = getAppointmentsOfDay(true).filter(function (x) { return x.status === 'cancelled'; });
  if (cancelledList.length > 0) {
    html += '<div class="d-section"><h4>Cancelled on this date (' + cancelledList.length + ')</h4>';
    for (var cq = 0; cq < cancelledList.length; cq++) {
      var cx = cancelledList[cq];
      html += '<div class="pay-row cx-row" data-cid="' + cx.appointment_id + '">' + apptCode(cx) + ' · ' + getRoom(cx).room_code + ' · ' + formatTime(apptStart(cx)) + ' · ' +
        safeText(getCustomer(cx).full_name) + (cx.cancel_reason ? ' · <small>' + safeText(cx.cancel_reason) + '</small>' : '') + '</div>';
    }
    html += '</div>';
  }
  byId('calendarBox').innerHTML = html;
  var cxRows = document.querySelectorAll('.cx-row[data-cid]');
  for (var cr = 0; cr < cxRows.length; cr++) {
    cxRows[cr].onclick = function () { openDetails(Number(this.getAttribute('data-cid'))); };
  }

  var blocks = document.querySelectorAll('.blk[data-id]');
  for (var k = 0; k < blocks.length; k++) {
    blocks[k].onclick = function () {
      openDetails(Number(this.getAttribute('data-id')));
    };
  }
}

// ---------- Details pop-up ----------

function openDetails(appointmentId) {
  openAppointmentId = appointmentId;
  cancelling = false;
  byId('detailModal').classList.add('open');
  drawDetails();
}

function drawDetails() {
  var a = findById('appointment', openAppointmentId);
  if (!a) return;

  var customer = getCustomer(a);
  var service = getService(a);
  var room = getRoom(a);
  var health = getHealth(a);
  var cleaning = getCleaningTask(a);
  var manager = getManager(a);
  var paid = getPaidAmount(a);
  var balance = a.total_amount - paid;

  byId('detailTitle').textContent = apptCode(a) + ' · ' + room.room_code;

  // guest names
  var guestNamesList = [];
  var guests = getGuests(a);
  for (var g = 0; g < guests.length; g++) guestNamesList.push(safeText(guests[g].guest_name));

  // health text
  var healthInfo = 'No declaration';
  if (health) {
    var flags = [];
    if (health.is_pregnant) flags.push('pregnant');
    if (health.has_injury) flags.push('injury');
    if (health.has_medical_condition) flags.push('medical condition');
    healthInfo = (flags.length > 0 ? '<b class="warn-text">⚠ ' + flags.join(', ') + '</b><br>' : '') + safeText(health.details);
  }

  var rows = [
    ['Customer', safeText(customer.full_name) + '<br>' + safeText(customer.phone) + '<br>' + safeText(customer.email)],
    ['Service', service.service_name],
    ['Date & time', prettyDate(apptDate(a)) + '<br>' + formatTime(apptStart(a)) + ' – ' + formatTime(apptEnd(a)) + ' (+30 min cleaning)'],
    ['Guests (' + a.guest_count + ')', guestNamesList.join(', ')],
    ['Health declaration', healthInfo],
    ['Total / Paid / Balance', formatPeso(a.total_amount) + ' / ' + formatPeso(paid) + ' / ' + formatPeso(balance)],
    ['Status', makeStatusSelect(a)],
    ['Managed by', manager ? safeText(manager.full_name) : 'Nobody yet'],
    ['Account', customer.password_hash ? 'Registered user' : 'Guest (no account)'],
    a.status === 'cancelled'
      ? ['Cancelled', safeText(a.cancel_reason || 'No reason given') + '<br><small>' +
          (a.cancelled_by ? 'by ' + safeText((findById('user', a.cancelled_by) || { full_name: 'staff' }).full_name) : 'by the customer') +
          (a.late_cancellation ? ' · late cancellation (under 6 h)' : '') + '</small>']
      : ['Booked on', new Date(a.created_at).toLocaleString('en-PH')]
  ];
  var html = '';
  for (var i = 0; i < rows.length; i++) {
    html += '<div class="sum-row"><span>' + rows[i][0] + '</span><b>' + rows[i][1] + '</b></div>';
  }

  // ----- therapists section -----
  html += '<div class="d-section"><h4>Therapists</h4>' + makeTherapistChips(a) + makeTherapistSelect(a) + '</div>';

  // ----- payments section -----
  html += '<div class="d-section"><h4>Payments</h4>';
  var payments = getPayments(a);
  if (payments.length === 0) html += '<p class="hint">No payment recorded yet.</p>';
  for (var p = 0; p < payments.length; p++) {
    var payer = findById('user', payments[p].recorded_by);
    html += '<div class="pay-row">' + formatPeso(payments[p].amount) + ' · ' + payments[p].payment_method.replace('_', ' ') +
      ' · <span class="pill ' + (payments[p].payment_status === 'paid' ? 'done' : 'cleaning') + '">' + payments[p].payment_status + '</span>' +
      ' <small>by ' + (payer ? safeText(payer.full_name) : '?') + '</small></div>';
  }
  if (a.status !== 'cancelled') {
    html += '<div class="pay-form">' +
      '<input type="number" id="payAmount" min="1" value="' + Math.max(balance, 0) + '">' +
      '<select id="payMethod"><option value="cash">Cash</option><option value="gcash">GCash</option><option value="card">Card</option><option value="bank_transfer">Bank transfer</option></select>' +
      '<select id="payStatus"><option value="paid">Paid</option><option value="pending">Pending</option></select>' +
      '<button type="button" class="sbtn" data-action="add-payment">Record</button></div>';
  }
  html += '</div>';

  // ----- cleaning section -----
  if (cleaning) {
    html += '<div class="d-section"><h4>Cleaning task</h4><div class="pay-row">' +
      formatTime(timeToMinutes(cleaning.scheduled_start.slice(11, 16))) + ' – ' + formatTime(timeToMinutes(cleaning.scheduled_end.slice(11, 16))) +
      ' · ' + room.room_code + ' · <span class="pill ' + (cleaning.status === 'done' ? 'done' : 'cleaning') + '">' + cleaning.status + '</span> ';
    if (cleaning.status === 'scheduled') {
      html += '<button type="button" class="sbtn" data-action="clean-done">Mark room cleaned</button>';
    }
    html += '</div></div>';
  }

  // ----- cancel form (opens when "Cancel appointment" is pressed) -----
  if (cancelling && a.status !== 'cancelled') {
    var late = hoursUntilAppointment(a) < 6;
    html += '<div class="d-section cancel-box"><h4>Cancel this appointment</h4>' +
      (late ? '<p class="hint warn">Less than 6 hours before the appointment - any downpayment (' + formatPeso(paid) + ') is forfeited by the policy.</p>'
            : '<p class="hint">More than 6 hours ahead - normal cancellation.</p>') +
      '<div class="pay-form cancel-form">' +
        '<select id="cancelReason"><option>Customer request</option><option>No-show</option><option>Therapist unavailable</option><option>Room problem</option><option>Duplicate booking</option><option>Other</option></select>' +
        '<input type="text" id="cancelNote" placeholder="Note (optional)">' +
        '<button type="button" class="sbtn danger" data-action="confirm-cancel">Confirm cancel</button>' +
        '<button type="button" class="sbtn" data-action="abort-cancel">Keep booking</button>' +
      '</div></div>';
  }

  byId('detailBody').innerHTML = html;
  byId('cancelBookingBtn').style.display = (a.status === 'cancelled' || cancelling) ? 'none' : '';
}

// ---------- Therapist helpers (used in the pop-up AND the Therapists tab) ----------

// the chips with an × button
function makeTherapistChips(a) {
  var therapists = getTherapistsOf(a);
  if (therapists.length === 0) return '<span class="hint">No therapist assigned. </span>';
  var html = '';
  for (var i = 0; i < therapists.length; i++) {
    html += '<span class="chip-x">' + safeText(therapists[i].full_name) +
      '<button type="button" title="Remove therapist" data-action="remove-therapist" data-appt="' + a.appointment_id + '" data-therapist="' + therapists[i].therapist_id + '">×</button></span>';
  }
  return html;
}

// the dropdown to add one more therapist (busy ones are greyed out)
function makeTherapistSelect(a) {
  if (a.status === 'cancelled') return '';
  var assigned = getTherapistsOf(a);
  var html = '<select data-action="add-therapist" data-appt="' + a.appointment_id + '"><option value="">+ Add therapist…</option>';
  for (var i = 0; i < db.therapist.length; i++) {
    var t = db.therapist[i];
    if (!t.is_active) continue;

    var alreadyAssigned = false;
    for (var j = 0; j < assigned.length; j++) {
      if (assigned[j].therapist_id === t.therapist_id) alreadyAssigned = true;
    }
    if (alreadyAssigned) continue;

    var busy = isTherapistBusy(t.therapist_id, apptDate(a), apptStart(a), apptEnd(a) - apptStart(a), a.appointment_id);
    var off = !isTherapistOnDuty(t);
    html += '<option value="' + t.therapist_id + '"' + (busy || off ? ' disabled' : '') + '>' + t.full_name + (off ? ' (off duty)' : busy ? ' (busy)' : '') + '</option>';
  }
  return html + '</select>';
}

function addTherapist(appointmentId, therapistId) {
  var t = findById('therapist', therapistId);
  var appt = findById('appointment', appointmentId);
  if (!t || !appt) return;
  if (!isTherapistOnDuty(t)) { showToast(t.full_name + ' is off duty'); redrawAdmin(); return; }
  if (isTherapistBusy(therapistId, apptDate(appt), apptStart(appt), apptEnd(appt) - apptStart(appt), appointmentId)) {
    showToast(t.full_name + ' is busy at that time'); redrawAdmin(); return;
  }
  insertRow('appointment_therapist', { appointment_id: appointmentId, therapist_id: therapistId });
  touchAppointment(appointmentId);
  showToast('Therapist assigned');
  redrawAdmin();
}

function removeTherapist(appointmentId, therapistId) {
  deleteRows('appointment_therapist', function (l) {
    return l.appointment_id === appointmentId && l.therapist_id === therapistId;
  });
  touchAppointment(appointmentId);
  showToast('Therapist removed');
  redrawAdmin();
}

// ---------- Buttons inside the details pop-up ----------

function handleDetailClick(event) {
  var el = actionEl(event);
  if (!el) return;
  var action = el.getAttribute('data-action');
  var id = openAppointmentId;

  if (action === 'remove-therapist') {
    removeTherapist(id, Number(el.getAttribute('data-therapist')));
  }

  if (action === 'add-payment') {
    var amount = Number(byId('payAmount').value);
    if (!(amount > 0)) {
      showToast('Type an amount first');
      return;
    }
    var user = getCurrentUser();
    insertRow('payment', {
      appointment_id: id,
      recorded_by: user.user_id,
      amount: amount,
      payment_method: byId('payMethod').value,
      payment_status: byId('payStatus').value,
      paid_at: nowIso()
    });
    touchAppointment(id);
    showToast('Payment recorded');
    redrawAdmin();
  }

  if (action === 'confirm-cancel') {
    var reason = byId('cancelReason').value;
    var note = byId('cancelNote').value.trim();
    cancelAppointmentRecord(id, reason + (note ? ' - ' + note : ''), getCurrentUser().user_id);
    cancelling = false;
    showToast('Appointment cancelled');
    redrawAdmin();
    return;
  }
  if (action === 'abort-cancel') {
    cancelling = false;
    drawDetails();
    return;
  }

  if (action === 'clean-done') {
    var task = getCleaningTask(findById('appointment', id));
    updateRow('cleaning_task', task.cleaning_id, { status: 'done' });
    touchAppointment(id);
    showToast('Room marked as cleaned');
    redrawAdmin();
  }
}

function handleDetailChange(event) {
  var el = actionEl(event);
  if (!el) return;
  var action = el.getAttribute('data-action');
  if (action === 'add-therapist' && el.value) addTherapist(openAppointmentId, Number(el.value));
  if (action === 'set-status') setAppointmentStatus(openAppointmentId, el.value);
}

// "Cancel appointment" button: open the cancel form (reason + confirm)
function startCancelFlow() {
  cancelling = true;
  drawDetails();
}

// ---------- B. THERAPISTS TAB ----------

function drawTherapists() {
  drawRoster();
  var appointments = getAppointmentsOfDay(false);

  if (appointments.length === 0) {
    byId('assignTable').innerHTML = '<div class="empty">No appointments on this date. Click "+ Sample data" to see an example.</div>';
  } else {
    var html = '<table class="tbl"><thead><tr><th>Time</th><th>Room</th><th>Client</th><th>Pax</th><th>Status</th><th>Therapists</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < appointments.length; i++) {
      var a = appointments[i];
      html += '<tr><td>' + formatTime(apptStart(a)) + ' – ' + formatTime(apptEnd(a)) + '</td>' +
        '<td><b>' + getRoom(a).room_code + '</b></td>' +
        '<td>' + safeText(getCustomer(a).full_name) + '</td>' +
        '<td>' + a.guest_count + '</td>' +
        '<td>' + makeStatusSelect(a) + '</td>' +
        '<td>' + makeTherapistChips(a) + makeTherapistSelect(a) + '</td>' +
        '<td><button type="button" class="sbtn danger" data-action="cancel-booking" data-appt="' + a.appointment_id + '">Cancel</button></td></tr>';
    }
    html += '</tbody></table>';
    byId('assignTable').innerHTML = html;
  }
  byId('therapistList').innerHTML = makeTherapistScheduleHtml(appointments);
}

// ---------- Therapist roster: on duty / off duty, add, remove ----------

function isManager() {
  var u = getCurrentUser();
  return !!u && u.role === 'manager';
}

// is this appointment-therapist link for an upcoming, not-cancelled appointment?
function isUpcomingLink(link, therapistId) {
  if (link.therapist_id !== therapistId) return false;
  var a = findById('appointment', link.appointment_id);
  return !!a && a.status !== 'cancelled' && apptDate(a) >= getTodayText();
}

function drawRoster() {
  var box = byId('rosterBox');
  if (!box) return;
  // do not redraw while someone is typing in the "add therapist" boxes
  if (box.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;

  var day = getAppointmentsOfDay(false);
  var html = '<table class="tbl"><thead><tr><th>Therapist</th><th>Phone</th><th>Duty status</th><th>Sessions on this date</th><th></th></tr></thead><tbody>';

  for (var i = 0; i < db.therapist.length; i++) {
    var t = db.therapist[i];
    if (!t.is_active) continue;                       // removed (archived) therapists are hidden

    var sessions = 0;
    for (var j = 0; j < day.length; j++) {
      var list = getTherapistsOf(day[j]);
      for (var k = 0; k < list.length; k++) if (list[k].therapist_id === t.therapist_id) sessions++;
    }
    var on = isTherapistOnDuty(t);
    html += '<tr><td><b>' + safeText(t.full_name) + '</b></td><td>' + safeText(t.phone || '') + '</td>' +
      '<td><button type="button" class="duty-toggle ' + (on ? 'on' : 'off') + '" data-action="toggle-duty" data-therapist="' + t.therapist_id + '">' +
        (on ? '● On duty' : '○ Off duty') + '</button></td>' +
      '<td>' + sessions + '</td><td>' +
      (isManager() ? '<button type="button" class="sbtn danger" data-action="remove-staff" data-therapist="' + t.therapist_id + '">Remove</button>' : '') +
      '</td></tr>';
  }
  html += '</tbody></table>';

  if (isManager()) {
    html += '<div class="roster-form"><input type="text" id="newTherName" placeholder="Full name">' +
      '<input type="tel" id="newTherPhone" placeholder="Mobile number">' +
      '<button type="button" class="sbtn" data-action="add-staff">+ Add therapist</button></div>';
  } else {
    html += '<p class="hint space-top">Only the manager can add or remove therapists. You can change duty status.</p>';
  }
  box.innerHTML = html;
}

function handleRosterClick(event) {
  var el = actionEl(event);
  if (!el) return;
  var action = el.getAttribute('data-action');
  var t = findById('therapist', Number(el.getAttribute('data-therapist')));

  if (action === 'toggle-duty' && t) {
    var nowOn = !isTherapistOnDuty(t);
    updateRow('therapist', t.therapist_id, { on_duty: nowOn });
    var message = t.full_name + (nowOn ? ' is now ON duty' : ' is now OFF duty');
    if (!nowOn) {
      var upcoming = findRows('appointment_therapist', function (l) { return isUpcomingLink(l, t.therapist_id); }).length;
      if (upcoming > 0) message += ' - still assigned to ' + upcoming + ' upcoming appointment(s)';
    }
    showToast(message);
    redrawAdmin();
  }

  if (action === 'add-staff') {
    if (!isManager()) return;
    var name = byId('newTherName').value.trim();
    if (name.length < 2) { showToast('Type the therapist name first'); return; }
    insertRow('therapist', { full_name: name, phone: byId('newTherPhone').value.trim(), is_active: true, on_duty: true });
    showToast('Therapist added');
    redrawAdmin();
  }

  if (action === 'remove-staff' && t) {
    if (!isManager()) return;
    var count = findRows('appointment_therapist', function (l) { return isUpcomingLink(l, t.therapist_id); }).length;
    var ask = 'Remove ' + t.full_name + '?' + (count > 0 ? '\n\nThey will be taken off ' + count + ' upcoming appointment(s).' : '');
    if (!confirm(ask)) return;

    deleteRows('appointment_therapist', function (l) { return isUpcomingLink(l, t.therapist_id); });
    var history = findRows('appointment_therapist', function (l) { return l.therapist_id === t.therapist_id; }).length;
    if (history > 0) {
      updateRow('therapist', t.therapist_id, { is_active: false, on_duty: false });   // keep past records intact
    } else {
      deleteRows('therapist', function (x) { return x.therapist_id === t.therapist_id; });
    }
    showToast('Therapist removed');
    redrawAdmin();
  }
}

// Clicks inside the "Assign therapists to rooms" table
function handleAssignClick(event) {
  var el = actionEl(event);
  if (!el) return;
  var action = el.getAttribute('data-action');
  var apptId = Number(el.getAttribute('data-appt'));

  if (action === 'remove-therapist') {
    removeTherapist(apptId, Number(el.getAttribute('data-therapist')));
  }
  if (action === 'cancel-booking') {          // opens the pop-up already showing the cancel form
    openDetails(apptId);
    cancelling = true;
    drawDetails();
  }
}

// Dropdown changes inside the "Assign therapists to rooms" table
function handleAssignChange(event) {
  var el = actionEl(event);
  if (!el) return;
  var action = el.getAttribute('data-action');
  if (action === 'add-therapist' && el.value) {
    addTherapist(Number(el.getAttribute('data-appt')), Number(el.value));
  }
  if (action === 'set-status') {
    setAppointmentStatus(Number(el.getAttribute('data-appt')), el.value);
  }
}

// "What is each therapist doing today?"
function makeTherapistScheduleHtml(appointments) {
  var html = '';
  for (var t = 0; t < db.therapist.length; t++) {
    var therapist = db.therapist[t];
    if (!therapist.is_active) continue;

    var jobs = [];
    var minutes = 0;
    for (var i = 0; i < appointments.length; i++) {
      var list = getTherapistsOf(appointments[i]);
      for (var j = 0; j < list.length; j++) {
        if (list[j].therapist_id === therapist.therapist_id) {
          jobs.push(formatTime(apptStart(appointments[i])) + '–' + formatTime(apptEnd(appointments[i])) + ' @ ' + getRoom(appointments[i]).room_code);
          minutes += apptEnd(appointments[i]) - apptStart(appointments[i]);
        }
      }
    }
    var jobsText = (jobs.length > 0) ? jobs.join(' &nbsp;·&nbsp; ') : (isTherapistOnDuty(therapist) ? 'Free all day' : 'Off duty');
    html += '<div class="th-card"><h4><b class="nm">' + therapist.full_name + (isTherapistOnDuty(therapist) ? '<em class="duty on">ON DUTY</em>' : '<em class="duty off">OFF DUTY</em>') + '</b><span>' + jobs.length + ' session(s) · ' + (minutes / 60).toFixed(1) + ' h</span></h4><p>' + jobsText + '</p></div>';
  }
  return html;
}

// ---------- C. DAILY REPORTS ----------

function makeBarRow(label, percent, valueText) {
  return '<div class="bar"><span>' + label + '</span><div class="bg"><div class="fg" style="width:' + percent + '%"></div></div><b>' + valueText + '</b></div>';
}

function drawReports() {
  var all = getAppointmentsOfDay(true);          // with cancelled
  var active = getAppointmentsOfDay(false);      // without cancelled

  var revenue = 0, collected = 0, guests = 0;
  for (var i = 0; i < active.length; i++) {
    revenue += active[i].total_amount;
    collected += getPaidAmount(active[i]);
    guests += active[i].guest_count;
  }

  // ----- number boxes -----
  var boxes = [
    ['Appointments', active.length],
    ['Total revenue', formatPeso(revenue)],
    ['Collected', formatPeso(collected)],
    ['Balance due', formatPeso(revenue - collected)],
    ['Guests served', guests],
    ['Cancelled', all.length - active.length]
  ];
  var boxesHtml = '';
  for (var b = 0; b < boxes.length; b++) {
    boxesHtml += '<div class="glass kpi"><span>' + boxes[b][0] + '</span><b>' + boxes[b][1] + '</b></div>';
  }
  byId('summaryBoxes').innerHTML = boxesHtml;

  // ----- revenue per service -----
  var perService = [];
  var biggest = 1;
  for (var s = 0; s < db.service.length; s++) {
    var money = 0;
    for (var j = 0; j < active.length; j++) {
      if (active[j].service_id === db.service[s].service_id) money += active[j].total_amount;
    }
    perService.push(money);
    if (money > biggest) biggest = money;
  }
  var revenueHtml = '';
  for (var s2 = 0; s2 < db.service.length; s2++) {
    revenueHtml += makeBarRow(db.service[s2].service_name.split(' ').slice(0, 2).join(' '), perService[s2] / biggest * 100, formatPeso(perService[s2]));
  }
  byId('revenueBars').innerHTML = revenueHtml;

  // ----- room usage -----
  var openMinutes = CLOSE_TIME - OPEN_TIME;
  var usageHtml = '';
  for (var r = 0; r < db.room.length; r++) {
    var used = 0;
    for (var k = 0; k < active.length; k++) {
      if (active[k].room_id === db.room[r].room_id) used += apptEnd(active[k]) - apptStart(active[k]);
    }
    var percent = used / openMinutes * 100;
    usageHtml += makeBarRow(db.room[r].room_code, percent, Math.round(percent) + '%');
  }
  byId('usageBars').innerHTML = usageHtml;

  byId('reportTherapists').innerHTML = makeTherapistScheduleHtml(active);

  // ----- table -----
  if (all.length === 0) {
    byId('reportTable').innerHTML = '<div class="empty">No appointments for this date.</div>';
    return;
  }
  var table = '<table class="tbl"><thead><tr><th>Ref</th><th>Time</th><th>Room</th><th>Client</th><th>Pax</th><th>Therapists</th><th>Status</th><th>Total</th><th>Paid</th></tr></thead><tbody>';
  for (var m = 0; m < all.length; m++) {
    var a = all[m];
    var names = [];
    var therapists = getTherapistsOf(a);
    for (var t = 0; t < therapists.length; t++) names.push(safeText(therapists[t].full_name));
    var status = getAppointmentStatus(a);
    var cancelled = (a.status === 'cancelled');

    table += '<tr><td>' + apptCode(a) + '</td><td>' + formatTime(apptStart(a)) + '–' + formatTime(apptEnd(a)) + '</td><td>' + getRoom(a).room_code + '</td><td>' +
      safeText(getCustomer(a).full_name) + '</td><td>' + a.guest_count + '</td><td>' + (names.length > 0 ? names.join(', ') : '—') + '</td>' +
      '<td><span class="pill ' + status + '">' + status + '</span></td><td>' + (cancelled ? '—' : formatPeso(a.total_amount)) + '</td><td>' + (cancelled ? '—' : formatPeso(getPaidAmount(a))) + '</td></tr>';
  }
  table += '<tr><td colspan="7" class="right-text"><b>TOTAL</b></td><td><b>' + formatPeso(revenue) + '</b></td><td><b>' + formatPeso(collected) + '</b></td></tr></tbody></table>';
  byId('reportTable').innerHTML = table;
}

// ---------- Tabs, dates and buttons ----------

function changeDay(days) {
  var parts = adminDate.split('-');
  var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]) + days);
  adminDate = dateToText(date);
  byId('pickDate').value = adminDate;
  redrawAdmin();
}

function openTab(viewName, tabButton) {
  adminView = viewName;

  var tabs = document.querySelectorAll('.tab[data-view]');
  for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove('on');
  tabButton.classList.add('on');

  var views = document.querySelectorAll('.view');
  for (var j = 0; j < views.length; j++) views[j].classList.remove('on');
  byId('view-' + viewName).classList.add('on');

  byId('pageTitle').textContent = PAGE_TITLES[viewName];
  redrawAdmin();
}

function setupAdminPage() {
  byId('loginForm').onsubmit = handleLogin;
  byId('logoutBtn').onclick = function () {
    sessionStorage.removeItem(LOGIN_KEY);
    byId('password').value = '';
    checkLogin();
  };

  var tabs = document.querySelectorAll('.tab[data-view]');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].onclick = function () {
      openTab(this.getAttribute('data-view'), this);
    };
  }

  byId('pickDate').value = adminDate;
  byId('pickDate').onchange = function () {
    adminDate = byId('pickDate').value || getTodayText();
    redrawAdmin();
  };
  byId('prevDay').onclick = function () { changeDay(-1); };
  byId('nextDay').onclick = function () { changeDay(1); };
  byId('todayBtn').onclick = function () {
    adminDate = getTodayText();
    byId('pickDate').value = adminDate;
    redrawAdmin();
  };

  byId('sampleBtn').onclick = function () {
    addSampleAppointments(adminDate);
    showToast('Sample appointments added');
    redrawAdmin();
  };
  byId('printBtn').onclick = function () { window.print(); };

  // pop-up + Therapists tab buttons
  byId('detailBody').onclick = handleDetailClick;
  byId('detailBody').onchange = handleDetailChange;
  byId('assignTable').onclick = handleAssignClick;
  byId('rosterBox').onclick = handleRosterClick;
  byId('assignTable').onchange = handleAssignChange;
  byId('cancelBookingBtn').onclick = startCancelFlow;
  byId('closeDetailBtn').onclick = function () {
    byId('detailModal').classList.remove('open');
  };
  byId('detailModal').onclick = function (event) {
    if (event.target === byId('detailModal')) byId('detailModal').classList.remove('open');
  };

  setInterval(function () {
    byId('clock').textContent = new Date().toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' });
  }, 1000);
  // refresh every 30 seconds (but not while the pop-up is open or a dropdown is being used)
  setInterval(function () {
    var usingDropdown = document.activeElement && document.activeElement.tagName === 'SELECT';
    if (!byId('detailModal').classList.contains('open') && !usingDropdown) redrawAdmin();
  }, 30000);
}

/* =====================================================================
   8. START THE APP
   ===================================================================== */

loadDatabase();                                   // 1) open (or create) the database
setupCustomerSite();                              // 2) connect the customer pages
setupAdminPage();                                 // 3) connect the admin page
applyStaticText();                                // 4) put the saved language (EN / FIL) on the page
loadCatalogFromServer();                          // 4b) services + rooms from MySQL
window.addEventListener('hashchange', showCorrectPage);
window.addEventListener('keydown', handleArrowKeys);

// if a booking is saved in another browser tab, reload the data here too
window.addEventListener('storage', function (event) {
  if (event.key === DB_KEY) {
    loadDatabase();
    redrawAdmin();
    redrawBooking();
  }
});

sessionStorage.removeItem(LOGIN_KEY);             // 5) always start logged out (refresh = login again)

if (location.hash === '') {
  location.hash = '#home';
}
showCorrectPage();                                // 6) show the right page