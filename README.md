# ⚓ Marine English — Test hazırlığı

"Match word with the correct definition" imtahanına hazırlıq proqramı: 10 tapşırıq, 100 sual (72 unikal tərif). Cavablar imtahan vərəqində yazıldığı kimidir.

## Bölmələr
- **🎧 Bilet 1**: dinləmə tapşırığı (ST-Track 04), Tore və Ken dialoqunda 10 boşluq. Səs süni səslə yaradılıb, orijinal trek deyil
- **🎧 Bilet 2**: dinləmə tapşırığı (ST-Track 20), Lisa problemin səbəbini deyir, 10 boşluq. Səs süni səslə yaradılıb, orijinal trek deyil
- **🎧 Bilet 3–5**: dinləmə tapşırıqları (ST-Track 28, WB-Track 03, WB-Track 08), hərəsində 10 boşluq. Səslər süni səslə yaradılıb, orijinal trek deyil
- **✍️ Fill in the gaps, Bilet 1–10**: hər biletdə 10 cümlə, boşluqlara söz bankından söz seçilir, sonra yoxlanılır
- **🌐 Tərcümə, Bilet 1–10**: Azərbaycan dilində 10 cümlə verilir, ingiliscəsi yazılır; səhv və buraxılmış sözlər işarələnir
- **📝 Sınaq testi**: bütün bazadan təsadüfi 20 sual, 15 dəqiqəlik taymer (söndürmək olar), sonda bal və səhvlərin siyahısı
- **📚 Bütün suallar**: 10 tapşırığın hamısı söz bankı və cavabları ilə, axtarış, cavabları gizlətmək imkanı
- **🧩 Tapşırıqlar 1–10**: kağızdakı kimi, hər tərifə söz bankından söz seçilir, sonra yoxlanılır
- **🔁 Tərs test**: söz verilir, düzgün tərif seçilir
- **❗ Səhvlərim**: səhv cavablandırılan suallar burada toplanır və təkrarlanır

## İstifadə
`index.html` faylını brauzerdə aç və ya GitHub Pages linkindən istifadə et. Quraşdırma lazım deyil.

## Sual əlavə etmək
Suallar `questions.js` faylındadır. Yeni tapşırıq üçün `EXERCISES` siyahısına eyni formatda element əlavə et: `bank` (söz bankı) və `items` (`[tərif, cavab]` cütləri).

Dinləmə biletləri `biletler.js` faylında, səslər `audio/` qovluğundadır.

"Fill in the gaps" biletləri `bosluqlar.js` faylındadır: cümlədə `{söz}` boşluğu və onun cavabını göstərir.

Tərcümə biletləri `tercume.js` faylındadır: `[Azərbaycanca, ingiliscə]` cütləri.
