(()=>{const A=window.addA2;
// Grammar consolidation deliberately revisits earlier thematic vocabulary.
const R=(...groups)=>groups.flatMap(([n,from,count])=>window.RB_LESSONS.find(l=>l.id===100+n).mandatory.slice(from,from+count)).map(x=>x.join('|')).join(';');
A(26,'Qaratqich kelishigi','Родительный падеж','Кого? Чего? Birlikda erkak va o‘rta jins -а/-я; ayol jins -ы/-и (окна, семьи). «Нет», «много», «без», «для», «из», «около», «после» dan keyin qaratqich. Ko‘plik: книг, друзей, окон; sonlardan keyin 2–4 birlik, 5+ ko‘plik qaratqich.',
'отсутствие|yo‘qlik;наличие|mavjudlik;часть целого|butunning qismi;кусок хлеба|non bo‘lagi;бутылка воды|bir shisha suv;пачка чая|bir quti choy;литр бензина|bir litr benzin;комната брата|akaning xonasi;конец дороги|yo‘l oxiri;начало урока|dars boshlanishi;около станции|stansiya yaqinida;вместо ответа|javob o‘rniga',
R([1,0,10],[9,0,10],[19,0,10]),
`у / я / нет / свободный / время|У меня нет свободного времени.|Bo‘sh vaqtim yo‘q.|времени|время|временем|временам
она / купить / килограмм / мука|Она купила килограмм муки.|U bir kilo un sotib oldi.|муки|мука|муку|мукой
мы / выйти / из / гостиница|Мы вышли из гостиницы.|Biz mehmonxonadan chiqdik.|гостиницы|гостиница|гостиницу|гостиницей
это / комната / мой / брат|Это комната моего брата.|Bu akamning xonasi.|брата|брат|брату|братом
у / он / пять / книга|У него пять книг.|Uning beshta kitobi bor.|книг|книги|книга|книгами`,
`Я пью чай без ___.|сахара|сахар|сахару|сахаром
У нас нет ___.|билетов|билеты|билетами|билетам
Это подарок для ___.|мамы|мама|маму|мамой
Около ___ есть парк.|дома|дом|дому|домом
После ___ отдыхаем.|работы|работа|работу|работой`,['Нет bilan uch gap yozing.','Miqdor iboralarini tuzing.','Из, для, без bilan gaplar tuzing.']);
A(27,'Jo‘nalish kelishigi','Дательный падеж','Кому? Чему? Erkak/o‘rta jins -у/-ю; ayol jins -е/-и. Ko‘plik -ам/-ям. «Дать», «помочь», «звонить», «нравиться», «к + дательный». Shaxs holati: мне холодно, ему нужно, им весело.',
'адресат|murojaat oluvchisi;помощь соседу|qo‘shniga yordam;письмо другу|do‘stga xat;совет ученику|o‘quvchiga maslahat;доверять человеку|insonga ishonmoq;сочувствовать другу|do‘stga hamdard bo‘lmoq;объяснить правило|qoidani tushuntirmoq;передать записку|yozuvni yetkazmoq;позвонить коллеге|hamkasbga qo‘ng‘iroq qilmoq;приблизиться к дому|uyga yaqinlashmoq;благодаря помощи|yordam tufayli;по расписанию|jadval bo‘yicha',
R([2,0,10],[11,0,10],[16,0,10]),
`я / помогать / младший / брат|Я помогаю младшему брату.|Ukamga yordam beraman.|брату|брат|брата|братом
она / дать / совет / подруга|Она дала совет подруге.|U dugonasiga maslahat berdi.|подруге|подруга|подругу|подругой
мы / ехать / к / родители|Мы едем к родителям.|Biz ota-onamiznikiga ketyapmiz.|родителям|родители|родителей|родителями
мне / нравиться / эти / книга|Мне нравятся эти книги.|Menga bu kitoblar yoqadi.|нравятся|нравится|нравлюсь|нравиться
учитель / объяснить / правило / ученик|Учитель объяснил правило ученику.|O‘qituvchi o‘quvchiga qoidani tushuntirdi.|ученику|ученик|ученика|учеником`,
`Позвони ___ вечером.|сестре|сестра|сестру|сестрой
Им ___ отдохнуть.|нужно|нужен|нужна|нужны
Мы подошли к ___.|окну|окно|окна|окном
Я подарил цветы ___.|маме|мама|маму|мамой
Ему нравится эта ___.|песня|песню|песней|песням`,['Kimga yordam berishingizni ayting.','К va по bilan gaplar yozing.','Мне нравится iborasini ishlating.']);
A(28,'Tushum kelishigi va jonli otlar','Винительный падеж','Кого? Что? Jonsiz erkak ot tushumda bosh kelishikka teng (вижу стол); jonli erkak ot qaratqichga teng (вижу брата). Ayol jins -у/-ю; jonli ko‘plik qaratqichga teng (вижу друзей). Sifat ham moslashadi.',
'пригласить гостя|mehmonni taklif qilmoq;встретить знакомого|tanishni uchratmoq;проводить подругу|dugonani kuzatmoq;увидеть птицу|qushni ko‘rmoq;заметить прохожего|yo‘lovchini payqamoq;позвать ребёнка|bolani chaqirmoq;выслушать клиента|mijozni tinglamoq;поблагодарить помощника|yordamchiga rahmat aytmoq;посетить библиотеку|kutubxonaga bormoq;перейти дорогу|yo‘lni kesib o‘tmoq;купить билет|chipta sotib olmoq;найти решение|yechim topmoq',
R([8,0,10],[12,10,10],[15,0,10]),
`я / встретить / старый / друг|Я встретил старого друга.|Eski do‘stimni uchratdim (erkak).|друга|друг|другу|другом
она / купить / новый / блокнот|Она купила новый блокнот.|U yangi bloknot sotib oldi.|блокнот|блокнота|блокноту|блокнотом
мы / пригласить / наши / друзья|Мы пригласили наших друзей.|Biz do‘stlarimizni taklif qildik.|друзей|друзья|друзьям|друзьями
он / увидеть / маленький / собака|Он увидел маленькую собаку.|U kichkina itni ko‘rdi.|собаку|собака|собаке|собакой
я / читать / интересный / книга|Я читаю интересную книгу.|Qiziqarli kitob o‘qiyapman.|интересную|интересная|интересный|интересное`,
`Мы встретили ___.|учителя|учитель|учителю|учителем
Она видит два ___.|дерева|дерево|деревьев|деревьями
Я жду ___.|сестру|сестра|сестре|сестрой
Он купил ___ стол.|новый|нового|новому|новым
Мы увидели ___.|детей|дети|детям|детьми`,['Jonli va jonsiz otlardan gap tuzing.','Do‘stlarni uchratish haqida yozing.','Кого va что savollarini farqlang.']);
A(29,'Vosita kelishigi','Творительный падеж','Кем? Чем? Erkak/o‘rta jins -ом/-ем, ayol -ой/-ей; ko‘plik -ами/-ями. «С», «над», «под», «между», «перед», «за» joyni bildirganda vosita kelishigi; «работать», «заниматься», «интересоваться», «пользоваться».',
'писать карандашом|qalam bilan yozmoq;резать ножом|pichoq bilan kesmoq;рисовать кистью|mo‘yqalam bilan chizmoq;гордиться сыном|o‘g‘li bilan faxrlanmoq;владеть языком|tilni egallamoq;управлять машиной|mashinani boshqarmoq;любоваться пейзажем|manzaradan zavqlanmoq;заниматься музыкой|musiqa bilan shug‘ullanmoq;работать врачом|shifokor bo‘lib ishlamoq;над столом|stol ustida;под мостом|ko‘prik ostida;перед зданием|bino oldida',
R([5,0,10],[12,0,10],[18,0,10]),
`я / писать / карандаш|Я пишу карандашом.|Men qalam bilan yozaman.|карандашом|карандаш|карандаша|карандашу
она / работать / учительница|Она работает учительницей.|U o‘qituvchi bo‘lib ishlaydi.|учительницей|учительница|учительницу|учительнице
мы / гулять / с / друзья|Мы гуляем с друзьями.|Do‘stlarimiz bilan sayr qilamiz.|друзьями|друзья|друзей|друзьям
лампа / висеть / над / стол|Лампа висит над столом.|Chiroq stol ustida osilib turibdi.|столом|стол|стола|столу
он / интересоваться / история|Он интересуется историей.|U tarixga qiziqadi.|историей|история|историю|истории`,
`Она режет хлеб ___.|ножом|нож|ножа|ножу
Мы сидим перед ___.|домом|дом|дома|дому
Я занимаюсь ___.|спортом|спорт|спорта|спорту
Между ___ стоит стул.|окнами|окна|окон|окнам
Он пользуется ___.|телефоном|телефон|телефона|телефону`,['Qaysi vosita bilan ish bajarishingizni yozing.','Xonadagi buyumlar joyini tasvirlang.','Kasb va qiziqishlarni ifodalang.']);
A(30,'Predlogli kelishik','Предложный падеж','О ком? О чём? Где? Ko‘pincha -е; -ия/-ие/-ий so‘zlarda -ии (в здании), -ь ayol jinsda -и (в тетради). Ko‘plik -ах/-ях. Joy: в/на; fikr: о/об. «В лесу», «на берегу» kabi istisnolar bor.',
'разговор о будущем|kelajak haqida suhbat;мысль о поездке|safar haqidagi fikr;сведения о городе|shahar haqida ma’lumot;находиться в здании|binoda bo‘lmoq;жить в общежитии|yotoqxonada yashamoq;учиться в академии|akademiyada o‘qimoq;на заседании|majlisda;в объявлении|e’londa;на побережье|sohilda;в лесу|o‘rmonda;на берегу|qirg‘oqda;при обсуждении|muhokama paytida',
R([4,0,10],[6,0,10],[21,0,10]),
`мы / говорить / о / поездка|Мы говорим о поездке.|Safar haqida gapiryapmiz.|поездке|поездка|поездку|поездкой
она / жить / в / общежитие|Она живёт в общежитии.|U yotoqxonada yashaydi.|общежитии|общежитие|общежития|общежитием
я / писать / в / тетрадь|Я пишу в тетради.|Daftarda yozyapman.|тетради|тетрадь|тетрадью|тетрадям
дети / гулять / в / лес|Дети гуляют в лесу.|Bolalar o‘rmonda sayr qilishyapti.|лесу|лес|леса|лесом
он / рассказывать / о / свой / друзья|Он рассказывает о своих друзьях.|U o‘z do‘stlari haqida gapiryapti.|друзьях|друзья|друзей|друзьям`,
`Она учится в ___.|академии|академия|академию|академией
Мы говорили об ___.|экзамене|экзамен|экзамена|экзаменом
Книга лежит на ___.|полке|полка|полку|полкой
Люди сидят в ___.|зале|зал|зала|залом
Мы отдыхаем на ___.|берегу|берег|берега|берегом`,['O‘qish yoki ish joyingiz haqida yozing.','О va об bilan gap tuzing.','В va на joy predloglarini takrorlang.']);
})();
