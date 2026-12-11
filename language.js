(()=>{
'use strict';
const translations = {
'С наступающим 2027 годом!':'2027-yil muborak bo‘lsin!',
'Новогодняя фоторамка 2027':'Yangi yil foto ramkasi 2027','Загрузи фотографию и создай праздничную открытку, которую можно сохранить.':'Surat yukla va saqlash mumkin bo‘lgan bayram tabriknomasini yarat.','Создать открытку ✨':'Tabriknoma yaratish ✨','Баночка желаний':'Tilaklar bankachasi','Открой волшебную баночку и получи доброе пожелание на 2027 год.':'Sehrli bankachani och va 2027-yil uchun ezgu tilak ol.','Открыть баночку 🎁':'Bankachani ochish 🎁',
'← На главную':'← Bosh sahifaga','Новогодняя фоторамка 2027 — Windy PC':'Yangi yil foto ramkasi 2027 — Windy PC','Загрузи фотографию — и создай свою праздничную открытку!':'Surat yukla va bayram tabriknomangni yarat!','Выбрать фотографию':'Surat tanlash','Скачать открытку PNG':'Tabriknomani PNG formatida yuklab olish','Выбери фотографию, чтобы увидеть её в рамке.':'Ramkada ko‘rish uchun surat tanlang.','Твоя открытка':'Tabriknomang','Выбери фотографию выше':'Yuqoridan surat tanlang','Пожалуйста, выбери изображение.':'Iltimos, rasm tanlang.','Готово! Фотография обрабатывается только в твоём браузере.':'Tayyor! Surat faqat brauzeringizda qayta ishlanadi.','Не удалось открыть это изображение.':'Bu rasmni ochib bo‘lmadi.','С Новым 2027 годом!':'Yangi 2027-yil muborak!','Пусть сбудутся мечты! ✨':'Orzularingiz amalga oshsin! ✨','Баночка желаний — Windy PC':'Tilaklar bankachasi — Windy PC','Выбери желание или доверься волшебству — в баночке найдётся доброе пожелание на 2027 год.':'Tilakni tanlang yoki sehrga ishoning — bankachada 2027-yil uchun ezgu tilak bor.','Твоё новогоднее желание ждёт!':'Yangi yil tilagingiz kutmoqda!','Открыть желание ✨':'Tilakni ochish ✨','Скопировать':'Nusxa olish','Нажми на кнопку, чтобы достать пожелание.':'Tilakni olish uchun tugmani bosing.','Твоё пожелание готово! Пусть оно сбудется.':'Tilagingiz tayyor! U amalga oshsin.','Пожелание скопировано!':'Tilak nusxalandi!','Пусть 2027 год принесёт много радостных событий!':'2027-yil ko‘plab quvonchli voqealarni olib kelsin!','Пусть рядом будут верные друзья и близкие люди.':'Yoningizda sodiq do‘stlar va yaqinlaringiz bo‘lsin.','Пусть каждый день дарит повод улыбнуться.':'Har bir kun tabassum uchun sabab olib kelsin.','Пусть мечты постепенно превращаются в цели и сбываются.':'Orzularingiz asta-sekin maqsadga aylanib, amalga oshsin.','Пусть учёба и новые дела приносят хорошие результаты.':'O‘qish va yangi ishlaringiz yaxshi natijalar olib kelsin.','Пусть впереди ждут интересные открытия и приключения.':'Oldinda qiziqarli kashfiyotlar va sarguzashtlar kutib tursin.','Пусть в доме всегда будут тепло, уют и доброта.':'Uyingizda doimo mehr, iliqlik va xotirjamlik bo‘lsin.','Пусть новый год подарит вдохновение для любимого дела.':'Yangi yil sevimli mashg‘ulotingiz uchun ilhom bersin.','Пусть удача сопровождает тебя в важных начинаниях.':'Muhim ishlaringizda omad hamroh bo‘lsin.','Пусть 2027 год будет полон ярких впечатлений!':'2027-yil unutilmas taassurotlarga boy bo‘lsin!','Пусть каждый месяц приносит что-то хорошее.':'Har oy sizga yaxshilik olib kelsin.','Пусть хватает сил, смелости и терпения для новых идей.':'Yangi g‘oyalar uchun kuch, jasorat va sabr yetarli bo‘lsin!',
'Зимняя сказка уже близко':'Qish ertagi yaqinlashmoqda',
'Пусть новый год принесёт радость, удачу, яркие впечатления и исполнение самых заветных желаний!':'Yangi yil quvonch, omad, unutilmas taassurotlar va ezgu tilaklar ro‘yobini olib kelsin!',
'дней':'kun','часов':'soat','минут':'daqiqa','секунд':'soniya',
'Играть в новогодние игры ↓':'Yangi yil o‘yinlarini o‘ynash ↓',
'Ответить на 15 вопросов ✨':'15 ta savolga javob berish ✨',
'🎮 Новогодние игры':'🎮 Yangi yil o‘yinlari',
'Немного праздничного веселья — попробуй все три!':'Bayramona kayfiyat — uchala o‘yinni ham sinab ko‘r!',
'🎁 Поймай подарки':'🎁 Sovg‘alarni tutib ol',
'Играй сколько угодно! Лови 🎁 и звёзды ⭐, избегай снежков ❄️. Каждые 10 очков уровень становится сложнее.':'Istagancha o‘yna! 🎁 sovg‘alar va ⭐ yulduzlarni tut, ❄️ qor to‘plaridan qoch. Har 10 ochkoda bosqich qiyinlashadi.',
'Очки: ':'Ochko: ',' · Жизни: ':' · Jon: ',' · Уровень: ':' · Bosqich: ',' · Рекорд: ':' · Rekord: ',
'Начать испытание':'O‘yinni boshlash',
'Три снежка — и игра окончена. Сколько очков наберёшь?':'Uchta qor to‘pi tegsa, o‘yin tugaydi. Necha ochko to‘playsan?',
'🧠 Новогодняя память':'🧠 Yangi yil xotirasi',
'Найди 8 пар за минимальное число ходов. После победы можно сразу начать новую партию!':'Eng kam yurishda 8 ta juftlikni top. G‘alabadan keyin yangi o‘yinni boshlashing mumkin!',
'Пары: ':'Juftliklar: ','/8 · Ходы: ':'/8 · Yurishlar: ',
'Открой две карточки!':'Ikkita kartani och!',
'Новая партия':'Yangi o‘yin',
'🎅 Новогодняя викторина':'🎅 Yangi yil viktorinasi',
'Сложные вопросы на логику, науку, географию и историю. Викторина бесконечная — отвечай и набирай рекорд!':'Mantiq, fan, geografiya va tarix bo‘yicha savollar. Viktorina cheksiz — javob ber va rekord o‘rnat!',
'Вопрос: ':'Savol: ',' · Верно: ':' · To‘g‘ri: ',' · Серия: ':' · Ketma-ket: ',
'Готов к викторине?':'Viktorinaga tayyormisan?',
'Подумай и выбери правильный ответ!':'O‘ylab, to‘g‘ri javobni tanla!',
'Новая викторина':'Yangi viktorina',
'Сделано с ❄️ и праздничным настроением · ':'❄️ va bayramona kayfiyat bilan tayyorlandi · ',
'Зимняя сказка уже близко 🎄':'Qish ertagi yaqinlashmoqda 🎄',
'Вопрос 1 из 15 — Windy PC':'15 savoldan 1-savol — Windy PC',
'Вопрос 2 из 15 — Windy PC':'15 savoldan 2-savol — Windy PC',
'Вопрос 3 из 15 — Windy PC':'15 savoldan 3-savol — Windy PC',
'Вопрос 4 из 15 — Windy PC':'15 savoldan 4-savol — Windy PC',
'Вопрос 5 из 15 — Windy PC':'15 savoldan 5-savol — Windy PC',
'Вопрос 6 из 15 — Windy PC':'15 savoldan 6-savol — Windy PC',
'Вопрос 7 из 15 — Windy PC':'15 savoldan 7-savol — Windy PC',
'Вопрос 8 из 15 — Windy PC':'15 savoldan 8-savol — Windy PC',
'Вопрос 9 из 15 — Windy PC':'15 savoldan 9-savol — Windy PC',
'Вопрос 10 из 15 — Windy PC':'15 savoldan 10-savol — Windy PC',
'Вопрос 11 из 15 — Windy PC':'15 savoldan 11-savol — Windy PC',
'Вопрос 12 из 15 — Windy PC':'15 savoldan 12-savol — Windy PC',
'Вопрос 13 из 15 — Windy PC':'15 savoldan 13-savol — Windy PC',
'Вопрос 14 из 15 — Windy PC':'15 savoldan 14-savol — Windy PC',
'Вопрос 15 из 15 — Windy PC':'15 savoldan 15-savol — Windy PC',
'← Вернуться к играм':'← O‘yinlarga qaytish',
'🎄 Windy PC · Новогодний опрос':'🎄 Windy PC · Yangi yil so‘rovnomasi',
'Выбери один вариант ответа':'Bitta javob variantini tanlang',
'Новогодние вопросы ✨':'Yangi yil savollari ✨',
'Вопрос 1 / 15':'1-savol / 15','Вопрос 2 / 15':'2-savol / 15','Вопрос 3 / 15':'3-savol / 15','Вопрос 4 / 15':'4-savol / 15','Вопрос 5 / 15':'5-savol / 15','Вопрос 6 / 15':'6-savol / 15','Вопрос 7 / 15':'7-savol / 15','Вопрос 8 / 15':'8-savol / 15','Вопрос 9 / 15':'9-savol / 15','Вопрос 10 / 15':'10-savol / 15','Вопрос 11 / 15':'11-savol / 15','Вопрос 12 / 15':'12-savol / 15','Вопрос 13 / 15':'13-savol / 15','Вопрос 14 / 15':'14-savol / 15','Вопрос 15 / 15':'15-savol / 15',
'Ответ не выбран':'Javob tanlanmagan','Ответ выбран ✓':'Javob tanlandi ✓','Имя сохранено ✓':'Ism saqlandi ✓','Имя не указано':'Ism kiritilmagan',
'Ура! С Новым 2027 годом! Пусть он будет счастливым!':'Ura! Yangi 2027-yil muborak! Yil baxtli kelsin!',
'Лови подарки! Не попадайся на снежки!':'Sovg‘alarni tut! Qor to‘plariga tegib ketma!',
'Играть ещё':'Yana o‘ynash',
'🏆 Победа за ':'🏆 G‘alaba! Urinishlar soni: ',
'Супер!':'Ajoyib!',
'Минус одна жизнь':'Bir jon kamaydi',
'Новый уровень':'Yangi bosqich',
'Результат':'Natija',
'Готов к викторине?':'Viktorinaga tayyormisan?',
'Открой две карточки!':'Ikkita kartani oching!',
'Найди пару!':'Juftini toping!',
'1. Напиши своё имя':'1. Ismingizni yozing',
'2. Какая машина тебе нравится больше?':'2. Qaysi mashina sizga ko‘proq yoqadi?',
'3. Какой бренд телефона тебе ближе?':'3. Qaysi telefon brendi sizga yaqinroq?',
'4. Какие игры тебе интереснее?':'4. Qaysi o‘yinlar sizga qiziqroq?',
'5. Какой цвет тебе нравится больше?':'5. Qaysi rang sizga ko‘proq yoqadi?',
'6. Какой отдых тебе по душе?':'6. Qanday dam olish sizga yoqadi?',
'7. Какое животное тебе нравится больше?':'7. Qaysi hayvon sizga ko‘proq yoqadi?',
'8. Какой напиток выберешь?':'8. Qaysi ichimlikni tanlaysiz?',
'9. Какую музыку ты чаще слушаешь?':'9. Qaysi musiqani ko‘proq tinglaysiz?',
'10. Какой подарок порадовал бы тебя больше?':'10. Qaysi sovg‘a sizni ko‘proq xursand qiladi?',
'11. Какое время года тебе нравится?':'11. Qaysi fasl sizga yoqadi?',
'12. Как ты любишь проводить свободное время?':'12. Bo‘sh vaqtingizni qanday o‘tkazishni yoqtirasiz?',
'13. Какой жанр фильмов тебе нравится?':'13. Qaysi film janri sizga yoqadi?',
'14. Какой вид путешествий тебе ближе?':'14. Qaysi sayohat turi sizga ma’qul?',
'15. Чего ты больше всего ждёшь от 2027 года?':'15. 2027-yildan eng ko‘p nimani kutyapsiz?',
'BMW':'BMW','Mercedes-Benz':'Mercedes-Benz','Lamborghini':'Lamborghini','Ferrari':'Ferrari','Porsche':'Porsche','Tesla':'Tesla',
'Apple':'Apple','Samsung':'Samsung','Xiaomi':'Xiaomi','POCO':'POCO','Google Pixel':'Google Pixel','Nothing':'Nothing',
'Гонки':'Poyga','Шутеры':'Otishma o‘yinlari','Приключения':'Sarguzashtlar','Спортивные':'Sport o‘yinlari','Стратегии':'Strategiyalar','Песочницы':'Erkin dunyo o‘yinlari',
'Чёрный':'Qora','Белый':'Oq','Синий':'Ko‘k','Красный':'Qizil','Зелёный':'Yashil','Фиолетовый':'Binafsha',
'Море':'Dengiz','Горы':'Tog‘lar','Большой город':'Katta shahar','Природа':'Tabiat','Парк развлечений':'Ko‘ngilochar bog‘','Дома':'Uyda',
'Кошка':'Mushuk','Собака':'It','Попугай':'To‘tiqush','Хомяк':'Xomyak','Рыбки':'Baliqlar','Другое / нет питомца':'Boshqa / uy hayvoni yo‘q',
'Кола':'Kola','Сок':'Sharbat','Чай':'Choy','Кофе':'Qahva','Лимонад':'Limonad','Вода':'Suv',
'Поп':'Pop','Рэп':'Rep','Рок':'Rok','Электронную':'Elektron musiqa','Спокойную':'Sokin musiqa','Разную':'Turli xil',
'Новый телефон':'Yangi telefon','ПК или ноутбук':'Kompyuter yoki noutbuk','Игровая приставка':'O‘yin konsoli','Путешествие':'Sayohat','Спортивная вещь':'Sport anjomi','Сюрприз':'Syurpriz',
'Зима':'Qish','Весна':'Bahor','Лето':'Yoz','Осень':'Kuz','Все сезоны':'Barcha fasllar','Зависит от настроения':'Kayfiyatga bog‘liq',
'Играть':'O‘ynash','Гулять с друзьями':'Do‘stlar bilan sayr qilish','Смотреть фильмы':'Film tomosha qilish','Заниматься спортом':'Sport bilan shug‘ullanish','Читать или учиться':'O‘qish yoki ta’lim olish','Путешествовать':'Sayohat qilish',
'Комедия':'Komediya','Фантастика':'Fantastika','Боевик':'Jangari film','Мультфильмы':'Multfilmlar','Детектив':'Detektiv',
'Самолёт и новые страны':'Samolyotda sayohat va yangi mamlakatlar','Поездка на машине':'Mashinada sayohat','Походы':'Piyoda sayohatlar','Пляжный отдых':'Plyajda dam olish','Города и музеи':'Shaharlar va muzeylar','Пока не решил(а)':'Hali qaror qilmadim',
'Новых достижений':'Yangi yutuqlar','Новых друзей':'Yangi do‘stlar','Успехов в учёбе':'O‘qishdagi muvaffaqiyatlar','Интересных покупок':'Qiziqarli xaridlar','Счастливых событий':'Quvonchli voqealar',
'← Назад':'← Orqaga','← К играм':'← O‘yinlarga','Следующий вопрос →':'Keyingi savol →',
'Напиши своё имя.':'Ismingizni yozing.','Твоё имя':'Ismingiz','Выбери один вариант ответа.':'Bitta javob variantini tanlang.','Пожалуйста, ответь на все 15 вопросов.':'Iltimos, barcha 15 savolga javob bering.','Лови подарки! Не попадайся на снежки!':'Sovg‘alarni tut! Qor to‘plariga tegib ketma!','Попробуй побить свой рекорд!':'Rekordingizni yangilashga harakat qiling!','Игра окончена!':'O‘yin tugadi!','Ты победил!':'Siz g‘alaba qozondingiz!','Отлично!':'Ajoyib!','В какой стране находится город Самарканд?':'Samarqand shahri qaysi mamlakatda joylashgan?',
'Я согласен(на), что мои ответы будут отправлены владельцу сайта на электронную почту для подготовки новогоднего предсказания.':'Javoblarim yangi yil bashoratini tayyorlash uchun sayt egasining elektron pochtasiga yuborilishiga roziman.',
'Отправить ответы 🎄':'Javoblarni yuborish 🎄',
'Викторина началась! Вопросы будут становиться неожиданнее.':'Viktorina boshlandi! Savollar tobora qiziqarli bo‘ladi.',
'Новый круг вопросов! Продолжай улучшать рекорд.':'Savollarning yangi davrasi! Rekordingizni yangilashda davom eting.',
'Правильно! Отличная работа ⭐':'To‘g‘ri! Ajoyib! ⭐',
'Пока неверно. Правильный ответ: ':'Hozircha noto‘g‘ri. To‘g‘ri javob: ',
'. Не сдавайся!':'. Taslim bo‘lmang!',
'Ура! С Новым 2027 годом! Пусть он будет счастливым!':'Ura! 2027-yil muborak! Yil baxtli kelsin!',
'Следующий вопрос →':'Keyingi savol →',
'Какой праздник отмечают в Узбекистане весной 21 марта?':'O‘zbekistonda 21-mart kuni qaysi bayram nishonlanadi?',
'Как называется столица Японии?':'Yaponiya poytaxti qaysi shahar?',
'Как называется столица Франции?':'Fransiya poytaxti qaysi shahar?',
'Как называется ближайшая к Земле звезда?':'Yerga eng yaqin yulduz qaysi?',
'Как называется самая высокая гора мира?':'Dunyodagi eng baland tog‘ qaysi?',
'Какое животное является самым крупным на Земле?':'Yerdagi eng katta hayvon qaysi?',
'Какой материк самый большой?':'Eng katta materik qaysi?',
'Какой океан омывает восточное побережье Африки?':'Afrikaning sharqiy sohillarini qaysi okean yuvadi?',
'Какая планета известна своими кольцами?':'Qaysi sayyora halqalari bilan mashhur?',
'Сколько минут в двух с половиной часах?':'Ikki yarim soatda necha daqiqa bor?',
'Сколько будет 12 × 8?':'12 × 8 nechaga teng?',
'Какой газ нужен человеку для дыхания?':'Inson nafas olishi uchun qaysi gaz kerak?',
'Как называется процесс превращения воды в лёд?':'Suvning muzga aylanish jarayoni nima deyiladi?',
'Кто написал сказку «Снежная королева»?':'“Qor malikasi” ertagini kim yozgan?',
'Сколько сторон у восьмиугольника?':'Sakkizburchakning nechta tomoni bor?',
'Какой прибор измеряет температуру?':'Haroratni qaysi asbob o‘lchaydi?',
'Какое число пропущено: 5, 10, 20, 40, ...?':'Qaysi son yetishmayapti: 5, 10, 20, 40, ...?',
'Какой металл обычно используют для изготовления электрических проводов?':'Elektr simlarini tayyorlashda odatda qaysi metall ishlatiladi?',
'Сколько дней в високосном году?':'Kabisa yilida necha kun bor?',
'Какой орган помогает человеку дышать?':'Qaysi a’zo insonning nafas olishiga yordam beradi?',
'Как называется фигура с тремя сторонами?':'Uch tomonga ega shakl nima deyiladi?',
'Что пчёлы собирают с цветов?':'Asalarilar gullardan nima yig‘adi?',
'Как называется замёрзшая вода, падающая с неба зимой?':'Qishda osmondan yog‘adigan muzlagan suv nima deyiladi?',
'Какой язык чаще всего используют для создания веб-страниц вместе с HTML и CSS?':'HTML va CSS bilan birga veb-sahifalar yaratishda ko‘pincha qaysi til ishlatiladi?',
'Сколько будет 144 разделить на 12?':'144 ni 12 ga bo‘lsak, nechaga teng?',
'Как называется линия, которая делит Землю на Северное и Южное полушария?':'Yerni Shimoliy va Janubiy yarimsharlarga ajratuvchi chiziq nima deyiladi?',
'Какая птица не умеет летать, но хорошо плавает?':'Qaysi qush ucha olmaydi, ammo yaxshi suzadi?',
'Если сегодня среда, какой день будет через 3 дня?':'Bugun chorshanba bo‘lsa, 3 kundan keyin qaysi kun bo‘ladi?',
'Как называется число, которое получается при сложении?':'Qo‘shish natijasida hosil bo‘lgan son nima deyiladi?',
'Атлантический':'Atlantika','Тихий':'Tinch okean','Северный Ледовитый':'Shimoliy Muz okeani','Марс':'Mars','Сатурн':'Saturn','Венера':'Venera','Меркурий':'Merkuriy','Пекин':'Pekin','Токио':'Tokio','Сеул':'Seul','Бангкок':'Bangkok',
'Африканский слон':'Afrika fili','Синий кит':'Ko‘k kit','Жираф':'Jirafa','Белый медведь':'Oq ayiq','Азот':'Azot','Кислород':'Kislorod','Гелий':'Geliy','Углекислый газ':'Karbonat angidrid',
'Испарение':'Bug‘lanish','Таяние':'Erish','Замерзание':'Muzlash','Кипение':'Qaynash','Шарль Перро':'Sharl Perro','Ханс Кристиан Андерсен':'Hans Kristian Andersen','Братья Гримм':'Grimm aka-ukalari','Александр Пушкин':'Aleksandr Pushkin',
'Африка':'Afrika','Европа':'Yevropa','Евразия':'Yevrosiyo','Австралия':'Avstraliya','Шесть':'Olti','Семь':'Yetti','Восемь':'Sakkiz','Десять':'O‘n',
'Сириус':'Sirius','Полярная звезда':'Qutb yulduzi','Солнце':'Quyosh','Вега':'Vega','Казахстан':'Qozog‘iston','Узбекистан':'O‘zbekiston','Таджикистан':'Tojikiston','Кыргызстан':'Qirg‘iziston',
'Барометр':'Barometr','Термометр':'Termometr','Компас':'Kompas','Микроскоп':'Mikroskop','Разность':'Ayirma','Произведение':'Ko‘paytma','Сумма':'Yig‘indi','Частное':'Bo‘linma',
'Медь':'Mis','Золото':'Oltin','Свинец':'Qo‘rg‘oshin','Олово':'Qalay','Килиманджаро':'Kilimanjaro','Эльбрус':'Elbrus','Эверест':'Everest','Монблан':'Monblan',
'Лёгкие':'O‘pka','Сердце':'Yurak','Печень':'Jigar','Желудок':'Oshqozon','Квадрат':'Kvadrat','Треугольник':'Uchburchak','Ромб':'Romb','Трапеция':'Trapetsiya',
'Рим':'Rim','Мадрид':'Madrid','Париж':'Parij','Берлин':'Berlin','Пыльцу и нектар':'Gul changi va nektar','Листья':'Barglar','Росинки':'Shabnam tomchilari','Семена':'Urug‘lar',
'Град':'Do‘l','Снег':'Qor','Дождь':'Yomg‘ir','Туман':'Tuman','JavaScript':'JavaScript','Photoshop':'Photoshop','Excel':'Excel','PowerPoint':'PowerPoint',
'Нулевой меридиан':'Bosh meridian','Экватор':'Ekvator','Тропик Рака':'Saraton tropigi','Полярный круг':'Qutb doirasi',
'Орёл':'Burgut','Пингвин':'Pingvin','Ласточка':'Qaldirg‘och','Сокол':'Lochin','Навруз':'Navro‘z','День независимости':'Mustaqillik kuni','День учителя':'O‘qituvchilar kuni','Новый год':'Yangi yil',
'Пятница':'Juma','Суббота':'Shanba','Воскресенье':'Yakshanba','Понедельник':'Dushanba',
'120':'120','130':'130','150':'150','180':'180','86':'86','92':'92','96':'96','108':'108',
'С наступающим':'Yaqinlashib kelayotgan',
'2027 годом!':'2027-yil!',
'С Новым 2027 годом!':'Yangi 2027-yil muborak bo‘lsin!',
'Попался снежок! Минус одна жизнь ❄️':'Qor to‘piga tegdingiz! Bir jon kamaydi ❄️',
'Супер! Золотая звезда: +3 ⭐':'Ajoyib! Oltin yulduz: +3 ⭐',
'Подарок пойман! +1 🎁':'Sovg‘a ushlandi! +1 🎁',
'Новый уровень ':'Yangi bosqich ',
'! Стало сложнее ⚡':'! Endi qiyinroq ⚡',
'Невероятная ловкость! 🏆':'Ajoyib chaqqonlik! 🏆',
'Попробуй побить свой рекорд!':'Rekordingizni yangilashga harakat qiling!',
'Результат: ':'Natija: ',
' очков. ':' ochko. ',
'Открой две карточки и найди пару!':'Ikkita kartani oching va juftini toping!',
'Пара найдена!':'Juftlik topildi!',
'Отлично! Все пары найдены за ':'Ajoyib! Barcha juftliklar topildi. Urinishlar soni: ',
' ходов! Рекорд: ':' ta yurish! Rekord: ',
'Новая игра началась!':'Yangi o‘yin boshlandi!',
'Викторина началась! Вопросы будут становиться неожиданнее.':'Viktorina boshlandi! Savollar tobora qiziqarli bo‘ladi.',
'Новый круг вопросов! Продолжай улучшать рекорд.':'Savollarning yangi davrasi! Rekordingizni yangilashda davom eting.',
'Правильно! Отличная работа ⭐':'To‘g‘ri! Ajoyib! ⭐',
'Пока неверно. Правильный ответ: ':'Hozircha noto‘g‘ri. To‘g‘ri javob: ',
'Верно!':'To‘g‘ri!',
'Неверно!':'Noto‘g‘ri!',
' очков':' ochko',
'Ответ выбран ✓':'Javob tanlandi ✓',
'Имя сохранено ✓':'Ism saqlandi ✓',
'Имя не указано':'Ism kiritilmagan',
'Поймай подарки':'Sovg‘alarni tutib ol',
'Новогодняя память':'Yangi yil xotirasi',
'Новогодняя викторина':'Yangi yil viktorinasi',
'Очки':'Ochko','Жизни':'Jonlar','Уровень':'Bosqich','Рекорд':'Rekord',
'Пары':'Juftliklar','Ходы':'Yurishlar','Вопрос':'Savol','Верно':'To‘g‘ri','Серия':'Ketma-ket',
'Открой две карточки и найди пару!':'Ikkita kartani oching va juftini toping!',
'Открой две карточки и найди пару!':'Ikkita kartani oching va juftini toping!',
'Открой две карточки и найди пару!':'Ikkita kartani oching va juftini toping!',
'Сделано с':'... bilan tayyorlandi',
'Праздничное настроение':'Bayramona kayfiyat',
'Поймай подарки':'Sovg‘alarni tutib ol',
'Новогодняя память':'Yangi yil xotirasi',
'Новогодняя викторина':'Yangi yil viktorinasi',
'С наступающим':'Yaqinlashib kelayotgan ',
'2027 годом!':'2027-yil!',
'С наступающим 2027 годом!':'Yaqinlashib kelayotgan 2027-yil bilan!'
};
const normalized = Object.fromEntries(Object.entries(translations).map(([ru,uz])=>[ru.trim(),uz.trim()]));
const reverse = Object.fromEntries(Object.entries(normalized).map(([ru,uz])=>[uz,ru]));
let lang = localStorage.getItem('windypc_language') || 'ru';
const trimKeep = s => ({lead:(s.match(/^\s*/)||[''])[0],trail:(s.match(/\s*$/)||[''])[0],core:s.trim()});
function translateNode(node){
 if(node.nodeType!==Node.TEXT_NODE || !node.nodeValue.trim()) return;
 const p=trimKeep(node.nodeValue);
 // Заголовок разбит HTML на два текстовых узла — переводим обе части отдельно и сохраняем пробел.
 if(p.core==='С наступающим' && lang==='uz'){node.nodeValue=p.lead+'Yaqinlashib kelayotgan'+(p.trail||' ');return;}
 if(p.core==='Yaqinlashib kelayotgan' && lang==='ru'){node.nodeValue=p.lead+'С наступающим'+(p.trail||' ');return;}
 if(p.core==='2027 годом!' && lang==='uz'){node.nodeValue=p.lead+'2027-yil!'+p.trail;return;}
 if(p.core==='2027-yil bilan!' && lang==='ru'){node.nodeValue=p.lead+'2027 годом!'+p.trail;return;}
 const dict=lang==='uz'?normalized:reverse, next=dict[p.core];
 if(next && next!==p.core) node.nodeValue=p.lead+next+p.trail;
}
function translateAttributes(root=document){
 const dict=lang==='uz'?normalized:reverse;
 root.querySelectorAll?.('[placeholder],[title],[aria-label]').forEach(el=>{
  for(const a of ['placeholder','title','aria-label']) if(el.hasAttribute(a)){const v=el.getAttribute(a);if(dict[v])el.setAttribute(a,dict[v]);}
 });
}
function applyLanguage(){
 document.documentElement.lang=lang==='uz'?'uz':'ru';
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;while(node=walker.nextNode())translateNode(node);
 translateAttributes();
 document.title=(lang==='uz'?(normalized[document.title]||document.title):(reverse[document.title]||document.title));
 updateSwitch();
}
function updateSwitch(){
 const uz=document.getElementById('langUZ'),ru=document.getElementById('langRU');
 if(!uz||!ru)return;
 uz.classList.toggle('active',lang==='uz');ru.classList.toggle('active',lang==='ru');
 uz.setAttribute('aria-pressed',String(lang==='uz'));ru.setAttribute('aria-pressed',String(lang==='ru'));
}
function setLanguage(next){
 if(next===lang)return;
 document.body.classList.add('lang-changing');
 setTimeout(()=>{lang=next;localStorage.setItem('windypc_language',lang);applyLanguage();requestAnimationFrame(()=>document.body.classList.remove('lang-changing'));},150);
}
const style=document.createElement('style');
style.textContent=`
#languageSwitch{position:fixed;top:13px;right:13px;left:auto;z-index:10000;display:flex;justify-content:center;align-items:center;gap:3px;width:max-content;padding:5px;border:1px solid rgba(255,255,255,.38);border-radius:999px;background:linear-gradient(145deg,rgba(255,255,255,.27),rgba(255,255,255,.08) 48%,rgba(170,215,255,.13));box-shadow:inset 0 1px 1px rgba(255,255,255,.5),inset 0 -1px 1px rgba(255,255,255,.12),0 8px 26px rgba(0,0,0,.24),0 0 0 1px rgba(160,215,255,.10);backdrop-filter:blur(24px) saturate(190%);-webkit-backdrop-filter:blur(24px) saturate(190%);font:700 11px/1 system-ui,sans-serif;isolation:isolate}
#languageSwitch:before{content:"";position:absolute;inset:1px;border-radius:inherit;background:linear-gradient(115deg,rgba(255,255,255,.22),transparent 42%,rgba(255,255,255,.05));pointer-events:none;z-index:-1}
#languageSwitch button{min-width:34px;border:1px solid transparent;border-radius:999px;padding:8px 11px;background:transparent;color:#f2f8ff;text-shadow:0 1px 3px rgba(0,0,0,.35);cursor:pointer;transition:background .28s ease,color .28s ease,transform .28s ease,box-shadow .28s ease}
#languageSwitch button.active{background:linear-gradient(145deg,rgba(255,255,255,.88),rgba(220,239,255,.58));border-color:rgba(255,255,255,.62);color:#173047;text-shadow:none;box-shadow:inset 0 1px 1px rgba(255,255,255,.95),0 2px 8px rgba(0,0,0,.16)}
#languageSwitch button:active{transform:scale(.93)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){#languageSwitch{background:rgba(20,43,66,.94)}}
body>*:not(#languageSwitch){transition:opacity .16s ease,filter .16s ease}
body.lang-changing>*:not(#languageSwitch){opacity:.2;filter:blur(1px)}
@media(max-width:480px){#languageSwitch{top:9px;right:9px;left:auto;flex-direction:column;gap:2px;padding:4px}#languageSwitch button{min-width:31px;padding:7px 9px;width:100%}}

#languageSwitch button{border:1px solid transparent!important;background:transparent!important;box-shadow:none!important;backdrop-filter:none;-webkit-backdrop-filter:none}
#languageSwitch button.active{background:linear-gradient(145deg,rgba(255,255,255,.88),rgba(220,239,255,.58))!important;color:#173047!important}
`;
document.head.appendChild(style);
const switcher=document.createElement('div');switcher.id='languageSwitch';switcher.innerHTML='<button type="button" id="langRU">RU</button><button type="button" id="langUZ">UZ</button>';
document.body.appendChild(switcher);
switcher.querySelector('#langRU').addEventListener('click',()=>setLanguage('ru'));
switcher.querySelector('#langUZ').addEventListener('click',()=>setLanguage('uz'));
const observer=new MutationObserver(records=>{for(const record of records){if(record.type==='characterData')translateNode(record.target);else record.addedNodes.forEach(n=>{if(n.nodeType===Node.TEXT_NODE)translateNode(n);else if(n.nodeType===Node.ELEMENT_NODE){const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode())translateNode(t);translateAttributes(n);}});}});
observer.observe(document.body,{subtree:true,childList:true,characterData:true});
const originalAlert=window.alert.bind(window);
window.alert=(message)=>originalAlert(lang==='uz'?(normalized[String(message)]||String(message)):String(message));
applyLanguage();
})();