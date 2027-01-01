// Rusbek A1 v3: original curriculum. Topic vocabulary and mandatory vocabulary are separate.
(() => {
const pairs=s=>s.trim().split('\n').map(line=>line.split('|'));
const question=(prompt,answer,...wrong)=>({prompt,answer,options:[answer,...wrong]});
const modules=[
{
 id:1, words:pairs(`доброе утро|xayrli tong
добрый день|xayrli kun
добрый вечер|xayrli kech
пока|ko‘rishguncha`),
 grammar:"Здравствуйте — rasmiy, Привет — norasmiy salomlashuv. Ты do‘st yoki yaqin insonga, вы hurmat bilan yoki ko‘pchilikka aytiladi. Hozirgi zamonda rus tilida «быть» odatda aytilmaydi: Я студент. Ismni aytish: Меня зовут ...; boshqa kishidan rasmiy so‘rash: Как вас зовут?; do‘stona: Как тебя зовут? «Очень приятно» — tanishganimdan xursandman.",
 examples:[["Здравствуйте! Как вас зовут?","Assalomu alaykum! Ismingiz nima?"],["Меня зовут Дильёрбек.","Mening ismim Dilyorbek."],["Привет! Как дела?","Salom! Ishlaring qalay?"],["Хорошо, спасибо. А у тебя?","Yaxshi, rahmat. Seniki-chi?"],["До свидания!","Xayr!"]],
 mandatory:pairs(`я|men
ты|sen
он|u (erkak)
она|u (ayol)
оно|u (o‘rta jins)
мы|biz
вы|siz
они|ular
кто|kim
что|nima
как|qanday
где|qayerda
когда|qachon
почему|nega
откуда|qayerdan
хорошо|yaxshi
плохо|yomon
очень|juda
тоже|ham
здесь|bu yerda
там|u yerda
сейчас|hozir
новый|yangi
старый|eski
друг|do‘st
подруга|dugona
гость|mehmon
человек|inson
знакомство|tanishuv
встреча|uchrashuv`),
 practice:["O‘qituvchi bilan rasmiy salomlashing.","Ismingizni ayting va suhbatdoshingizning ismini so‘rang.","Do‘stingiz bilan qisqa salomlashish suhbatini tuzing."],
 grammarQuestions:[question("Rasmiy salomlashuv qaysi?","Здравствуйте!","Пока!","Привет!","До свидания!"),question("«Mening ismim Ali» ruscha qanday?","Меня зовут Али.","Я зовут Али.","Меня зовёт Али.","Мне зовут Али."),question("Hurmat shakli qaysi?","вы","ты","он","мы"),question("«Men talabaman» to‘g‘ri gapini toping.","Я студент.","Я есть студент.","Мне студент.","Он студент."),question("Tanishganingizda qaysi iborani aytasiz?","Очень приятно!","Доброй ночи!","До завтра!","Не знаю.")]
},
{
 id:2,words:pairs(`гласный|unli tovush
согласный|undosh tovush
ударение|urg‘u
предложение|gap`),
 grammar:"Rus alifbosida 33 harf bor: А Б В Г Д Е Ё Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я. 10 unli harf: а, е, ё, и, о, у, ы, э, ю, я. Ь yumshoqlikni bildiradi, Ъ ajratish belgisi; ikkalasi mustaqil tovush emas. Urg‘usiz о ko‘pincha а ga yaqin eshitiladi: молоко́. Ё odatda urg‘uli. Ж, Ш, Ц ko‘pincha qattiq, Ч, Щ, Й yumshoq undoshlardir.",
 examples:[["А — а́збука","A — alifbo"],["Молоко́","Sut"],["Сло́во","So‘z"],["Семья́","Oila"],["Это буква Б.","Bu Б harfi."]],
 mandatory:pairs(`карандаш|qalam
ручка|ruchka
бумага|qog‘oz
лист|varaq
строка|satr
точка|nuqta
запятая|vergul
текст|matn
словарь|lug‘at
урок|dars
класс|sinf
доска|sinf doskasi
мел|bo‘r
учебник|darslik
страница|sahifa
номер|raqam
вопрос|savol
ответ|javob
пример|misol
правило|qoida
задание|topshiriq
повторять|takrorlamoq
слушать|tinglamoq
говорить|gapirmoq
понимать|tushunmoq
учить|o‘rganmoq
открывать|ochmoq
закрывать|yopmoq
начинать|boshlamoq
заканчивать|tugatmoq`),
 practice:["Rus alifbosini boshidan oxirigacha o‘qing.","Beshta unli harf va beshta undosh harf yozing.","Молоко́, кни́га, тетра́дь, окно́ so‘zlarida urg‘uni belgilang."],
 grammarQuestions:[question("Rus alifbosida nechta harf bor?","33","32","31","34"),question("Qaysi harf unli?","Ю","Б","Ж","Ц"),question("Qaysi belgi mustaqil tovush bildirmaydi?","Ь","М","О","Р"),question("Молоко so‘zida urg‘u qayerda?","Oxirgi о","Birinchi о","Ikkinchi о","М harfida"),question("Qaysi harf odatda urg‘uli?","Ё","Ы","Ь","Ъ")]
},
{
 id:3,words:pairs(`дедушка|bobo
бабушка|buvi
муж|er
жена|xotin`),
 grammar:"Rus otlarining uch jinsi bor: erkak (брат), ayol (сестра), o‘rta (имя). Egalik olmoshlari otga moslashadi: мой брат, моя сестра, моё имя, мои родители. «У меня есть» — menda bor. «У меня нет» dan keyin qaratqich kelishigi keladi: У меня нет брата. «Это» — bu, ko‘rsatish uchun ishlatiladi.",
 examples:[["Это моя семья.","Bu mening oilam."],["У меня есть брат.","Mening akam yoki ukam bor."],["У меня нет сестры.","Mening opam yoki singlim yo‘q."],["Мои родители дома.","Ota-onam uyda."],["Кто это? Это мой дедушка.","Bu kim? Bu mening bobom."]],
 mandatory:pairs(`дядя|amaki yoki tog‘a
тётя|amma yoki xola
внук|nabira (o‘g‘il)
внучка|nabira (qiz)
ребёнок|bola
дети|bolalar
родственник|qarindosh (erkak)
родственница|qarindosh (ayol)
семейный|oilaviy
родной|tug‘ishgan
молодой|yosh
взрослый|voyaga yetgan
пожилой|keksa
любимый|sevimli
добрый|mehribon
весёлый|quvnoq
спокойный|xotirjam
сильный|kuchli
умный|aqlli
красивый|chiroyli
заботиться|g‘amxo‘rlik qilmoq
помогать|yordam bermoq
любить|sevmoq
жить|yashamoq
расти|ulg‘aymoq
вместе|birgalikda
рядом|yaqinida
фотография|fotosurat
праздник|bayram
день рождения|tug‘ilgan kun`),
 practice:["Oiladagi 3 kishini ruscha tanishtiring.","Мой, моя, моё, мои bilan to‘rtta birikma yozing.","У меня есть ... va У меня нет ... shakllarida ikki gap tuzing."],
 grammarQuestions:[question("«Mening singlim» qaysi?","моя сестра","мой сестра","моё сестра","мои сестра"),question("«Mening ota-onam» qaysi?","мои родители","моя родители","мой родители","моё родители"),question("«Menda aka yoki uka bor».","У меня есть брат.","У меня есть брата.","У мне есть брат.","Я есть брат."),question("«Mening ismim» so‘z birikmasi.","моё имя","мой имя","моя имя","мои имя"),question("To‘g‘ri gapni tanlang.","У меня нет брата.","У меня нет брат.","У меня не брат.","У меня нет брату.")]
},
{
 id:4,words:pairs(`одиннадцать|o‘n bir
двенадцать|o‘n ikki`),
 grammar:"Один, одна, одно ot jinsiga mos keladi: один стол, одна книга, одно окно. Два erkak va o‘rta jins, две ayol jins uchun. 2–4 dan keyin ot qaratqich birlikda: две книги, три стола; 5 va undan yuqori sonlardan keyin qaratqich ko‘plikda: пять книг. 11–14 ham qaratqich ko‘plikni talab qiladi.",
 examples:[["Одна книга.","Bitta kitob."],["Два окна.","Ikkita deraza."],["Три стола.","Uchta stol."],["Пять книг.","Beshta kitob."],["Сколько вам лет? Мне двадцать лет.","Yoshingiz nechada? Men yigirma yoshdaman."]],
 mandatory:pairs(`тринадцать|o‘n uch
четырнадцать|o‘n to‘rt
пятнадцать|o‘n besh
шестнадцать|o‘n olti
семнадцать|o‘n yetti
восемнадцать|o‘n sakkiz
девятнадцать|o‘n to‘qqiz
двадцать|yigirma
тридцать|o‘ttiz
сорок|qirq
пятьдесят|ellik
шестьдесят|oltmish
семьдесят|yetmish
восемьдесят|sakson
девяносто|to‘qson
сто|yuz
двести|ikki yuz
триста|uch yuz
тысяча|ming
миллион|million
ноль|nol
первый|birinchi
второй|ikkinchi
третий|uchinchi
четвёртый|to‘rtinchi
пятый|beshinchi
сколько|qancha
половина|yarmi
считать|sanamoq
количество|miqdor`),
 practice:["1 dan 20 gacha rus tilida sanang.","25, 47, 99, 100, 1000 sonlarini ruscha yozing.","O‘zingizning yoshingizni va uchta buyum sonini ayting."],
 grammarQuestions:[question("«Ikkita kitob» to‘g‘ri shakli.","две книги","два книги","две книга","два книг"),question("«Besh kitob» qaysi?","пять книг","пять книги","пять книга","пять книгу"),question("«Bitta deraza» qaysi?","одно окно","один окно","одна окно","одни окно"),question("21 ruscha qanday?","двадцать один","двадцать первый","два один","двадцать десять"),question("«Men 20 yoshdaman».","Мне двадцать лет.","Я двадцать лет.","Мне двадцать год.","Я двадцать года.")]
},
{
 id:5,words:pairs(`обедать|tushlik qilmoq
ужинать|kechki ovqat yemoq
отдыхать|dam olmoq
просыпаться|uyg‘onmoq`),
 grammar:"Hozirgi zamonda fe’l shaxsga mos o‘zgaradi. Читать: я читаю, ты читаешь, он/она читает, мы читаем, вы читаете, они читают. Учиться: я учусь, ты учишься, он учится, мы учимся, вы учитесь, они учатся. Harakat vaqtini утром, днём, вечером, ночью bilan aytamiz. «Каждый день» — har kuni; «в семь часов» — soat yettida.",
 examples:[["Я просыпаюсь в семь часов.","Men soat yettida uyg‘onaman."],["Утром я завтракаю.","Ertalab nonushta qilaman."],["Днём мы учимся.","Kunduzi o‘qiymiz."],["Вечером он читает.","Kechqurun u o‘qiydi."],["Ночью они спят.","Tunda ular uxlaydi."]],
 mandatory:pairs(`будильник|budilnik
умываться|yuz-qo‘lini yuvmoq
чистить зубы|tishlarini tozalamoq
одеваться|kiyinmoq
выходить|chiqmoq
приходить|kelmoq
возвращаться|qaytmoq
идти|piyoda bormoq
ехать|transportda bormoq
работать|ishlamoq
делать|qilmoq
готовить|tayyorlamoq
есть|yemoq
пить|ichmoq
гулять|sayr qilmoq
бегать|yugurmoq
тренироваться|mashq qilmoq
убирать|yig‘ishtirmoq
мыть|yuvmoq
ложиться|yotmoq
час|soat
минута|daqiqa
секунда|soniya
рано|erta
поздно|kech
обычно|odatda
всегда|har doim
иногда|ba’zan
часто|tez-tez
каждый день|har kuni`),
 practice:["Ertalabdan kechgacha kundalik tartibingiz haqida 5 ruscha gap yozing.","Читать fe’lini 6 shaxsda tuslang.","Я, мы va они bilan uchta yangi gap tuzing."],
 grammarQuestions:[question("Я ... книгу.","читаю","читаешь","читает","читают"),question("Мы ... в университете.","учимся","учусь","учится","учатся"),question("Они ... ночью.","спят","сплю","спишь","спит"),question("«Ertalab men nonushta qilaman».","Утром я завтракаю.","Вечером я завтракаю.","Утром я завтракать.","Утром ты завтракаешь."),question("«Har kuni» ruscha qanday?","каждый день","один день","весь день","добрый день")]
}
];
for(const m of modules){const l=window.RB_LESSONS.find(x=>x.id===m.id);Object.assign(l,{...m,words:[...l.words,...m.words],full:true})}
const planned=[
 ["Ob-havo va fasllar","Погода и времена года","🌦️"],["Tana va salomatlik","Здоровье","🩺"],["Kiyim-kechak","Одежда","👕"],["Hobbi va sport","Хобби и спорт","⚽"],["Ta’lim","Учёба","🎓"],["Fe’l va o‘tgan zamon","Прошедшее время","📘"],["Kelasi zamon va rejalar","Будущее время","📅"],["Yo‘l so‘rash","Как пройти?","🧭"],["Mehmonxona va sayohat","Путешествие","🧳"],["Kelishiklar: asoslar","Падежи","✍️"],["Bayram va taklif","Праздники","🎉"],["Telefon va muloqot","Общение","📱"],["A1 takrorlash","Повторение","🏆"]
];
for(const [i,[title,topic,icon]] of planned.entries())window.RB_LESSONS.push({id:i+13,title,topic,icon,words:[],planned:true});
})();
