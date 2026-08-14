// Tema. Bu fayl <head> da yuklanadi — sahifa chizilishidan oldin ishga tushadi,
// shuning uchun yorug' tema tanlangan bo'lsa qorong'i rang "chaqnab" o'tmaydi.
(function(){
  var KEY = 'yostiq-theme';
  var saved = null;

  try { saved = localStorage.getItem(KEY); } catch(e){}

  // Tanlov saqlanmagan bo'lsa — telefon/kompyuter sozlamasiga qaraymiz
  if (!saved){
    saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light' : 'dark';
  }

  document.documentElement.setAttribute('data-theme', saved);

  // Tugma DOM tayyor bo'lgach ulanadi
  document.addEventListener('DOMContentLoaded', function(){
    var btn = document.getElementById('themeToggle');
    if (!btn) return;

    function paint(){
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      // Qorong'ida quyosh (yorug'ga o'tish), yorug'da oy (qorong'iga o'tish)
      btn.textContent = dark ? '☀️' : '🌙';
      btn.setAttribute('aria-label',
        dark ? 'Yorug\' temaga o\'tish' : 'Qorong\'i temaga o\'tish');
      btn.setAttribute('title', btn.getAttribute('aria-label'));
    }

    btn.addEventListener('click', function(){
      var next = document.documentElement.getAttribute('data-theme') === 'dark'
        ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch(e){}
      paint();
    });

    paint();
  });
})();
