# CLAUDE.md

## Loyiha nima
Hilton yostig'i sotuvchisining shaxsiy landing sayti. Bitta odam — sotuvchining
o'zi — uchun, xaridorlar telefon orqali kirib ko'radi. Zapusk: 19-avgust.
Asosiy maqsad: odam sahifani ochib, ishonch hosil qilib, buyurtma qoldirsin.

Fayllar: `yostiq.html` (kontent), `style.css`, `script.js` (countdown + forma),
`theme.js` (tema, `<head>` da yuklanadi — fon "chaqnab" o'tmasligi uchun).

## Uslub qoidalari
- Ranglar iliq: to'q jigarrang fon, oltin-qumli urg'u. Sovuq ko'k/kulrang ishlatilmaydi.
- Ikkala tema (qorong'i va yorug') ham qo'llab-quvvatlanadi. Yangi rang qo'shsang,
  uni `:root` va `:root[data-theme="light"]` da o'zgaruvchi qilib ber — kodga
  to'g'ridan-to'g'ri rang yozma.
- Ohang: sokin va ishonchli, ustiga zamonaviy urg'ular. Baqiroq reklama emas.
- Matn o'zbek tilida, qisqa jumlalar. Bo'sh maqtov gaplar yozilmaydi.
- Oddiylik ustuvor: bitta ekranda bitta fikr, ortiqcha bezak yo'q.

## Texnik chegaralar
- Faqat oddiy HTML/CSS/JS. Framework, bundler, npm, CDN — yo'q.
- Tashqi kutubxona ulanmaydi. Shrift ham tizim shriftlaridan.
- Kod brauzerda to'g'ridan-to'g'ri ochilishi kerak, build qadami bo'lmasin.
- CSS va JS alohida fayllarda turadi, HTML ichiga yozilmaydi.
- Rasm `img/` papkasida. Rasm yo'q bo'lsa sayt buzilmasligi kerak.

## Ish qoidalari
- Qurishdan oldin qisqa reja ko'rsat va tasdiq kut. Katta o'zgarishni birdan qilma.
- Kichik qadamlar bilan ishla — bitta qadamda bitta narsani o'zgartir.
- O'zgarishdan keyin brauzerda tekshir, natijani aytib ber.
- Brauzerda sinaganingdan keyin sahifani tozalab qoldir — test ma'lumotlari
  ekranda qolib ketmasin.
- Bilmagan narsani (narx, loyiha nomlari, rasm) o'zingdan to'qima — so'ra yoki
  aniq belgilangan joy qoldir.
- Parol, token, API kalit hech qachon fayllarga yozilmaydi.
