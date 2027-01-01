// A1 lessons 6–10 and grammar production exercises for lessons 1–10.
(() => {
const pairs=s=>s.trim().split('\n').map(x=>x.split('|'));
const q=(prompt,answer,...wrong)=>({prompt,answer,options:[answer,...wrong]});
const b=(base,uz,...answers)=>({base:base.split(' / '),uz,answers});
const modules=[
{id:6,words:pairs(`кофе|qahva
сыр|pishloq
сахар|shakar
соль|tuz`),grammar:"«Я хочу» dan keyin ot yoki infinitiv keladi: Я хочу чай; Я хочу есть. «Я люблю» bilan винительный падеж ishlatiladi: люблю воду, люблю яблоки. Ayol jinsidagi -а odatda -у ga, -я esa -ю ga o‘zgaradi: вода → воду, каша → кашу. Erkak jinsidagi jonsiz otlar va o‘rta jinsdagi otlar ko‘pincha o‘zgarmaydi: хлеб, молоко. Есть: я ем, ты ешь, он ест, мы едим, вы едите, они едят. Пить: я пью, ты пьёшь, он пьёт, мы пьём, вы пьёте, они пьют.",
examples:[["Я хочу суп.","Men sho‘rva istayman."],["Она пьёт воду.","U suv ichadi."],["Мы едим рис.","Biz guruch yeymiz."],["Я люблю кашу.","Men bo‘tqani yaxshi ko‘raman."],["Дайте, пожалуйста, чай.","Iltimos, choy bering."]],
mandatory:pairs(`яйцо|tuxum
масло|yog‘
рыба|baliq
курица|tovuq go‘shti
картофель|kartoshka
морковь|sabzi
лук|piyoz
помидор|pomidor
огурец|bodring
капуста|karam
банан|banan
груша|nok
виноград|uzum
лимон|limon
апельсин|apelsin
арбуз|tarvuz
дыня|qovun
сок|sharbat
кефир|kefir
йогурт|yogurt
каша|bo‘tqa
макароны|makaron
салат|salat
сахарница|shakardon
тарелка|likopcha
чашка|chashka
ложка|qoshiq
вилка|sanchqi
нож|pichoq
вкусный|mazali`),
practice:["Nonushta uchun nimalarni iste’mol qilishingizni ayting.","Есть va пить fe’llarini hozirgi zamonda tuslang.","Oshxonada buyurtma berish suhbatini tuzing."],
grammarQuestions:[q("Я ... воду.","пью","пьёшь","пьёт","пьют"),q("Она любит ... .","кашу","каша","каше","кашей"),q("Мы ... суп.","едим","ем","ест","едят"),q("Я хочу ... .","есть","ем","едим","ешь"),q("«Men suv ichaman» qaysi?","Я пью воду.","Я пью вода.","Я пить воду.","Мне пью воду.")]},
{id:7,words:pairs(`парк|bog‘
музей|muzey
метро|metro
такси|taksi`),grammar:"Где? — Qayerda? Joyni bildirishda в/на + предложный падеж: в городе, на улице, в музее. Куда? — Qayerga? Yo‘nalishda в/на + винительный падеж: в город, на улицу, в музей. Идти — piyoda ketmoq (я иду, ты идёшь, он идёт); ехать — transportda ketmoq (я еду, ты едешь, он едет). Transport vositasi: на автобусе, на метро.",
examples:[["Я иду в парк.","Men bog‘ga piyoda ketyapman."],["Мы едем на автобусе.","Biz avtobusda ketyapmiz."],["Музей находится в центре.","Muzey markazda joylashgan."],["Она идёт на остановку.","U bekatga piyoda ketyapti."],["Я работаю в городе.","Men shaharda ishlayman."]],
mandatory:pairs(`площадь|maydon
проспект|katta ko‘cha
переулок|tor ko‘cha
мост|ko‘prik
перекрёсток|chorraha
светофор|svetofor
дорога|yo‘l
тротуар|piyodalar yo‘lagi
переход|o‘tish joyi
здание|bino
больница|shifoxona
аптека|dorixona
почта|pochta
банк|bank
театр|teatr
кинотеатр|kinoteatr
библиотека|kutubxona
рынок|bozor
ресторан|restoran
кафе|kafe
поликлиника|poliklinika
центр|markaz
район|tuman
билет|chipta
поезд|poyezd
самолёт|samolyot
велосипед|velosiped
маршрут|yo‘nalish
пассажир|yo‘lovchi
трамвай|tramvay`),practice:["Qayerda yashashingizni va qayerga borishingizni ayting.","Идти va ехать fe’llarining farqiga misollar yozing.","Shaharda bir joy manzilini so‘rang."],grammarQuestions:[q("Я иду ... .","в парк","в парке","из парке","парк"),q("Она живёт ... .","в городе","в город","городом","города"),q("Мы едем ... .","на автобусе","на автобус","автобус","автобуса"),q("Он ... в музей пешком.","идёт","едет","ехать","идти"),q("«Qayerga?» ruscha qanday?","Куда?","Где?","Кто?","Когда?")]},
{id:8,words:pairs(`неделя|hafta
месяц|oy (vaqt)`),grammar:"Kunlar: Сегодня понедельник; Завтра вторник. «Qachon?» savoliga в понедельник, во вторник, в среду, в четверг, в пятницу, в субботу, в воскресенье deb javob beramiz. Soat: один час, два часа, пять часов; одна минута, две минуты, пять минут. Harakatning vaqtini aytganda: в семь часов, в восемь утра, в половине девятого (08:30). «В котором часу?» — soat nechada?",
examples:[["Сегодня среда.","Bugun chorshanba."],["Во вторник у меня урок.","Seshanba kuni darsim bor."],["Я встаю в семь часов.","Men soat yettida turaman."],["Сейчас два часа.","Hozir soat ikki."],["Урок длится сорок минут.","Dars qirq daqiqa davom etadi."]],
mandatory:pairs(`год|yil
январь|yanvar
февраль|fevral
март|mart
апрель|aprel
май|may
июнь|iyun
июль|iyul
август|avgust
сентябрь|sentyabr
октябрь|oktyabr
ноябрь|noyabr
декабрь|dekabr
весна|bahor
лето|yoz
осень|kuz
зима|qish
утро|tong
день|kun
вечер|oqshom
ночь|tun
полдень|tush payti
полночь|yarim tun
календарь|taqvim
дата|sana
расписание|jadval
срок|muddat
будущее|kelajak
прошлое|o‘tmish
настоящее|hozirgi vaqt`),practice:["Haftaning yetti kunini ruscha sanang.","Bugungi sana va vaqtni ayting.","Uch kunlik dars jadvali haqida gap tuzing."],grammarQuestions:[q("... у меня урок.","Во вторник","В вторник","На вторник","Во вторнике"),q("Я встаю в семь ... .","часов","час","часа","часам"),q("Сейчас два ... .","часа","часов","час","часом"),q("«Bugun juma».","Сегодня пятница.","Завтра пятница.","Вчера пятница.","В пятницу сегодня."),q("«Soat nechada?» qaysi?","В котором часу?","Который час?","Сколько лет?","Как дела?")]},
{id:9,words:pairs(`серый|kulrang
розовый|pushti
коричневый|jigarrang
оранжевый|to‘q sariq`),grammar:"Sifat ot bilan jins, son va kelishik bo‘yicha moslashadi. Erkak jins: красный карандаш; ayol: красная ручка; o‘rta: красное яблоко; ko‘plik: красные цветы. Yumshoq turdagi sifat: синий, синяя, синее, синие. So‘roq: какой? какая? какое? какие? Ruscha sifat odatda otdan oldin keladi.",examples:[["Это зелёный карандаш.","Bu yashil qalam."],["У меня синяя ручка.","Menda ko‘k ruchka bor."],["Белое молоко.","Oq sut."],["Красные яблоки.","Qizil olmalar."],["Какого цвета сумка?","Sumka qanday rangda?"]],
mandatory:pairs(`фиолетовый|binafsha
голубой|havorang
бежевый|bej rang
золотой|oltinrang
серебряный|kumushrang
светлый|och tusli
тёмный|to‘q tusli
яркий|yorqin
бледный|xira
длинный|uzun
короткий|qisqa
высокий|baland
низкий|past
широкий|keng
узкий|tor
тяжёлый|og‘ir
лёгкий|yengil
мягкий|yumshoq
твёрдый|qattiq
чистый|toza
грязный|iflos
тёплый|iliq
холодный|sovuq
горячий|issiq
круглый|dumaloq
квадратный|kvadrat shaklli
тонкий|yupqa
толстый|qalin
сухой|quruq
мокрый|ho‘l`),practice:["Besh buyumni rang va hajmi bilan tasvirlang.","Синий va маленький sifatlarini to‘rt shaklda yozing.","Xonangizdagi buyumlardan uchta sifatli gap tuzing."],grammarQuestions:[q("... ручка.","Синяя","Синий","Синее","Синие"),q("... яблоко.","Красное","Красный","Красная","Красные"),q("... карандаши.","Белые","Белый","Белая","Белое"),q("... стол.","Большой","Большая","Большое","Большие"),q("«Qanday xona?» savoli.","Какая комната?","Какой комната?","Какое комната?","Какие комната?")]},
{id:10,words:pairs(`диван|divan
шкаф|shkaf
ванная|vannaxona
коридор|yo‘lak`),grammar:"Joylashuvni bildirishda где? + в/на + предложный падеж ishlatiladi: в комнате, на столе, в шкафу, на кухне. «У» + qaratqich: у окна — deraza yonida. «Под» va «над» + творительный: под столом, над столом. «Стоять» (тик holatda), «лежать» (yotgan holda), «висеть» (osilgan holda) buyumlarning joylashuvini tasvirlaydi.",examples:[["На столе лежит книга.","Stol ustida kitob yotibdi."],["В комнате стоит диван.","Xonada divan turibdi."],["У окна стоит кресло.","Deraza yonida kreslo turibdi."],["Под столом лежит ковёр.","Stol ostida gilam yotibdi."],["На стене висит картина.","Devorda rasm osilib turibdi."]],
mandatory:pairs(`квартира|kvartira
этаж|qavat
лестница|zinapoya
лифт|lift
балкон|balkon
потолок|shift
пол|pol
стена|devor
крыша|tom
подъезд|uy kiraverishi
ключ|kalit
замок|qulf
зеркало|ko‘zgu
ковёр|gilam
штора|parda
лампа|chiroq
светильник|yoritgich
кресло|kreslo
полка|tokcha
подушка|yostiq
одеяло|ko‘rpa
матрас|to‘shak
холодильник|muzlatkich
плита|oshxona plitasi
раковина|rakovina
душ|dush
туалет|hojatxona
телевизор|televizor
мебель|mebel
посуда|idish-tovoq`),practice:["Xonangizdagi besh buyumni rus tilida tasvirlang.","В, на, под va у bilan to‘rtta gap yozing.","Uy yoki kvartirangiz haqida qisqa hikoya tuzing."],grammarQuestions:[q("Книга лежит ... .","на столе","на стол","у стол","под столе"),q("Диван стоит ... .","в комнате","в комната","на комнату","в комнату"),q("Ковёр лежит под ... .","столом","стол","столе","стола"),q("Кресло стоит у ... .","окна","окно","окне","окном"),q("Картина ... на стене.","висит","лежит","сидит","едет")]}
];
for(const m of modules){const l=window.RB_LESSONS.find(x=>x.id===m.id);Object.assign(l,{...m,words:[...l.words,...m.words],full:true})}
const exercises={
1:{build:[
b("я / быть / студент","Men talabaman.","Я студент"),
b("вы / как / звать","Sizning ismingiz nima?","Как вас зовут","Вас как зовут"),
b("я / звать / Анвар","Mening ismim Anvar.","Меня зовут Анвар"),
b("как / у / ты / дело","Ishlaring qalay?","Как у тебя дела","Как дела у тебя"),
b("я / быть / друг","Men do‘stman.","Я друг")],
cloze:[q("Меня ... Анвар.","зовут","зовёт","звать","зовёшь"),q("Как ... зовут? (siz)","вас","вы","вам","ваш"),q("Я ... . (talabaman)","студент","студента","студентом","студенту"),q("Очень ... !","приятно","приятный","приятная","приятные"),q("Доброе ... !","утро","вечер","день","ночи")]},
2:{build:[b("я / читать / книга","Men kitob o‘qiyman.","Я читаю книгу"),b("ты / писать / слово","Sen so‘z yozyapsan.","Ты пишешь слово"),b("это / быть / буква / А","Bu A harfi.","Это буква А"),b("мы / учить / алфавит","Biz alifboni o‘rganamiz.","Мы учим алфавит"),b("она / слушать / учитель","U o‘qituvchini tinglaydi.","Она слушает учителя")],
cloze:[q("Я ... книгу.","читаю","читаешь","читает","читать"),q("Ты ... слово.","пишешь","пишу","пишет","писать"),q("Мы ... алфавит.","учим","учу","учишь","учит"),q("В русском алфавите ... буквы.","33","31","32","34"),q("Она слушает ... .","учителя","учитель","учителю","учителем")]},
3:{build:[b("это / мой / сестра","Bu mening opam/singlim.","Это моя сестра"),b("у / я / есть / брат","Menda aka yoki uka bor.","У меня есть брат"),b("у / я / нет / сестра","Menda opa yoki singil yo‘q.","У меня нет сестры"),b("мой / родители / быть / дома","Ota-onam uyda.","Мои родители дома","Дома мои родители"),b("это / мой / семья","Bu mening oilam.","Это моя семья")],
cloze:[q("Это ... семья.","моя","мой","моё","мои"),q("У меня есть ... .","брат","брата","брату","братом"),q("У меня нет ... .","сестры","сестра","сестру","сестрой"),q("Это ... имя.","моё","моя","мой","мои"),q("... родители дома.","Мои","Моя","Мой","Моё")]},
4:{build:[b("у / я / есть / три / книга","Menda uchta kitob bor.","У меня есть три книги","У меня три книги"),b("это / один / окно","Bu bitta deraza.","Это одно окно"),b("это / два / тетрадь","Bu ikkita daftar.","Это две тетради"),b("я / двадцать / год","Men yigirma yoshdaman.","Мне двадцать лет"),b("это / пять / стол","Bu beshta stol.","Это пять столов")],
cloze:[q("У меня три ... .","книги","книга","книг","книгу"),q("Это два ... .","окна","окно","окон","окне"),q("Мне двадцать ... .","лет","года","год","годов"),q("Это пять ... .","столов","стол","стола","столе"),q("У меня ... тетрадь.","одна","один","одно","одни")]},
5:{build:[b("я / утром / вставать","Men ertalab turaman.","Я утром встаю","Утром я встаю","Я встаю утром"),b("мы / днём / учиться","Biz kunduzi o‘qiymiz.","Мы днём учимся","Днём мы учимся","Мы учимся днём"),b("она / читать / книга / вечером","U kechqurun kitob o‘qiydi.","Она вечером читает книгу","Вечером она читает книгу","Она читает книгу вечером"),b("они / ночью / спать","Ular tunda uxlaydi.","Они ночью спят","Ночью они спят","Они спят ночью"),b("ты / завтракать / рано","Sen erta nonushta qilasan.","Ты рано завтракаешь","Ты завтракаешь рано","Рано ты завтракаешь")],
cloze:[q("Я утром ... .","встаю","встаёшь","встаёт","встают"),q("Мы днём ... .","учимся","учусь","учится","учатся"),q("Она вечером ... книгу.","читает","читаю","читаешь","читают"),q("Они ночью ... .","спят","сплю","спишь","спит"),q("Ты рано ... .","завтракаешь","завтракаю","завтракает","завтракают")]},
6:{build:[b("я / пить / вода","Men suv ichaman.","Я пью воду"),b("она / любить / каша","U bo‘tqani yaxshi ko‘radi.","Она любит кашу"),b("мы / есть / рис","Biz guruch yeymiz.","Мы едим рис"),b("ты / хотеть / чай","Sen choy istaysan.","Ты хочешь чай"),b("они / пить / молоко","Ular sut ichadilar.","Они пьют молоко")],
cloze:[q("Я пью ... .","воду","вода","воде","водой"),q("Она ... кашу.","любит","люблю","любишь","любят"),q("Мы ... рис.","едим","ест","ем","едят"),q("Ты ... чай.","хочешь","хочу","хочет","хотят"),q("Они ... молоко.","пьют","пью","пьёшь","пьёт")]},
7:{build:[b("я / идти / в / парк","Men bog‘ga piyoda boryapman.","Я иду в парк"),b("мы / ехать / на / автобус","Biz avtobusda ketyapmiz.","Мы едем на автобусе","Мы на автобусе едем"),b("она / жить / в / город","U shaharda yashaydi.","Она живёт в городе","В городе она живёт"),b("он / идти / на / остановка","U bekatga ketyapti.","Он идёт на остановку"),b("музей / находиться / в / центр","Muzey markazda joylashgan.","Музей находится в центре","В центре находится музей")],
cloze:[q("Я ... в парк пешком.","иду","еду","идём","идёт"),q("Мы едем на ... .","автобусе","автобус","автобуса","автобусу"),q("Она живёт в ... .","городе","город","города","городом"),q("Он идёт на ... .","остановку","остановка","остановке","остановки"),q("Музей находится в ... .","центре","центр","центра","центром")]},
8:{build:[b("сегодня / быть / понедельник","Bugun dushanba.","Сегодня понедельник"),b("я / вставать / в / семь / час","Men soat yettida turaman.","Я встаю в семь часов","В семь часов я встаю"),b("в / среда / я / учиться","Chorshanba kuni men o‘qiyman.","В среду я учусь","Я учусь в среду"),b("сейчас / быть / два / час","Hozir soat ikki.","Сейчас два часа"),b("завтра / быть / пятница","Ertaga juma.","Завтра пятница")],
cloze:[q("В ... я учусь.","среду","среда","среде","средой"),q("Я встаю в семь ... .","часов","часа","час","часе"),q("Сейчас два ... .","часа","часов","час","часу"),q("... вторник. (Seshanba kuni)","Во","В","На","У"),q("Завтра ... . (juma)","пятница","пятницу","пятнице","пятницей")]},
9:{build:[b("это / красный / яблоко","Bu qizil olma.","Это красное яблоко"),b("это / синий / ручка","Bu ko‘k ruchka.","Это синяя ручка"),b("это / белый / карандаш (ko‘plik)","Bular oq qalamlar.","Это белые карандаши"),b("это / большой / комната","Bu katta xona.","Это большая комната"),b("это / зелёный / стол","Bu yashil stol.","Это зелёный стол")],
cloze:[q("Это ... яблоко.","красное","красный","красная","красные"),q("Это ... ручка.","синяя","синий","синее","синие"),q("Это ... карандаши.","белые","белый","белая","белое"),q("Это ... комната.","большая","большой","большое","большие"),q("Это ... стол.","зелёный","зелёная","зелёное","зелёные")]},
10:{build:[b("книга / лежать / на / стол","Kitob stol ustida yotibdi.","Книга лежит на столе","На столе лежит книга"),b("диван / стоять / в / комната","Divan xonada turibdi.","Диван стоит в комнате","В комнате стоит диван"),b("кресло / стоять / у / окно","Kreslo deraza yonida turibdi.","Кресло стоит у окна","У окна стоит кресло"),b("ковёр / лежать / под / стол","Gilam stol ostida yotibdi.","Ковёр лежит под столом","Под столом лежит ковёр"),b("картина / висеть / на / стена","Rasm devorda osilib turibdi.","Картина висит на стене","На стене висит картина")],
cloze:[q("Книга лежит на ... .","столе","стол","стола","столом"),q("Диван стоит в ... .","комнате","комната","комнату","комнатой"),q("Кресло стоит у ... .","окна","окно","окне","окном"),q("Ковёр лежит под ... .","столом","стол","столе","стола"),q("Картина ... на стене.","висит","висишь","висеть","висят")]}
};
for(const l of window.RB_LESSONS){if(exercises[l.id])Object.assign(l,{sentenceBuild:exercises[l.id].build,cloze:exercises[l.id].cloze})}
})();
