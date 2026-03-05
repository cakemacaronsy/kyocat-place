// Language toggle (Japanese / English)
var currentLang = localStorage.getItem('kyocat-lang') || 'ja';
var translations = {};

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  var label = document.getElementById('lang-label');
  if (label) label.textContent = (lang === 'ja') ? 'EN' : 'JP';

  var t = translations[lang];
  if (!t) return;

  var els = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < els.length; i++) {
    var key = els[i].getAttribute('data-i18n');
    if (t[key] !== undefined) {
      els[i].innerHTML = t[key];
    }
  }
  localStorage.setItem('kyocat-lang', lang);
}

function toggleLang() {
  var next = (currentLang === 'ja') ? 'en' : 'ja';
  setLang(next);
}

// Load translation files then apply saved language
(function () {
  var loaded = 0;
  var langs = ['ja', 'en'];

  langs.forEach(function (lang) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'lang/' + lang + '.json', true);
    xhr.onload = function () {
      if (xhr.status === 200) {
        translations[lang] = JSON.parse(xhr.responseText);
      }
      loaded++;
      if (loaded === langs.length && currentLang !== 'ja') {
        setLang(currentLang);
      }
    };
    xhr.onerror = function () {
      loaded++;
    };
    xhr.send();
  });
})();
