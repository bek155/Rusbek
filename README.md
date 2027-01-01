# Rusbek v10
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

- 8-versiya: Marra (5 daqiqa faol vaqt, +5 tanga kunlik mukofot, joriy va eng uzun marra, haftalik/oylik taqvim, 100 tanga evaziga muz, Rusbek reytingi, soatlik foydalanish va faolsizlik to‘lovi, musbat balansning 72 soatlik nollanishi, manfiy balans cheklovsiz). Rusbekning avvalgi +2 tanga mashq mukofoti saqlanadi. Server migratsiyalari, tartib bilan: supabase/rusbek_marra_v8.sql, supabase/rusbek_marra_v8_hardening.sql, supabase/rusbek_marra_v8_rank_privacy.sql. Hisob balansi va jadvali Deutschbekdan mustaqil. Mashq mukofoti oldingi v2 progressga asoslangan; javoblar serverda qayta tekshirilmaydi. Mehmon faqat mahalliy marra va +5 kunlik bonusni oladi.

- 9-versiya: Deutschbek v308/v327 kabi oddiy test/imlo/gap tuzish +1, yakuniy test +3, kartochka +1 (bir marta), to‘liq moslashtirish +5 gacha (bir marta), har xato test javobi −1; xatolar daftarida token yo‘q. Hisob tokenlarini server katalog va takrorlanmaydigan hodisalar orqali tekshiradi. Avvalgi serverdagi earned bayroqlari bir martalik muzlatilgan snapshot; eski qurilmadan keyingi bayroq yozish balansni oshirmaydi. 3 420 katalog yozuvi va 120 deck. Migratsiya tartibi: rusbek_rewards_v9_schema.sql, rusbek_rewards_v9_catalog_1..4.sql, rusbek_rewards_v9_activate.sql. Avvalgi balans, Marra, muz va soatbay qoidalar saqlanadi. Mehmon balansining pastki chegarasi 0 (Deutschbekdagi kabi), hisob balansi manfiy bo‘lishi mumkin.

- 10-versiya: B1 — 40 ta 7 bo‘limli dars (201–240), 480 mavzuviy va 1200 majburiy lug‘at birligi, jumladan har darsda 10 ta A2 takrorlash. 16–40 darslarda mavzuga xos so‘zlar bilan birga umumiy B1 iboralari mustahkamlanadi. 200 tadan grammatika, gap tuzish va bo‘sh joy mashqi. 40-darsning yakuniy testi: 25 mavzudan lug‘at va 5 grammatika. Jami 100 dars va 4200 lug‘at yozuvi (takrorlar bilan). B1 uchun 2280 yangi server katalog yozuvi; v9 mukofot va hisob qoidalari saqlanadi. Migratsiyalar: rusbek_rewards_v10_b1_catalog_1..3.sql.
