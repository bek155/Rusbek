(()=>{const A=window.addA2;
const R=(...groups)=>groups.flatMap(([n,from,count])=>window.RB_LESSONS.find(l=>l.id===100+n).mandatory.slice(from,from+count)).map(x=>x.join('|')).join(';');
A(31,'O‘tgan zamon va fe’l turi','Прошедшее время и вид глагола','НСВ (несовершенный вид) ish jarayoni yoki takrorini bildiradi: читал, делал, писал. СВ (совершенный вид) tugallangan natijani bildiradi: прочитал, сделал, написал. O‘tgan zamonda jins va son moslashadi: прочитал, прочитала, прочитало, прочитали. «Два часа» jarayonni, «за два часа» yakunlanish muddatini ko‘rsatishi mumkin.',
'делать — сделать|qilmoq — bajarib bo‘lmoq;читать — прочитать|o‘qimoq — o‘qib tugatmoq;писать — написать|yozmoq — yozib bo‘lmoq;решать — решить|yechmoq — yechib bo‘lmoq;покупать — купить|sotib olmoq;открывать — открыть|ochmoq;закрывать — закрыть|yopmoq;готовить — приготовить|tayyorlamoq;повторять — повторить|takrorlamoq;проверять — проверить|tekshirmoq;объяснять — объяснить|tushuntirmoq;искать — найти|qidirmoq — topmoq',
R([3,10,10],[9,20,10],[16,20,10]),
`вчера / я / читать / книга / два / час|Вчера я читал книгу два часа.|Kecha ikki soat kitob o‘qidim (erkak).|читал|читала|читали|читать
она / уже / прочитать / роман / до / конец|Она уже прочитала роман до конца.|U romanni allaqachon oxirigacha o‘qib bo‘ldi.|прочитала|прочитал|прочитали|прочитать
мы / написать / отчёт / за / час|Мы написали отчёт за час.|Biz hisobotni bir soatda yozib bo‘ldik.|написали|написал|написала|написать
каждый / вечер / он / готовить / ужин|Каждый вечер он готовил ужин.|U har oqshom kechki ovqat tayyorlar edi.|готовил|готовила|готовили|готовить
я / искать / ключ / и / найти / он|Я искал ключ и нашёл его.|Kalitni izladim va topdim (erkak).|нашёл|нашла|нашли|найти`,
`Она уже ___ упражнение до конца.|решила|решил|решили|решить
Мы два часа ___ фильм, но не досмотрели.|смотрели|посмотрели полностью|смотрел|смотреть
Он ___ окно, и теперь оно открыто.|открыл|открыла|открыли|открыть
Раньше дети часто ___ в шахматы.|играли|сыграли один раз|играл|играть
Я ___ статью за десять минут. (ayol)|прочитала|прочитал|прочитали|прочитать`,['Kecha qilgan va yakunlagan ishlaringizni yozing.','Fe’l turlaridan beshta juftlik tuzing.','Два часа va за два часа bilan gaplar tuzing.']);
A(32,'Kelasi zamon va fe’l turi','Будущее время и вид глагола','НСВ kelasi zamonda быть + infinitiv: буду писать, будем работать. СВ hozirgi zamonga o‘xshab tuslanadi, lekin kelasi zamonni bildiradi: напишу, напишешь, напишет, напишем, напишете, напишут. «Когда?» va «к какому сроку?» savollariga mos shakl tanlanadi.',
'строить — построить|qurmoq — qurib bo‘lmoq;учить — выучить|o‘rganmoq — yodlab olmoq;звонить — позвонить|qo‘ng‘iroq qilmoq;встречать — встретить|kutib olmoq — uchratmoq;отправлять — отправить|yubormoq;получать — получить|olmoq;печатать — напечатать|bosib chiqarmoq;собирать — собрать|yig‘moq;убирать — убрать|yig‘ishtirmoq;переводить — перевести|tarjima qilmoq;начинать — начать|boshlamoq;заканчивать — закончить|tugatmoq',
R([15,10,10],[17,10,10],[25,20,10]),
`завтра / я / быть / работать / дома|Завтра я буду работать дома.|Ertaga uyda ishlayman.|работать|работаю|работает|работают
она / написать / письмо / к / утро|Она напишет письмо к утру.|U xatni ertalabgacha yozib bo‘ladi.|напишет|напишу|напишешь|напишут
мы / быть / изучать / язык / весь / год|Мы будем изучать язык весь год.|Butun yil til o‘rganamiz.|будем|буду|будет|будут
ты / позвонить / я / вечером|Ты позвонишь мне вечером.|Kechqurun menga telefon qilasan.|позвонишь|позвоню|позвонит|позвонят
они / закончить / проект / к / июнь|Они закончат проект к июню.|Ular loyihani iyungacha tugatadi.|закончат|закончу|закончит|закончишь`,
`Я буду ___ весь вечер.|читать|читаю|читает|читаешь
Мы ___ отчёт к пятнице.|подготовим|подготовлю|подготовит|подготовят
Она будет ___ каждый день.|тренироваться|тренируется|тренируюсь|тренируются
Ты ___ письмо завтра?|отправишь|отправлю|отправит|отправят
Они будут ___ лекции.|слушать|слушают|слушает|слушаю`,['Ertangi rejangizni ikki tur bilan yozing.','Kelasi zamonda beshta natijaviy harakat yozing.','Буду va сделаю shakllarini solishtiring.']);
A(33,'Harakat fe’llari va old qo‘shimchalar','Глаголы движения с приставками','Идти/ходить piyoda, ехать/ездить transport bilan: bir yo‘nalish yoki takroriy harakat. При- kelish (прийти, приехать), у- ketish (уйти, уехать), вы- chiqish, в- kirish, пере- kesib o‘tish yoki ko‘chish, под- yaqinlashish, до- yetib borish. «Куда?» va «откуда?» yo‘nalishni aniqlaydi.',
'прийти|piyoda kelmoq;приехать|transportda kelmoq;уйти|piyoda ketmoq;уехать|transportda ketmoq;войти|ichkariga kirmoq;выйти|tashqariga chiqmoq;подойти|yaqinlashmoq;отойти|chetga uzoqlashmoq;перейти|piyoda kesib o‘tmoq;переехать|transportda kesib o‘tmoq yoki ko‘chmoq;дойти|piyoda yetib bormoq;доехать|transportda yetib bormoq',
R([6,20,10],[7,20,10],[20,0,10]),
`сейчас / мы / идти / в / парк|Сейчас мы идём в парк.|Hozir piyoda bog‘ga ketyapmiz.|идём|ходим каждую неделю|иду|идут
она / каждый / день / ездить / на / работа|Она каждый день ездит на работу.|U har kuni ishga transportda qatnaydi.|ездит|еду|ездят|ездить
поезд / приехать / из / Самарканд|Поезд приехал из Самарканда.|Poyezd Samarqanddan keldi.|Самарканда|Самарканд|Самарканду|Самаркандом
мы / дойти / до / станция|Мы дошли до станции.|Biz stansiyagacha piyoda yetib bordik.|станции|станция|станцию|станцией
он / войти / в / комната|Он вошёл в комнату.|U xonaga kirdi.|комнату|комната|комнате|комнатой`,
`Мы ___ из дома пять минут назад.|вышли|вошли|приехали|подошли
Поезд ___ на станцию в восемь.|приехал|пришли|уходить|вышли
Она ___ к окну и посмотрела вниз.|подошла|подошёл|подошли|подойти
Пешеход ___ дорогу по переходу.|перешёл|переехал на автобусе|перешли|перейти
Я ___ до вокзала на такси. (erkak)|доехал|дошёл пешком|доехала|доехать`,['Uydan ishgacha yo‘lni tasvirlang.','При- va у- bilan gaplar tuzing.','Piyoda va transport harakatini taqqoslang.']);
A(34,'Qiyoslash va bog‘langan gaplar','Сравнение и союзы','Qiyosiy daraja: красивее, дороже, быстрее; istisnolar лучше, хуже, больше, меньше. «Чем» bilan taqqoslang. Orttirma daraja: самый удобный, самая высокая, самое красивое. «Потому что» sabab, «поэтому» natija, «хотя» zidlik, «когда» vaqt, «если» shart.',
'быстрее|tezroq;медленнее|sekinroq;удобнее|qulayroq;дешевле|arzonroq;дороже|qimmatroq;выше|balandroq;ниже|pastroq;лучше|yaxshiroq;хуже|yomonroq;поэтому|shuning uchun;хотя|garchi;несмотря на|qaramay',
R([13,20,10],[14,20,10],[24,20,10]),
`поезд / быть / быстрый / автобус|Поезд быстрее автобуса.|Poyezd avtobusdan tezroq.|быстрее|быстрый|быстрая|быстрое
это / самый / удобный / кресло|Это самое удобное кресло.|Bu eng qulay kreslo.|самое|самый|самая|самые
я / остаться / дома / потому / что / идти / дождь|Я остался дома, потому что шёл дождь.|Yomg‘ir yog‘gani uchun uyda qoldim (erkak).|шёл|шла|шли|идти
мы / устать / поэтому / отдыхать|Мы устали, поэтому отдыхаем.|Charchadik, shuning uchun dam olyapmiz.|отдыхаем|отдыхаю|отдыхает|отдыхать
сегодня / тепло / чем / вчера|Сегодня теплее, чем вчера.|Bugun kechagidan iliqroq.|теплее|тёплый|тёплая|тёплое`,
`Эта сумка ___, чем та.|дешевле|дешёвый|дешёвое|дешёвые
Он опоздал, ___ автобус задержался.|потому что|поэтому|хотя он приехал вовремя|чтобы
Это ___ высокая гора.|самая|самый|самое|самые
___ будет дождь, возьмём зонт.|Если|Поэтому|Потому что|Чем
Я устал, ___ лёг спать.|поэтому|хотя не устал|чем|чтобы`,['Ikki transport turini qiyoslang.','Потому что va поэтому bilan sabab-natija yozing.','Beshta orttirma sifat gapini tuzing.']);
A(35,'A2 umumiy takrorlash','Итоговое повторение A2','Barcha kelishiklarni takrorlang: кто/что; кого/чего; кому/чему; кого/что; кем/чем; о ком/о чём. O‘tgan va kelasi zamon, fe’l turi, harakat fe’llari, qiyoslash va bog‘lovchilarni nutqda qo‘llang. Yakuniy testda A2 kursining turli darslaridan savollar olinadi.',
'подвести итог|yakun yasamoq;восполнить пробел|bilimdagi bo‘shliqni to‘ldirmoq;закрепить материал|materialni mustahkamlamoq;разобрать пример|misolni tahlil qilmoq;составить предложение|gap tuzmoq;ответить на вопрос|savolga javob bermoq;проверить себя|o‘zini tekshirmoq;выразить мнение|fikr bildirmoq;пояснить причину|sababni izohlamoq;достичь цели|maqsadga erishmoq;применять знания|bilimni qo‘llamoq;продолжить обучение|ta’limni davom ettirmoq',
R([10,0,10],[22,0,10],[23,20,10]),
`вчера / мы / приехать / из / Ташкент|Вчера мы приехали из Ташкента.|Kecha Toshkentdan keldik.|Ташкента|Ташкент|Ташкенту|Ташкентом
я / помогать / мой / друг / с / работа|Я помогаю моему другу с работой.|Do‘stimga ishida yordam beraman.|другу|друг|друга|другом
она / интересоваться / русский / литература|Она интересуется русской литературой.|U rus adabiyotiga qiziqadi.|литературой|литература|литературу|литературе
мы / закончить / курс / к / конец / месяц|Мы закончим курс к концу месяца.|Biz kursni oy oxirigacha tugatamiz.|концу|конец|конца|концом
я / выбрать / этот / путь / потому / что / он / короткий|Я выбрал этот путь, потому что он короче.|Bu yo‘lni tanladim, chunki u qisqaroq (erkak).|короче|короткая|короткое|короткие`,
`Вчера мы ___ доклад до конца.|написали|написал|написала|написать
Она едет к ___.|родителям|родители|родителей|родителями
Мы говорили о ___.|путешествии|путешествие|путешествия|путешествием
Я буду ___ русский язык каждый день.|изучать|изучаю|изучает|изучают
Эта задача ___, чем предыдущая.|сложнее|сложная|сложное|сложные`,['O‘zingiz haqida 10–12 gap yozing.','Sayohat, o‘qish va ish mavzularidan suhbat yarating.','Xatolarni qayta ko‘rib chiqing va yakuniy testni bajaring.']);
})();
