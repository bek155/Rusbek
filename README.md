# Rusbek v7
Rus tilini o‘zbek tilida o‘rganish uchun Deutschbekdagi darajalar, dars, kartochka, test va Marra uslubiga asoslangan mustaqil PWA. 
- A1 — 25 mavzu. 25 ta darsning barchasi 7 bo‘limli (300 mavzu so‘zi, 750 majburiy so‘z, amaliy mashqlar va 30 savolli yakuniy test).
- Yagona BEK hisob: Deutschbek email/paroli bilan kirish; Rusbek natijalari va tangalari alohida public.rusbek_progress jadvalida saqlanadi. Mehmon natijalari faqat qurilmada qoladi. Tangalar shaxsiy, serverdagi mustaqil javob tekshiruvi emas.
- Talaffuz qurilmadagi ruscha sintez ovoziga bog‘liq; barcha matn va mashqlar oflayn.
- GitHub Pages: main branch, root. Chrome → Ilovani o‘rnatish.
- Yangilashda sw.js kesh versiyasini ham o‘zgartiring.

- SQL: supabase/rusbek_v2.sql. Shared auth, owner-only RLS. Password recovery uses the existing Deutschbek flow.

- Kurs 3-versiyasi: course_v3.js. Mavzu, mavzu lug‘ati, mavzu testi, majburiy lug‘at, majburiy test, amaliy mashqlar, yakuniy test.

- 4-versiyada 1–10 darsda 5 ta gap tuzish va 5 ta bo‘sh joy testi. Gaplar tayyor qabul qilinadigan variantlar bilan tekshiriladi.

- 5-versiya: 11–21 mavzulari, jami 882 noyob lug‘at birligi va 105 tadan gap tuzish hamda bo‘sh joy mashqi.

- 6-versiya: 22–25 mavzulari, 1050 noyob lug‘at birligi, 125 tadan gap tuzish va bo‘sh joy mashqi; 25-dars yakuniy testida barcha 25 mavzu va 5 grammatika savoli.

- 7-versiya: A2 — 35 ta to‘liq dars, 420 mavzu va 1050 majburiy lug‘at birligi (jumladan 26–35 darslarda avvalgi so‘zlarni maqsadli takrorlash), har darsda 5 grammatika, 5 gap tuzish, 5 bo‘sh joy va 30 yakuniy savol. 35-darsda A2 bo‘yicha 25 mavzudan lug‘at va 5 grammatika savoli. A1 va A2 jami 60 dars. A1 identifikatorlari, hisob va tanga tizimi o‘zgarmagan.
