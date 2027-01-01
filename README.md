# Rusbek v3
Rus tilini o‘zbek tilida o‘rganish uchun Deutschbekdagi darajalar, dars, kartochka, test va Marra uslubiga asoslangan mustaqil PWA. 
- A1 — 25 mavzu. 1–5 dars 7 bo‘limli (60 mavzu so‘zi, 150 majburiy so‘z, amaliy mashqlar va 30 savolli yakuniy test); 6–12 avvalgi darslar; 13–25 rejalashtirilgan.
- Yagona BEK hisob: Deutschbek email/paroli bilan kirish; Rusbek natijalari va tangalari alohida public.rusbek_progress jadvalida saqlanadi. Mehmon natijalari faqat qurilmada qoladi. Tangalar shaxsiy, serverdagi mustaqil javob tekshiruvi emas.
- Talaffuz qurilmadagi ruscha sintez ovoziga bog‘liq; barcha matn va mashqlar oflayn.
- GitHub Pages: main branch, root. Chrome → Ilovani o‘rnatish.
- Yangilashda sw.js kesh versiyasini ham o‘zgartiring.

- SQL: supabase/rusbek_v2.sql. Shared auth, owner-only RLS. Password recovery uses the existing Deutschbek flow.

- Kurs 3-versiyasi: course_v3.js. Mavzu, mavzu lug‘ati, mavzu testi, majburiy lug‘at, majburiy test, amaliy mashqlar, yakuniy test.
