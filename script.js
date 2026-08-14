// ===== Sotuvgacha qolgan vaqt =====
// Zapusk: 19-avgust, 10:00 (mahalliy vaqt)
var target = new Date(new Date().getFullYear(), 7, 19, 10, 0, 0);

function tick(){
  var left = target - new Date();
  if (left <= 0){
    document.getElementById('count').innerHTML =
      '<div class="cell" style="flex:1"><b>Savdo boshlandi</b></div>';
    return;
  }
  var min = Math.floor(left/60000);
  document.getElementById('d').textContent = Math.floor(min/1440);
  document.getElementById('h').textContent = Math.floor(min%1440/60);
  document.getElementById('m').textContent = min%60;
}

tick();
setInterval(tick, 30000);

// ===== Hero rasm =====
// img/hero.jpg hali qo'yilmagan bo'lsa, rasmni yashiramiz —
// orqasidagi gradient yostiq shakli o'rnini bosib turadi.
(function(){
  var img = document.querySelector('.hero-media img');
  if (!img) return;

  function hide(){ img.style.display = 'none'; }

  if (img.complete && img.naturalWidth === 0) hide();
  img.addEventListener('error', hide);
})();

// ===== Buyurtma formasi =====
(function(){
  var btn   = document.getElementById('orderBtn');
  var box   = document.getElementById('order');
  var form  = document.getElementById('orderForm');
  var name  = document.getElementById('name');
  var tel   = document.getElementById('tel');
  var fName = document.getElementById('fName');
  var fTel  = document.getElementById('fTel');
  var done  = document.getElementById('orderDone');
  if (!btn || !form) return;

  var PREFIX = '+998 ';

  // Formani bo'sh, yozishga tayyor holatga qaytaradi
  function reset(){
    form.reset();
    form.style.display = '';
    done.classList.remove('show');
    fName.classList.remove('invalid');
    fTel.classList.remove('invalid');
  }

  // --- "Buyurtma berish" tugmasi formani ochadi ---
  btn.addEventListener('click', function(){
    reset();
    box.classList.add('open');
    box.scrollIntoView({behavior:'smooth', block:'center'});
    name.focus();
  });

  // --- Yuborilgandan keyin qaytadan yozish ---
  document.getElementById('againBtn').addEventListener('click', function(){
    reset();
    name.focus();
  });

  // --- Ism: faqat harflar. Raqam va belgilar yozilmaydi ---
  name.addEventListener('input', function(){
    var clean = name.value.replace(/[^A-Za-zЀ-ӿ'’\- ]/g, '');
    if (clean !== name.value) name.value = clean;
    fName.classList.remove('invalid');
  });

  // --- Telefon: faqat raqam, doim +998 bilan boshlanadi ---
  function telDigits(){
    var d = tel.value.replace(/\D/g, '');
    if (d.indexOf('998') === 0) d = d.slice(3);
    return d.slice(0, 9);
  }

  function formatTel(){
    var d = telDigits();
    var out = PREFIX;
    if (d.length)     out += d.slice(0, 2);
    if (d.length > 2) out += ' ' + d.slice(2, 5);
    if (d.length > 5) out += ' ' + d.slice(5, 7);
    if (d.length > 7) out += ' ' + d.slice(7, 9);
    tel.value = out;
  }

  tel.addEventListener('focus', function(){
    if (tel.value.indexOf(PREFIX) !== 0) tel.value = PREFIX;
  });

  // +998 prefiksini o'chirib bo'lmasin
  tel.addEventListener('keydown', function(e){
    if ((e.key === 'Backspace' || e.key === 'Delete') &&
        tel.selectionStart <= PREFIX.length &&
        tel.selectionEnd <= PREFIX.length){
      e.preventDefault();
    }
  });

  tel.addEventListener('input', function(){
    formatTel();
    fTel.classList.remove('invalid');
  });

  tel.addEventListener('blur', function(){
    if (!telDigits().length) tel.value = '';
  });

  // --- Yuborish ---
  form.addEventListener('submit', function(e){
    e.preventDefault();

    var nameOk = name.value.trim().length >= 2;
    var telOk  = telDigits().length === 9;

    fName.classList.toggle('invalid', !nameOk);
    fTel.classList.toggle('invalid', !telOk);

    if (!nameOk){ name.focus(); return; }
    if (!telOk){ tel.focus(); return; }

    document.getElementById('doneText').textContent =
      name.value.trim() + ' · ' + tel.value + ' — tez orada bog\'lanaman.';
    done.classList.add('show');
    form.style.display = 'none';
  });
})();
