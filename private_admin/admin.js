// GOSHA TURBOTECH - Admin Dashboard Multi-Module Engine
// Cars, Team Crew, Records Telemetry & Media Reels

const ADMIN_STORAGE_KEY = 'gtt_admin_cars_db';
const GALLERY_STORAGE_KEY = 'gtt_admin_gallery_db';
const TEAM_STORAGE_KEY = 'gtt_admin_team_db';
const RECORDS_STORAGE_KEY = 'gtt_admin_records_db';
const MEDIA_STORAGE_KEY = 'gtt_admin_media_db';
const PARTNERS_STORAGE_KEY = 'gtt_admin_partners_db';
const TRAFFIC_STORAGE_KEY = 'gtt_traffic_telemetry';
const AUTH_KEY = 'gtt_admin_authenticated';
try {
  localStorage.removeItem('gtt_admin_tg_config');
  localStorage.removeItem('gtt_session_token');
  sessionStorage.removeItem('gtt_session_token');
} catch (error) { /* Storage can be disabled. */ }

// Immediately scrub ?token= from URL bar & browser history
const _initUrlParams = new URLSearchParams(window.location.search);
let inMemoryGateToken = (_initUrlParams.get('token') || '').trim();
if (_initUrlParams.has('token')) {
  window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
}

const activeUploadPromises = new Set();

function trackUploadPromise(p) {
  activeUploadPromises.add(p);
  const cleanup = () => activeUploadPromises.delete(p);
  p.then(cleanup, cleanup);
  return p;
}

async function waitForPendingUploads() {
  if (activeUploadPromises.size > 0) {
    await Promise.allSettled(Array.from(activeUploadPromises));
  }
}

function isStaticDeployment() {
  return window.location.hostname.includes('github.io') || window.location.protocol === 'file:';
}

function isNetworkOrOfflineError(err) {
  if (isStaticDeployment()) return true;
  if (!err) return false;
  const msg = (err.message || String(err)).toLowerCase();
  return msg.includes('failed to fetch') ||
         msg.includes('networkerror') ||
         msg.includes('network error') ||
         msg.includes('load failed') ||
         msg.includes('econnrefused') ||
         msg.includes('connection refused') ||
         msg.includes('http error 502') ||
         msg.includes('http error 503') ||
         msg.includes('http error 504') ||
         msg.includes('offline');
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isPass = input.type === 'password';
  input.type = isPass ? 'text' : 'password';
  if (btn) {
    const eyeOpen = btn.querySelector('.eye-open-icon');
    const eyeClosed = btn.querySelector('.eye-closed-icon');
    if (eyeOpen && eyeClosed) {
      eyeOpen.style.display = isPass ? 'none' : 'block';
      eyeClosed.style.display = isPass ? 'block' : 'none';
    }
  }
}

function copySecretAdminUrl(btn) {
  const urlDisplay = document.getElementById('secretUrlDisplay');
  if (!urlDisplay) return;
  const text = urlDisplay.textContent.trim();
  if (!text || text.includes('Загрузка')) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Ссылка скопирована', 'Секретная ссылка доступа скопирована в буфер обмена', 'success');
      if (btn) {
        const orig = btn.innerHTML;
        btn.innerHTML = '✅ Скопировано!';
        setTimeout(() => { btn.innerHTML = orig; }, 2000);
      }
    }).catch(() => {
      showToast('Скопируйте ссылку', text, 'info');
    });
  } else {
    showToast('Скопируйте ссылку', text, 'info');
  }
}

function isGateAccessGranted() {
  if (isStaticDeployment()) return true;
  // Server already gates /admin HTML with HttpOnly cookie or ?token=; keep gate active in-session
  return true;
}

function getSecretGatewayToken() {
  return inMemoryGateToken || '';
}

// 1. Initial Cars Seed
const defaultProjects = [
  {
    "id": "gtr_lucifer",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "nameRu": "GT-R R35 «LUCIFER» GTT #71",
    "nameEn": "GT-R R35 «LUCIFER» GTT #71",
    "hp": "1,850+ HP",
    "quarterMile": "8.400 сек",
    "topSpeed": "262.00 км/ч",
    "img": "assets/cars/gtr_lucifer_solo.jpg",
    "videoSrc": "assets/videos/gosha_na_svoem_lucifer_web.mp4",
    "descRu": "Победоносный огненный болид Гоши Перцхелия, борт №71. Личный драг-монстр в культовой ливрее адского пламени — триумфатор и победитель чемпионата России RDRC (лучшее время 8.400 сек / 1/2 мили 13.690 с / 343.67 км/ч).",
    "is_featured": 1,
    "isFeatured": true
  },
  {
    "id": "draco_promod",
    "brand": "NISSAN & DRACO",
    "type": "gtr",
    "nameRu": "GT-R R35 «DRACO» GTT #300",
    "nameEn": "GT-R R35 «DRACO» GTT #300",
    "hp": "3,000+ HP",
    "quarterMile": "7.694 сек",
    "topSpeed": "304.44 км/ч",
    "img": "assets/cars/gtr_draco_promod_front.jpg",
    "videoSrc": "assets/videos/draco_gtr_action.mp4",
    "descRu": "Легендарный белый флагман дрэг-стрипа RDRC под управлением Руслана Арефьева (борт №300). Официальное время 7.694 сек со скоростью 304.44 км/ч на 1/4 мили (RDRC этап 5, заезд №537) и 323.88 км/ч на 1/2 мили. Специально построенное трубчатое шасси и свыше 3000 л.с.",
    "is_featured": 1,
    "isFeatured": true
  },
  {
    "id": "r8_rokot",
    "brand": "AUDI & GTT",
    "type": "audi",
    "nameRu": "AUDI R8 V10 PLUS TWIN TURBO «ROKOT» GTT",
    "nameEn": "AUDI R8 V10 PLUS TWIN TURBO «ROKOT» GTT",
    "hp": "1,600+ HP",
    "quarterMile": "7.877 сек",
    "topSpeed": "288.35 км/ч",
    "img": "assets/cars/audi_r8_tsmr_launch.jpg",
    "videoSrc": "assets/videos/r8_rokot_action.mp4",
    "videoTitle": "AUDI R8 V10 PLUS TWIN TURBO «ROKOT» GTT",
    "descRu": "Боевая Audi R8 «ROKOT» от GoshaTurboTech под управлением Эдуарда Саркисяна и Руслана Арефьева. Абсолютный национальный рекорд России для марки Audi на 1/4 мили (7.877 сек). Первый и единственный автомобиль марки Audi в стране, выехавший из 8 секунд!",
    "is_featured": 1,
    "isFeatured": true
  },
  {
    "id": "gtr_kurdalagon",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "nameRu": "GT-R R35 GTT «KURDALAGON»",
    "nameEn": "GT-R R35 GTT «KURDALAGON»",
    "hp": "1,650+ HP",
    "quarterMile": "7.766 сек",
    "topSpeed": "300.00 км/ч",
    "img": "assets/cars/gtr_kurdalagon_white.jpg",
    "videoSrc": "assets/videos/gtr_kurdalagon_776.mp4",
    "videoTitle": "GT-R R35 GTT «KURDALAGON»",
    "descRu": "Боевой болид Nissan GT-R R35 «Курдалагон» — имя древнего осетинского бога-кузнеца. 26 октября 2026 года на трек-дне в Быково установил новый личный рекорд команды: 7.766 сек на 402 метра со скоростью на выходе 300.00 км/ч.",
    "is_featured": 1,
    "isFeatured": true
  },
  {
    "id": "bezzubik",
    "brand": "LAMBORGHINI & GTT",
    "type": "lambo",
    "nameRu": "HURACAN TWIN TURBO GTT-BEZZUBIK",
    "nameEn": "HURACAN TWIN TURBO GTT-BEZZUBIK",
    "hp": "1,500+ HP",
    "quarterMile": "8.054 сек",
    "topSpeed": "283.46 км/ч",
    "img": "assets/archive_tilda/huracan_bezzubik.webp",
    "videoSrc": "",
    "descRu": "Культовый европейский триумфатор Race 1000 в Германии и звезда RDRC. Официальный рекорд Европы со скоростью 353.02 км/ч на дистанции 804 метра и лучший квотер 8.054 сек. Построен и настроен в ателье GoshaTurboTech.",
    "is_featured": 0
  },
  {
    "id": "porsche_911_imba",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "nameRu": "PORSCHE 911 TURBO S (992) GTT-IMBA",
    "nameEn": "PORSCHE 911 TURBO S (992) GTT-IMBA",
    "hp": "1,050+ HP",
    "quarterMile": "9.167 сек",
    "topSpeed": "236.92 км/ч",
    "img": "assets/cars/porsche_992_imba_silver.jpg",
    "videoSrc": "",
    "descRu": "Официальный рекордсмен RDRC среди Porsche поколения 992 под управлением Марии Кутычкиной. Подтвержденное время 9.167 сек со скоростью 236.92 км/ч на 1/4 мили (RDRC 2025, заезд 528). Кастомный интеркулер GTT и метаноловый впрыск.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/porsche_992_imba_silver.jpg",
    "objectPosition": "center 75%",
    "is_photo": 1
  },
  {
    "id": "bmw_m5",
    "brand": "BMW M-POWER",
    "type": "bmw",
    "nameRu": "BMW M5 G90 COMPETITION GTT-STAGE 3",
    "nameEn": "BMW M5 G90 COMPETITION GTT-STAGE 3",
    "hp": "1,050+ HP",
    "quarterMile": "10.212 сек",
    "topSpeed": "224.37 км/ч",
    "img": "assets/cars/bmw_m5_rdrc_race.jpg",
    "videoSrc": "",
    "descRu": "Заряженная боевая BMW M5 поколения G90 от GoshaTurboTech, выступающая в чемпионате России по дрэг-рейсингу RDRC. Полный привод M xDrive, гибридные турбины GTT и усиленная поршневая группа.",
    "is_featured": 0
  },
  {
    "id": "dodge_demon",
    "brand": "DODGE SRT",
    "type": "other",
    "nameRu": "DODGE CHALLENGER SRT DEMON GTT",
    "nameEn": "DODGE CHALLENGER SRT DEMON GTT",
    "hp": "1,200+ HP",
    "quarterMile": "9.891 сек",
    "topSpeed": "231.36 км/ч",
    "img": "assets/cars/dodge_burnout_sunset.jpg",
    "videoSrc": "",
    "descRu": "Dodge Challenger SRT Demon.",
    "is_featured": 0
  },
  {
    "id": "dodge_demon_170",
    "brand": "DODGE SRT",
    "type": "other",
    "nameRu": "DODGE CHALLENGER SRT DEMON 170 GTT",
    "nameEn": "DODGE CHALLENGER SRT DEMON 170 GTT",
    "hp": "1,025+ HP",
    "quarterMile": "9.150 сек",
    "topSpeed": "335+ км/ч",
    "img": "assets/cars/challenger_burnout_close.jpg",
    "videoSrc": "",
    "descRu": "Финальный коллекционный шедевр эпохи HEMI — Demon 170. Калибровка датчиков этанола flex-fuel, усиленный карданный вал и разгон с отрывом передних колес от стрипа.",
    "is_featured": 0
  },
  {
    "id": "audi_zlayazaya",
    "brand": "AUDI & GTT",
    "type": "audi",
    "nameRu": "AUDI R8 V10 PLUS TWIN TURBO «ZLAYAZAYA»",
    "nameEn": "AUDI R8 V10 PLUS TWIN TURBO «ZLAYAZAYA»",
    "hp": "1,200+ HP",
    "quarterMile": "9.048 сек",
    "topSpeed": "237.39 км/ч",
    "img": "assets/cars/audi_r8_zlayazaya_launch.jpg",
    "videoSrc": "",
    "descRu": "Культовая Audi R8 «Злая Зая» Руслана Арефьева (борт №6303). Призер этапов чемпионата RDRC, стабильный запуск на полном приводе quattro и двухтурбинный пакет GTT.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/audi_r8_zlayazaya_launch.jpg",
    "objectPosition": "center center",
    "is_photo": 1
  },
  {
    "id": "zelenka",
    "brand": "LAMBORGHINI",
    "type": "lambo",
    "nameRu": "HURACAN TWIN TURBO «ЗЕЛЕНКА» GTT",
    "nameEn": "HURACAN TWIN TURBO «ZELENKA» GTT",
    "hp": "1,500+ HP",
    "quarterMile": "8.373 сек",
    "topSpeed": "275.26 км/ч",
    "img": "assets/photos/huracan_zelenka_gtt.jpg",
    "videoSrc": "",
    "descRu": "Знаменитая ядовито-зеленая Lamborghini Huracan Twin Turbo «Зеленка» — легенда паддока RDRC и уличных дуэлей. Кастомный твин-турбо кит от GoshaTurboTech, задние бедлоки и выстрел за 8 секунд (1/2 мили 14.041 с / 327.86 км/ч).",
    "is_featured": 0
  },
  {
    "id": "lambo_maxpain",
    "brand": "LAMBORGHINI & GTT",
    "type": "lambo",
    "nameRu": "HURACAN PERFORMANTE TT GTT-MAXPAIN",
    "nameEn": "HURACAN PERFORMANTE TT GTT-MAXPAIN",
    "hp": "1,600+ HP",
    "quarterMile": "8.150 сек",
    "topSpeed": "360+ км/ч",
    "img": "assets/cars/huracan_maxpain_purple.jpg",
    "videoSrc": "",
    "descRu": "Безупречный Huracan Performante в заводском кованом карбоне Forged Composites с установленным биллетовым твин-турбо китом GTT. Чудовищная отдача 1600+ л.с. и активная аэродинамика ALA.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/huracan_maxpain_purple.jpg",
    "objectPosition": "center center",
    "is_photo": 1
  },
  {
    "id": "lambo_spyder_800",
    "brand": "LAMBORGHINI & GTT",
    "type": "lambo",
    "nameRu": "HURACAN SPYDER GTT-800 STAGE 2",
    "nameEn": "HURACAN SPYDER GTT-800 STAGE 2",
    "hp": "850+ HP",
    "quarterMile": "9.988 сек",
    "topSpeed": "222.35 км/ч",
    "img": "assets/cars/huracan_spyder_orange.jpg",
    "videoSrc": "",
    "descRu": "Открытый родстер Huracan Spyder с доработанной выхлопной трассой Inconel и пакетом GTT Stage 2. Официальное 2-е место на Чемпионате ПФО с результатом 9.988 сек на 402 метра.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/huracan_spyder_orange.jpg",
    "objectPosition": "center center",
    "is_photo": 1
  },
  {
    "id": "moses",
    "brand": "NISSAN",
    "type": "gtr",
    "nameRu": "GT-R R35 GTT-1800 «MOSES» #712",
    "nameEn": "GT-R R35 GTT-1800 «MOSES» #712",
    "hp": "1,800+ HP",
    "quarterMile": "7.526 сек",
    "topSpeed": "304.36 км/ч",
    "img": "assets/archive_tilda/gtr_moses.png",
    "videoSrc": "",
    "descRu": "Культовый белый Nissan GT-R R35 «MOSES» борт №712. Европейский рекорд времени на Unlim 500+ Greece (остров Крит) — 7.810 сек / 287.65 км/ч и личный рекорд 7.526 сек со скоростью 304.36 км/ч в ОАЭ. 3-й результат в мире на момент постройки.",
    "is_featured": 0
  },
  {
    "id": "gtr_korzhik",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "nameRu": "GT-R R35 GTT «KORZHIK» #712",
    "nameEn": "GT-R R35 GTT «KORZHIK» #712",
    "hp": "1,600+ HP",
    "quarterMile": "8.602 сек",
    "topSpeed": "275.43 км/ч",
    "img": "assets/cars/gtr_korzhik_712.jpg",
    "videoSrc": "",
    "descRu": "Боевой болид Николая Коржова. Рекорд России на Московской миле (1/2 мили: 13.435 сек со скоростью 334.41 км/ч) и 8.602 сек на 402 метра. Вице-чемпион абсолютного зачета Чемпионата SMP RDRC в классе FSL.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/gtr_korzhik_712.jpg",
    "objectPosition": "center center",
    "is_photo": 1
  },
  {
    "id": "gtr_baloo",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "nameRu": "GT-R R35 GTT «BALOO»",
    "nameEn": "GT-R R35 GTT «BALOO»",
    "hp": "1,450+ HP",
    "quarterMile": "8.875 сек",
    "topSpeed": "262.39 км/ч",
    "img": "assets/archive_tilda/nissan_gtr_baloo.webp",
    "videoSrc": "",
    "descRu": "Уникальный проект «Baloo» с мощнейшим средним диапазоном оборотов и полным приводом. Личные показатели команды: 8.875 сек на 402 м со скоростью 262.39 км/ч и 13.726 сек на 1/2 мили со скоростью 322.00 км/ч.",
    "is_featured": 0
  },
  {
    "id": "gtr_blue_888",
    "brand": "NISSAN",
    "type": "gtr",
    "nameRu": "GT-R R35 MIDNIGHT BLUE GTT #888",
    "nameEn": "GT-R R35 MIDNIGHT BLUE GTT #888",
    "hp": "1,550+ HP",
    "quarterMile": "8.120 сек",
    "topSpeed": "348+ км/ч",
    "img": "assets/photos/gtr_blue_888_rdrc.jpg",
    "videoSrc": "",
    "descRu": "Знаменитый синий Nissan GT-R R35 со стартовым номером #888, постоянный участник и призер этапов Чемпионата России RDRC. Калибровка лаунч-контроля GTT и кованый 3.8L VR38.",
    "is_featured": 0
  },
  {
    "id": "gtr_rocket",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "nameRu": "GT-R R35 GTT «ROCKET»",
    "nameEn": "GT-R R35 GTT «ROCKET»",
    "hp": "1,500+ HP",
    "quarterMile": "8.350 сек",
    "topSpeed": "345+ км/ч",
    "img": "assets/cars/gtr_rocket_card.jpg",
    "videoSrc": "",
    "descRu": "Экстремальный проект Nissan GT-R R35 «Rocket» лаборатории GoshaTurboTech. Двухтурбинный наддув, титановый прямой выхлоп и облегченная гоночная конфигурация кузова.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/gtr_rocket_grey.jpg",
    "objectPosition": "center 50%",
    "is_photo": 1
  },
  {
    "id": "gtr_alpha12x",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "nameRu": "GT-R R35 GTT ALPHA12X",
    "nameEn": "GT-R R35 GTT ALPHA12X",
    "hp": "1,500+ HP",
    "quarterMile": "8.250 сек",
    "topSpeed": "350+ км/ч",
    "img": "assets/cars/gtr_alpha12x_launch.jpg",
    "videoSrc": "",
    "descRu": "Проект на базе культового пакета Alpha 12X, доработанный инженерами GTT. Кастомное охлаждение, усиленная трансмиссия GR6 и индивидуальная прошивка блока управления.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/gtr_alpha12x_launch.jpg",
    "objectPosition": "center center",
    "is_photo": 1
  },
  {
    "id": "porsche_991_1200",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "nameRu": "PORSCHE 911 TURBO (991.1) GTT-1200",
    "nameEn": "PORSCHE 911 TURBO (991.1) GTT-1200",
    "hp": "1,200+ HP",
    "quarterMile": "9.086 сек",
    "topSpeed": "259.64 км/ч",
    "img": "assets/cars/porsche_991_1200_white.jpg",
    "videoSrc": "",
    "descRu": "Безумный 991.1 Turbo Алексея Сагала. Официальный рекорд России/Европы на RDRC RacePark: 9.086 сек со скоростью 259.64 км/ч на 402 м и 14.186 сек со скоростью 312.77 км/ч на 1/2 мили.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/porsche_991_1200_white.jpg",
    "objectPosition": "center center",
    "is_photo": 1
  },
  {
    "id": "porsche_991_felix",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "nameRu": "PORSCHE 911 TURBO S (991.2) FELIX FERRO",
    "nameEn": "PORSCHE 911 TURBO S (991.2) FELIX FERRO",
    "hp": "950+ HP",
    "quarterMile": "9.601 сек",
    "topSpeed": "232.40 км/ч",
    "img": "assets/cars/porsche_991_felix_grey.jpg",
    "videoSrc": "",
    "descRu": "Лимитированная инженерная серия Felix Ferro Edition. Индивидуальный аэродинамический пакет, облегченные кованые диски и настройка блока управления Syvecs. 9.601 сек на квотере.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/porsche_991_felix_grey.jpg",
    "objectPosition": "center center",
    "is_photo": 1
  },
  {
    "id": "bmw_m7_gtt",
    "category": "street",
    "brand": "BMW M-POWER",
    "type": "bmw",
    "nameRu": "BMW M7 GTT",
    "nameEn": "BMW M7 GTT",
    "hp": "900+ HP",
    "quarterMile": "11.945 сек",
    "topSpeed": "190.47 км/ч",
    "img": "assets/cars/bmw_m7_gtt_blue.jpg",
    "videoSrc": "",
    "descRu": "Представительский флагман BMW 7 серии в глубокой доработке GoshaTurboTech. Двухтурбинный V8/V12, бесшумный акустический комфорт в салоне и ураганная динамика на скоростных прямых.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/bmw_m7_gtt_blue.jpg",
    "objectPosition": "center 75%",
    "is_photo": 1
  },
  {
    "id": "volga_kgb",
    "brand": "ГАЗ & GTT",
    "type": "other",
    "nameRu": "ВОЛГА ГАЗ-24 «КГБ» GTT",
    "nameEn": "VOLGA GAZ-24 «KGB» GTT",
    "hp": "",
    "quarterMile": "",
    "topSpeed": "",
    "img": "assets/cars/volga_kgb_v8_workshop.jpg",
    "videoSrc": "",
    "descRu": "ГАЗ-24 с двигателем 2JZ-GTE и пустым салоном с каркасом безопасности.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/volga_kgb_v8_workshop.jpg",
    "objectPosition": "center center",
    "is_photo": 1
  },
  {
    "id": "ferrari_512tr",
    "category": "street",
    "brand": "FERRARI & GTT",
    "type": "other",
    "nameRu": "FERRARI 512 TR GTT",
    "nameEn": "FERRARI 512 TR GTT",
    "hp": "",
    "quarterMile": "",
    "topSpeed": "",
    "img": "assets/cars/ferrari_512tr_dyno_red.jpg",
    "videoSrc": "",
    "descRu": "Ferrari 512 TR",
    "is_featured": 0,
    "fallbackImg": "assets/cars/ferrari_512tr_dyno_red.jpg",
    "objectPosition": "center center",
    "is_photo": 1
  },
  {
    "id": "gtr_fifa",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "nameRu": "GT-R R35 GTT «FIFA» #10",
    "nameEn": "GT-R R35 GTT «FIFA» #10",
    "hp": "—",
    "quarterMile": "—",
    "topSpeed": "—",
    "img": "assets/cars/gtt_classified_car.svg",
    "videoSrc": "",
    "descRu": "Именной болид «FIFA», созданный в ателье GoshaTurboTech. Сочетает комфортный салон и бескомпромиссные характеристики разгона из 8.5 секунд на квотере.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/gtt_classified_car.svg",
    "objectPosition": "center center",
    "is_photo": 0,
    "isClassified": true,
    "isTeaser": true
  },
  {
    "id": "porsche_991_900",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "nameRu": "PORSCHE 911 TURBO S (991.2) GTT-900",
    "nameEn": "PORSCHE 911 TURBO S (991.2) GTT-900",
    "hp": "—",
    "quarterMile": "—",
    "topSpeed": "—",
    "img": "assets/cars/gtt_classified_car.svg",
    "videoSrc": "",
    "descRu": "Идеальный баланс повседневного суперкара и рекордного темпа. 900 сил на товарном 100-м бензине с ресурсом заводского мотора.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/gtt_classified_car.svg",
    "objectPosition": "center center",
    "is_photo": 0,
    "isClassified": true,
    "isTeaser": true
  },
  {
    "id": "porsche_992_puncher",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "nameRu": "PORSCHE 911 TURBO S (992) GTT «PUNCHER»",
    "nameEn": "PORSCHE 911 TURBO S (992) GTT «PUNCHER»",
    "hp": "—",
    "quarterMile": "9.303 сек",
    "topSpeed": "235.83 км/ч",
    "img": "assets/cars/porsche_992_puncher.jpg",
    "videoSrc": "",
    "descRu": "Культовый Porsche 992 Turbo S «Puncher» Сергея Никитина. Мировой рекорд в категории на UNLIM FEST 2021: 9.303 сек со скоростью 235.83 км/ч на 1/4 мили и 14.778 сек со скоростью 276.92 км/ч на 1/2 мили.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/porsche_992_puncher.jpg",
    "objectPosition": "center center",
    "is_photo": 1,
    "isClassified": false,
    "isTeaser": false
  },
  {
    "id": "mercedes_e63",
    "brand": "MERCEDES-AMG & GTT",
    "type": "other",
    "nameRu": "MERCEDES-AMG E63S 4MATIC+ GTT-950",
    "nameEn": "MERCEDES-AMG E63S 4MATIC+ GTT-950",
    "hp": "—",
    "quarterMile": "—",
    "topSpeed": "—",
    "img": "assets/cars/gtt_classified_car.svg",
    "videoSrc": "",
    "descRu": "Беспощадный бизнес-седан с 4.0L V8 Biturbo, форсированный до 950 л.с. Пилот В. Щед на RDRC 2026 показал подтвержденное время 9.880 сек со скоростью 234.91 км/ч на 1/4 мили.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/gtt_classified_car.svg",
    "objectPosition": "center center",
    "is_photo": 0,
    "isClassified": true,
    "isTeaser": true
  },
  {
    "id": "tesla_plaid",
    "brand": "TESLA & GTT",
    "type": "other",
    "nameRu": "TESLA MODEL S PLAID GTT",
    "nameEn": "TESLA MODEL S PLAID GTT",
    "hp": "",
    "quarterMile": "",
    "topSpeed": "",
    "img": "assets/cars/tesla_model_s_plaid.jpg",
    "videoSrc": "",
    "descRu": "Tesla Model S Plaid",
    "is_featured": 0,
    "fallbackImg": "assets/cars/tesla_model_s_plaid.jpg",
    "objectPosition": "center center",
    "is_photo": 1,
    "isClassified": false,
    "isTeaser": false
  },
  {
    "id": "tonystark",
    "brand": "AUDI & ЦМРБАНК",
    "type": "audi",
    "nameRu": "R8 V10 PLUS TWIN TURBO TONY STARK / RDRC",
    "nameEn": "R8 V10 PLUS TWIN TURBO TONY STARK / RDRC",
    "hp": "—",
    "quarterMile": "8.948 сек",
    "topSpeed": "247.68 км/ч",
    "img": "assets/cars/audi_r8_tonystark_rdrc.jpg",
    "videoSrc": "",
    "descRu": "Боевая Audi R8 V10 Twin Turbo под эгидой ЦМРБанк и GTT на треке RDRC. Официальное время 8.948 сек со скоростью 247.68 км/ч на Record Days 2023 и 287.19 км/ч на 1/2 мили.",
    "is_featured": 0,
    "fallbackImg": "assets/cars/audi_r8_tonystark_rdrc.jpg",
    "is_photo": 1,
    "isClassified": false,
    "isTeaser": false
  },
  {
    "id": "street_bmw_m3_g80",
    "brand": "BMW & GTT",
    "type": "bmw",
    "nameRu": "BMW M3 G80",
    "nameEn": "BMW M3 G80",
    "tag_ru": "ГРАЖДАНСКИЙ ТЮНИНГ GTT",
    "tag_en": "GTT STREET DIVISION",
    "hp": "750+ HP",
    "quarterMile": "10.2 сек",
    "topSpeed": "320+ км/ч",
    "badge_ru": "Личный автомобиль Гоши",
    "badge_en": "Gosha Personal Car",
    "img": "assets/cars/gtt_classified_car.svg",
    "fallbackImg": "assets/cars/gtt_classified_car.svg",
    "is_photo": 0,
    "isPhoto": false,
    "isClassified": true,
    "objectPosition": "center center",
    "videoSrc": "",
    "descRu": "Личный гражданский проект Гоши Перцхелия. Комплексный тюнинг двигателя S58, титановый выхлоп GTT, индивидуальная калибровка блока управления и спортивная подвеска.",
    "descEn": "Personal street project of Gosha Pertskheliya. S58 twin-turbo tuning, custom titanium exhaust and ECU calibration.",
    "sort_order": 101,
    "is_featured": 0,
    "isFeatured": false,
    "category": "street",
    "is_published": 1,
    "isPublished": true,
    "completeness": 45
  },
  {
    "id": "street_bentley_continental_gt",
    "brand": "BENTLEY & GTT",
    "type": "other",
    "nameRu": "BENTLEY CONTINENTAL GT GTT",
    "nameEn": "BENTLEY CONTINENTAL GT GTT",
    "tag_ru": "ГРАЖДАНСКИЙ ТЮНИНГ GTT",
    "tag_en": "GTT STREET DIVISION",
    "hp": "800+ HP",
    "quarterMile": "10.5 сек",
    "topSpeed": "335+ км/ч",
    "badge_ru": "Luxury Grand Tourer",
    "badge_en": "Luxury Grand Tourer",
    "img": "assets/cars/gtt_classified_car.svg",
    "fallbackImg": "assets/cars/gtt_classified_car.svg",
    "is_photo": 0,
    "isPhoto": false,
    "isClassified": true,
    "objectPosition": "center center",
    "videoSrc": "",
    "descRu": "Премиальный гран-туризмо Continental GT. Индивидуальная настройка W12 / V8 Twin-Turbo, доработка охлаждения и выхлопной системы под заказ-наряд клиента.",
    "descEn": "Premium Grand Tourer Continental GT tuned by GTT skunkworks.",
    "sort_order": 102,
    "is_featured": 0,
    "isFeatured": false,
    "category": "street",
    "is_published": 1,
    "isPublished": true,
    "completeness": 40
  },
  {
    "id": "street_porsche_gt3rs_mcqueen",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "nameRu": "PORSCHE 911 GT3 RS «МАККУИН»",
    "nameEn": "PORSCHE 911 GT3 RS «MCQUEEN»",
    "tag_ru": "ГРАЖДАНСКИЙ ТЮНИНГ GTT",
    "tag_en": "GTT STREET DIVISION",
    "hp": "525+ HP",
    "quarterMile": "10.8 сек",
    "topSpeed": "300+ км/ч",
    "badge_ru": "Track-Day Spec «Маккуин»",
    "badge_en": "Track-Day Spec McQueen",
    "img": "assets/cars/gtt_classified_car.svg",
    "fallbackImg": "assets/cars/gtt_classified_car.svg",
    "is_photo": 0,
    "isPhoto": false,
    "isClassified": true,
    "objectPosition": "center center",
    "videoSrc": "",
    "descRu": "Атмосферный трековый шедевр Porsche 911 GT3 RS в эксклюзивной стилистике «Молния Маккуин». Высокоточные настройки шасси, выхлопная трасса Inconel и трековая телеметрия.",
    "descEn": "Naturally aspirated track weapon 911 GT3 RS in iconic McQueen livery.",
    "sort_order": 103,
    "is_featured": 0,
    "isFeatured": false,
    "category": "street",
    "is_published": 1,
    "isPublished": true,
    "completeness": 45
  }
];

// 2. Initial Team Seed (33 Members from Atelier Roster)
const defaultTeamPhotos = {
  m_gosha: '',
  m_pertskheliya_givi: '',
  m_pertskheliya_mikhail: 'assets/team/m_pertskheliya_mikhail.webp',
  m_sarkisyan: 'assets/team/m_sarkisyan.webp',
  m_zolotareva: 'assets/team/m_zolotareva.webp',
  m_barankin: 'assets/team/m_barankin.webp',
  m_gazaryan: 'assets/team/m_gazaryan.webp',
  m_moritz: 'assets/team/m_moritz.webp',
  m_pashchenko: '',
  m_kopyl: 'assets/team/m_kopyl.webp',
  m_gurov: 'assets/team/m_gurov.webp',
  m_labkovich: 'assets/team/m_labkovich.webp',
  m_shevtsov: 'assets/team/m_shevtsov.webp',
  m_turdibaev: 'assets/team/m_turdibaev.webp',
  m_yakovlev: 'assets/team/m_yakovlev.webp',
  m_mazhorov: 'assets/team/m_mazhorov.webp',
  m_ivanov: 'assets/team/m_ivanov.webp',
  m_malofeev: 'assets/team/m_malofeev.webp',
  m_pertskheliya_zurab: '',
  m_nikolaev: '',
  m_stotsky: 'assets/team/m_stotsky.webp',
  m_mazhnunov: 'assets/team/m_mazhnunov.webp',
  m_petrushin: 'assets/team/m_petrushin.webp',
  m_mamsurov: 'assets/team/m_mamsurov.webp',
  m_fetkulin: 'assets/team/m_fetkulin.webp',
  m_bagdasaryan: '',
  m_burnashov: 'assets/team/m_burnashov.webp',
  m_marin: 'assets/team/m_marin.webp',
  m_osipov: 'assets/team/m_osipov.webp',
  m_ponomarev: 'assets/team/m_ponomarev.webp',
  m_sergeev: 'assets/team/m_sergeev.webp',
  m_shinkarenko: '',
  m_gusarov: '',
  m_babyakin: 'assets/team/m_babyakin.webp'
};

const defaultTeam = [
  { id: 'm_gosha', name: 'Гоша Перцхелия', role: 'Основатель & Главный конструктор GTT', status: 'active', photo: '', social: '@goshaturbotech', sort_order: 1 },
  { id: 'm_pertskheliya_givi', name: 'Гиви Перцхелия', role: 'Босс', status: 'active', photo: '', social: '', sort_order: 2 },
  { id: 'm_pertskheliya_mikhail', name: 'Михаил Перцхелия', role: 'Исполнительный директор', status: 'active', photo: 'assets/team/m_pertskheliya_mikhail.webp', social: '', sort_order: 3 },
  { id: 'm_sarkisyan', name: 'Эдуард Саркисян', role: 'Технический директор', status: 'active', photo: 'assets/team/m_sarkisyan.webp', social: '', sort_order: 4 },
  { id: 'm_zolotareva', name: 'Мария Золотарева', role: 'Делопроизводитель', status: 'atelier', photo: 'assets/team/m_zolotareva.webp', social: '', sort_order: 5 },
  { id: 'm_barankin', name: 'Дмитрий Баранкин', role: 'Менеджер по закупкам', status: 'atelier', photo: 'assets/team/m_barankin.webp', social: '', sort_order: 6 },
  { id: 'm_gazaryan', name: 'Павел Газарьян', role: 'Менеджер по закупкам', status: 'atelier', photo: 'assets/team/m_gazaryan.webp', social: '', sort_order: 7 },
  { id: 'm_moritz', name: 'Владислав Мориц', role: 'Менеджер по продажам', status: 'active', photo: 'assets/team/m_moritz.webp', social: '', sort_order: 8 },
  { id: 'm_pashchenko', name: 'Даниил Пащенко', role: 'Руководитель медиа отдела', status: 'active', photo: '', social: '', sort_order: 9 },
  { id: 'm_kopyl', name: 'Ульяна Копыл', role: 'Контент-Мейкер', status: 'atelier', photo: 'assets/team/m_kopyl.webp', social: '', sort_order: 10 },
  { id: 'm_gurov', name: 'Дмитрий Гуров', role: 'Инженер-проектировщик', status: 'atelier', photo: 'assets/team/m_gurov.webp', social: '', sort_order: 11 },
  { id: 'm_labkovich', name: 'Евгений Лабкович', role: 'Диагност', status: 'active', photo: 'assets/team/m_labkovich.webp', social: '', sort_order: 12 },
  { id: 'm_shevtsov', name: 'Георгий Шевцов', role: 'Ст. Электрик', status: 'active', photo: 'assets/team/m_shevtsov.webp', social: '', sort_order: 13 },
  { id: 'm_turdibaev', name: 'Рустам Турдибаев', role: 'Моторист-агрегатчик', status: 'active', photo: 'assets/team/m_turdibaev.webp', social: '', sort_order: 14 },
  { id: 'm_yakovlev', name: 'Алексей Яковлев', role: 'Мото-механик', status: 'atelier', photo: 'assets/team/m_yakovlev.webp', social: '', sort_order: 15 },
  { id: 'm_mazhorov', name: 'Иван Мажоров', role: 'Механик', status: 'paddock', photo: 'assets/team/m_mazhorov.webp', social: '', sort_order: 16 },
  { id: 'm_ivanov', name: 'Никита Иванов', role: 'Механик', status: 'paddock', photo: 'assets/team/m_ivanov.webp', social: '', sort_order: 17 },
  { id: 'm_malofeev', name: 'Алексей Малофеев', role: 'Механик', status: 'paddock', photo: 'assets/team/m_malofeev.webp', social: '', sort_order: 18 },
  { id: 'm_pertskheliya_zurab', name: 'Зураб Перцхелия', role: 'Помощник руководителя', status: 'active', photo: '', social: '', sort_order: 19 },
  { id: 'm_nikolaev', name: 'Артем Николаев', role: 'Мл. Электрик', status: 'atelier', photo: '', social: '', sort_order: 20 },
  { id: 'm_stotsky', name: 'Сергей Стоцкий', role: 'Моторист-агрегатчик', status: 'active', photo: 'assets/team/m_stotsky.webp', social: '', sort_order: 21 },
  { id: 'm_mazhnunov', name: 'Солехджон Мажнунов', role: 'Помощник моториста', status: 'atelier', photo: 'assets/team/m_mazhnunov.webp', social: '', sort_order: 22 },
  { id: 'm_petrushin', name: 'Павел Петрушин', role: 'Помощник моториста', status: 'atelier', photo: 'assets/team/m_petrushin.webp', social: '', sort_order: 23 },
  { id: 'm_mamsurov', name: 'Ксанти Мамсуров', role: 'Сварщик-фабрикатор', status: 'active', photo: 'assets/team/m_mamsurov.webp', social: '', sort_order: 24 },
  { id: 'm_fetkulin', name: 'Роман Феткулин', role: 'Сварщик-фабрикатор', status: 'active', photo: 'assets/team/m_fetkulin.webp', social: '', sort_order: 25 },
  { id: 'm_bagdasaryan', name: 'Микаел Багдасарян', role: 'Механик', status: 'paddock', photo: '', social: '', sort_order: 26 },
  { id: 'm_burnashov', name: 'Эрик Бурнашов', role: 'Механик', status: 'paddock', photo: 'assets/team/m_burnashov.webp', social: '', sort_order: 27 },
  { id: 'm_marin', name: 'Вадим Марин', role: 'Механик', status: 'atelier', photo: 'assets/team/m_marin.webp', social: '', sort_order: 28 },
  { id: 'm_osipov', name: 'Артем Осипов', role: 'Механик', status: 'atelier', photo: 'assets/team/m_osipov.webp', social: '', sort_order: 29 },
  { id: 'm_ponomarev', name: 'Николай Пономарев', role: 'Механик', status: 'atelier', photo: 'assets/team/m_ponomarev.webp', social: '', sort_order: 30 },
  { id: 'm_sergeev', name: 'Андрей Сергеев', role: 'Механик', status: 'atelier', photo: 'assets/team/m_sergeev.webp', social: '', sort_order: 31 },
  { id: 'm_shinkarenko', name: 'Степан Шинкаренко', role: 'Механик', status: 'atelier', photo: '', sort_order: 32 },
  { id: 'm_gusarov', name: 'Илья Гусаров', role: 'Заведующий складом', status: 'atelier', photo: '', social: '', sort_order: 33 },
  { id: 'm_babyakin', name: 'Никита Бабякин', role: 'Специалист по хозяйственному обеспечению', status: 'atelier', photo: 'assets/team/m_babyakin.webp', social: '', sort_order: 34 }
];

const defaultRecords = [
  {"id": "rec_moses", "year": "2016 • Абсолютный рекорд GTT", "car": "NISSAN GT-R R35 GTT-1800 «MOSES»", "telemetry": "7.526 сек • 304.36 км/ч", "desc": "", "img": "assets/archive_tilda/gtr_moses.png", "object_position": "center 50%", "sort_order": 1},
  {"id": "rec_draco", "year": "2024 • Рекорд RDRC", "car": "NISSAN GT-R R35 «DRACO» #300", "telemetry": "7.694 сек • 304.44 км/ч", "desc": "", "img": "assets/cars/gtr_draco_promod_front.jpg", "object_position": null, "sort_order": 2},
  {"id": "rec_kurdalagon", "year": "26.10.2026 • Рекорд Быково", "car": "NISSAN GT-R R35 «KURDALAGON»", "telemetry": "7.766 сек • 300.00 км/ч", "desc": "", "img": "assets/cars/gtr_kurdalagon_white.jpg", "object_position": "center 65%", "sort_order": 3},
  {"id": "rec_rokot", "year": "2026 • Рекорд России для Audi", "car": "AUDI R8 V10 PLUS TWIN TURBO «ROKOT»", "telemetry": "7.877 сек • 288.35 км/ч", "desc": "", "img": "assets/cars/audi_r8_tsmr_launch.jpg", "object_position": null, "sort_order": 4},
  {"id": "rec_bezzubik", "year": "Рекорд Европы • Race 1000", "car": "LAMBORGHINI HURACAN TT BEZZUBIK", "telemetry": "8.054 сек • 283.46 км/ч", "desc": "", "img": "assets/archive_tilda/huracan_bezzubik.webp", "object_position": null, "sort_order": 5},
  {"id": "rec_zelenka", "year": "ОАЭ & Германия • 344.60 км/ч", "car": "LAMBORGHINI HURACAN TWIN TURBO «ЗЕЛЕНКА»", "telemetry": "8.373 сек • 275.26 км/ч", "desc": "", "img": "assets/photos/huracan_zelenka_gtt.jpg", "object_position": null, "sort_order": 6},
  {"id": "rec_lucifer", "year": "RDRC 2026 • 1-е место в классе", "car": "NISSAN GT-R R35 «LUCIFER» GTT #71", "telemetry": "8.400 сек • 262.00 км/ч", "desc": "", "img": "assets/cars/gtr_lucifer_solo.jpg", "object_position": null, "sort_order": 7},
  {"id": "rec_korzhik", "year": "Рекорд России • Московская миля", "car": "NISSAN GT-R R35 GTT «KORZHIK» #712", "telemetry": "8.602 сек • 275.43 км/ч", "desc": "", "img": "assets/cars/gtr_korzhik_712.jpg", "object_position": null, "sort_order": 8},
  {"id": "rec_projects_05", "year": "", "car": "Nissan GT-R R35 «BALOO»", "telemetry": "8.875 сек • 262.39 км/ч", "desc": "", "img": "assets/archive_tilda/nissan_gtr_baloo.webp", "object_position": null, "sort_order": 9},
  {"id": "rec_gyurza", "year": "2022 • Абсолютный рекорд льда", "car": "AUDI R8 V10 PLUS TT «GYURZA»", "telemetry": "8.948 сек • 247.68 км/ч", "desc": "", "img": "assets/archive_tilda/audi_r8_gyurza_ice.jpg", "object_position": null, "sort_order": 11},
  {"id": "rec_tonystark", "year": "Record Days 2023", "car": "AUDI R8 V10 PLUS TT «TONY STARK»", "telemetry": "8.948 сек • 247.68 км/ч", "desc": "", "img": "assets/cars/audi_r8_tonystark_rdrc.jpg", "object_position": null, "sort_order": 12},
  {"id": "rec_projects_51", "year": "", "car": "Audi R8 V10 Plus «Злая Зая / ZlaяZaя»", "telemetry": "9.048 сек • 237.39 км/ч", "desc": "", "img": "assets/cars/audi_r8_zlayazaya_launch.jpg", "object_position": null, "sort_order": 13},
  {"id": "rec_gtt1200", "year": "Рекорд России/Европы • RDRC RacePark", "car": "PORSCHE 911 TURBO (991.1) GTT-1200", "telemetry": "9.086 сек • 259.64 км/ч", "desc": "", "img": "assets/cars/porsche_991_1200_white.jpg", "object_position": null, "sort_order": 14},
  {"id": "rec_projects_41", "year": "", "car": "Porsche 911 Turbo Перцхелия", "telemetry": "9.086 сек • 259.64 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 15},
  {"id": "rec_su7", "year": "2026 • Суперкубок RDRC", "car": "XIAOMI SU7 ULTRA", "telemetry": "9.130 сек • 249.31 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 16},
  {"id": "rec_imba", "year": "2022–2025 • Мировой рекорд RDRC", "car": "PORSCHE 911 TURBO S (992) GTT-IMBA", "telemetry": "9.167 сек • 236.92 км/ч", "desc": "", "img": "assets/cars/porsche_992_imba_silver.jpg", "object_position": null, "sort_order": 17},
  {"id": "rec_projects_18", "year": "", "car": "Nissan GT-R R35 / RPE-3000", "telemetry": "9.199 сек • 241.37 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 18},
  {"id": "rec_puncher", "year": "2021 • Мировой ориентир UNLIM FEST", "car": "PORSCHE 911 TURBO S (992) PUNCHER", "telemetry": "9.303 сек • 235.83 км/ч", "desc": "", "img": "assets/archive_tilda/porsche_992_puncher.jpg", "object_position": null, "sort_order": 19},
  {"id": "rec_projects_03", "year": "", "car": "Porsche 911 Turbo S (992) Инцкирвели", "telemetry": "9.355 сек • 231.73 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 20},
  {"id": "rec_projects_23", "year": "", "car": "Porsche 911 Turbo S (992) «GTT-STAGE 2»", "telemetry": "9.431 сек • 231.88 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 21},
  {"id": "rec_projects_09", "year": "", "car": "Dodge Challenger SRT Demon", "telemetry": "9.533 сек • 257.23 км/ч", "desc": "", "img": "assets/cars/challenger_srt_gtt.jpg", "object_position": null, "sort_order": 22},
  {"id": "rec_projects_28", "year": "", "car": "Lamborghini Huracán Performante Кардан", "telemetry": "9.555 сек • 235.14 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 23},
  {"id": "rec_projects_15", "year": "", "car": "Porsche 911 RS «FELIX FERRO EDITION»", "telemetry": "9.601 сек • 232.40 км/ч", "desc": "", "img": "assets/cars/porsche_991_felix_grey.jpg", "object_position": null, "sort_order": 24},
  {"id": "rec_projects_20", "year": "", "car": "Nissan GT-R Тарэтов", "telemetry": "9.712 сек • 229.45 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 25},
  {"id": "rec_projects_14", "year": "", "car": "Mercedes-Benz E63 S", "telemetry": "9.785 сек • 237.81 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 26},
  {"id": "rec_projects_12", "year": "", "car": "Dodge Challenger SRT Demon «Demon Мегон»", "telemetry": "9.891 сек • 231.36 км/ч", "desc": "", "img": "assets/cars/dodge_burnout_sunset.jpg", "object_position": null, "sort_order": 27},
  {"id": "rec_projects_40", "year": "", "car": "Audi R8 V10 Plus «OCTO GTT800»", "telemetry": "9.952 сек • 220.25 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 28},
  {"id": "rec_projects_22", "year": "", "car": "Lamborghini Huracan Spyder «GTT-800 SPYDER»", "telemetry": "9.988 сек • 222.35 км/ч", "desc": "", "img": "assets/cars/huracan_spyder_orange.jpg", "object_position": null, "sort_order": 29},
  {"id": "rec_projects_35", "year": "", "car": "BMW M5 G90", "telemetry": "10.212 сек • 224.37 км/ч", "desc": "", "img": "assets/cars/bmw_m5_rdrc_race.jpg", "object_position": null, "sort_order": 30},
  {"id": "rec_projects_34", "year": "", "car": "BMW M5 CS", "telemetry": "10.291 сек • 214.80 км/ч", "desc": "", "img": "assets/cars/bmw_m5_paddock_front.jpg", "object_position": null, "sort_order": 31},
  {"id": "rec_projects_07", "year": "", "car": "BMW M3 Никитин", "telemetry": "10.410 сек • 214.54 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 32},
  {"id": "rec_projects_33", "year": "", "car": "BMW M5", "telemetry": "10.518 сек • 217.59 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 33},
  {"id": "rec_projects_10", "year": "", "car": "Audi RS Q8 «DAMBIOUS GTT700»", "telemetry": "10.899 сек • 201.34 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 34},
  {"id": "rec_projects_24", "year": "", "car": "Nissan GT-R R35 «GTT600»", "telemetry": "11.112 сек • 199.50 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 35},
  {"id": "rec_projects_19", "year": "", "car": "Nissan GT-R Авдейко", "telemetry": "11.372 сек • 205.13 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 36},
  {"id": "rec_projects_08", "year": "", "car": "BMW M4 Саркисян", "telemetry": "11.438 сек • 195.28 км/ч", "desc": "", "img": "assets/cars/bmw_m4_g82_gtt.jpg", "object_position": null, "sort_order": 37},
  {"id": "rec_projects_16", "year": "", "car": "Mercedes-Benz G63 AMG", "telemetry": "11.648 сек • 186.58 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 38},
  {"id": "rec_projects_17", "year": "", "car": "Mercedes-Benz GLA45 AMG Перцхелия", "telemetry": "11.768 сек • 186.48 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 39},
  {"id": "rec_projects_47", "year": "", "car": "Lamborghini Urus", "telemetry": "11.856 сек • 191.74 км/ч", "desc": "", "img": "", "object_position": null, "sort_order": 40},
  {"id": "rec_projects_36", "year": "", "car": "BMW M7", "telemetry": "11.945 сек • 190.47 км/ч", "desc": "", "img": "assets/cars/bmw_m7_gtt_blue.jpg", "object_position": null, "sort_order": 41},
  {"id": "rec_projects_50", "year": "", "car": "Волга КГБ", "telemetry": "13.318 сек • 189.02 км/ч", "desc": "", "img": "assets/cars/volga_kgb_v8_workshop.jpg", "object_position": null, "sort_order": 42},
  {"id": "rec_gallardo", "year": "Мировой рекорд • 1 миля (1609 м)", "car": "LAMBORGHINI GALLARDO NERA TWIN TURBO", "telemetry": "20.845 сек • 409.55 км/ч", "desc": "", "img": "assets/archive_tilda/lamborghini_gallardo_nera.webp", "object_position": null, "sort_order": 43},
];

// 4. Initial Media Reels Seed
const defaultMedia = [
  { id: 'med_1', title: 'Гоша на своем боевом GT-R Lucifer RDRC', type: 'mp4', url: 'assets/videos/gosha_na_svoem_lucifer_web.mp4', car: 'GT-R Lucifer' },
  { id: 'med_2', title: 'Боевой синий GT-R #888 заезд RDRC', type: 'mp4', url: 'assets/videos/gtr_blue_888_pass_web.mp4', car: 'GT-R Blue 888' },
  { id: 'med_4', title: 'Дымный бернаут Dodge Hellcat RDRC', type: 'mp4', url: 'assets/videos/dodge_challenger_action.mp4', car: 'Dodge Challenger SRT' },
  { id: 'med_5', title: 'Huracan «Зеленка» Twin Turbo прогрев', type: 'mp4', url: 'assets/videos/r8_launch_action.mp4', car: 'Huracan Зеленка' }
];

// 5. Initial Gallery (Живые кадры) Seed
const defaultGallery = [
  { id: 'gal_1', tag: 'RDRC CHAMPION', title: 'Huracan TT «Зеленка» GTT', img: 'assets/photos/huracan_zelenka_gtt.jpg', object_position: 'center 50%' },
  { id: 'gal_2', tag: 'BURNOUT SMOKE', title: 'Dodge Demon', img: 'assets/cars/dodge_burnout_sunset.jpg', object_position: 'center 50%' },
  { id: 'gal_3', tag: '3000+ HP', title: 'Nissan GT-R R35 «Draco»', img: 'assets/cars/gtr_draco_promod_front.jpg', object_position: 'center 50%' },
  { id: 'gal_4', tag: '1400+ HP V10 TT', title: 'Audi R8 V10 Plus TT «Rokot»', img: 'assets/cars/audi_r8_tsmr_launch.jpg', object_position: 'center 50%' },
  { id: 'gal_5', tag: 'CHAMPIONSHIP WINNER', title: 'Nissan GT-R R35 Lucifer', img: 'assets/cars/gtr_lucifer_solo.jpg', object_position: 'center 50%' },
  { id: 'gal_7', tag: 'MIDNIGHT BLUE', title: 'Nissan GT-R R35 #888 Sunset Pass', img: 'assets/photos/gtr_blue_888_rdrc.jpg', object_position: 'center 50%' },
  { id: 'gal_8', tag: 'CHIEF MOTORSPORT ENGINEER', title: 'Гоша Перцхелия на стрипе RDRC', img: 'assets/photos/gosha_on_track.jpg', object_position: 'center 50%' },
  { id: 'gal_9', tag: 'ATELIER GARAGE', title: 'Бокс GTT: Паддок команды & Nissan GT-R', img: 'assets/cars/bmw_m5_paddock_front.jpg', object_position: 'center 50%' },
  { id: 'gal_10', tag: 'TWIN TURBO V8', title: 'BMW M5 G90 GTT', img: 'assets/cars/bmw_m5_rdrc_race.jpg', object_position: 'center 50%' },
  { id: 'gal_11', tag: 'TWIN TURBO V10', title: 'Huracan Twin Turbo «Зеленка» GTT', img: 'assets/cars/huracan_green_bezzubik_track.jpg', object_position: 'center 50%' },
  { id: 'gal_12', tag: 'BILLET MOTORSPORT', title: 'VR38 Billet & Дрэг-подвеска', img: 'assets/cars/gtr_draco_connections.jpg', object_position: 'center 50%' },
  { id: 'gal_13', tag: 'PARC FERMÉ', title: 'Пилот Саркисян & Draco GTT', img: 'assets/photos/pilot_draco_sarkisyan.jpg', object_position: 'center 50%' },
  { id: 'gal_15', tag: 'RDRC BURNOUT', title: 'Challenger SRT // Облако дыма', img: 'assets/gallery/rdrc_challenger_burnout.jpg', object_position: 'center 50%' },
  { id: 'gal_16', tag: '1500+ HP V10 TT', title: 'Huracan TT на стартовом створе', img: 'assets/gallery/rdrc_lamborghini_green_front.jpg', object_position: 'center 50%' },
  { id: 'gal_17', tag: 'TITANIUM CRAFT', title: 'GT-R R35 // GTT Titanium Exhaust', img: 'assets/gallery/rdrc_gtr_rear_exhaust.jpg', object_position: 'center 50%' },
  { id: 'gal_18', tag: 'GTT MOTORSPORT BOX', title: 'Паддок GTT: BMW M5 G90 & GT-R', img: 'assets/gallery/rdrc_paddock_bmw_m5_gtr.jpg', object_position: 'center 50%' },
  { id: 'gal_19', tag: 'TWIN V10 ARSENAL', title: 'Пара Lamborghini Huracan TT GTT', img: 'assets/gallery/rdrc_lamborghinis_pair_paddock.jpg', object_position: 'center 50%' }
];

// 6. Initial Partners Seed (28 Authentic GTT Motorsport & Technical Partners)
const defaultPartners = [
  { id: 'rog', name: 'Republic of Gamers', category: 'Телеметрия & Электроника', desc: 'Высокопроизводительные аппаратные комплексы, ноутбуки и системы сбора телеметрии для настройки гоночных болидов на треке и стенде.', logo: 'assets/partners/rog.png', link: 'https://rog.asus.com', sort_order: 1, is_active: 1 },
  { id: 'toys_detailing', name: 'Toys Detailing', category: 'Детейлинг & Защита', desc: 'Премиальный детейлинг, керамические покрытия, полировка и защитные антигравийные пленки для шоу-каров и гоночных болидов GTT.', logo: 'assets/partners/toys_detailing.png', link: 'https://toysdetailing.ru', sort_order: 2, is_active: 1 },
  { id: 'felix_ferro', name: 'Felix Ferro', category: 'Интерьер & Стиль', desc: 'Эксклюзивные кастомные аксессуары, ювелирные ключи зажигания и титановые эмблемы ручной работы для флагманских проектов GoshaTurboTech.', logo: 'assets/partners/felix_ferro.png', link: 'https://felixferro.com', sort_order: 3, is_active: 1 },
  { id: 'vp_racing', name: 'VP Racing Fuels', category: 'Топливо & Метанол', desc: 'Мировой эталон спортивного топлива, гоночного кислородного бензина и чистого метанола M1 для рекордных заездов RDRC.', logo: 'assets/partners/vp_racing.png', link: 'https://vpracingfuels.com', sort_order: 4, is_active: 1 },
  { id: 'je_pistons', name: 'JE Pistons', category: 'Кованая поршневая', desc: 'Сверхпрочные кованые гоночные поршни для экстремального давления наддува и мощностей свыше 2,000+ л.с. в моторах VR38DETT и V10.', logo: 'assets/partners/je_pistons.png', link: 'https://jepistons.com', sort_order: 5, is_active: 1 },
  { id: 'link_ecu', name: 'Link Engine Management', category: 'Электроника & ЭБУ', desc: 'Спортивные блоки управления двигателем (ECU), даталоггеры и цифровые приборные панели для абсолютного контроля над силовой установкой.', logo: 'assets/partners/link_ecu.png', link: 'https://linkecu.com', sort_order: 6, is_active: 1 },
  { id: 'mainline_dyno', name: 'Mainline DynoLog', category: 'Диностенды & Замеры', desc: 'Профессиональные колесные и ступичные мощностные стенды высокой точности для калибровки и снятия графиков болидов до 3000 л.с.', logo: 'assets/partners/mainline_dyno.png', link: 'https://mainlinedyno.com.au', sort_order: 7, is_active: 1 },
  { id: 'redline_oil', name: 'Red Line Synthetic Oil', category: 'Смазочные материалы', desc: 'Специализированные трансмиссионные жидкости ShockProof и гоночные присадки для дифференциалов повышенного трения и раздаточных коробок.', logo: 'assets/partners/redline_oil.png', link: 'https://redlineoil.com', sort_order: 8, is_active: 1 },
  { id: 'syvecs', name: 'Syvecs Powertrain Control', category: 'Электроника & ЭБУ', desc: 'Топовые блоки управления двигателем (ECU), полноприводной трансмиссией (AWD Controller) и прецизионными алгоритмами лаунч-контроля.', logo: 'assets/partners/syvecs.png', link: 'https://syvecs.com', sort_order: 9, is_active: 1 },
  { id: 'plazmaman', name: 'Plazmaman Pro Billet', category: 'Впуск & Охлаждение', desc: 'Фрезерованные из авиационного алюминиевого монолита впускные коллекторы и интеркулеры для экстремальных моторов VR38DETT и V10.', logo: 'assets/partners/plazmaman.png', link: 'https://plazmaman.com', sort_order: 10, is_active: 1 },
  { id: 'ppg_gearboxes', name: 'PPG (Pfitzner Gearboxes)', category: 'Трансмиссия & КПП', desc: 'Усиленные прямозубые кулачковые и секвентальные ряды передач, выдерживающие колоссальный крутящий момент и агрессивные переключения.', logo: 'assets/partners/ppg_gearboxes.png', link: 'https://ppgearbox.com.au', sort_order: 11, is_active: 1 },
  { id: 'ticon_titanium', name: 'Ticon Titanium', category: 'Титановые компоненты', desc: 'Высококлассные титановые трубы, конусы, фланцы и отводы для создания сверхлегких термостойких выхлопных систем GoshaTurboTech.', logo: 'assets/partners/ticon_titanium.png', link: 'https://ticontitanium.com', sort_order: 12, is_active: 1 },
  { id: 'cobb_tuning', name: 'COBB Tuning', category: 'Калибровка & Софт', desc: 'Программно-аппаратные комплексы Accessport для быстрой смены карт калибровки, перепрошивки блоков управления и скоростного логирования.', logo: 'assets/partners/cobb_tuning.png', link: 'https://cobbtuning.com', sort_order: 13, is_active: 1 },
  { id: 'bell_intercoolers', name: 'Bell Intercoolers', category: 'Охлаждение & Впуск', desc: 'Высокоэффективные теплообменники и кастомные интеркулерные ядра с минимальным сопротивлением для мощных турбосистем.', logo: 'assets/partners/bell_intercoolers.png', link: 'https://bellintercoolers.com', sort_order: 14, is_active: 1 },
  { id: 'armytrix', name: 'Armytrix', category: 'Выхлопные системы', desc: 'Премиальные регулируемые титановые и нержавеющие выхлопные системы Valvetronic с дистанционным управлением звуком через приложение.', logo: 'assets/partners/armytrix.png', link: 'https://armytrix.com', sort_order: 15, is_active: 1 },
  { id: 'ecutek', name: 'Ecutek Technology', category: 'Электроника & ЭБУ', desc: 'Передовое программное обеспечение для глубокой инженерной калибровки заводских блоков управления Nissan GT-R, BMW и суперкаров.', logo: 'assets/partners/ecutek.png', link: 'https://ecutek.com', sort_order: 16, is_active: 1 },
  { id: 'precision_turbo', name: 'Precision Turbo & Engine', category: 'Турбосистемы', desc: 'Специализированные гоночные турбокомпрессоры сверхвысокого наддува серии Pro Mod и GEN2 CEA, обеспечивающие отдачу до 3,500+ л.с.', logo: 'assets/partners/precision_turbo.png', link: 'https://precisionturbo.net', sort_order: 17, is_active: 1 },
  { id: 'motec', name: 'MoTeC Systems', category: 'Электроника & ЭБУ', desc: 'Золотой стандарт мирового автоспорта: управляющие процессоры M1, цветные цифровые дисплеи C1212 и прецизионные логгеры телеметрии.', logo: 'assets/partners/motec.png', link: 'https://motec.com.au', sort_order: 18, is_active: 1 },
  { id: 'motul', name: 'Motul Motorsport', category: 'Смазочные материалы', desc: 'Синтетические моторные масла Motul 300V Motorsport Line с технологией Ester Core, защищающие 2000+ сильные моторы GTT при пиковых нагрузках.', logo: 'assets/partners/motul.png', link: 'https://motul.com', sort_order: 19, is_active: 1 },
  { id: 'injector_dynamics', name: 'Injector Dynamics', category: 'Топливные форсунки', desc: 'Прецизионные спортивные топливные форсунки с динамическим подбором баланса подачи для абсолютной стабильности топливовоздушной смеси.', logo: 'assets/partners/injector_dynamics.png', link: 'https://injectordynamics.com', sort_order: 20, is_active: 1 },
  { id: 'dodson_motorsport', name: 'Dodson Motorsport', category: 'Сцепления & Трансмиссия', desc: 'Усиленные многодисковые сцепления, шестерни и гидравлика для роботизированных коробок передач GR6 (GT-R) и DL800 (R8/Huracan).', logo: 'assets/partners/dodson_motorsport.png', link: 'https://dodsonmotorsport.com', sort_order: 21, is_active: 1 },
  { id: 't1_race', name: 'T1 Race Development', category: 'Топливные системы', desc: 'Прецизионные компоненты топливной магистрали, вентиляции картера и силовые инженерные узлы для быстрейших суперкаров мира.', logo: 'assets/partners/t1_race.png', link: 'https://t1racedevelopment.com', sort_order: 22, is_active: 1 },
  { id: 'csf_radiators', name: 'CSF Radiators', category: 'Охлаждение & Радиаторы', desc: 'Высокопроизводительные цельноалюминиевые радиаторы охлаждения ДВС, масляные радиаторы и теплообменники для экстремальных нагрузок.', logo: 'assets/partners/csf_radiators.png', link: 'https://csfradiators.com', sort_order: 23, is_active: 1 },
  { id: 'dragtimes', name: 'Dragtimes', category: 'Медиа & Суперкары', desc: 'Крупнейшее медиа-сообщество суперкаров и дрэг-рейсинга, организатор всероссийских заездов на 1/2 мили и хронометража рекордов.', logo: 'assets/partners/dragtimes.png', link: 'https://dragtimes.ru', sort_order: 24, is_active: 1 },
  { id: 'rdrc_racepark', name: 'RDRC Racepark', category: 'Автоспорт & Трассы', desc: 'Главный дрэг-стрип страны и организатор Чемпионата России по дрэг-рейсингу RDRC в Быково, где GTT ставит официальные рекорды скорости.', logo: 'assets/partners/rdrc_racepark.png', link: 'https://rdrc.ru', sort_order: 25, is_active: 1 },
  { id: 'dsc_off', name: 'DSC OFF', category: 'Медиа & Хроника', desc: 'Автоспортивный медиа-проект Гурама Инцкирвели, подробно освещающий постройку и боевые заезды быстрейших суперкаров GoshaTurboTech.', logo: 'assets/partners/dsc_off.png', link: 'https://youtube.com/@dscoff', sort_order: 26, is_active: 1 },
  { id: 'pride_jfc', name: 'Pride JFC', category: 'Автоспорт & Стиль', desc: 'Официальный партнерский клуб и спортивная лига, разделяющая философию бескомпромиссной борьбы за первенство и победы.', logo: 'assets/partners/pride_jfc.png', link: 'https://goshaturbotech.ru', sort_order: 27, is_active: 1 },
  { id: 'deikin_exhaust', name: 'Deikin Exhaust', category: 'Выхлопные системы', desc: 'Индивидуальное проектирование и ручная аргонная TIG-сварка спортивных выхлопных систем из титана Grade 5 и жаропрочного Inconel.', logo: 'assets/partners/deikin_exhaust.png', link: 'https://goshaturbotech.ru', sort_order: 28, is_active: 1 }
];

// 7. Initial Moto Seed (Superbikes & Customization)
const defaultMoto = [
  {
    "id": "moto_bmw_m1000rr",
    "title": "BMW M 1000 RR",
    "code": "BMW MOTORSPORT // M-PERFORMANCE",
    "desc": "Флагманский супербайк литрового класса. 4-цилиндровый двигатель BMW ShiftCam, титановая выпускная трасса Akrapovič, карбоновые аэродинамические винглеты M-Winglets и комплексная трековая калибровка блока управления.",
    "bullets": "212 л.с. // 14 500 об/мин\nКарбоновые винглеты M-Winglets\nСухой вес 170 кг",
    "img": "assets/moto/bmw_m1000rr_gtt.jpg",
    "sort_order": 1,
    "is_active": 0,
    "object_position": "center 50%",
    "objectPosition": "center 50%"
  },
  {
    "id": "moto_ducati_v4s",
    "title": "Ducati Panigale V4 S",
    "code": "BORGO PANIGALE // DESMOSEDICI",
    "desc": "Итальянский трековый шедевр с мотором Desmosedici Stradale V4 1103 см³. Активная электронная подвеска Öhlins Smart EC 2.0, сухое сцепление STM EVO и титановый спортивный выпуск.",
    "bullets": "215.5 л.с. // 13 000 об/мин\nПодвеска Öhlins Smart EC 2.0\nСухое гоночное сцепление",
    "img": "",
    "sort_order": 2,
    "is_active": 0,
    "object_position": "center 50%",
    "objectPosition": "center 50%"
  },
  {
    "id": "moto_mv_superveloce_800",
    "title": "MV Agusta Superveloce 800",
    "code": "SCHIRANNA // NEO-RETRO RACER",
    "desc": "Эксклюзивный нео-классический спортбайк. Трехцилиндровый двигатель с противовращающимся коленвалом, фирменный выпуск SC-Project, кастомные фрезерованные детали и утонченная аэродинамика.",
    "bullets": "147 л.с. // 13 000 об/мин\n3-цилиндровый мотор с обратным вращением коленвала\nКастомный выпуск SC-Project",
    "img": "",
    "sort_order": 3,
    "is_active": 0,
    "object_position": "center 50%",
    "objectPosition": "center 50%"
  },
  {
    "id": "moto_mv_superveloce_1000",
    "title": "MV Agusta Superveloce 1000 Serie Oro",
    "code": "LIMITED EDITION // HYPERBIKE",
    "desc": "Лимитированный коллекционный гипербайк Schiranna. 4-цилиндровый мотор мощностью 208 л.с., титановый 4-ствольный выхлоп Arrow, карбоновый аэропакет с активными крыльями и титановые клапаны.",
    "bullets": "208 л.с. // 13 200 об/мин\n4-ствольный титановый выхлоп Arrow\nОграниченный тираж Serie Oro",
    "img": "",
    "sort_order": 4,
    "is_active": 0,
    "object_position": "center 50%",
    "objectPosition": "center 50%"
  },
  {
    "id": "moto_kawasaki_zx10r",
    "title": "Kawasaki Ninja ZX-10R",
    "code": "WSBK CHAMPION // NINJA",
    "desc": "Многократный триумфатор мирового супербайка WSBK. Высокооборотистый рядный 4-цилиндровый мотор, аэродинамические винглеты в переднем обтекателе, вилка Showa BFF и гоночная калибровка ланч-контроля.",
    "bullets": "203 л.с. (213 л.с. с Ram-Air)\nИнтегрированные винглеты\nГоночная вилка Showa BFF",
    "img": "",
    "sort_order": 5,
    "is_active": 0,
    "object_position": "center 50%",
    "objectPosition": "center 50%"
  },
  {
    "id": "moto_honda_cbr1000rrr",
    "title": "Honda CBR1000RR-R Fireblade SP",
    "code": "HRC RACING // TRIPLE-R",
    "desc": "Бескомпромиссный болид с технологиями MotoGP. Диаметр цилиндров и ход поршня как у RC213V-S, титановый глушитель Akrapovič, подвеска Öhlins Smart-EC и прижимные аэродинамические крылья HRC.",
    "bullets": "217 л.с. // 14 500 об/мин\nДНК формульного болида RC213V-S\nЭлектронная подвеска Öhlins Smart-EC",
    "img": "",
    "sort_order": 6,
    "is_active": 0,
    "object_position": "center 50%",
    "objectPosition": "center 50%"
  },
  {
    "id": "moto_yamaha_r1m",
    "title": "Yamaha YZF-R1M",
    "code": "FACTORY RACING // CROSSPLANE CP4",
    "desc": "Заводская спецверсия с крестообразным коленвалом Crossplane CP4. Полный кузов из сухого автоклавного карбона, электронная подвеска Öhlins ERS NPX и телеметрия гоночного трека Y-TRAC.",
    "bullets": "200 л.с. // 13 500 об/мин\nКрестообразный коленвал Crossplane CP4\nКузов из сухого карбона",
    "img": "",
    "sort_order": 7,
    "is_active": 0,
    "object_position": "center 50%",
    "objectPosition": "center 50%"
  },
  {
    "id": "moto_suzuki_gsxr1000r",
    "title": "Suzuki GSX-R1000R",
    "code": "LEGENDARY GIXER // SR-VVT",
    "desc": "Легендарный литровый «Джиксер» в топовой модификации R. Система изменения фаз газораспределения Suzuki Racing VVT из MotoGP, вилка Showa BFF, двусторонний квикшифтер и тормоза Brembo Monobloc.",
    "bullets": "202 л.с. // 13 200 об/мин\nСистема изменения фаз SR-VVT MotoGP\nТормозные моноблоки Brembo",
    "img": "",
    "sort_order": 8,
    "is_active": 0,
    "object_position": "center 50%",
    "objectPosition": "center 50%"
  }
];

const MOTO_STORAGE_KEY = 'gtt_admin_moto_db';

// Server API Client Engine (FastAPI & SQLite persistence)
const API_BASE = '';

async function apiFetch(endpoint, options = {}) {
  if (typeof isStaticDeployment === 'function' && isStaticDeployment()) {
    throw new Error('Static hosting mode: skipping backend network call, local storage active');
  }

  const gateToken = (typeof getSecretGatewayToken === 'function') ? getSecretGatewayToken() : '';
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;

  const { headers: optHeaders, timeoutMs, ...restOptions } = options;
  const finalHeaders = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(gateToken ? { 'x-gateway-token': gateToken } : {}),
    ...(optHeaders || {})
  };

  const controller = new AbortController();
  const effectiveTimeout = Number(timeoutMs) > 0 ? Number(timeoutMs) : (endpoint.includes('/upload') ? 120000 : 12000);
  const timeoutId = setTimeout(() => controller.abort(), effectiveTimeout);

  try {
    const res = await fetch(API_BASE + endpoint, {
      ...restOptions,
      credentials: 'same-origin',
      signal: controller.signal,
      headers: finalHeaders
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      const errData = await res.json().catch(() => ({ detail: res.statusText }));
      const httpErr = new Error(errData.detail || 'HTTP error ' + res.status);
      httpErr.status = res.status;
      throw httpErr;
    }
    return await res.json();
  } catch (err) {
    clearTimeout(timeoutId);
    console.warn(`[GTT API] Request to ${endpoint} note:`, err);
    throw err;
  }
}

// ==========================================================================
// GTT CYBER-SHIELD SANITIZERS (OWASP CWE-79 DOM-XSS PREVENTION)
// ==========================================================================
function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJS(str) {
  return JSON.stringify(String(str ?? '')).slice(1, -1).replace(/[&<>"']/g, c =>
    '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')
  );
}

// ==========================================================================
// GTT MOTORSPORT TOAST ENGINE (WITH RICH VISUAL THUMBNAIL CONFIRMATION)
// ==========================================================================
function showToast(title, message = '', type = 'info', duration = 4000, previewImg = null, metaBadge = null, previewObjPos = 'center 50%') {
  let container = document.getElementById('adminToastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'adminToastContainer';
    container.className = 'gtt-toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠️',
    info: '⚡'
  };

  const hasMedia = Boolean(previewImg && typeof previewImg === 'string');
  const toast = document.createElement('div');
  toast.className = `gtt-toast toast-${type} ${hasMedia ? 'toast-with-media' : ''}`;

  const iconOrThumbHtml = hasMedia ? `
    <div class="gtt-toast-thumb-wrap">
      <img src="${escapeHTML(previewImg)}" class="gtt-toast-thumb" style="object-position: ${escapeHTML(previewObjPos || 'center 50%')};" alt="Preview" onerror="this.onerror=null; this.src='assets/cars/gtt_classified_car.svg';">
    </div>
  ` : `
    <div class="gtt-toast-icon">${icons[type] || '⚡'}</div>
  `;

  const badgeHtml = metaBadge ? `<span class="gtt-toast-badge">${escapeHTML(metaBadge)}</span>` : '';

  toast.innerHTML = `
    ${iconOrThumbHtml}
    <div class="gtt-toast-body">
      <div class="gtt-toast-title">
        <span>${escapeHTML(title)}</span>
        ${badgeHtml}
      </div>
      ${message ? `<div class="gtt-toast-desc">${escapeHTML(message)}</div>` : ''}
    </div>
    <button class="gtt-toast-close" aria-label="Закрыть">&times;</button>
    <div class="gtt-toast-progress" style="animation-duration: ${duration}ms;"></div>
  `;

  container.appendChild(toast);

  // Trigger CSS slide-in
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  let dismissTimeout = setTimeout(dismiss, duration);

  function dismiss() {
    clearTimeout(dismissTimeout);
    toast.classList.remove('show');
    toast.classList.add('hide');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 400);
  }

  const closeBtn = toast.querySelector('.gtt-toast-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dismiss();
    });
  }

  // Hover to pause dismissal
  toast.addEventListener('mouseenter', () => {
    clearTimeout(dismissTimeout);
  });

  toast.addEventListener('mouseleave', () => {
    dismissTimeout = setTimeout(dismiss, 1600);
  });

  return toast;
}

window.showToast = showToast;

function sanitizeCarRecord(car) {
  if (!car || typeof car !== 'object') return car;
  const rawName = String(car.nameRu || car.name_ru || (car.name && (car.name.ru || car.name.en)) || car.id || '').toUpperCase();

  // 1. Repair Volga KGB records (including user-created slot gtt_car_1793314607236)
  const isVolga = car.id === 'volga_kgb' || car.id === 'gtt_car_1793314607236' || rawName.includes('ВОЛГА') || rawName.includes('VOLGA');
  if (isVolga) {
    if (!car.img || car.img.includes('gtr-min.png') || car.img.includes('7tuUxJxwl5e8') || car.img.includes('bmw_m5')) {
      car.img = 'assets/cars/volga_kgb_v8_sleeper.jpg';
    }
    car.fallbackImg = 'assets/cars/volga_kgb_v8_sleeper.jpg';
    if (car.nameRu === 'ВОЛГА КГБНА' || car.name_ru === 'ВОЛГА КГБНА' || car.nameRu === 'Волга КГБна' || car.name_ru === 'Волга КГБна') {
      car.nameRu = 'ВОЛГА КГБ';
      if (car.name && typeof car.name === 'object') car.name.ru = 'ВОЛГА КГБ';
    }
    if (!car.nameEn && !car.name_en) {
      car.nameEn = 'VOLGA GAZ-24 «KGB» GTT';
      if (car.name && typeof car.name === 'object') car.name.en = 'VOLGA GAZ-24 «KGB» GTT';
    }
  }

  // 2. Clear broken phantom paths (e.g. assets/cars/7tuUx...)
  if (car.img && typeof car.img === 'string' && car.img.startsWith('assets/cars/') && car.img.includes('7tuUxJxwl5e8')) {
    car.img = 'assets/cars/volga_kgb_v8_sleeper.jpg';
  }


  return car;
}

function sanitizeTeamMember(m) {
  if (!m || typeof m !== 'object') return m;
  if (m.photo && typeof m.photo === 'string' && (m.photo.includes('team_pilot_paddock') || m.photo.includes('rdrc_team_huddle'))) {
    m.photo = '';
  }
  return m;
}

// Helpers for LocalStorage & In-memory Cache
const inMemoryCache = {};

function getDB(key, defaultVal) {
  if (inMemoryCache[key] && Array.isArray(inMemoryCache[key])) {
    return inMemoryCache[key];
  }
  const saved = localStorage.getItem(key);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        if (key === ADMIN_STORAGE_KEY) {
          const res = parsed.map(sanitizeCarRecord);
          inMemoryCache[key] = res;
          return res;
        }
        if (key === TEAM_STORAGE_KEY) {
          const res = parsed.map(sanitizeTeamMember);
          inMemoryCache[key] = res;
          return res;
        }
        inMemoryCache[key] = parsed;
        return parsed;
      }
      inMemoryCache[key] = parsed;
      return parsed;
    } catch (e) {
      console.error('Error loading ' + key, e);
    }
  }
  let cleanDefault = defaultVal;
  if (key === ADMIN_STORAGE_KEY && Array.isArray(defaultVal)) cleanDefault = defaultVal.map(sanitizeCarRecord);
  if (key === TEAM_STORAGE_KEY && Array.isArray(defaultVal)) cleanDefault = defaultVal.map(sanitizeTeamMember);
  inMemoryCache[key] = cleanDefault;
  try {
    localStorage.setItem(key, JSON.stringify(cleanDefault));
  } catch (e) {}
  return cleanDefault;
}

async function restoreFactoryDatabase() {
  if (!confirm('Вы уверены, что хотите восстановить базу данных ателье по умолчанию?\n\nВсе проекты гаража, мировые рекорды RDRC, бренды партнеров, кадры галереи и специалисты команды будут обновлены до заводского архива GoshaTurboTech.')) return;

  try {
    await apiFetch('/api/admin/restore-defaults', { method: 'POST' });
    await syncAllModulesFromAPI();
  } catch (err) {
    if (!isNetworkOrOfflineError(err)) {
      showToast('Ошибка восстановления', err.message || 'Не удалось восстановить базу на сервере', 'error');
      return;
    }
    try {
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(defaultProjects.map(sanitizeCarRecord)));
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(defaultGallery));
      localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(defaultTeam.map(sanitizeTeamMember)));
      localStorage.setItem(PARTNERS_STORAGE_KEY, JSON.stringify(defaultPartners));
      localStorage.setItem(MOTO_STORAGE_KEY, JSON.stringify(defaultMoto));
      localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(defaultRecords));
    } catch (e) {}
    inMemoryCache[ADMIN_STORAGE_KEY] = defaultProjects.map(sanitizeCarRecord);
    inMemoryCache[GALLERY_STORAGE_KEY] = defaultGallery;
    inMemoryCache[TEAM_STORAGE_KEY] = defaultTeam.map(sanitizeTeamMember);
    inMemoryCache[PARTNERS_STORAGE_KEY] = defaultPartners;
    inMemoryCache[MOTO_STORAGE_KEY] = defaultMoto;
    inMemoryCache[RECORDS_STORAGE_KEY] = defaultRecords;
  }

  if (window.BroadcastChannel) {
    try {
      const ch = new BroadcastChannel('gtt_channel');
      ch.postMessage({ type: 'projects_updated', projects: getDB(ADMIN_STORAGE_KEY, defaultProjects) });
      ch.postMessage({ type: 'gallery_updated', gallery: getDB(GALLERY_STORAGE_KEY, defaultGallery) });
      ch.postMessage({ type: 'partners_updated', partners: getDB(PARTNERS_STORAGE_KEY, defaultPartners) });
      ch.postMessage({ type: 'records_updated', records: getDB(RECORDS_STORAGE_KEY, defaultRecords) });
    } catch (e) {}
  }

  renderAllModules();
  showToast('База восстановлена', 'Все разделы ателье успешно восстановлены в SQLite и кэше', 'success');
}
window.restoreFactoryDatabase = restoreFactoryDatabase;

function saveDB(key, data) {
  let cleanData = data;
  if (key === ADMIN_STORAGE_KEY && Array.isArray(data)) cleanData = data.map(sanitizeCarRecord);
  if (key === TEAM_STORAGE_KEY && Array.isArray(data)) cleanData = data.map(sanitizeTeamMember);

  inMemoryCache[key] = cleanData;

  const serialized = JSON.stringify(cleanData);
  try {
    if (localStorage.getItem(key) !== serialized) localStorage.setItem(key, serialized);
  } catch (err) {
    console.warn('LocalStorage save error (using memory cache):', err);
    if (err && err.name === 'QuotaExceededError') {
      try {
        localStorage.removeItem('gtt_traffic_stats');
        localStorage.removeItem('gtt_audit_logs');
        localStorage.setItem(key, serialized);
        return;
      } catch (retryErr) {}
      showToast('Память браузера', 'Память LocalStorage заполнена. Кадр сохранен в активной сессии.', 'warning');
    }
  }
}

const USER_NAME_KEY = 'gtt_admin_user_name';

const FAILED_ATTEMPTS_KEY = 'gtt_auth_fail_count';
const LOCKOUT_TIMESTAMP_KEY = 'gtt_auth_lockout_until';
const MAX_CLIENT_FAILS = 5;
const CLIENT_LOCKOUT_MS = 15 * 60 * 1000;

function checkClientLockout() {
  if (isStaticDeployment()) {
    localStorage.removeItem(LOCKOUT_TIMESTAMP_KEY);
    localStorage.removeItem(FAILED_ATTEMPTS_KEY);
    return false;
  }

  const lockoutUntil = parseInt(localStorage.getItem(LOCKOUT_TIMESTAMP_KEY) || '0', 10);
  const now = Date.now();
  if (now < lockoutUntil) {
    const remainingSec = Math.ceil((lockoutUntil - now) / 1000);
    const min = Math.floor(remainingSec / 60);
    const sec = remainingSec % 60;
    const inputEl = document.getElementById('adminPass');
    const loginBtn = document.getElementById('loginBtn');
    const errorEl = document.getElementById('authError');
    if (inputEl) {
      inputEl.disabled = true;
      inputEl.placeholder = 'Доступ заблокирован...';
    }
    if (loginBtn) {
      loginBtn.disabled = true;
      loginBtn.textContent = `Блокировка (${min}:${sec < 10 ? '0' : ''}${sec})`;
    }
    if (errorEl) {
      errorEl.textContent = `🛑 Доступ временно заблокирован. Повторите через ${min} мин ${sec} сек.`;
      errorEl.style.display = 'block';
    }
    setTimeout(checkClientLockout, 1000);
    return true;
  } else if (lockoutUntil > 0 && now >= lockoutUntil) {
    localStorage.removeItem(LOCKOUT_TIMESTAMP_KEY);
    localStorage.removeItem(FAILED_ATTEMPTS_KEY);
    const inputEl = document.getElementById('adminPass');
    const loginBtn = document.getElementById('loginBtn');
    const errorEl = document.getElementById('authError');
    if (inputEl) {
      inputEl.disabled = false;
      inputEl.placeholder = 'Введите пароль...';
      inputEl.value = '';
    }
    if (loginBtn) {
      loginBtn.disabled = false;
      loginBtn.textContent = 'Войти в панель GTT';
    }
    if (errorEl) errorEl.style.display = 'none';
    return false;
  }
  return false;
}

async function verifyAdminSessionOnLoad() {
  if (typeof isStaticDeployment === 'function' && isStaticDeployment()) return true;
  const loginScreen = document.getElementById('loginScreen');
  const dashboardScreen = document.getElementById('dashboardScreen');
  const welcomeTextEl = document.getElementById('userWelcomeText');

  try {
    const verification = await apiFetch('/api/auth/verify');
    if (verification && verification.username) {
      localStorage.setItem(USER_NAME_KEY, verification.username);
      if (welcomeTextEl) {
        welcomeTextEl.innerHTML = `Добро пожаловать // <strong>${escapeHTML(verification.username)}</strong>`;
      }
    }
    return true;
  } catch (err) {
    if (err && (err.status === 401 || err.status === 404)) {
      sessionStorage.removeItem(AUTH_KEY);
      localStorage.removeItem(AUTH_KEY);
      sessionStorage.removeItem('gtt_session_token');
      localStorage.removeItem('gtt_session_token');
      if (dashboardScreen) dashboardScreen.style.display = 'none';
      if (loginScreen) loginScreen.style.display = 'flex';
      checkClientLockout();
      showToast('Требуется вход', 'Выполните авторизацию для работы с сервером', 'warning', 5000);
      return false;
    }
    if (dashboardScreen) dashboardScreen.style.display = 'none';
    if (loginScreen) loginScreen.style.display = 'flex';
    showToast('Не удалось проверить сессию', 'Повторите вход после восстановления связи с сервером', 'warning');
    return false;
  }
}

const ADMIN_R8_ROKOT_VIDEO_TARGET = 'assets/videos/r8_rokot_action.mp4';
const ADMIN_R8_ROKOT_VIDEO_LEGACY = 'assets/videos/gtr_launch_pass.mp4';
const ADMIN_R8_ROKOT_VIDEO_MIGRATION_KEY = 'gtt_r8_rokot_video_v20261110';

function migrateLegacyR8RokotVideoStorage() {
  let alreadyMigrated = false;
  try {
    alreadyMigrated = localStorage.getItem(ADMIN_R8_ROKOT_VIDEO_MIGRATION_KEY) === '1';
  } catch (e) {}
  if (alreadyMigrated) return false;

  let anyModified = false;
  ['gtt_admin_cars_db', 'gtt_projects_v2'].forEach((key) => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) return;

      let keyModified = false;
      const updated = parsed.map((car) => {
        if (!car || car.id !== 'r8_rokot') return car;
        const curVideo = String(car.videoSrc || car.video_src || '').trim();
        if (!curVideo || curVideo === ADMIN_R8_ROKOT_VIDEO_LEGACY) {
          keyModified = true;
          return {
            ...car,
            videoSrc: ADMIN_R8_ROKOT_VIDEO_TARGET,
            video_src: ADMIN_R8_ROKOT_VIDEO_TARGET
          };
        }
        return car;
      });

      if (keyModified) {
        localStorage.setItem(key, JSON.stringify(updated));
        anyModified = true;
      }
    } catch (e) {}
  });

  if (anyModified) {
    delete inMemoryCache[ADMIN_STORAGE_KEY];
  }

  try {
    localStorage.setItem(ADMIN_R8_ROKOT_VIDEO_MIGRATION_KEY, '1');
  } catch (e) {}
  return anyModified;
}

// Authentication & Module Initialization
async function checkAuth() {
  const gateBlock = document.getElementById('gateBlockScreen');
  const loginScreen = document.getElementById('loginScreen');
  const dashboardScreen = document.getElementById('dashboardScreen');
  const welcomeTextEl = document.getElementById('userWelcomeText');

  if (typeof initAdminModalContainment === 'function') {
    initAdminModalContainment();
  }

  if (!isGateAccessGranted()) {
    if (gateBlock) gateBlock.style.display = 'flex';
    if (loginScreen) loginScreen.style.display = 'none';
    if (dashboardScreen) dashboardScreen.style.display = 'none';
    return;
  }

  if (gateBlock) gateBlock.style.display = 'none';

  const isAuth = sessionStorage.getItem(AUTH_KEY) === 'true';

  if (isAuth) {
    if (!await verifyAdminSessionOnLoad()) return;
    if (loginScreen) loginScreen.style.display = 'none';
    if (dashboardScreen) dashboardScreen.style.display = 'block';

    if (welcomeTextEl) {
      const storedUser = localStorage.getItem(USER_NAME_KEY) || 'Гоша Перцхелия';
      welcomeTextEl.innerHTML = `Добро пожаловать // <strong>${escapeHTML(storedUser)}</strong>`;
    }

    migrateLegacyR8RokotVideoStorage();
    scrubLegacyTeamPlaceholders();
    initDraggableAdminTabs();
    updateAdminBellUI();
    await syncAllModulesFromAPI();
  } else {
    if (loginScreen) loginScreen.style.display = 'flex';
    if (dashboardScreen) dashboardScreen.style.display = 'none';
    checkClientLockout();
  }
}

async function syncAllModulesFromAPI() {
  let isLive = false;
  try {
    const [cars, gallery, team, records, media, partners, moto] = await Promise.allSettled([
      apiFetch('/api/cars'),
      apiFetch('/api/gallery'),
      apiFetch('/api/team'),
      apiFetch('/api/records'),
      apiFetch('/api/media'),
      apiFetch('/api/partners'),
      apiFetch('/api/moto')
    ]);

    if (cars.status === 'fulfilled' && Array.isArray(cars.value)) {
      saveDB(ADMIN_STORAGE_KEY, cars.value);
      try {
        localStorage.setItem('gtt_projects_v2', JSON.stringify(cars.value));
      } catch (e) {}
      isLive = true;
    }
    if (gallery.status === 'fulfilled' && Array.isArray(gallery.value)) {
      saveDB(GALLERY_STORAGE_KEY, gallery.value);
      isLive = true;
    }
    if (team.status === 'fulfilled' && Array.isArray(team.value)) {
      saveDB(TEAM_STORAGE_KEY, team.value);
      isLive = true;
    }
    if (records.status === 'fulfilled' && Array.isArray(records.value)) {
      saveDB(RECORDS_STORAGE_KEY, records.value);
      isLive = true;
    }
    if (media.status === 'fulfilled' && Array.isArray(media.value)) {
      saveDB(MEDIA_STORAGE_KEY, media.value);
      isLive = true;
    }
    if (partners.status === 'fulfilled' && Array.isArray(partners.value)) {
      saveDB(PARTNERS_STORAGE_KEY, partners.value);
      isLive = true;
    }
    if (moto.status === 'fulfilled' && Array.isArray(moto.value)) {
      saveDB(MOTO_STORAGE_KEY, moto.value);
      isLive = true;
    }
  } catch (e) {
    console.warn('[GTT API] Standalone sync note:', e);
  }

  if (!isLive) {
    try {
      const hasLocalCars = Boolean(localStorage.getItem(ADMIN_STORAGE_KEY) || localStorage.getItem('gtt_projects_v2'));
      if (!hasLocalCars && typeof fetch === 'function') {
        const res = await fetch('/data/cars.json?v=' + Date.now());
        if (res && res.ok) {
          const staticCars = await res.json();
          if (Array.isArray(staticCars) && staticCars.length > 0) {
            saveDB(ADMIN_STORAGE_KEY, staticCars);
            try { localStorage.setItem('gtt_projects_v2', JSON.stringify(staticCars)); } catch (e) {}
          }
        }
      }
    } catch (e) {}

    try {
      const currentGallery = getDB(GALLERY_STORAGE_KEY, []);
      if (!Array.isArray(currentGallery) || currentGallery.length < defaultGallery.length) {
        saveDB(GALLERY_STORAGE_KEY, defaultGallery);
      }
    } catch (e) {}
  }

  renderAllModules();
}

async function handleAdminLogin(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (checkClientLockout()) return;

  const userEl = document.getElementById('adminUser');
  const passEl = document.getElementById('adminPass');
  const username = (userEl ? userEl.value : '').trim();
  const password = (passEl ? passEl.value : '').trim();
  const errorEl = document.getElementById('authError');
  const loginBtn = document.getElementById('loginBtn');

  if (!username) {
    if (errorEl) {
      errorEl.textContent = '⚠️ Введите логин инженера!';
      errorEl.style.display = 'block';
    }
    if (userEl) userEl.focus();
    return;
  }

  if (!password) {
    if (errorEl) {
      errorEl.textContent = '⚠️ Введите мастер-пароль доступа!';
      errorEl.style.display = 'block';
    }
    if (passEl) passEl.focus();
    return;
  }

  if (loginBtn) {
    loginBtn.disabled = true;
    loginBtn.textContent = 'Проверка учетных данных...';
  }

  let authSuccessful = false;
  let errorMsg = '⚠️ Неверный логин или пароль доступа.';
  let isRateLimited = false;

  try {
    const gateToken = getSecretGatewayToken();
    const trapEl = document.getElementById('adminSecurityTrap');
    const trapVal = trapEl ? trapEl.value : '';

    const res = await apiFetch('/api/auth/login', {
      method: 'POST',
      headers: gateToken ? { 'x-gateway-token': gateToken } : {},
      body: JSON.stringify({
        username: username,
        password: password,
        gateway_token: gateToken,
        honeypot: trapVal
      })
    });
    if (res && res.status === 'ok') {
      authSuccessful = true;
      if (res.username) {
        localStorage.setItem(USER_NAME_KEY, res.username);
      }
    }
  } catch (apiErr) {
    if (apiErr.status === 429) {
      isRateLimited = true;
      errorMsg = apiErr.message || 'Слишком много попыток входа. Попробуйте позже.';
    } else if (apiErr.status === 404) {
      errorMsg = '🛑 Доступ запрещён политикой безопасности шлюза.';
    } else if (apiErr.status === 401 || apiErr.status === 403) {
      errorMsg = apiErr.message || '⚠️ Неверный логин или пароль доступа.';
    } else {
      errorMsg = apiErr.message || 'Не удалось связаться с сервером авторизации.';
    }
  } finally {
    if (loginBtn && !isRateLimited) {
      loginBtn.disabled = false;
      loginBtn.textContent = 'Войти в панель GTT';
    }
  }

  if (authSuccessful) {
    localStorage.removeItem(FAILED_ATTEMPTS_KEY);
    localStorage.removeItem(LOCKOUT_TIMESTAMP_KEY);
    sessionStorage.setItem(AUTH_KEY, 'true');
    if (errorEl) errorEl.style.display = 'none';
    showToast('Доступ разрешен', `Успешный вход под логином ${username}`, 'success');
    checkAuth();
  } else {
    let failCount = parseInt(localStorage.getItem(FAILED_ATTEMPTS_KEY) || '0', 10) + 1;
    localStorage.setItem(FAILED_ATTEMPTS_KEY, failCount.toString());

    if (isRateLimited) {
      localStorage.setItem(LOCKOUT_TIMESTAMP_KEY, (Date.now() + CLIENT_LOCKOUT_MS).toString());
      checkClientLockout();
      showToast('Блокировка доступа', errorMsg, 'error');
    } else {
      if (errorEl) {
        errorEl.textContent = errorMsg;
        errorEl.style.display = 'block';
      }
      showToast('Ошибка доступа', errorMsg, 'error');
      if (passEl) {
        passEl.value = '';
        passEl.focus();
      }
    }
  }
}

async function handleAdminLogout() {
  try {
    await apiFetch('/api/auth/logout', { method: 'POST' });
  } catch (err) {
    if (err.status !== 401 && err.status !== 404) {
      showToast('Выход не подтверждён', 'Повторите выход после восстановления связи с сервером', 'warning');
      return;
    }
  }
  sessionStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem('gtt_session_token');
  localStorage.removeItem('gtt_session_token');
  localStorage.removeItem(USER_NAME_KEY);
  showToast('Выход из системы', 'Сессия инженера GTT Atelier завершена', 'info');
  checkAuth();
}

// Tabs Switcher
function updateTabStripScrollFade(container) {
  if (!container) return;
  const strip = container.closest('.admin-subnav-strip');
  if (!strip) return;
  const maxScroll = Math.max(0, (container.scrollWidth || 0) - (container.clientWidth || 0));
  const isAtEnd = maxScroll <= 2 || (container.scrollLeft || 0) >= maxScroll - 2;
  strip.classList.toggle('scrolled-end', isAtEnd);
}

function switchAdminTab(tabName) {
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.classList.remove('active');
    btn.setAttribute('aria-selected', 'false');
  });
  document.querySelectorAll('.admin-tab-content').forEach(c => {
    c.style.display = 'none';
    c.classList.remove('active');
  });

  const btn = Array.from(document.querySelectorAll('.admin-tab-btn')).find(
    b => b.getAttribute('data-tab') === tabName || b.getAttribute('onclick')?.includes(`'${tabName}'`)
  );
  if (btn) {
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    const navContainer = document.getElementById('adminNavTabs') || btn.closest('.admin-nav-tabs');
    if (navContainer && typeof navContainer.scrollTo === 'function') {
      const targetLeft = Math.max(
        0,
        (btn.offsetLeft || 0) - Math.max(0, ((navContainer.clientWidth || 0) - (btn.offsetWidth || 0)) / 2)
      );
      try {
        navContainer.scrollTo({ left: targetLeft, behavior: 'smooth' });
      } catch (e) {
        navContainer.scrollLeft = targetLeft;
      }
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => updateTabStripScrollFade(navContainer));
      } else {
        updateTabStripScrollFade(navContainer);
      }
    }
  }

  const tabMap = {
    cars: ['tabCars', renderCarsTable],
    traffic: ['tabTraffic', renderTrafficModule],
    gallery: ['tabGallery', renderGalleryTable],
    team: ['tabTeam', renderTeamTable],
    partners: ['tabPartners', renderPartnersTable],
    moto: ['tabMoto', renderMotoTable],
    records: ['tabRecords', renderRecordsTable],
    media: ['tabMedia', renderMediaTable],
    settings: ['tabSettings', populateSettingsInputs]
  };

  const entry = tabMap[tabName];
  if (entry) {
    const [tabId, renderFn] = entry;
    const section = document.getElementById(tabId);
    if (section) {
      section.style.display = 'block';
      section.classList.add('active');
    }
    if (typeof renderFn === 'function') renderFn();
  }
}

const ADMIN_TABS_ORDER_KEY = 'gtt_admin_tabs_order';

function scrubLegacyTeamPlaceholders() {
  ['gtt_admin_team_db', 'gtt_team_v2'].forEach(key => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        let changed = false;
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const clean = parsed.map(m => {
            if (m && m.photo && typeof m.photo === 'string') {
              if (m.photo.includes('team_pilot_paddock') || m.photo.includes('rdrc_team_huddle') || m.photo.includes('team_female_pilot')) {
                m.photo = '';
                changed = true;
              }
            }
            return m;
          });
          if (changed) {
            localStorage.setItem(key, JSON.stringify(clean));
          }
        }
      }
    } catch (e) {}
  });
}

function initDraggableAdminTabs() {
  const container = document.getElementById('adminNavTabs') || document.querySelector('.admin-nav-tabs');
  if (!container) return;

  // 1. Restore saved tab order from localStorage once
  if (!container._tabOrderRestored) {
    container._tabOrderRestored = true;
    try {
      const rawSaved = localStorage.getItem(ADMIN_TABS_ORDER_KEY);
      if (rawSaved) {
        const savedOrder = JSON.parse(rawSaved);
        if (Array.isArray(savedOrder) && savedOrder.length > 0) {
          const tabMap = {};
          Array.from(container.children).forEach(btn => {
            const tabId = btn.getAttribute('data-tab');
            if (tabId) tabMap[tabId] = btn;
          });
          savedOrder.forEach(tabId => {
            if (tabMap[tabId]) {
              container.appendChild(tabMap[tabId]);
              delete tabMap[tabId];
            }
          });
          // Append any remaining tabs not in savedOrder
          Object.values(tabMap).forEach(btn => container.appendChild(btn));
        }
      }
    } catch (e) {
      console.warn('Error restoring tab order:', e);
    }
  }

  // Bind scroll-fade indicator listener once
  if (!container._fadeListenersBound) {
    container._fadeListenersBound = true;
    const syncFade = () => updateTabStripScrollFade(container);
    container.addEventListener('scroll', syncFade, { passive: true });
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('resize', syncFade, { passive: true });
    }
  }
  updateTabStripScrollFade(container);

  const isCoarsePointer =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;

  // 2. Attach Drag and Drop handlers (desktop fine pointer only; touch stays pure horizontal scroll)
  let draggedTab = null;

  function saveCurrentTabsOrder() {
    const currentOrder = Array.from(container.querySelectorAll('.admin-tab-btn'))
      .map(b => b.getAttribute('data-tab'))
      .filter(Boolean);
    try {
      localStorage.setItem(ADMIN_TABS_ORDER_KEY, JSON.stringify(currentOrder));
    } catch (e) {}
  }

  const buttons = container.querySelectorAll('.admin-tab-btn');
  buttons.forEach(btn => {
    if (isCoarsePointer) {
      btn.removeAttribute('draggable');
      return;
    }

    btn.setAttribute('draggable', 'true');
    if (btn.dataset && btn.dataset.dragBound === '1') return;
    if (btn.dataset) btn.dataset.dragBound = '1';

    btn.addEventListener('dragstart', (e) => {
      draggedTab = btn;
      btn.classList.add('is-dragging');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', btn.getAttribute('data-tab') || '');
      }
    });

    btn.addEventListener('dragend', () => {
      if (draggedTab) {
        draggedTab.classList.remove('is-dragging');
      }
      container.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('drag-over'));
      draggedTab = null;
      saveCurrentTabsOrder();
    });

    btn.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
      if (!draggedTab || draggedTab === btn) return;

      const rect = btn.getBoundingClientRect();
      const midPoint = rect.left + rect.width / 2;
      if (e.clientX < midPoint) {
        container.insertBefore(draggedTab, btn);
      } else {
        container.insertBefore(draggedTab, btn.nextSibling);
      }
    });

    btn.addEventListener('dragenter', (e) => {
      e.preventDefault();
      if (draggedTab && draggedTab !== btn) {
        btn.classList.add('drag-over');
      }
    });

    btn.addEventListener('dragleave', () => {
      btn.classList.remove('drag-over');
    });

    btn.addEventListener('drop', (e) => {
      e.preventDefault();
      btn.classList.remove('drag-over');
      saveCurrentTabsOrder();
    });
  });
}

function isAdminModalOverlayOpen(ov) {
  if (!ov) return false;
  if (ov.style && ov.style.display === 'none') return false;
  if (ov.style && (ov.style.display === 'flex' || ov.style.display === 'block' || ov.style.display === 'grid')) {
    return true;
  }
  if (ov.classList && (ov.classList.contains('active') || ov.classList.contains('open'))) {
    return true;
  }
  if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
    try {
      const cs = window.getComputedStyle(ov);
      return Boolean(cs && cs.display && cs.display !== 'none');
    } catch (e) {}
  }
  return false;
}

function isModalElementVerticallyScrollable(el, card) {
  if (!el || (el.scrollHeight || 0) <= (el.clientHeight || 0) + 1) return false;
  if (el === card) return true;
  if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
    try {
      const ovY = (window.getComputedStyle(el).overflowY || '').toLowerCase();
      return ovY === 'auto' || ovY === 'scroll';
    } catch (e) {}
  }
  return el.tagName === 'TEXTAREA';
}

function findScrollableParentInsideModal(target, card) {
  if (!card) return null;
  let el = target;
  while (el) {
    if (isModalElementVerticallyScrollable(el, card)) {
      return el;
    }
    if (el === card) break;
    el = el.parentElement;
  }
  return null;
}

function canModalDescendantScrollInDirection(target, card, scrollingUp) {
  let el = target;
  while (el) {
    if (isModalElementVerticallyScrollable(el, card)) {
      const top = el.scrollTop || 0;
      const clientH = el.clientHeight || 0;
      const scrollH = el.scrollHeight || 0;
      if (scrollingUp && top > 0) return true;
      if (!scrollingUp && top + clientH < scrollH - 1) return true;
    }
    if (el === card) break;
    el = el.parentElement;
  }
  return false;
}

function hasHorizontalScrollerInModal(target, card) {
  let el = target;
  while (el) {
    if ((el.scrollWidth || 0) > (el.clientWidth || 0) + 1) {
      if (el === card) return false;
      if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
        try {
          const ovX = (window.getComputedStyle(el).overflowX || '').toLowerCase();
          if (ovX === 'auto' || ovX === 'scroll') return true;
        } catch (e) {}
      }
    }
    if (el === card) break;
    el = el.parentElement;
  }
  return false;
}

function syncAdminModalOpenState() {
  const overlays = Array.from(document.querySelectorAll('.admin-modal-overlay'));
  const openOverlays = [];

  overlays.forEach((ov) => {
    const isOpen = isAdminModalOverlayOpen(ov);
    const wasOpen = ov.dataset && ov.dataset.wasOpen === '1';
    if (isOpen) {
      openOverlays.push(ov);
      if (!wasOpen) {
        const card = ov.querySelector('.admin-modal-card');
        if (card) card.scrollTop = 0;
      }
      if (ov.dataset) ov.dataset.wasOpen = '1';
    } else if (ov.dataset) {
      ov.dataset.wasOpen = '0';
    }
  });

  const anyOpen = openOverlays.length > 0;
  ['dashboardScreen', 'loginScreen'].forEach((screenId) => {
    const screenEl = document.getElementById(screenId);
    if (!screenEl) return;
    if (anyOpen) {
      screenEl.setAttribute('inert', '');
      screenEl.setAttribute('aria-hidden', 'true');
      if ('inert' in screenEl) screenEl.inert = true;
    } else {
      screenEl.removeAttribute('inert');
      screenEl.removeAttribute('aria-hidden');
      if ('inert' in screenEl) screenEl.inert = false;
    }
  });

  return openOverlays;
}

function initAdminModalContainment() {
  const overlays = Array.from(document.querySelectorAll('.admin-modal-overlay'));
  if (!overlays.length) return;

  overlays.forEach((overlay) => {
    if (overlay._containmentBound) return;
    overlay._containmentBound = true;

    let lastTouchX = 0;
    let lastTouchY = 0;

    overlay.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        lastTouchX = e.touches[0].clientX;
        lastTouchY = e.touches[0].clientY;
      }
    }, { passive: true });

    overlay.addEventListener('touchmove', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - lastTouchX;
      const dy = touch.clientY - lastTouchY;
      lastTouchX = touch.clientX;
      lastTouchY = touch.clientY;

      const target = e.target;
      if (target && typeof target.closest === 'function' && target.closest('input[type="range"]')) {
        return;
      }

      const card = overlay.querySelector('.admin-modal-card');
      if (!card || !card.contains(target)) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      if (Math.abs(dx) > Math.abs(dy) && hasHorizontalScrollerInModal(target, card)) {
        return;
      }

      const scroller = findScrollableParentInsideModal(target, card);
      if (!scroller) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      if (dy === 0) return;
      const scrollingUp = dy > 0;
      if (!canModalDescendantScrollInDirection(target, card, scrollingUp)) {
        if (e.cancelable) e.preventDefault();
      }
    }, { passive: false });

    overlay.addEventListener('wheel', (e) => {
      const target = e.target;
      const card = overlay.querySelector('.admin-modal-card');
      if (!card || !card.contains(target)) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      const scroller = findScrollableParentInsideModal(target, card);
      if (!scroller) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      if (!e.deltaY) return;
      const scrollingUp = e.deltaY < 0;
      if (!canModalDescendantScrollInDirection(target, card, scrollingUp)) {
        if (e.cancelable) e.preventDefault();
      }
    }, { passive: false });

    if (typeof MutationObserver !== 'undefined' && !overlay._modalObserver) {
      const obs = new MutationObserver(() => {
        syncAdminModalOpenState();
      });
      obs.observe(overlay, { attributes: true, attributeFilter: ['style', 'class'] });
      overlay._modalObserver = obs;
    }
  });

  if (typeof document !== 'undefined' && !document._adminModalEscBound) {
    document._adminModalEscBound = true;
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const openOverlays = syncAdminModalOpenState();
      if (!openOverlays.length) return;
      const topOverlay = openOverlays[openOverlays.length - 1];
      const closeBtn = topOverlay.querySelector('.modal-close-btn');
      if (closeBtn && typeof closeBtn.click === 'function') {
        closeBtn.click();
      } else {
        topOverlay.style.display = 'none';
        syncAdminModalOpenState();
      }
    });
  }

  syncAdminModalOpenState();
}


// Render All
function renderAllModules() {
  const activeTab = document.querySelector('.admin-tab-btn.active')?.dataset.tab || 'cars';
  switchAdminTab(activeTab);
}

const GARAGE_STATS_KEY = 'gtt_garage_stats_custom';

const defaultGarageStats = {
  maxHp: '3,000+ HP',
  maxHpLbl: 'Пиковая мощность (Draco)',
  bestPass: '6.850 сек',
  bestPassLbl: 'Рекордное время (402 м)'
};

function getGarageStats() {
  try {
    const raw = localStorage.getItem(GARAGE_STATS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return defaultGarageStats;
}

function renderGarageStats() {
  const stats = getGarageStats();
  const maxHpEl = document.getElementById('statMaxHp');
  const maxHpLblEl = document.getElementById('statMaxHpLbl');
  const bestPassEl = document.getElementById('statBestPass');
  const bestPassLblEl = document.getElementById('statBestPassLbl');

  if (maxHpEl) maxHpEl.textContent = stats.maxHp || defaultGarageStats.maxHp;
  if (maxHpLblEl) maxHpLblEl.textContent = stats.maxHpLbl || defaultGarageStats.maxHpLbl;
  if (bestPassEl) bestPassEl.textContent = stats.bestPass || defaultGarageStats.bestPass;
  if (bestPassLblEl) bestPassLblEl.textContent = stats.bestPassLbl || defaultGarageStats.bestPassLbl;
}

function openGarageStatsModal() {
  const stats = getGarageStats();
  document.getElementById('editStatMaxHp').value = stats.maxHp || defaultGarageStats.maxHp;
  document.getElementById('editStatMaxHpLbl').value = stats.maxHpLbl || defaultGarageStats.maxHpLbl;
  document.getElementById('editStatBestPass').value = stats.bestPass || defaultGarageStats.bestPass;
  document.getElementById('editStatBestPassLbl').value = stats.bestPassLbl || defaultGarageStats.bestPassLbl;
  document.getElementById('garageStatsModal').style.display = 'flex';
}

function closeGarageStatsModal() {
  document.getElementById('garageStatsModal').style.display = 'none';
}

function saveGarageStats(e) {
  if (e && e.preventDefault) e.preventDefault();
  const newStats = {
    maxHp: document.getElementById('editStatMaxHp').value.trim() || defaultGarageStats.maxHp,
    maxHpLbl: document.getElementById('editStatMaxHpLbl').value.trim() || defaultGarageStats.maxHpLbl,
    bestPass: document.getElementById('editStatBestPass').value.trim() || defaultGarageStats.bestPass,
    bestPassLbl: document.getElementById('editStatBestPassLbl').value.trim() || defaultGarageStats.bestPassLbl
  };

  localStorage.setItem(GARAGE_STATS_KEY, JSON.stringify(newStats));
  try {
    fetch('/api/settings/garage_stats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: JSON.stringify(newStats) })
    }).catch(() => {});
  } catch (err) {}
  renderGarageStats();
  closeGarageStatsModal();
  showToast('Показатели обновлены', 'Статистика гаража GTT успешно сохранена!', 'success');
}

// Fetch backend garage stats if synced
fetch('/api/settings/garage_stats')
  .then(r => r.json())
  .then(data => {
    if (data && data.value) {
      localStorage.setItem(GARAGE_STATS_KEY, data.value);
      renderGarageStats();
    }
  }).catch(() => {});

window.openGarageStatsModal = openGarageStatsModal;
window.closeGarageStatsModal = closeGarageStatsModal;
window.saveGarageStats = saveGarageStats;

// ================= HERO SCREEN TELEMETRY =================
const HERO_TELEMETRY_KEY = 'gtt_hero_telemetry_custom';

const defaultHeroTelemetry = {
  item1: { val: '7.810', unit: 'сек', label: '1/4 мили (Nissan GT-R Moses)' },
  item2: { val: '353', unit: 'км/ч', label: 'Рекорд Европы (1/2 мили)' },
  item3: { val: '3,000+', unit: 'л.с.', label: 'Предельная отдача автомобиля' }
};

function getHeroTelemetry() {
  try {
    const raw = localStorage.getItem(HERO_TELEMETRY_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return defaultHeroTelemetry;
}

function renderHeroTelemetry() {
  const t = getHeroTelemetry();
  const v1 = document.getElementById('adminHeroVal1');
  const l1 = document.getElementById('adminHeroLbl1');
  const v2 = document.getElementById('adminHeroVal2');
  const l2 = document.getElementById('adminHeroLbl2');
  const v3 = document.getElementById('adminHeroVal3');
  const l3 = document.getElementById('adminHeroLbl3');

  const i1 = t.item1 || defaultHeroTelemetry.item1;
  const i2 = t.item2 || defaultHeroTelemetry.item2;
  const i3 = t.item3 || defaultHeroTelemetry.item3;

  if (v1) v1.textContent = `${i1.val} ${i1.unit}`;
  if (l1) l1.textContent = i1.label;
  if (v2) v2.textContent = `${i2.val} ${i2.unit}`;
  if (l2) l2.textContent = i2.label;
  if (v3) v3.textContent = `${i3.val} ${i3.unit}`;
  if (l3) l3.textContent = i3.label;
}

function openHeroTelemetryModal() {
  const t = getHeroTelemetry();
  const i1 = t.item1 || defaultHeroTelemetry.item1;
  const i2 = t.item2 || defaultHeroTelemetry.item2;
  const i3 = t.item3 || defaultHeroTelemetry.item3;

  document.getElementById('editHeroVal1').value = i1.val || '7.810';
  document.getElementById('editHeroUnit1').value = i1.unit || 'сек';
  document.getElementById('editHeroLbl1').value = i1.label || '1/4 мили (Nissan GT-R Moses)';

  document.getElementById('editHeroVal2').value = i2.val || '353';
  document.getElementById('editHeroUnit2').value = i2.unit || 'км/ч';
  document.getElementById('editHeroLbl2').value = i2.label || 'Рекорд Европы (1/2 мили)';

  document.getElementById('editHeroVal3').value = i3.val || '3,000+';
  document.getElementById('editHeroUnit3').value = i3.unit || 'л.с.';
  document.getElementById('editHeroLbl3').value = i3.label || 'Предельная отдача автомобиля';

  document.getElementById('heroTelemetryModal').style.display = 'flex';
}

function closeHeroTelemetryModal() {
  document.getElementById('heroTelemetryModal').style.display = 'none';
}

async function saveHeroTelemetry(e) {
  if (e && e.preventDefault) e.preventDefault();
  const newTelemetry = {
    item1: {
      val: document.getElementById('editHeroVal1').value.trim() || '7.810',
      unit: document.getElementById('editHeroUnit1').value.trim() || 'сек',
      label: document.getElementById('editHeroLbl1').value.trim() || '1/4 мили (Nissan GT-R Moses)'
    },
    item2: {
      val: document.getElementById('editHeroVal2').value.trim() || '353',
      unit: document.getElementById('editHeroUnit2').value.trim() || 'км/ч',
      label: document.getElementById('editHeroLbl2').value.trim() || 'Рекорд Европы (1/2 мили)'
    },
    item3: {
      val: document.getElementById('editHeroVal3').value.trim() || '3,000+',
      unit: document.getElementById('editHeroUnit3').value.trim() || 'л.с.',
      label: document.getElementById('editHeroLbl3').value.trim() || 'Предельная отдача автомобиля'
    }
  };

  const jsonStr = JSON.stringify(newTelemetry);
  localStorage.setItem(HERO_TELEMETRY_KEY, jsonStr);

  try {
    await apiFetch('/api/settings/hero_telemetry', {
      method: 'POST',
      body: JSON.stringify({ value: jsonStr })
    });
  } catch (err) {
    console.warn('[GTT API] Hero telemetry note:', err);
  }

  renderHeroTelemetry();
  closeHeroTelemetryModal();
  showToast('Hero-панель обновлена', 'Показатели телеметрии на главном экране успешно сохранены!', 'success');
}

// Fetch backend hero telemetry if synced
apiFetch('/api/settings/hero_telemetry')
  .then(data => {
    if (data && data.value) {
      localStorage.setItem(HERO_TELEMETRY_KEY, data.value);
      renderHeroTelemetry();
    }
  }).catch(() => {});

window.openHeroTelemetryModal = openHeroTelemetryModal;
window.closeHeroTelemetryModal = closeHeroTelemetryModal;
window.saveHeroTelemetry = saveHeroTelemetry;

// ================= MODULE 1: CARS =================

// ==========================================================================
// SMART RUSSIAN -> ENGLISH AUTOMOTIVE TRANSLATOR & TRANSLITERATOR
// ==========================================================================
const GTT_TRANSLIT_MAP = {
  'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D', 'Е': 'E', 'Ё': 'Yo',
  'Ж': 'Zh', 'З': 'Z', 'И': 'I', 'Й': 'Y', 'К': 'K', 'Л': 'L', 'М': 'M',
  'Н': 'N', 'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T', 'У': 'U',
  'Ф': 'F', 'Х': 'Kh', 'Ц': 'Ts', 'Ч': 'Ch', 'Ш': 'Sh', 'Щ': 'Shch',
  'Ъ': '', 'Ы': 'Y', 'Ь': '', 'Э': 'E', 'Ю': 'Yu', 'Я': 'Ya',
  'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo',
  'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm',
  'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
  'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch',
  'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya'
};

const GTT_AUTO_DICT = {
  // Classic Russian & iconic builds
  'волга': 'Volga',
  'чайка': 'Chaika',
  'жигули': 'Zhiguli',
  'жигуль': 'Zhigul',
  'лада': 'Lada',
  'нива': 'Niva',
  'москвич': 'Moskvich',
  'кгб': 'KGB',
  'газ': 'GAZ',
  'ваз': 'VAZ',
  'уаз': 'UAZ',
  'камаз': 'KAMAZ',
  'ссср': 'USSR',
  'рф': 'RF',
  
  // GTT legends
  'зеленка': 'Zelenka',
  'зелёнка': 'Zelenka',
  'беззубик': 'Bezzubik',
  'рокот': 'Rokot',
  'гюрза': 'Gyurza',
  'курдалагон': 'Kurdalagon',
  'люцифер': 'Lucifer',
  'драко': 'Draco',
  'коржик': 'Korzhik',
  'гоша': 'Gosha',
  'турботех': 'TurboTech',
  'имба': 'Imba',
  
  // Automotive engineering terms
  'турбо': 'Turbo',
  'твин': 'Twin',
  'битурбо': 'BiTurbo',
  'би-турбо': 'BiTurbo',
  'компрессор': 'Supercharger',
  'мотор': 'Engine',
  'проект': 'Project',
  'выхлоп': 'Exhaust',
  'титан': 'Titanium',
  'инконель': 'Inconel',
  'карбон': 'Carbon',
  'ковка': 'Forged',
  'кованый': 'Forged',
  'впрыск': 'Injection',
  'метанол': 'Methanol',
  'этанол': 'Ethanol',
  'спирт': 'Ethanol',
  'закись': 'Nitrous',
  'нитро': 'Nitro',
  'стейдж': 'Stage',
  'буст': 'Boost',
  'кастом': 'Custom',
  'корч': 'Korch',
  'сток': 'Stock',
  'силы': 'HP',
  'сил': 'HP',
  'л.с.': 'HP',
  'лс': 'HP',

  // Colors & adjectives
  'черный': 'Black', 'черная': 'Black', 'чёрный': 'Black', 'чёрная': 'Black',
  'белый': 'White', 'белая': 'White',
  'красный': 'Red', 'красная': 'Red',
  'синий': 'Blue', 'синяя': 'Blue',
  'зеленый': 'Green', 'зеленая': 'Green', 'зелёный': 'Green', 'зелёная': 'Green',
  'желтый': 'Yellow', 'желтая': 'Yellow', 'жёлтый': 'Yellow', 'жёлтая': 'Yellow',
  'серый': 'Grey', 'серая': 'Grey',
  'серебристый': 'Silver', 'серебро': 'Silver',
  'золотой': 'Gold', 'золотая': 'Gold',
  'оранжевый': 'Orange',
  'фиолетовый': 'Purple',
  'темный': 'Dark', 'тёмный': 'Dark',
  'светлый': 'Light',
  'быстрый': 'Fast', 'быстрая': 'Fast',
  
  // Motorsport & race
  'ракета': 'Rocket',
  'пушка': 'Rocket',
  'зверь': 'Beast',
  'демон': 'Demon',
  'монстр': 'Monster',
  'призрак': 'Ghost',
  'стрела': 'Arrow',
  'молния': 'Lightning',
  'гром': 'Thunder',
  'буря': 'Storm',
  'акула': 'Shark',
  'хищник': 'Predator',
  'ночной': 'Night', 'ночь': 'Night',
  'день': 'Day',
  'город': 'City',
  'гонка': 'Race', 'гоночный': 'Racing',
  'спорт': 'Sport', 'спортивный': 'Sport',
  'трек': 'Track',
  'стрип': 'Strip',
  'дрэг': 'Drag',
  'дрифт': 'Drift',
  'рекорд': 'Record',
  'кубок': 'Cup',
  'чемпион': 'Champion',
  'победа': 'Victory',
  'версия': 'Version',
  'серия': 'Series',
  'издание': 'Edition',
  'эдишн': 'Edition',
  'спец': 'Special', 'специальный': 'Special',
  'лимитированный': 'Limited',

  // Popular Russian phonetics for car makes/models
  'ниссан': 'Nissan',
  'бмв': 'BMW',
  'ауди': 'Audi',
  'порше': 'Porsche',
  'порш': 'Porsche',
  'ламборгини': 'Lamborghini',
  'ламборджини': 'Lamborghini',
  'ламба': 'Lambo',
  'додж': 'Dodge',
  'мерседес': 'Mercedes',
  'тойота': 'Toyota',
  'супра': 'Supra',
  'скайлайн': 'Skyline',
  'гтр': 'GT-R',
  'хуракан': 'Huracan',
  'авентадор': 'Aventador',
  'урус': 'Urus',
  'гальярдо': 'Gallardo',
  'челленджер': 'Challenger',
  'чарджер': 'Charger',
  'хеллкэт': 'Hellcat'
};

function autoTranslateRuToEn(text) {
  if (!text || typeof text !== 'string') return '';
  let str = text;

  // Process word by word preserving delimiters
  const tokens = str.split(/(\s+|[^\w\u0400-\u04FF]+)/);
  const out = [];

  for (let token of tokens) {
    if (!token) continue;
    const lower = token.toLowerCase();
    if (GTT_AUTO_DICT[lower]) {
      let repl = GTT_AUTO_DICT[lower];
      if (token === token.toUpperCase() && token.length > 1) {
        repl = repl.toUpperCase();
      } else if (token[0] === token[0].toUpperCase()) {
        repl = repl.charAt(0).toUpperCase() + repl.slice(1);
      }
      out.push(repl);
    } else {
      let chars = '';
      for (let i = 0; i < token.length; i++) {
        const c = token[i];
        chars += (GTT_TRANSLIT_MAP[c] !== undefined) ? GTT_TRANSLIT_MAP[c] : c;
      }
      out.push(chars);
    }
  }

  return out.join('');
}

let isManualNameEn = true;

function updateNameEnModeUI() {
  // Manual mode only - no badges needed
}

function handleNameRuInput(val) {
  // Auto-detect brand if brand input is empty or defaults
  const brandInput = document.getElementById('editBrand');
  if (brandInput && (!brandInput.value || brandInput.value === 'GTT ATELIER')) {
    const detected = autoDetectBrand(val);
    if (detected !== 'GTT ATELIER') {
      brandInput.value = detected;
    }
  }

  // Auto-detect filter type if currently 'other'
  const typeSelect = document.getElementById('editType');
  if (typeSelect && typeSelect.value === 'other') {
    const detectedType = autoDetectType(val);
    if (detectedType !== 'other') {
      typeSelect.value = detectedType;
    }
  }
}

function toggleManualNameEn() {}
function handleManualNameEnInput(val) {}

function autoDetectBrand(name) {
  if (!name) return 'GTT ATELIER';
  const n = name.toUpperCase();
  if (n.includes('ВОЛГА') || n.includes('VOLGA') || n.includes('ГАЗ') || n.includes('GAZ')) return 'ГАЗ & ВОЛГА';
  if (n.includes('ЛАДА') || n.includes('LADA') || n.includes('ВАЗ') || n.includes('VAZ') || n.includes('ЖИГУЛИ') || n.includes('ZHIGULI')) return 'LADA & VAZ';
  if (n.includes('GT-R') || n.includes('GTR') || n.includes('NISSAN') || n.includes('LUCIFER') || n.includes('DRACO')) return 'NISSAN & GTT';
  if (n.includes('BMW') || n.includes('M5') || n.includes('M4') || n.includes('M3') || n.includes('M8') || n.includes('M2')) return 'BMW M-POWER';
  if (n.includes('AUDI') || n.includes('R8') || n.includes('RS6') || n.includes('RS7')) return 'AUDI SPORT';
  if (n.includes('PORSCHE') || n.includes('911') || n.includes('TURBO S') || n.includes('GT3') || n.includes('GT2')) return 'PORSCHE';
  if (n.includes('LAMBORGHINI') || n.includes('HURACAN') || n.includes('AVENTADOR') || n.includes('URUS')) return 'LAMBORGHINI';
  if (n.includes('DODGE') || n.includes('HELLCAT') || n.includes('DEMON') || n.includes('CHALLENGER') || n.includes('CHARGER')) return 'DODGE & SRT';
  if (n.includes('MERCEDES') || n.includes('AMG')) return 'MERCEDES-AMG';
  return 'GTT ATELIER';
}

function autoDetectType(name) {
  if (!name) return 'other';
  const n = name.toUpperCase();
  if (n.includes('GT-R') || n.includes('GTR') || n.includes('NISSAN') || n.includes('LUCIFER') || n.includes('DRACO')) return 'gtr';
  if (n.includes('BMW') || n.includes('M5') || n.includes('M4') || n.includes('M3')) return 'bmw';
  if (n.includes('AUDI') || n.includes('R8')) return 'audi';
  if (n.includes('PORSCHE') || n.includes('911')) return 'porsche';
  if (n.includes('LAMBORGHINI') || n.includes('HURACAN')) return 'lambo';
  return 'other';
}

// ==========================================================================
// TOP-N FEATURED CARS (FLAGSHIPS ENGINE, DYNAMIC COUNT & DRAG-AND-DROP REORDERING)
// ==========================================================================
let currentTargetFeaturedSlot = null;
let featuredDragFromSlot = null;
let featuredPointerState = null;
let draggingCarRowId = null;

function getFeaturedCarsList(projects) {
  if (!Array.isArray(projects)) return [];
  const featured = projects.filter(p => p.is_featured === 1 || p.is_featured === true || p.is_featured === '1' || p.isFeatured === true);
  if (featured.length > 0) return featured;
  return projects.slice(0, 4);
}

function getFeaturedHeadingText(count) {
  if (count <= 0) return 'Топ главных проектов (Витрина пуста)';
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return 'Топ-' + count + ' главный проект (Самый быстрый болид)';
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
    return 'Топ-' + count + ' главных проекта (Самые быстрые болиды)';
  }
  return 'Топ-' + count + ' главных проектов (Самые быстрые болиды)';
}

function getFeaturedSubtitleText(count) {
  return 'Именно эти ' + count + ' болидов отображаются первыми в витрине на главной странице сайта до кнопки «Показать все проекты». Вы можете перетаскивать их мышкой или свайпом, зажать карточку для перемещения, поменять местами стрелками, убрать галочкой или перенести снизу новый болид.';
}

// Table row dragging
function handleCarRowDragStart(e, carId) {
  if (e.target.closest('button, select, input, label, a')) {
    e.preventDefault();
    return;
  }
  draggingCarRowId = carId;
  window._draggingCarRowId = carId;
  try {
    e.dataTransfer.setData('text/plain', 'car_row:' + carId);
    e.dataTransfer.effectAllowed = 'copyMove';
  } catch (err) {}
  
  const tr = e.currentTarget;
  if (tr) tr.classList.add('is-row-dragging');
}

function handleCarRowDragEnd(e) {
  draggingCarRowId = null;
  window._draggingCarRowId = null;
  document.querySelectorAll('tr.is-row-dragging').forEach(tr => tr.classList.remove('is-row-dragging'));
  document.querySelectorAll('.is-drop-active, .is-drop-target, .is-drop-above, .is-drop-below').forEach(el => {
    el.classList.remove('is-drop-active', 'is-drop-target', 'is-drop-above', 'is-drop-below');
  });
}

function handleCarRowDragOver(e, targetCarId) {
  const sourceId = draggingCarRowId || window._draggingCarRowId;
  if (!sourceId || sourceId === targetCarId) return;
  e.preventDefault();
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
  const tr = e.currentTarget;
  if (tr) {
    const rect = tr.getBoundingClientRect();
    const relY = e.clientY - rect.top;
    if (relY < rect.height / 2) {
      tr.classList.add('is-drop-above');
      tr.classList.remove('is-drop-below');
    } else {
      tr.classList.add('is-drop-below');
      tr.classList.remove('is-drop-above');
    }
  }
}

function handleCarRowDragLeave(e) {
  const tr = e.currentTarget;
  if (tr) {
    tr.classList.remove('is-drop-above', 'is-drop-below');
  }
}

function handleCarRowDrop(e, targetCarId) {
  e.preventDefault();
  e.stopPropagation();
  const tr = e.currentTarget;
  let placeAfter = false;
  if (tr) {
    placeAfter = tr.classList.contains('is-drop-below');
    tr.classList.remove('is-drop-above', 'is-drop-below');
  }

  const sourceId = draggingCarRowId || window._draggingCarRowId;
  if (!sourceId || sourceId === targetCarId) return;

  reorderCarsInList(sourceId, targetCarId, placeAfter);
}

async function reorderCarsInList(sourceId, targetCarId, placeAfter = false) {
  const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);
  const prevProjects = JSON.parse(JSON.stringify(projects));
  const nextProjects = JSON.parse(JSON.stringify(projects));
  const sourceIdx = nextProjects.findIndex(p => p.id === sourceId);
  if (sourceIdx === -1) return false;

  const [draggedCar] = nextProjects.splice(sourceIdx, 1);
  let targetIdx = nextProjects.findIndex(p => p.id === targetCarId);
  if (targetIdx === -1) {
    nextProjects.push(draggedCar);
  } else {
    if (placeAfter) targetIdx++;
    nextProjects.splice(targetIdx, 0, draggedCar);
  }

  // Update sort_order
  nextProjects.forEach((p, idx) => {
    p.sort_order = idx + 1;
  });

  saveDB(ADMIN_STORAGE_KEY, nextProjects);
  try {
    localStorage.setItem('gtt_projects_v2', JSON.stringify(nextProjects));
  } catch (e) {}

  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'projects_updated', projects: nextProjects });
    } catch (e) {}
  }

  lastUpdatedCarId = sourceId;
  renderCarsTable();

  const sourceName = draggedCar.nameRu || (draggedCar.name && (draggedCar.name.ru || draggedCar.name.en)) || draggedCar.id;
  const targetProject = nextProjects.find(p => p.id === targetCarId);
  const targetName = targetProject ? (targetProject.nameRu || (targetProject.name && (targetProject.name.ru || targetProject.name.en)) || targetProject.id) : '';

  const carIds = nextProjects.map(p => p.id);
  try {
    await apiFetch('/api/cars/reorder', {
      method: 'POST',
      body: JSON.stringify({ car_ids: carIds })
    });
    showToast('Порядок изменен', `«${sourceName}» перемещен ${placeAfter ? 'после' : 'перед'} «${targetName}»`, 'success');
    return true;
  } catch (err) {
    if (isNetworkOrOfflineError(err)) {
      showToast('Порядок изменен', `«${sourceName}» перемещен ${placeAfter ? 'после' : 'перед'} «${targetName}»`, 'success');
      return true;
    }

    // Rollback failed server reorder so UI matches SQLite truth
    saveDB(ADMIN_STORAGE_KEY, prevProjects);
    try {
      localStorage.setItem('gtt_projects_v2', JSON.stringify(prevProjects));
    } catch (e) {}
    if (window.BroadcastChannel) {
      try {
        new BroadcastChannel('gtt_channel').postMessage({ type: 'projects_updated', projects: prevProjects });
      } catch (e) {}
    }
    lastUpdatedCarId = null;
    renderCarsTable();

    if (err && err.status === 401) {
      showToast('Сессия истекла', 'Войдите заново в админку, чтобы сохранить порядок в базе', 'error');
    } else {
      showToast('Ошибка изменения порядка', err.message || 'Не удалось сохранить порядок на сервере', 'error');
    }
    return false;
  }
}

function moveCarRowByOffset(carId, offset) {
  const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);
  const currIdx = projects.findIndex(p => p.id === carId);
  if (currIdx === -1) return Promise.resolve(false);

  const newIdx = currIdx + offset;
  if (newIdx < 0 || newIdx >= projects.length) return Promise.resolve(false);

  const targetCar = projects[newIdx];
  const placeAfter = (offset > 0);
  return reorderCarsInList(carId, targetCar.id, placeAfter);
}

function handleSlotsAreaDragOver(e) {
  e.preventDefault();
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
  const target = e.currentTarget;
  if (target) target.classList.add('is-drop-active');
}

function handleSlotsAreaDragLeave(e) {
  const target = e.currentTarget;
  if (target) target.classList.remove('is-drop-active');
}

function handleDropIntoNewSlot(e) {
  e.preventDefault();
  e.stopPropagation();
  const target = e.currentTarget;
  if (target) target.classList.remove('is-drop-active');

  let carId = draggingCarRowId || window._draggingCarRowId;
  if (!carId) {
    try {
      const raw = e.dataTransfer.getData('text/plain');
      if (raw && raw.startsWith('car_row:')) {
        carId = raw.replace('car_row:', '');
      } else if (raw && !isNaN(parseInt(raw, 10))) {
        const fromSlot = parseInt(raw, 10);
        const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);
        const featured = getFeaturedCarsList(projects);
        if (fromSlot >= 0 && fromSlot < featured.length) {
          moveFeaturedSlot(fromSlot, featured.length - 1);
        }
        return;
      }
    } catch (err) {}
  }

  if (carId) {
    toggleCarFeatured(carId, true);
  }
}

// Slot card dragging
function handleFeaturedDragStart(e, slotIdx) {
  if (e.target.closest('button, select, input, label, a, .btn-slot-edit, .btn-slot-arrow, .btn-slot-remove')) {
    e.preventDefault();
    return;
  }
  featuredDragFromSlot = slotIdx;
  e.dataTransfer.effectAllowed = 'move';
  try {
    e.dataTransfer.setData('text/plain', String(slotIdx));
  } catch (err) {}
  
  const card = e.currentTarget;
  if (card) {
    card.classList.add('is-dragging');
  }
}

function handleFeaturedDragOver(e, slotIdx) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  const card = e.currentTarget;
  if (card) {
    if (draggingCarRowId || (featuredDragFromSlot !== null && featuredDragFromSlot !== slotIdx)) {
      card.classList.add('is-drop-target');
    }
  }
}

function handleFeaturedDragLeave(e, slotIdx) {
  const card = e.currentTarget;
  if (card) {
    card.classList.remove('is-drop-target');
  }
}

function handleFeaturedDrop(e, targetSlotIdx) {
  e.preventDefault();
  e.stopPropagation();
  const card = e.currentTarget;
  if (card) {
    card.classList.remove('is-drop-target', 'is-drop-active');
  }

  let carRowId = draggingCarRowId || window._draggingCarRowId;
  let rawData = '';
  try {
    rawData = e.dataTransfer.getData('text/plain') || '';
  } catch (err) {}

  if (rawData.startsWith('car_row:')) {
    carRowId = rawData.replace('car_row:', '');
  }

  if (carRowId) {
    insertCarIntoFeaturedSlot(carRowId, targetSlotIdx);
    return;
  }

  let fromSlot = featuredDragFromSlot;
  if (fromSlot === null && rawData !== '') {
    const parsed = parseInt(rawData, 10);
    if (!isNaN(parsed)) fromSlot = parsed;
  }

  if (fromSlot !== null && !isNaN(fromSlot) && fromSlot !== targetSlotIdx) {
    moveFeaturedSlot(fromSlot, targetSlotIdx);
  }
  featuredDragFromSlot = null;
}

function handleFeaturedDragEnd(e) {
  document.querySelectorAll('.featured-slot-card').forEach(el => {
    el.classList.remove('is-dragging', 'is-drop-target', 'is-holding');
  });
  featuredDragFromSlot = null;
  draggingCarRowId = null;
  window._draggingCarRowId = null;
}

// Unified Pointer & Touch & Long-press engine
function initFeaturedPointerEvents() {
  const grid = document.getElementById('featuredSlotsGrid');
  if (!grid || grid._pointerEventsBound) return;
  grid._pointerEventsBound = true;

  grid.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, select, input, label, a, .btn-slot-edit, .btn-slot-arrow, .btn-slot-remove')) return;
    const card = e.target.closest('.featured-slot-card');
    if (!card) return;

    const fromSlot = parseInt(card.dataset.slot, 10);
    if (isNaN(fromSlot)) return;

    const pointerType = e.pointerType || 'mouse';
    const fromHandle = Boolean(e.target.closest('.featured-slot-drag-handle'));
    const holdDelayMs = pointerType === 'touch' && !fromHandle ? 260 : 180;

    featuredPointerState = {
      card,
      fromSlot,
      startX: e.clientX,
      startY: e.clientY,
      pointerId: e.pointerId,
      pointerType,
      fromHandle,
      isDragging: false,
      isHolding: false,
      avatar: null,
      timer: setTimeout(() => {
        if (featuredPointerState && !featuredPointerState.isDragging) {
          featuredPointerState.isHolding = true;
          card.classList.add('is-holding');
          if (navigator.vibrate) {
            try { navigator.vibrate(30); } catch (err) {}
          }
        }
      }, holdDelayMs)
    };
  });

  window.addEventListener('pointermove', (e) => {
    if (!featuredPointerState) return;
    const state = featuredPointerState;
    if (e.pointerId !== state.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    const dist = Math.hypot(dx, dy);

    if (!state.isDragging) {
      // If user moves their finger before hold threshold on mobile card body, yield immediately to native vertical scroll
      if (state.pointerType === 'touch' && !state.fromHandle && !state.isHolding && dist > 6) {
        if (state.timer) clearTimeout(state.timer);
        state.card.classList.remove('is-holding');
        featuredPointerState = null;
        return;
      }

      const canStartMouseOrHandleDrag = (state.pointerType !== 'touch' || state.fromHandle) && dist > 7;
      if (canStartMouseOrHandleDrag || state.isHolding) {
        if (state.timer) clearTimeout(state.timer);
        state.isDragging = true;
        state.card.classList.remove('is-holding');
        state.card.classList.add('is-dragging');

        const rect = state.card.getBoundingClientRect();
        const avatar = state.card.cloneNode(true);
        avatar.className = 'featured-slot-card featured-slot-drag-avatar';
        avatar.style.width = rect.width + 'px';
        avatar.style.height = rect.height + 'px';
        avatar.style.left = e.clientX + 'px';
        avatar.style.top = e.clientY + 'px';
        avatar.querySelectorAll('button, select, input').forEach(el => el.style.pointerEvents = 'none');
        document.body.appendChild(avatar);
        state.avatar = avatar;
      }
    }

    if (state.isDragging && state.avatar) {
      if (e.cancelable) e.preventDefault();
      state.avatar.style.left = e.clientX + 'px';
      state.avatar.style.top = e.clientY + 'px';

      const elem = document.elementFromPoint(e.clientX, e.clientY);
      const targetCard = elem ? elem.closest('.featured-slot-card:not(.featured-slot-drag-avatar)') : null;

      document.querySelectorAll('.featured-slot-card:not(.featured-slot-drag-avatar)').forEach(el => {
        if (el !== targetCard) el.classList.remove('is-drop-target');
      });

      if (targetCard && targetCard !== state.card) {
        targetCard.classList.add('is-drop-target');
      }
    }
  }, { passive: false });

  const endPointerDrag = (e) => {
    if (!featuredPointerState) return;
    const state = featuredPointerState;
    if (e.pointerId && state.pointerId !== e.pointerId) return;

    if (state.timer) clearTimeout(state.timer);

    if (state.avatar) {
      state.avatar.remove();
      state.avatar = null;
    }

    state.card.classList.remove('is-dragging', 'is-holding');

    if (state.isDragging) {
      const elem = document.elementFromPoint(e.clientX, e.clientY);
      const targetCard = elem ? elem.closest('.featured-slot-card:not(.featured-slot-drag-avatar)') : null;
      let targetSlot = null;
      if (targetCard && targetCard !== state.card) {
        targetSlot = parseInt(targetCard.dataset.slot, 10);
      } else {
        const highlighted = document.querySelector('.featured-slot-card.is-drop-target:not(.featured-slot-drag-avatar)');
        if (highlighted && highlighted !== state.card) {
          targetSlot = parseInt(highlighted.dataset.slot, 10);
        }
      }

      if (targetSlot !== null && !isNaN(targetSlot) && targetSlot !== state.fromSlot) {
        moveFeaturedSlot(state.fromSlot, targetSlot);
      }
    }

    document.querySelectorAll('.featured-slot-card').forEach(el => {
      el.classList.remove('is-drop-target', 'is-dragging', 'is-holding');
    });

    featuredPointerState = null;
  };

  window.addEventListener('pointerup', endPointerDrag);
  window.addEventListener('pointercancel', endPointerDrag);
}

let carPhotoPosAutoDefault = false;

function parseAdminCarObjectPositionY(configuredPos) {
  const raw = (configuredPos || '').trim().toLowerCase();
  if (!raw || raw === 'center center' || raw === 'center') return null;
  const match = raw.match(/(\d+(?:\.\d+)?)%/);
  if (match) {
    const parsed = Math.round(parseFloat(match[1]));
    if (!Number.isNaN(parsed)) return Math.max(0, Math.min(100, parsed));
  }
  if (raw.includes('top')) return 15;
  if (raw.includes('bottom')) return 80;
  return null;
}

function applyAdminCarFraming(imgEl, configuredPos, fallbackBoxRatio = 1.35) {
  if (!imgEl) return { effectiveY: 50, isPortrait: false };
  const posInput = configuredPos !== undefined ? configuredPos : (imgEl.dataset.objPos || '');
  const parsedY = parseAdminCarObjectPositionY(posInput);
  const srcLower = (imgEl.getAttribute('src') || imgEl.src || '').toLowerCase();
  const isSvgOrCutout =
    srcLower.includes('.svg') ||
    srcLower.includes('gtr_moses.png') ||
    (srcLower.includes('-min.png') && !imgEl.classList.contains('photo-fit'));

  const hasDim = Boolean(imgEl.naturalWidth && imgEl.naturalHeight);
  const isPortrait = hasDim ? (imgEl.naturalHeight > imgEl.naturalWidth * 1.12) : false;
  const effectiveY = parsedY !== null ? parsedY : (isPortrait ? 80 : 50);

  if (!srcLower.includes('.svg')) {
    imgEl.style.objectPosition = `center ${effectiveY}%`;
  }

  if (isSvgOrCutout || !hasDim) {
    imgEl.style.setProperty('--gtt-scale', '1');
    imgEl.style.setProperty('--gtt-ty', '0%');
    return { effectiveY, isPortrait };
  }

  const boxEl = imgEl.parentElement || imgEl;
  const rect = typeof boxEl.getBoundingClientRect === 'function' ? boxEl.getBoundingClientRect() : { width: 0, height: 0 };
  const boxRatio = (rect.width > 10 && rect.height > 10) ? (rect.width / rect.height) : fallbackBoxRatio;
  const natRatio = imgEl.naturalWidth / imgEl.naturalHeight;
  const coveredHeightRatio = natRatio < boxRatio ? (boxRatio / natRatio) : 1;

  const dev = Math.abs(effectiveY - 50) / 50;
  const targetHeightRatio = 1 + 0.56 * dev;
  if (dev > 0 && coveredHeightRatio < targetHeightRatio) {
    const extraScale = targetHeightRatio / coveredHeightRatio;
    const dirSign = effectiveY < 50 ? 1 : -1;
    const tyPct = dirSign * ((extraScale - 1) / 2) * 100;
    imgEl.style.setProperty('--gtt-scale', extraScale.toFixed(4));
    imgEl.style.setProperty('--gtt-ty', `${tyPct.toFixed(3)}%`);
  } else {
    imgEl.style.setProperty('--gtt-scale', '1');
    imgEl.style.setProperty('--gtt-ty', '0%');
  }
  return { effectiveY, isPortrait };
}

function refreshAdminGridFraming(selector, fallbackBoxRatio) {
  document.querySelectorAll(selector).forEach(imgEl => {
    if (imgEl.complete && imgEl.naturalWidth) {
      applyAdminCarFraming(imgEl, imgEl.dataset.objPos || '', fallbackBoxRatio);
    }
  });
}

function inspectLoadedCarPreview(imgEl) {
  if (!imgEl || !imgEl.naturalWidth || !imgEl.naturalHeight || typeof document === 'undefined') {
    return { hasBorders: false, isPortrait: false, isTooWide: false };
  }
  const srcLower = (imgEl.getAttribute('src') || imgEl.src || '').toLowerCase();
  const isPortrait = imgEl.naturalHeight > imgEl.naturalWidth * 1.12;
  const isTooWide = imgEl.naturalWidth > imgEl.naturalHeight * 2.15;
  if (srcLower.includes('.svg') || srcLower.includes('gtr_moses.png') || srcLower.includes('-min.png')) {
    return { hasBorders: false, isPortrait, isTooWide };
  }
  try {
    const sampleW = Math.min(480, imgEl.naturalWidth);
    const scale = sampleW / imgEl.naturalWidth;
    const sampleH = Math.max(40, Math.round(imgEl.naturalHeight * scale));
    const canvas = document.createElement('canvas');
    canvas.width = sampleW;
    canvas.height = sampleH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return { hasBorders: false, isPortrait, isTooWide };
    ctx.drawImage(imgEl, 0, 0, sampleW, sampleH);
    const imageData = ctx.getImageData(0, 0, sampleW, sampleH);
    const check = detectSolidBordersFromImageData(imageData);
    return { hasBorders: check.hasBorders, insets: check.insets, kind: check.kind, isPortrait, isTooWide };
  } catch (e) {
    return { hasBorders: false, isPortrait, isTooWide };
  }
}

function syncCarPreviewFraming() {
  const previewImg = document.getElementById('carImgPreview');
  if (!previewImg || !previewImg.naturalWidth || !previewImg.naturalHeight) return;

  const isPortrait = previewImg.naturalHeight > previewImg.naturalWidth * 1.12;
  if (carPhotoPosAutoDefault) {
    carPhotoPosAutoDefault = false;
    if (isPortrait) {
      handleCarPhotoPositionChange(80, false);
      return;
    }
  }

  const curPos = document.getElementById('editObjectPosition')?.value || 'center 50%';
  const framed = applyAdminCarFraming(previewImg, curPos, 4 / 3);
  const infoEl = document.getElementById('carImgMetaInfo');
  if (infoEl && !infoEl.textContent.includes('Нажмите кнопку «Папка»')) {
    const basePart = infoEl.dataset.baseInfo ? infoEl.dataset.baseInfo + ' • ' : '';
    const diag = inspectLoadedCarPreview(previewImg);
    if (diag.hasBorders) {
      infoEl.innerHTML = `${escapeHTML(basePart)}${previewImg.naturalWidth}×${previewImg.naturalHeight} • Позиция: ${framed.effectiveY}% • <span style="color:#f59e0b;font-weight:700;">⚠️ По краям рамки — нажмите «✂️ Убрать рамки»</span>`;
    } else if (diag.isPortrait) {
      infoEl.textContent = `${basePart}${previewImg.naturalWidth}×${previewImg.naturalHeight} • Вертикальное фото • Позиция: ${framed.effectiveY}%`;
    } else {
      infoEl.textContent = `${basePart}${previewImg.naturalWidth}×${previewImg.naturalHeight} • Позиция: ${framed.effectiveY}%`;
    }
  }
}

function renderFeaturedSlots() {
  const container = document.getElementById('featuredSlotsGrid');
  if (!container) return;

  const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);
  const featuredCars = getFeaturedCarsList(projects);
  const esc = (s) => (s ? String(s).replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;') : '');

  const headingEl = document.getElementById('featuredSlotsHeading');
  const descEl = document.getElementById('featuredSlotsDesc');
  if (headingEl) {
    headingEl.textContent = getFeaturedHeadingText(featuredCars.length);
  }
  if (descEl) {
    descEl.textContent = getFeaturedSubtitleText(featuredCars.length);
  }

  let html = '';
  for (let i = 0; i < featuredCars.length; i++) {
    const car = featuredCars[i];
    const rawName = car.nameRu || car.name_ru || (car.name && (car.name.ru || car.name.en)) || car.id;
    const name = esc(rawName);
    const hp = esc(car.hp || '—');
    const quarter = esc(car.quarterMile || car.quarter_mile || '—');
    const img = esc(withLocalAssetVersion(convertGoogleDriveUrl(car.img) || 'assets/cars/bmw_m5_rdrc_race.jpg'));
    const objPos = escapeHTML(car.object_position || car.objectPosition || 'center 50%');
    const hasVideo = !!(car.videoSrc || car.video_src);
    const carId = esc(car.id);
    const carIdAttr = escapeJS(car.id);

    const options = projects.map(p => {
      const pName = p.nameRu || p.name_ru || (p.name && (p.name.ru || p.name.en)) || p.id;
      const pHp = p.hp || '';
      const isSel = p.id === car.id ? 'selected' : '';
      return `<option value="${p.id}" ${isSel}>${esc(pName)} (${esc(pHp)})</option>`;
    }).join('');

    html += `
      <div class="featured-slot-card" data-slot="${i}" draggable="true"
           ondragstart="handleFeaturedDragStart(event, ${i})"
           ondragover="handleFeaturedDragOver(event, ${i})"
           ondragleave="handleFeaturedDragLeave(event, ${i})"
           ondrop="handleFeaturedDrop(event, ${i})"
           ondragend="handleFeaturedDragEnd(event)">
        <div class="featured-slot-topbar">
          <div class="featured-slot-rank">
            <span class="featured-slot-drag-handle" title="Зажмите карточку или перетащите мышкой / свайпом, чтобы поменять слоты местами" data-drag-handle="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="8" cy="6" r="2.2"></circle><circle cx="16" cy="6" r="2.2"></circle>
                <circle cx="8" cy="12" r="2.2"></circle><circle cx="16" cy="12" r="2.2"></circle>
                <circle cx="8" cy="18" r="2.2"></circle><circle cx="16" cy="18" r="2.2"></circle>
              </svg>
            </span>
            <span>⚡ СЛОТ #${i + 1}</span>
          </div>
          <div class="slot-topbar-controls">
            <label class="slot-featured-check" title="Снять с витрины топа">
              <input type="checkbox" checked onchange="toggleCarFeatured('${carIdAttr}', false)">
              <span>В ТОПЕ</span>
            </label>
            <button type="button" class="btn-slot-remove" onclick="toggleCarFeatured('${carIdAttr}', false)" title="Убрать из топа">✕</button>
            <div class="featured-slot-arrows">
              <button type="button" class="btn-slot-arrow" onclick="moveFeaturedSlot(${i}, ${i - 1})" ${i === 0 ? 'disabled' : ''} title="Сдвинуть влево">←</button>
              <button type="button" class="btn-slot-arrow" onclick="moveFeaturedSlot(${i}, ${i + 1})" ${i === featuredCars.length - 1 ? 'disabled' : ''} title="Сдвинуть вправо">→</button>
            </div>
          </div>
        </div>

        <div class="featured-slot-img-wrap">
          <img src="${img}" alt="${name}" class="featured-slot-img" loading="lazy" decoding="async" style="object-position: ${objPos};" data-obj-pos="${objPos}" onload="applyAdminCarFraming(this, this.dataset.objPos, 1.6)" onerror="this.onerror=null; this.src='assets/cars/gtt_classified_car.svg';">
          <div class="featured-slot-video-tag ${hasVideo ? 'active' : ''}">
            ${hasVideo ? '● Видео активно' : '○ Без видео'}
          </div>
        </div>

        <div class="featured-slot-name" title="${name}">${name}</div>

        <div class="featured-slot-metrics">
          <span class="featured-slot-metric-hp">${hp}</span>
          <span class="featured-slot-metric-time">${quarter}</span>
        </div>

        <div style="display:flex; flex-direction:column; gap:5px;">
          <label style="font-size:10px; color:var(--text-muted); font-family:var(--font-mono); text-transform:uppercase; letter-spacing:0.4px;">Выбрать болид из базы:</label>
          <select class="featured-slot-select" onchange="handleFeaturedSlotSelectChange(${i}, this.value)">
            ${options}
          </select>
        </div>

        <div class="featured-slot-actions">
          <button type="button" class="btn-slot-edit" onclick="openCarEditModal('${carIdAttr}', ${i})" title="Редактировать параметры болида">
            ✏️ Редактировать
          </button>
          <button type="button" class="btn-slot-edit" onclick="openCarEditModal(null, ${i})" title="Загрузить новый болид через проводник">
            📁 Папка
          </button>
        </div>
      </div>
    `;
  }

  // Append Dropzone for adding new slots
  html += `
    <div class="featured-slot-add-dropzone" id="featuredAddDropzone"
         ondragover="handleSlotsAreaDragOver(event)"
         ondragleave="handleSlotsAreaDragLeave(event)"
         ondrop="handleDropIntoNewSlot(event)">
      <div class="add-dropzone-icon">＋</div>
      <div class="add-dropzone-title">Добавить в Топ-${featuredCars.length + 1}</div>
      <div class="add-dropzone-hint">
        Перетащите плашку болида из таблицы снизу сюда или отметьте галочкой «В топе»
      </div>
    </div>
  `;

  container.innerHTML = html;
  initFeaturedPointerEvents();
  refreshAdminGridFraming('#featuredSlotsGrid .featured-slot-img', 1.6);
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => refreshAdminGridFraming('#featuredSlotsGrid .featured-slot-img', 1.6));
  }
}

function handleFeaturedSlotSelectChange(slotIdx, newCarId) {
  if (!newCarId) return;
  const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);
  const featured = getFeaturedCarsList(projects);

  if (slotIdx >= featured.length) return;
  const currentCar = featured[slotIdx];
  if (currentCar.id === newCarId) return;

  const targetCar = projects.find(c => c.id === newCarId);
  if (!targetCar) return;

  const oldIdxInFeatured = featured.findIndex(c => c.id === newCarId);
  if (oldIdxInFeatured !== -1) {
    featured[slotIdx] = targetCar;
    featured[oldIdxInFeatured] = currentCar;
  } else {
    currentCar.is_featured = 0;
    currentCar.isFeatured = false;
    targetCar.is_featured = 1;
    targetCar.isFeatured = true;
    featured[slotIdx] = targetCar;
  }

  const nonFeatured = projects.filter(c => !featured.some(f => f.id === c.id));
  const newProjects = [...featured, ...nonFeatured];

  saveDB(ADMIN_STORAGE_KEY, newProjects);
  localStorage.setItem('gtt_projects_v2', JSON.stringify(newProjects));

  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'projects_updated', projects: newProjects });
    } catch (e) {}
  }

  renderCarsTable();

  const name = targetCar.nameRu || targetCar.name_ru || targetCar.id;
  showToast('Слот обновлен', `В Слот #${slotIdx + 1} назначен болид «${name}»`, 'success');

  recordAuditEvent({
    section: 'Флагманы ТОП',
    action: `Назначен слот #${slotIdx + 1}`,
    item: name,
    details: `Заменен на позиции #${slotIdx + 1}`
  });

  syncFeaturedOrderToBackend(newProjects);
}

function moveFeaturedSlot(fromIdx, toIdx) {
  const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);
  const featured = getFeaturedCarsList(projects);
  const count = featured.length;

  if (fromIdx < 0 || toIdx < 0 || fromIdx >= count || toIdx >= count || fromIdx === toIdx) return;

  const movedCar = featured[fromIdx];
  featured.splice(fromIdx, 1);
  featured.splice(toIdx, 0, movedCar);

  const nonFeatured = projects.filter(c => !featured.some(f => f.id === c.id));
  const newProjects = [...featured, ...nonFeatured];

  saveDB(ADMIN_STORAGE_KEY, newProjects);
  localStorage.setItem('gtt_projects_v2', JSON.stringify(newProjects));

  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'projects_updated', projects: newProjects });
    } catch (e) {}
  }

  renderCarsTable();

  const name = movedCar.nameRu || movedCar.name_ru || movedCar.id;
  showToast('Слоты изменены', `«${name}» перемещен в Слот #${toIdx + 1}`, 'info');

  recordAuditEvent({
    section: 'Флагманы ТОП',
    action: 'Смена позиций',
    item: `Слот #${fromIdx + 1} ⇄ Слот #${toIdx + 1}`,
    details: `Перемещение «${name}»`
  });

  syncFeaturedOrderToBackend(newProjects);
}

function toggleCarFeatured(carId, makeFeatured) {
  const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);
  const car = projects.find(c => c.id === carId);
  if (!car) return;

  const currentFeatured = getFeaturedCarsList(projects);
  const isCurrentlyFeatured = currentFeatured.some(c => c.id === carId);

  if (isCurrentlyFeatured === Boolean(makeFeatured)) return;

  if (makeFeatured) {
    car.is_featured = 1;
    car.isFeatured = true;
    const featured = projects.filter(c => (c.is_featured === 1 || c.is_featured === true || c.is_featured === '1' || c.isFeatured === true) && c.id !== carId);
    featured.push(car);
    const nonFeatured = projects.filter(c => c.id !== carId && !featured.some(f => f.id === c.id));
    const newProjects = [...featured, ...nonFeatured];

    saveDB(ADMIN_STORAGE_KEY, newProjects);
    localStorage.setItem('gtt_projects_v2', JSON.stringify(newProjects));

    if (window.BroadcastChannel) {
      try {
        new BroadcastChannel('gtt_channel').postMessage({ type: 'projects_updated', projects: newProjects });
      } catch (e) {}
    }

    renderCarsTable();
    const name = car.nameRu || car.name_ru || car.id;
    showToast('Добавлен в Топ', `«${name}» добавлен в Слот #${featured.length} (Всего в топе: ${featured.length})`, 'success');

    recordAuditEvent({
      section: 'Флагманы ТОП',
      action: 'Добавлен болид',
      item: name,
      details: `Слот #${featured.length}`
    });

    syncFeaturedOrderToBackend(newProjects);
  } else {
    if (currentFeatured.length <= 1) {
      showToast('Внимание', 'В блоке Топ должен оставаться хотя бы один болид!', 'warning');
      renderCarsTable();
      return;
    }

    car.is_featured = 0;
    car.isFeatured = false;
    const featured = currentFeatured.filter(c => c.id !== carId);
    const nonFeatured = projects.filter(c => !featured.some(f => f.id === c.id));
    const newProjects = [...featured, ...nonFeatured];

    saveDB(ADMIN_STORAGE_KEY, newProjects);
    localStorage.setItem('gtt_projects_v2', JSON.stringify(newProjects));

    if (window.BroadcastChannel) {
      try {
        new BroadcastChannel('gtt_channel').postMessage({ type: 'projects_updated', projects: newProjects });
      } catch (e) {}
    }

    renderCarsTable();
    const name = car.nameRu || car.name_ru || car.id;
    showToast('Убран из Топа', `«${name}» убран из витрины топа (Осталось в топе: ${featured.length})`, 'info');

    recordAuditEvent({
      section: 'Флагманы ТОП',
      action: 'Убран болид',
      item: name,
      details: `Осталось в топе: ${featured.length}`
    });

    syncFeaturedOrderToBackend(newProjects);
  }
}

function insertCarIntoFeaturedSlot(carId, targetSlotIdx) {
  const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);
  const targetCar = projects.find(c => c.id === carId);
  if (!targetCar) return;

  targetCar.is_featured = 1;
  targetCar.isFeatured = true;

  let featured = projects.filter(c => (c.is_featured === 1 || c.is_featured === true || c.is_featured === '1' || c.isFeatured === true) && c.id !== carId);
  const nonFeatured = projects.filter(c => c.id !== carId && !featured.some(f => f.id === c.id));

  const insertIdx = Math.max(0, Math.min(targetSlotIdx, featured.length));
  featured.splice(insertIdx, 0, targetCar);

  const newProjects = [...featured, ...nonFeatured];
  saveDB(ADMIN_STORAGE_KEY, newProjects);
  localStorage.setItem('gtt_projects_v2', JSON.stringify(newProjects));

  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'projects_updated', projects: newProjects });
    } catch (e) {}
  }

  renderCarsTable();

  const name = targetCar.nameRu || targetCar.name_ru || targetCar.id;
  showToast('Болид добавлен в Топ', `«${name}» назначен в Слот #${insertIdx + 1} (Всего в топе: ${featured.length})`, 'success');

  recordAuditEvent({
    section: 'Флагманы ТОП',
    action: `Добавлен в Слот #${insertIdx + 1}`,
    item: name,
    details: `Всего в топе: ${featured.length}`
  });

  syncFeaturedOrderToBackend(newProjects);
}

async function syncFeaturedOrderToBackend(projects, throwOnHttpError = false) {
  const list = projects || getDB(ADMIN_STORAGE_KEY, defaultProjects);
  const featured = getFeaturedCarsList(list);
  const featuredIds = featured.map(c => c.id);

  try {
    await apiFetch('/api/cars/featured', {
      method: 'POST',
      body: JSON.stringify({ featured_ids: featuredIds })
    });
  } catch (err) {
    console.warn('[GTT API] syncFeaturedOrderToBackend note:', err);
    if (throwOnHttpError && !isNetworkOrOfflineError(err)) {
      throw err;
    }
  }
}

let lastUpdatedCarId = null;

function renderCarsTable() {
  const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);
  const tbody = document.getElementById('projectsTableBody');
  const totalCarsEl = document.getElementById('statTotalCars');
  if (totalCarsEl) totalCarsEl.textContent = projects.length;
  renderGarageStats();
  renderHeroTelemetry();
  renderFeaturedSlots();
  if (!tbody) return;

  const featured = getFeaturedCarsList(projects);
  const featuredSet = new Set(featured.map(c => c.id));

  tbody.innerHTML = projects.map((car, idx) => {
    const rawName = car.nameRu || car.name_ru || (car.name && (car.name.ru || car.name.en)) || car.id;
    const name = escapeHTML(rawName);
    const hp = escapeHTML((car.hp || '').trim() || '—');
    const quarter = escapeHTML((car.quarterMile || car.quarter_mile || '').trim() || '—');
    const img = escapeHTML(withLocalAssetVersion(convertGoogleDriveUrl(car.img) || 'assets/cars/bmw_m5_rdrc_race.jpg'));
    const objPos = escapeHTML(car.object_position || car.objectPosition || 'center 50%');
    const carId = escapeHTML(car.id);
    const carIdAttr = escapeJS(car.id);
    const hasVideo = !!(car.videoSrc || car.video_src);
    const isFeatured = featuredSet.has(car.id);
    const featuredIdx = isFeatured ? featured.findIndex(c => c.id === car.id) : -1;
    const rawBrand = car.brand || (car.type ? car.type.toUpperCase() : 'GTT');
    const brand = escapeHTML(rawBrand);
    const isJustUpdated = (car.id === lastUpdatedCarId);

    return `
    <tr class="${isFeatured ? 'tr-featured-slot' : ''} ${isJustUpdated ? 'tr-just-updated' : ''} tr-draggable"
        data-car-id="${carIdAttr}"
        draggable="true"
        ondragstart="handleCarRowDragStart(event, '${carIdAttr}')"
        ondragover="handleCarRowDragOver(event, '${carIdAttr}')"
        ondragleave="handleCarRowDragLeave(event)"
        ondrop="handleCarRowDrop(event, '${carIdAttr}')"
        ondragend="handleCarRowDragEnd(event)">
      <td style="text-align: center;">
        <label class="car-table-check-label ${isFeatured ? 'is-top' : ''}" title="${isFeatured ? 'Снять с витрины топа' : 'Добавить в витрину топа'}">
          <input type="checkbox" ${isFeatured ? 'checked' : ''} onchange="toggleCarFeatured('${carIdAttr}', this.checked)">
          <span>${isFeatured ? `ТОП #${featuredIdx + 1}` : 'В ТОП'}</span>
        </label>
      </td>
      <td>
        <div class="car-cell-flex">
          <span class="car-row-drag-handle" title="Зажмите и перетащите перед/после любого болида или в Топ" data-drag-handle="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="8" cy="6" r="2.2"></circle><circle cx="16" cy="6" r="2.2"></circle>
              <circle cx="8" cy="12" r="2.2"></circle><circle cx="16" cy="12" r="2.2"></circle>
              <circle cx="8" cy="18" r="2.2"></circle><circle cx="16" cy="18" r="2.2"></circle>
            </svg>
          </span>
          <div class="car-thumb-wrap ${isJustUpdated ? 'car-thumb-just-updated' : ''}">
            <img src="${img}" alt="${name}" class="car-thumb" loading="lazy" decoding="async" style="object-position: ${objPos};" data-obj-pos="${objPos}" onload="applyAdminCarFraming(this, this.dataset.objPos, 1.53)" onerror="this.onerror=null; this.src='assets/cars/gtt_classified_car.svg';">
          </div>
          <div>
            <div class="car-title-text">${name}</div>
            <div style="display:flex; gap:6px; align-items:center; margin-top:2px; flex-wrap: wrap;">
              <span class="tag-pill">${carId}</span>
              ${isFeatured ? `<span class="tag-pill" style="background:rgba(234, 91, 12, 0.2); border:1px solid var(--gtt-orange); color:#fff; font-weight:700;">⚡ ТОП #${featuredIdx + 1}</span>` : ''}
              ${isJustUpdated ? `<span class="tag-pill" style="background:rgba(34, 197, 94, 0.2); border:1px solid #22c55e; color:#4ade80; font-weight:700;">✓ ТОЛЬКО ЧТО ОБНОВЛЕН</span>` : ''}
            </div>
          </div>
        </div>
      </td>
      <td>
        <button type="button" class="tag-pill" onclick="toggleCarCategoryQuick('${carIdAttr}', event)" title="Нажмите, чтобы переключить: Гоночный RDRC <-> Гражданский тюнинг" style="cursor: pointer; border-radius: 4px; padding: 4px 8px; ${(car.category || 'race') === 'street' ? 'background:rgba(56, 189, 248, 0.18); border-color:rgba(56, 189, 248, 0.5); color:#38bdf8;' : 'background:rgba(234, 91, 12, 0.16); border-color:rgba(234, 91, 12, 0.45); color:var(--gtt-orange);'} font-weight:700; transition: all 0.2s ease;">
          ${(car.category || 'race') === 'street' ? '🏙️ Гражданский (Стрит)' : '🏁 Гоночный (RDRC)'} ⇄
        </button>
      </td>
      <td>
        ${(car.is_published !== 0 && car.is_published !== false && car.isPublished !== false) 
          ? '<span style="color: #4ade80; font-size: 11.5px; font-weight: 700; display: inline-flex; align-items: center; gap: 4px;">🟢 На сайте</span>' 
          : `<span style="color: #fbbf24; font-size: 11px; font-weight: 700; background: rgba(251, 191, 36, 0.12); border: 1px solid rgba(251, 191, 36, 0.35); padding: 2px 7px; border-radius: 4px; display: inline-flex; align-items: center; gap: 4px;">📝 Черновик (${car.completeness || 40}%)</span>`}
      </td>
      <td style="color: var(--gtt-orange); font-weight: 700;">${hp}</td>
      <td style="font-family: var(--font-mono);">${quarter}</td>
      <td>
        ${hasVideo ? '<span style="color: #22c55e; font-size: 11px;">● Подключено</span>' : '<span style="color: #64748b; font-size: 11px;">Нет</span>'}
      </td>
      <td>
        <div class="row-actions">
          <div class="row-order-btns">
            <button type="button" class="btn-slot-arrow" onclick="moveCarRowByOffset('${carIdAttr}', -1)" title="Поднять выше в списке" ${idx === 0 ? 'disabled style="opacity:0.25;cursor:not-allowed;"' : ''}>▲</button>
            <button type="button" class="btn-slot-arrow" onclick="moveCarRowByOffset('${carIdAttr}', 1)" title="Опустить ниже в списке" ${idx === projects.length - 1 ? 'disabled style="opacity:0.25;cursor:not-allowed;"' : ''}>▼</button>
          </div>
          <button class="table-btn" onclick="openCarEditModal('${carIdAttr}', ${isFeatured ? featuredIdx : 'null'})">Редактировать</button>
          <button class="table-btn delete" onclick="deleteCarProject('${carIdAttr}')">Удалить</button>
        </div>
      </td>
    </tr>
    `;
  }).join('');

  refreshAdminGridFraming('#projectsTableBody .car-thumb', 1.53);
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => refreshAdminGridFraming('#projectsTableBody .car-thumb', 1.53));
  }

  if (lastUpdatedCarId) {
    const updatedId = lastUpdatedCarId;
    setTimeout(() => {
      const targetRow = tbody.querySelector(`tr[data-car-id="${updatedId}"]`);
      if (targetRow) {
        targetRow.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 150);
  }
}

async function toggleCarCategoryQuick(carId, event) {
  if (event && event.stopPropagation) event.stopPropagation();
  const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);
  const car = projects.find(c => c.id === carId);
  if (!car) return;

  const oldCat = (car.category || 'race').toLowerCase();
  const newCat = (oldCat === 'street') ? 'race' : 'street';
  car.category = newCat;

  if (newCat === 'street') {
    if (!car.tag_ru || car.tag_ru === 'RDRC БОЛИД') car.tag_ru = 'ГРАЖДАНСКИЙ ТЮНИНГ';
    if (!car.tag_en || car.tag_en === 'RDRC CAR') car.tag_en = 'STREET DIVISION';
    if (!car.badge_ru || car.badge_ru === 'GTT Spec') car.badge_ru = 'City Spec GTT';
    if (!car.badge_en || car.badge_en === 'GTT Spec') car.badge_en = 'City Spec GTT';
  } else {
    if (!car.tag_ru || car.tag_ru === 'ГРАЖДАНСКИЙ ТЮНИНГ') car.tag_ru = 'RDRC БОЛИД';
    if (!car.tag_en || car.tag_en === 'STREET DIVISION') car.tag_en = 'RDRC CAR';
    if (!car.badge_ru || car.badge_ru === 'City Spec GTT') car.badge_ru = 'GTT Spec';
    if (!car.badge_en || car.badge_en === 'City Spec GTT') car.badge_en = 'GTT Spec';
  }

  saveDB(ADMIN_STORAGE_KEY, projects);
  try {
    localStorage.setItem('gtt_projects_v2', JSON.stringify(projects));
  } catch (e) {}

  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'projects_updated', projects });
    } catch (e) {}
  }
  renderCarsTable();

  const label = (newCat === 'street') ? '🏙️ Гражданский тюнинг' : '🏁 Гоночные болиды RDRC';
  const carTitle = car.name_ru || car.nameRu || car.id;

  try {
    await apiFetch(`/api/cars/${encodeURIComponent(carId)}`, {
      method: 'PUT',
      body: JSON.stringify({ ...car, category: newCat })
    });
    showToast('Категория изменена', `«${carTitle}» перенесен в: ${label}`, 'success', 3500);
    addAuditNotification('updated', `Смена категории [${car.id}]: ${oldCat} -> ${newCat}`);
  } catch (err) {
    showToast('Категория сохранена', `«${carTitle}» перенесен в: ${label}`, 'success', 3500);
  }
}
window.toggleCarCategoryQuick = toggleCarCategoryQuick;


// ==========================================================================
// UNIVERSAL FILE UPLOAD & CROSS-PLATFORM OS FILE PICKER ENGINE (MAC & WIN)
// ==========================================================================
function detectSolidBordersFromImageData(imageData) {
  const emptyResult = { hasBorders: false, insets: { left: 0, top: 0, right: 0, bottom: 0 }, kind: null };
  if (!imageData || !imageData.data || !imageData.width || !imageData.height) return emptyResult;
  const w = imageData.width;
  const h = imageData.height;
  const data = imageData.data;
  if (w < 40 || h < 40) return emptyResult;

  const classifyLine = (isRow, idx) => {
    const n = isRow ? w : h;
    let dark = 0;
    let white = 0;
    let trans = 0;
    for (let i = 0; i < n; i++) {
      const p = isRow ? ((idx * w + i) * 4) : ((i * w + idx) * 4);
      const a = data[p + 3];
      if (a < 245) {
        trans++;
        continue;
      }
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const mx = Math.max(r, g, b);
      const mn = Math.min(r, g, b);
      if (mx - mn <= 10) {
        if (mx <= 14) dark++;
        else if (mn >= 242) white++;
      }
    }
    if (trans / n > 0.15) return 'transparent';
    if (dark / n >= 0.985) return 'dark';
    if (white / n >= 0.985) return 'white';
    return null;
  };

  const scanSide = (isRow, start, step, maxLimit) => {
    const firstKind = classifyLine(isRow, start);
    if (firstKind !== 'dark' && firstKind !== 'white') return { count: 0, kind: null };
    let count = 0;
    let idx = start;
    while (count < maxLimit) {
      if (classifyLine(isRow, idx) === firstKind) {
        count++;
        idx += step;
      } else {
        break;
      }
    }
    return { count, kind: firstKind };
  };

  const minBarW = Math.max(6, Math.round(w * 0.015));
  const minBarH = Math.max(6, Math.round(h * 0.015));
  const maxCutW = Math.floor(w * 0.34);
  const maxCutH = Math.floor(h * 0.34);

  const leftScan = scanSide(false, 0, 1, maxCutW);
  const rightScan = scanSide(false, w - 1, -1, maxCutW);
  const topScan = scanSide(true, 0, 1, maxCutH);
  const bottomScan = scanSide(true, h - 1, -1, maxCutH);

  const left = leftScan.count >= minBarW ? leftScan.count : 0;
  const right = rightScan.count >= minBarW ? rightScan.count : 0;
  const top = topScan.count >= minBarH ? topScan.count : 0;
  const bottom = bottomScan.count >= minBarH ? bottomScan.count : 0;

  if (!left && !right && !top && !bottom) return emptyResult;

  const newW = w - left - right;
  const newH = h - top - bottom;
  if (newW < Math.max(80, Math.round(w * 0.45)) || newH < Math.max(80, Math.round(h * 0.45))) {
    return emptyResult;
  }

  const kind = (left ? leftScan.kind : null) || (right ? rightScan.kind : null) || (top ? topScan.kind : null) || (bottom ? bottomScan.kind : null);
  return { hasBorders: true, insets: { left, top, right, bottom }, kind };
}

function trimSolidImageBordersFromCanvas(sourceCanvas) {
  if (!sourceCanvas || !sourceCanvas.width || !sourceCanvas.height || typeof document === 'undefined') {
    return { canvas: sourceCanvas, trimmed: false, insets: { left: 0, top: 0, right: 0, bottom: 0 }, kind: null };
  }
  try {
    const ctx = sourceCanvas.getContext('2d');
    if (!ctx) return { canvas: sourceCanvas, trimmed: false, insets: { left: 0, top: 0, right: 0, bottom: 0 }, kind: null };
    const imageData = ctx.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height);
    const detected = detectSolidBordersFromImageData(imageData);
    if (!detected.hasBorders) {
      return { canvas: sourceCanvas, trimmed: false, insets: detected.insets, kind: null };
    }
    const { left, top, right, bottom } = detected.insets;
    const newW = sourceCanvas.width - left - right;
    const newH = sourceCanvas.height - top - bottom;
    const outCanvas = document.createElement('canvas');
    outCanvas.width = newW;
    outCanvas.height = newH;
    const outCtx = outCanvas.getContext('2d');
    outCtx.drawImage(sourceCanvas, left, top, newW, newH, 0, 0, newW, newH);
    return { canvas: outCanvas, trimmed: true, insets: detected.insets, kind: detected.kind };
  } catch (e) {
    return { canvas: sourceCanvas, trimmed: false, insets: { left: 0, top: 0, right: 0, bottom: 0 }, kind: null };
  }
}

function fitCanvasToMaxDimensions(sourceCanvas, maxWidth = 1280, maxHeight = 850) {
  let width = sourceCanvas.width;
  let height = sourceCanvas.height;
  if (width <= maxWidth && height <= maxHeight) return sourceCanvas;
  if (width / height > maxWidth / maxHeight) {
    height = Math.round((height * maxWidth) / width);
    width = maxWidth;
  } else {
    width = Math.round((width * maxHeight) / height);
    height = maxHeight;
  }
  const scaled = document.createElement('canvas');
  scaled.width = width;
  scaled.height = height;
  const ctx = scaled.getContext('2d');
  ctx.drawImage(sourceCanvas, 0, 0, width, height);
  return scaled;
}

function trimAndCompressImageClientSide(base64Data, maxWidth = 1280, maxHeight = 850, quality = 0.82) {
  return new Promise((resolve) => {
    if (typeof Image === 'undefined') return resolve({ dataUrl: base64Data, trimmed: false, insets: null, width: 0, height: 0 });
    const img = new Image();
    img.onload = () => {
      try {
        let workW = img.width;
        let workH = img.height;
        const maxWork = 2048;
        if (workW > maxWork || workH > maxWork) {
          if (workW >= workH) {
            workH = Math.round((workH * maxWork) / workW);
            workW = maxWork;
          } else {
            workW = Math.round((workW * maxWork) / workH);
            workH = maxWork;
          }
        }
        const workCanvas = document.createElement('canvas');
        workCanvas.width = workW;
        workCanvas.height = workH;
        const workCtx = workCanvas.getContext('2d');
        workCtx.drawImage(img, 0, 0, workW, workH);

        const trimResult = trimSolidImageBordersFromCanvas(workCanvas);
        const finalCanvas = fitCanvasToMaxDimensions(trimResult.canvas, maxWidth, maxHeight);
        resolve({
          dataUrl: finalCanvas.toDataURL('image/jpeg', quality),
          trimmed: trimResult.trimmed,
          insets: trimResult.insets,
          width: finalCanvas.width,
          height: finalCanvas.height
        });
      } catch (err) {
        resolve({ dataUrl: base64Data, trimmed: false, insets: null, width: img.width || 0, height: img.height || 0 });
      }
    };
    img.onerror = () => resolve({ dataUrl: base64Data, trimmed: false, insets: null, width: 0, height: 0 });
    img.src = base64Data;
  });
}

function compressImageClientSide(base64Data, maxWidth = 1280, maxHeight = 850, quality = 0.82) {
  return trimAndCompressImageClientSide(base64Data, maxWidth, maxHeight, quality).then(res => res.dataUrl);
}

const GTT_ASSET_VERSION = '20261110_v3';
function withLocalAssetVersion(url) {
  if (!url || typeof url !== 'string') return url || '';
  const trimmed = url.trim();
  if (
    !trimmed ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('//') ||
    trimmed.includes('?') ||
    trimmed.includes('#')
  ) {
    return trimmed;
  }
  if (trimmed.startsWith('assets/') || trimmed.startsWith('/assets/')) {
    return `${trimmed}?v=${GTT_ASSET_VERSION}`;
  }
  return trimmed;
}

function convertGoogleDriveUrl(url) {
  if (!url || typeof url !== 'string') return url || '';
  const trimmed = url.trim();
  const matchFile = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (matchFile && matchFile[1]) {
    return `https://lh3.googleusercontent.com/d/${matchFile[1]}`;
  }
  const matchId = trimmed.match(/drive\.google\.com\/(?:open|uc)\?[^#]*id=([a-zA-Z0-9_-]+)/);
  if (matchId && matchId[1]) {
    return `https://lh3.googleusercontent.com/d/${matchId[1]}`;
  }
  return trimmed;
}

async function handleGenericUpload(file, { inputId, previewWrapId, previewImgId, previewNameId, previewInfoId, folder, isVideo, successMsg }) {
  if (!file) return;

  if (isVideo) {
    const validVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(file.name);
    if (!validVideo) {
      showToast('Неверный формат', 'Пожалуйста, выберите видеофайл (MP4, WebM, MOV)', 'warning');
      return;
    }
    const fileNameLower = (file.name || '').toLowerCase();
    const unsupportedExts = /\.(psd|ai|eps|pdf|tiff|tif|raw|cr2|nef|dng)$/i;
    if (unsupportedExts.test(fileNameLower)) {
      const extMatch = fileNameLower.match(/\.([a-z0-9]+)$/);
      const ext = extMatch ? extMatch[1].toUpperCase() : 'файла';
      showToast(
        `Формат ${ext} не поддерживается`,
        `Браузеры не умеют отображать файлы ${ext}. Пожалуйста, сохраните/экспортируйте фото как JPG, PNG или WebP.`,
        'warning',
        7000
      );
      return;
    }
    const isKnownWebImg = /\.(jpg|jpeg|png|webp|avif|gif|svg)$/i.test(fileNameLower);
    const isImageMime = file.type && file.type.startsWith('image/') && !file.type.includes('photoshop') && !file.type.includes('psd');
    if (!isKnownWebImg && !isImageMime) {
      showToast('Неверный формат', 'Пожалуйста, выберите изображение (JPG, PNG, WebP или AVIF)', 'warning');
      return;
    }
  }

  const reader = new FileReader();
  reader.onload = async (event) => {
    let base64Data = event.target.result;
    let wasAutoTrimmed = false;

    if (!isVideo) {
      try {
        const maxW = (folder === 'gallery') ? 1000 : 1280;
        const maxH = (folder === 'gallery') ? 700 : 850;
        const q = (folder === 'gallery') ? 0.75 : 0.80;
        const processed = await trimAndCompressImageClientSide(base64Data, maxW, maxH, q);
        base64Data = processed.dataUrl;
        wasAutoTrimmed = Boolean(processed.trimmed);
      } catch (cErr) {}
    }

    const compressedKb = Math.round(base64Data.length * 0.75 / 1024);

    if (!isVideo && previewWrapId) {
      const wrap = document.getElementById(previewWrapId);
      const img = document.getElementById(previewImgId);
      const nameEl = document.getElementById(previewNameId);
      const infoEl = document.getElementById(previewInfoId);
      if (previewImgId === 'carImgPreview') {
        carPhotoPosAutoDefault = false;
      }
      if (wrap) wrap.style.display = 'block';
      if (img) img.src = base64Data;
      if (nameEl) nameEl.textContent = file.name;
      if (infoEl) {
        infoEl.dataset.baseInfo = `${compressedKb} КБ${wasAutoTrimmed ? ' • ✂️ рамки обрезаны' : ''}`;
        infoEl.innerHTML = `<span style="color: #4ade80; font-weight: 700;">✓ ФОТО ЗАГРУЖЕНО</span> • ${compressedKb} КБ${wasAutoTrimmed ? ' • ✂️ рамки автоматически обрезаны' : ' • Готово к сохранению'}`;
      }
    }

    const input = document.getElementById(inputId);
    const safeName = file.name.replace(/[^a-zA-Z0-9_\-\.]/g, '_');
    const targetFolder = folder || (isVideo ? 'videos' : 'cars');
    const fallbackPath = `assets/${targetFolder}/${safeName}`;

    // For photos, immediately set compressed base64Data so static hosting (GitHub Pages) works 100% reliably
    if (!isVideo && input) {
      input.value = base64Data;
    } else if (isVideo && input) {
      input.value = fallbackPath;
    }

    const activeObjPos = (previewImgId === 'carImgPreview')
      ? (document.getElementById('editObjectPosition')?.value || 'center 50%')
      : 'center 50%';
    showToast(
      isVideo ? 'Видео выбрано' : (wasAutoTrimmed ? 'Фото загружено и очищено' : 'Фото загружено'),
      wasAutoTrimmed
        ? `Файл «${file.name}» очищен от рамок по краям и готов к сохранению`
        : `Файл «${file.name}» готов к сохранению в проект`,
      'success',
      3500,
      !isVideo ? base64Data : null,
      'В ПРЕДПРОСМОТРЕ',
      activeObjPos
    );

    // Tracked multipart upload via API
    trackUploadPromise((async () => {
      try {
        const fd = new FormData();
        const blobResp = await fetch(base64Data);
        const uploadBlob = await blobResp.blob();
        fd.append('file', uploadBlob, file.name);
        fd.append('folder', targetFolder);
        const uploadResult = await apiFetch('/api/upload', {
          method: 'POST',
          body: fd,
          timeoutMs: 120000
        });
        if (uploadResult && uploadResult.url && input) {
          input.value = uploadResult.url;
        }
      } catch (e) {
        if (!isNetworkOrOfflineError(e)) {
          showToast('Ошибка загрузки на сервер', e.message || 'Файл не удалось загрузить на сервер', 'error', 5000);
        }
      }
    })());
  };

  reader.readAsDataURL(file);
}

// 1. Car Photo & Video Handlers
function triggerCarPhotoPicker() {
  const fileInput = document.getElementById('carPhotoFileInput');
  if (fileInput) {
    fileInput.value = '';
    fileInput.click();
  }
}

function handleCarPhotoSelected(e) {
  const file = e.target.files && e.target.files[0];
  if (file) {
    handleGenericUpload(file, {
      inputId: 'editImg',
      previewWrapId: 'carImgPreviewWrap',
      previewImgId: 'carImgPreview',
      previewNameId: 'carImgMetaName',
      previewInfoId: 'carImgMetaInfo',
      folder: 'cars',
      isVideo: false,
      successMsg: `Фото «${file.name}» готово к сохранению`
    });
  }
}

async function updateCarVideoPreviewUI(videoSrc, name = '', meta = '') {
  const wrap = document.getElementById('carVideoPreviewWrap');
  const videoEl = document.getElementById('carVideoPreview');
  const nameEl = document.getElementById('carVideoMetaName');
  const infoEl = document.getElementById('carVideoMetaInfo');

  if (!videoSrc) {
    if (wrap) wrap.style.display = 'none';
    if (videoEl) {
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.load();
    }
    return;
  }

  let resolvedSrc = videoSrc;
  if (typeof GTTMediaDB !== 'undefined') {
    resolvedSrc = await GTTMediaDB.resolveMediaUrl(videoSrc);
  }

  if (videoEl) {
    videoEl.src = resolvedSrc;
    videoEl.load();
  }
  if (nameEl) nameEl.textContent = name || (videoSrc.startsWith('blob:') ? 'Локальный видеофайл' : videoSrc.split('/').pop());
  if (infoEl) infoEl.textContent = meta || '● Готово к воспроизведению';
  if (wrap) wrap.style.display = 'block';
}

async function handleCarVideoPathInput(val) {
  const trimmed = (val || '').trim();
  if (trimmed) {
    await updateCarVideoPreviewUI(trimmed, trimmed.split('/').pop(), 'Путь к видео');
  } else {
    await updateCarVideoPreviewUI('');
  }
}

function clearCarVideoPreview() {
  const editVideoInput = document.getElementById('editVideoSrc');
  const fileInput = document.getElementById('carVideoFileInput');
  if (editVideoInput) editVideoInput.value = '';
  if (fileInput) fileInput.value = '';
  updateCarVideoPreviewUI('');
}

async function handleCarVideoSelected(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const validVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(file.name);
  if (!validVideo) {
    showToast('Неверный формат', 'Пожалуйста, выберите видеофайл (MP4, WebM, MOV)', 'warning');
    return;
  }

  const blobUrl = URL.createObjectURL(file);
  const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
  const safeName = file.name.replace(/[^a-zA-Z0-9_\-\.]/g, '_');
  const fallbackPath = `assets/videos/${safeName}`;

  const input = document.getElementById('editVideoSrc');
  if (input) input.value = fallbackPath;

  // Save to IndexedDB so it can be played instantly across tabs, pages and reloads
  if (typeof GTTMediaDB !== 'undefined') {
    await GTTMediaDB.saveBlob(file.name, file);
    await GTTMediaDB.saveBlob(safeName, file);
    await GTTMediaDB.saveBlob(fallbackPath, file);
  }

  await updateCarVideoPreviewUI(blobUrl, file.name, `${sizeMb} МБ • Загрузка на сервер...`);

  // Multipart upload via API (supports up to 60MB without base64 overhead)
  if (file.size <= 60 * 1024 * 1024) {
    trackUploadPromise((async () => {
      try {
        const fd = new FormData();
        fd.append('file', file, file.name);
        fd.append('folder', 'videos');
        const data = await apiFetch('/api/upload', {
          method: 'POST',
          body: fd,
          timeoutMs: 120000
        });
        if (data && data.url && input) {
          input.value = data.url;
          const infoEl = document.getElementById('carVideoMetaInfo');
          if (infoEl) infoEl.textContent = `${sizeMb} МБ • Загружено на сервер`;
          showToast('Видео загружено', `Видео «${file.name}» (${sizeMb} МБ) сохранено на сервере`, 'success');
        }
      } catch (err) {
        if (!isNetworkOrOfflineError(err)) {
          showToast('Ошибка загрузки видео', err.message || 'Не удалось загрузить видео на сервер', 'error', 6000);
        }
      }
    })());
  } else {
    showToast('Файл слишком большой', 'Максимальный размер видео для загрузки на сервер — 60 МБ', 'warning', 6000);
  }
}

function handleCarImgPreviewError(imgEl) {
  if (!imgEl) return;
  imgEl.onerror = null;
  imgEl.src = 'assets/cars/gtt_classified_car.svg';
  imgEl.style.setProperty('--gtt-scale', '1');
  imgEl.style.setProperty('--gtt-ty', '0%');
  const nameEl = document.getElementById('carImgMetaName');
  const infoEl = document.getElementById('carImgMetaInfo');
  if (nameEl) nameEl.innerHTML = '<span style="color:#ef4444; font-weight:700;">⚠️ Файл не найден или ссылка недоступна</span>';
  if (infoEl) {
    infoEl.dataset.baseInfo = '';
    infoEl.innerHTML = '<span style="color:#f59e0b;">Нажмите кнопку «Папка» чтобы загрузить фото с компьютера</span>';
  }
}

function updateCarPhotoPreviewUI(imgSrc, name = '', meta = '') {
  const wrap = document.getElementById('carImgPreviewWrap');
  const imgEl = document.getElementById('carImgPreview');
  const nameEl = document.getElementById('carImgMetaName');
  const infoEl = document.getElementById('carImgMetaInfo');

  if (!imgSrc) {
    if (wrap) wrap.style.display = 'none';
    if (infoEl) infoEl.dataset.baseInfo = '';
    return;
  }

  const cleanSrc = convertGoogleDriveUrl(imgSrc);
  if (nameEl) nameEl.textContent = name || (cleanSrc.startsWith('data:') ? 'Локальное изображение (сжато в памяти)' : cleanSrc.split('/').pop());
  if (infoEl) {
    infoEl.dataset.baseInfo = meta || 'Предпросмотр активен';
    infoEl.textContent = infoEl.dataset.baseInfo;
  }
  if (wrap) wrap.style.display = 'block';
  if (imgEl) {
    imgEl.onerror = () => handleCarImgPreviewError(imgEl);
    imgEl.src = withLocalAssetVersion(cleanSrc);
    const pos = document.getElementById('editObjectPosition')?.value || 'center 50%';
    applyAdminCarFraming(imgEl, pos, 4 / 3);
    if (imgEl.complete && imgEl.naturalWidth > 0) {
      syncCarPreviewFraming();
    }
  }
}

function handleCarPhotoPositionChange(val, isUserAction = true) {
  const parsed = parseInt(val, 10);
  const num = Number.isNaN(parsed) ? 50 : Math.max(0, Math.min(100, parsed));
  if (isUserAction) carPhotoPosAutoDefault = false;
  const posStr = `center ${num}%`;

  const hiddenInput = document.getElementById('editObjectPosition');
  if (hiddenInput) hiddenInput.value = posStr;

  const slider = document.getElementById('editObjectPositionY');
  if (slider && String(slider.value) !== String(num)) slider.value = num;

  const display = document.getElementById('carPosValueDisplay');
  if (display) display.textContent = `${num}%`;

  const previewImg = document.getElementById('carImgPreview');
  if (previewImg) {
    applyAdminCarFraming(previewImg, posStr, 4 / 3);
    const infoEl = document.getElementById('carImgMetaInfo');
    if (infoEl && previewImg.naturalWidth && previewImg.naturalHeight && !infoEl.textContent.includes('Нажмите кнопку «Папка»') && !infoEl.innerHTML.includes('⚠️')) {
      infoEl.textContent = `${infoEl.dataset.baseInfo ? infoEl.dataset.baseInfo + ' • ' : ''}${previewImg.naturalWidth}×${previewImg.naturalHeight} • Позиция: ${num}%`;
    }
  }
}

function setCarPhotoPreset(preset) {
  let val = 50;
  if (preset === 'top') val = 15;
  else if (preset === 'center') val = 50;
  else if (preset === 'bottom') val = 82;

  handleCarPhotoPositionChange(val, true);
}

async function autoTrimCurrentCarPhoto() {
  const previewImg = document.getElementById('carImgPreview');
  const editImgInput = document.getElementById('editImg');
  if (!previewImg || !previewImg.naturalWidth || !previewImg.naturalHeight) {
    showToast('Нет фото', 'Сначала выберите или загрузите фотографию автомобиля', 'warning');
    return;
  }

  const curSrc = (editImgInput?.value || previewImg.getAttribute('src') || previewImg.src || '').toLowerCase();
  if (curSrc.includes('.svg') || curSrc.includes('-min.png') || curSrc.includes('gtr_moses.png')) {
    showToast('Обрезка не требуется', 'Векторные чертежи и прозрачные вырезы уже откалиброваны', 'info');
    return;
  }

  try {
    let workW = previewImg.naturalWidth;
    let workH = previewImg.naturalHeight;
    const maxWork = 1600;
    if (workW > maxWork || workH > maxWork) {
      if (workW >= workH) {
        workH = Math.round((workH * maxWork) / workW);
        workW = maxWork;
      } else {
        workW = Math.round((workW * maxWork) / workH);
        workH = maxWork;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = workW;
    canvas.height = workH;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(previewImg, 0, 0, workW, workH);

    const trimRes = trimSolidImageBordersFromCanvas(canvas);
    if (!trimRes.trimmed) {
      showToast('Края чистые', 'Чёрных или белых рамок по краям этого фото не обнаружено.', 'info');
      return;
    }

    const finalCanvas = fitCanvasToMaxDimensions(trimRes.canvas, 1280, 850);
    const trimmedDataUrl = finalCanvas.toDataURL('image/jpeg', 0.88);
    if (editImgInput) editImgInput.value = trimmedDataUrl;

    const rawId = (document.getElementById('editCarId')?.value || 'car').replace(/[^a-zA-Z0-9_-]/g, '_');
    const filename = `${rawId}_trimmed.jpg`;
    updateCarPhotoPreviewUI(trimmedDataUrl, filename, '✂️ Рамки обрезаны');
    showToast('Рамки убраны', `Лишние поля по краям обрезаны (${finalCanvas.width}×${finalCanvas.height}). Нажмите «Сохранить изменения».`, 'success');

    const uploadPromise = (async () => {
      try {
        const blob = await new Promise((resolve) => finalCanvas.toBlob(resolve, 'image/jpeg', 0.88));
        const fd = new FormData();
        fd.append('folder', 'cars');
        if (blob) {
          fd.append('file', blob, filename);
        } else {
          fd.append('filename', filename);
          fd.append('data', trimmedDataUrl);
        }
        const uploadResult = await apiFetch('/api/upload', {
          method: 'POST',
          body: fd,
          timeoutMs: 120000
        });
        if (uploadResult && uploadResult.url && editImgInput) {
          editImgInput.value = uploadResult.url;
        }
      } catch (e) {}
    })();
    if (typeof trackUploadPromise === 'function') {
      trackUploadPromise(uploadPromise);
    }
    await uploadPromise;
  } catch (err) {
    console.warn('[GTT Admin] Manual border trim CORS/canvas note:', err);
    showToast('Недоступно для внешней ссылки', 'Эта внешняя ссылка защищена CORS. Скачайте фото и загрузите его через кнопку «Папка» — рамки срежутся автоматически.', 'warning', 5200);
  }
}

function handleCarPhotoPathInput(val) {
  let trimmed = (val || '').trim();
  const converted = convertGoogleDriveUrl(trimmed);
  if (converted !== trimmed) {
    trimmed = converted;
    const input = document.getElementById('editImg');
    if (input) input.value = converted;
    showToast('Google Диск', 'Ссылка с Google Диска автоматически преобразована для прямого показа фото', 'success');
  }
  carPhotoPosAutoDefault = false;
  if (trimmed) {
    updateCarPhotoPreviewUI(trimmed, trimmed.split('/').pop(), 'Путь к фото');
  } else {
    updateCarPhotoPreviewUI('');
  }
}

function clearCarPhotoPreview() {
  carPhotoPosAutoDefault = false;
  const editImgInput = document.getElementById('editImg');
  const fileInput = document.getElementById('carPhotoFileInput');
  if (editImgInput) editImgInput.value = '';
  if (fileInput) fileInput.value = '';
  updateCarPhotoPreviewUI('');
}

// 2. Team Member Photo Handlers
function handleTeamPhotoPositionChange(val) {
  const parsed = parseInt(val, 10);
  const num = Number.isNaN(parsed) ? 20 : Math.max(0, Math.min(100, parsed));
  const posStr = `center ${num}%`;

  const hiddenInput = document.getElementById('editMemberObjectPosition');
  if (hiddenInput) hiddenInput.value = posStr;

  const slider = document.getElementById('editMemberPositionY');
  if (slider && String(slider.value) !== String(num)) slider.value = num;

  const display = document.getElementById('teamPosValueDisplay');
  if (display) display.textContent = `${num}%`;

  const previewImg = document.getElementById('teamImgPreview');
  if (previewImg) {
    previewImg.style.objectPosition = posStr;
  }

  const currentMemberId = document.getElementById('editMemberId')?.value;
  if (currentMemberId && currentMemberId === selectedInspectorMemberId) {
    const inspectorImg = document.getElementById('inspectorMemberImg');
    if (inspectorImg) inspectorImg.style.objectPosition = posStr;
  }
}

function setTeamPhotoPreset(preset) {
  let val = 20;
  if (preset === 'top') val = 15;
  else if (preset === 'center') val = 50;
  else if (preset === 'bottom') val = 80;

  handleTeamPhotoPositionChange(val);
}

function handleTeamPhotoSelected(e) {
  const file = e.target.files && e.target.files[0];
  if (file) {
    handleGenericUpload(file, {
      inputId: 'editMemberPhoto',
      previewWrapId: null,
      previewImgId: 'teamImgPreview',
      previewNameId: null,
      previewInfoId: null,
      folder: 'photos',
      isVideo: false,
      successMsg: `Фото специалиста «${file.name}» загружено`
    });
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = document.getElementById('teamImgPreview');
      if (img) {
        img.src = ev.target.result;
        img.style.objectFit = 'cover';
        img.style.padding = '0';
        const pos = document.getElementById('editMemberObjectPosition')?.value || 'center 20%';
        img.style.objectPosition = pos;
      }
    };
    reader.readAsDataURL(file);
  }
}

function handleTeamPhotoInput(val) {
  const trimmed = (val || '').trim();
  const img = document.getElementById('teamImgPreview');
  if (img) {
    img.src = trimmed || 'assets/photos/gtt_shield_2025.svg';
  }
  updateTeamLiveCardPreview();
}

function updateTeamLiveCardPreview() {
  const nameInput = document.getElementById('editMemberName');
  const roleInput = document.getElementById('editMemberRole');
  const statusInput = document.getElementById('editMemberStatus');
  const photoInput = document.getElementById('editMemberPhoto');

  const namePrev = document.getElementById('teamLiveNamePreview');
  const rolePrev = document.getElementById('teamLiveRolePreview');
  const badgePrev = document.getElementById('teamLiveBadgeOverlay');
  const imgPrev = document.getElementById('teamImgPreview');

  if (namePrev) namePrev.textContent = (nameInput && nameInput.value.trim()) || 'Специалист GTT';
  if (rolePrev) rolePrev.textContent = (roleInput && roleInput.value.trim()) || 'Инженер команды';

  const statusMap = {
    active: '● Основной состав RDRC',
    atelier: '🔧 Лаборатория GTT',
    paddock: '🏁 На выездном этапе'
  };
  if (badgePrev && statusInput) {
    badgePrev.textContent = statusMap[statusInput.value] || 'В боксах GTT';
  }
  if (imgPrev && photoInput) {
    const p = photoInput.value.trim();
    imgPrev.src = p || 'assets/photos/gtt_shield_2025.svg';
    const pos = document.getElementById('editMemberObjectPosition')?.value || 'center 20%';
    if (!p) {
      imgPrev.style.objectFit = 'contain';
      imgPrev.style.padding = '12px';
      imgPrev.style.objectPosition = 'center center';
    } else {
      imgPrev.style.objectFit = 'cover';
      imgPrev.style.padding = '0';
      imgPrev.style.objectPosition = pos;
    }
  }
}

function clearTeamPhotoPreview() {
  const input = document.getElementById('editMemberPhoto');
  const fileInput = document.getElementById('teamPhotoFileInput');
  const img = document.getElementById('teamImgPreview');
  const fallback = 'assets/photos/gtt_shield_2025.svg';

  if (input) input.value = '';
  if (fileInput) fileInput.value = '';
  if (img) {
    img.src = fallback;
    img.style.objectFit = 'contain';
    img.style.padding = '12px';
    img.style.objectPosition = 'center center';
    img.onerror = () => { img.src = 'assets/photos/gtt_shield_2025.svg'; };
  }
  handleTeamPhotoPositionChange(20);
  updateTeamLiveCardPreview();
}

// 3. Record Photo & Telemetry Handlers
function handleRecordPhotoSelected(e) {
  const file = e.target.files && e.target.files[0];
  if (file) {
    handleGenericUpload(file, {
      inputId: 'editRecordImg',
      previewWrapId: 'recordImgPreviewWrap',
      previewImgId: 'recordImgPreview',
      previewNameId: 'recordImgMetaName',
      previewInfoId: 'recordImgMetaInfo',
      folder: 'records',
      isVideo: false,
      successMsg: `Файл рекорда «${file.name}» загружен`
    });
  }
}

function handleRecordPhotoInput(val) {
  const trimmed = (val || '').trim();
  const wrap = document.getElementById('recordImgPreviewWrap');
  const img = document.getElementById('recordImgPreview');
  const nameEl = document.getElementById('recordImgMetaName');
  if (trimmed) {
    if (wrap) wrap.style.display = 'block';
    if (img) img.src = trimmed;
    if (nameEl) nameEl.textContent = trimmed.split('/').pop();
  } else {
    if (wrap) wrap.style.display = 'none';
  }
}

function clearRecordPhotoPreview() {
  const input = document.getElementById('editRecordImg');
  const fileInput = document.getElementById('recordPhotoFileInput');
  const wrap = document.getElementById('recordImgPreviewWrap');
  if (input) input.value = '';
  if (fileInput) fileInput.value = '';
  if (wrap) wrap.style.display = 'none';
}

async function updateMediaFilePreviewUI(src, name = '', meta = '') {
  const videoEl = document.getElementById('mediaVideoPreview');
  const imgEl = document.getElementById('mediaImgPreview');
  const emptyEl = document.getElementById('mediaEmptyPlaceholder');
  const nameEl = document.getElementById('mediaMetaName');
  const infoEl = document.getElementById('mediaMetaInfo');

  if (!src) {
    if (emptyEl) emptyEl.style.display = 'flex';
    if (videoEl) {
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.style.display = 'none';
    }
    if (imgEl) {
      imgEl.removeAttribute('src');
      imgEl.style.display = 'none';
    }
    if (nameEl) nameEl.textContent = 'Файл не выбран';
    if (infoEl) infoEl.textContent = 'Ожидание';
    return;
  }

  let resolved = src;
  if (typeof GTTMediaDB !== 'undefined') {
    resolved = await GTTMediaDB.resolveMediaUrl(src);
  }

  const isImg = /\.(jpg|jpeg|png|webp|gif|avif|svg)$/i.test(src) || src.startsWith('data:image/');

  if (emptyEl) emptyEl.style.display = 'none';

  if (isImg) {
    if (videoEl) {
      videoEl.pause();
      videoEl.style.display = 'none';
    }
    if (imgEl) {
      imgEl.src = resolved;
      imgEl.style.display = 'block';
    }
  } else {
    if (imgEl) imgEl.style.display = 'none';
    if (videoEl) {
      videoEl.src = resolved;
      videoEl.style.display = 'block';
      videoEl.load();
    }
  }

  if (nameEl) nameEl.textContent = name || (src.startsWith('blob:') ? 'Локальный файл' : src.split('/').pop());
  if (infoEl) infoEl.textContent = meta || '● Готово';
}

async function handleMediaFileInput(val) {
  const trimmed = (val || '').trim();
  if (trimmed) {
    await updateMediaFilePreviewUI(trimmed, trimmed.split('/').pop(), 'Путь к файлу');
  } else {
    await updateMediaFilePreviewUI('');
  }
}

function clearMediaFilePreview() {
  const urlInput = document.getElementById('editMediaUrl');
  const fileInput = document.getElementById('mediaFileInput');
  if (urlInput) urlInput.value = '';
  if (fileInput) fileInput.value = '';
  updateMediaFilePreviewUI('');
}

async function handleMediaFileSelected(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(file.name);
  const blobUrl = URL.createObjectURL(file);
  const safeName = file.name.replace(/[^a-zA-Z0-9_\-\.]/g, '_');
  const fallbackPath = isVideo ? `assets/videos/${safeName}` : `assets/media/${safeName}`;

  const input = document.getElementById('editMediaUrl');
  if (input) input.value = fallbackPath;

  if (typeof GTTMediaDB !== 'undefined') {
    await GTTMediaDB.saveBlob(file.name, file);
    await GTTMediaDB.saveBlob(safeName, file);
    await GTTMediaDB.saveBlob(fallbackPath, file);
  }

  const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
  await updateMediaFilePreviewUI(blobUrl, file.name, `${sizeMb} МБ • Готово`);
  showToast('Файл прикреплен', `Медиафайл «${file.name}» (${sizeMb} МБ) готов к сохранению`, 'success');
}

// 5. Gallery Photo Handlers
function triggerGalleryPhotoPicker() {
  const fileInput = document.getElementById('galleryPhotoFileInput');
  if (fileInput) {
    fileInput.value = '';
    fileInput.click();
  }
}

function handleGalleryPhotoSelected(e) {
  const file = e.target.files && e.target.files[0];
  if (file) {
    // Auto-populate title if empty so user is never blocked
    const titleInput = document.getElementById('editGalleryTitle');
    if (titleInput && !titleInput.value.trim()) {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_\-]+/g, ' ').trim();
      titleInput.value = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
    }
    handleGenericUpload(file, {
      inputId: 'editGalleryImg',
      previewWrapId: 'galleryImgPreviewWrap',
      previewImgId: 'galleryImgPreview',
      previewNameId: 'galleryImgMetaName',
      previewInfoId: 'galleryImgMetaInfo',
      folder: 'gallery',
      isVideo: false,
      successMsg: `Кадр «${file.name}» выбран и готов к сохранению`
    });
  }
}

function handleGalleryPhotoInput(val) {
  const trimmed = (val || '').trim();
  const wrap = document.getElementById('galleryImgPreviewWrap');
  const img = document.getElementById('galleryImgPreview');
  const nameEl = document.getElementById('galleryImgMetaName');
  if (trimmed) {
    if (img) img.src = trimmed;
    if (wrap) wrap.style.display = 'block';
    if (nameEl) nameEl.textContent = trimmed.split('/').pop();
  } else {
    if (wrap) wrap.style.display = 'none';
  }
}

function clearGalleryPhotoPreview() {
  const input = document.getElementById('editGalleryImg');
  const fileInput = document.getElementById('galleryPhotoFileInput');
  const wrap = document.getElementById('galleryImgPreviewWrap');
  if (input) input.value = '';
  if (fileInput) fileInput.value = '';
  if (wrap) wrap.style.display = 'none';
}

function handleGalleryPhotoPositionChange(val) {
  const parsed = parseInt(val, 10);
  const num = Number.isNaN(parsed) ? 50 : Math.max(0, Math.min(100, parsed));
  const display = document.getElementById('galleryPosValueDisplay');
  const hiddenInput = document.getElementById('editGalleryObjectPosition');
  const slider = document.getElementById('editGalleryPositionY');
  const previewImg = document.getElementById('galleryImgPreview');
  if (display) display.textContent = `${num}%`;
  const posString = `center ${num}%`;
  if (hiddenInput) hiddenInput.value = posString;
  if (slider && slider.value !== String(num)) slider.value = num;
  if (previewImg) previewImg.style.objectPosition = posString;
}

function setGalleryPhotoPreset(preset) {
  let val = 50;
  if (preset === 'top') val = 20;
  if (preset === 'center') val = 50;
  if (preset === 'bottom') val = 75;
  handleGalleryPhotoPositionChange(val);
}

let isDragDropInitialized = false;
function setupCarPhotoDragDrop() {
  if (isDragDropInitialized) return;
  const dropZone = document.getElementById('carPhotoDropZone');
  const modal = document.getElementById('carEditModal');
  if (!dropZone) return;

  ['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropZone.classList.add('drag-active');
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropZone.classList.remove('drag-active');
    }, false);
  });

  dropZone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    if (dt && dt.files && dt.files.length > 0) {
      const file = dt.files[0];
      if (file.type.startsWith('video/')) {
        handleCarVideoSelected({ target: { files: [file] } });
      } else {
        handleCarPhotoSelected({ target: { files: [file] } });
      }
    }
  });

  if (modal) {
    modal.addEventListener('dragover', (e) => e.preventDefault(), false);
    modal.addEventListener('drop', (e) => {
      if (e.target && !e.target.closest('#carPhotoDropZone')) {
        const dt = e.dataTransfer;
        if (dt && dt.files && dt.files.length > 0) {
          e.preventDefault();
          const file = dt.files[0];
          if (file.type.startsWith('video/')) {
            handleCarVideoSelected({ target: { files: [file] } });
          } else {
            handleCarPhotoSelected({ target: { files: [file] } });
          }
        }
      }
    }, false);
  }

  isDragDropInitialized = true;
}

function openCarEditModal(carId, targetFeaturedSlot = null) {
  currentTargetFeaturedSlot = (typeof targetFeaturedSlot === 'number') ? targetFeaturedSlot : null;
  const modal = document.getElementById('carEditModal');
  const title = document.getElementById('modalEditorTitle');
  const form = document.getElementById('carEditForm');
  if (!modal) return;
  modal.style.display = 'flex';

  setupCarPhotoDragDrop();

  const slotSuffix = currentTargetFeaturedSlot !== null 
    ? ` [Флагман Слот #${currentTargetFeaturedSlot + 1}]` 
    : '';

  if (carId) {
    const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);
    const car = projects.find(c => c.id === carId);
    if (!car) return;

    const nameRu = car.nameRu || car.name_ru || (car.name && (car.name.ru || car.name.en)) || '';
    const nameEn = car.nameEn || car.name_en || nameRu;
    const brand = car.brand || autoDetectBrand(nameRu);
    const type = car.type || autoDetectType(nameRu);
    const hp = car.hp || '';
    const quarterMile = car.quarterMile || car.quarter_mile || '';
    const topSpeed = car.topSpeed || car.top_speed || '';
    const img = car.img || '';
    const videoSrc = car.videoSrc || car.video_src || '';
    const descRu = car.descRu || car.desc_ru || '';

    title.textContent = `Редактирование: ${nameRu}${slotSuffix}`;
    document.getElementById('editCarId').value = car.id;
    document.getElementById('editBrand').value = brand;
    document.getElementById('editType').value = type;

    const isFeatured = (targetFeaturedSlot !== null) || (car.is_featured === 1 || car.is_featured === true || car.is_featured === '1' || car.isFeatured === true);
    const featCheckbox = document.getElementById('editIsFeatured');
    if (featCheckbox) featCheckbox.checked = !!isFeatured;

    document.getElementById('editNameRu').value = nameRu;
    document.getElementById('editNameEn').value = nameEn;
    document.getElementById('editHp').value = hp;
    document.getElementById('editQuarter').value = quarterMile;
    document.getElementById('editTopSpeed').value = topSpeed;
    document.getElementById('editImg').value = img;
    document.getElementById('editVideoSrc').value = videoSrc;
    document.getElementById('editDescRu').value = descRu;

    const category = (car.category || 'race').toLowerCase();
    const isPublished = (car.is_published !== 0 && car.is_published !== false && car.isPublished !== false);
    const completeness = parseInt(car.completeness !== undefined ? car.completeness : 100, 10);

    const catSelect = document.getElementById('editCategory');
    if (catSelect) catSelect.value = category;

    const pubCheckbox = document.getElementById('editIsPublished');
    if (pubCheckbox) pubCheckbox.checked = isPublished;

    const compBadge = document.getElementById('editCompletenessBadge');
    if (compBadge) {
      compBadge.textContent = `Заполнено: ${completeness}%`;
      compBadge.style.color = completeness >= 80 ? '#4ade80' : (completeness >= 50 ? '#fbbf24' : '#f87171');
      compBadge.style.borderColor = completeness >= 80 ? 'rgba(74, 222, 128, 0.4)' : (completeness >= 50 ? 'rgba(251, 191, 36, 0.4)' : 'rgba(248, 113, 113, 0.4)');
    }

    const rawPos = car.object_position || car.objectPosition || '';
    const trimmedRawPos = rawPos.trim().toLowerCase();
    carPhotoPosAutoDefault = !trimmedRawPos || trimmedRawPos === 'center center' || trimmedRawPos === 'center';
    let currentY = 50;
    const match = rawPos.match(/(\d+(?:\.\d+)?)%/);
    if (match) {
      currentY = Math.round(parseFloat(match[1]));
    } else if (trimmedRawPos.includes('top')) {
      currentY = 15;
    } else if (trimmedRawPos.includes('bottom')) {
      currentY = 80;
    } else {
      currentY = 50;
    }
    handleCarPhotoPositionChange(currentY, false);

    if (img) {
      updateCarPhotoPreviewUI(img, img.split('/').pop(), 'Текущее фото');
    } else {
      updateCarPhotoPreviewUI('');
    }

    if (videoSrc) {
      updateCarVideoPreviewUI(videoSrc, videoSrc.split('/').pop(), 'Текущее видео проекта');
    } else {
      updateCarVideoPreviewUI('');
    }
  } else {
    title.textContent = `Добавление нового проекта GTT${slotSuffix}`;
    if (form) form.reset();
    document.getElementById('editCarId').value = '';
    const catSelect = document.getElementById('editCategory');
    if (catSelect) catSelect.value = 'race';
    const pubCheckbox = document.getElementById('editIsPublished');
    if (pubCheckbox) pubCheckbox.checked = true;
    const compBadge = document.getElementById('editCompletenessBadge');
    if (compBadge) {
      compBadge.textContent = 'Новый черновик';
      compBadge.style.color = '#fbbf24';
    }
    carPhotoPosAutoDefault = false;
    handleCarPhotoPositionChange(50, false);
    const featCheckbox = document.getElementById('editIsFeatured');
    if (featCheckbox) featCheckbox.checked = (targetFeaturedSlot !== null);
    updateCarPhotoPreviewUI('');
    updateCarVideoPreviewUI('');
  }
}

function closeCarEditModal() {
  currentTargetFeaturedSlot = null;
  carPhotoPosAutoDefault = false;
  const modal = document.getElementById('carEditModal');
  if (modal) modal.style.display = 'none';
  clearCarPhotoPreview();
  clearCarVideoPreview();
}

async function saveCarProject(e) {
  if (e && e.preventDefault) e.preventDefault();
  const idInput = document.getElementById('editCarId').value.trim();
  const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects);

  const rawNameRu = document.getElementById('editNameRu').value.trim();
  if (!rawNameRu) {
    showToast('Укажите название', 'Пожалуйста, введите название автомобиля (например: BMW M5 GTT)', 'warning');
    const inputRu = document.getElementById('editNameRu');
    if (inputRu) {
      inputRu.focus();
      inputRu.style.borderColor = 'var(--gtt-orange)';
    }
    return false;
  }

  const submitBtnEarly = document.querySelector('#carEditForm button[type="submit"]');
  if (submitBtnEarly) {
    submitBtnEarly.disabled = true;
    submitBtnEarly.innerHTML = '<span>⏳ Загрузка медиа...</span>';
  }
  await waitForPendingUploads();

  const rawBrand = document.getElementById('editBrand').value.trim();
  const finalBrand = rawBrand || autoDetectBrand(rawNameRu);

  const rawType = document.getElementById('editType').value;
  const finalType = rawType && rawType !== 'other' ? rawType : autoDetectType(rawNameRu);

  const rawNameEn = document.getElementById('editNameEn').value.trim();
  const finalNameEn = rawNameEn || rawNameRu;

  const rawHp = document.getElementById('editHp').value.trim();
  const finalHp = rawHp ? (rawHp.includes('HP') || rawHp.includes('л.с.') ? rawHp : rawHp + ' HP') : '';

  const rawQuarter = document.getElementById('editQuarter').value.trim();
  const finalQuarter = rawQuarter ? (rawQuarter.includes('сек') ? rawQuarter : rawQuarter + ' сек') : '';

  const rawTopSpeed = document.getElementById('editTopSpeed').value.trim();
  const finalTopSpeed = rawTopSpeed ? (rawTopSpeed.includes('км/ч') ? rawTopSpeed : rawTopSpeed + ' км/ч') : '';

  const rawImg = convertGoogleDriveUrl(document.getElementById('editImg').value.trim());
  const isVolgaName = rawNameRu.toUpperCase().includes('ВОЛГА') || rawNameRu.toUpperCase().includes('VOLGA') || rawNameRu.toUpperCase().includes('ГАЗ');
  const defaultCarImg = isVolgaName ? 'assets/cars/volga_kgb_v8_sleeper.jpg' : 'assets/cars/gtt_classified_car.svg';
  const finalImg = rawImg || defaultCarImg;

  const finalVideoSrc = document.getElementById('editVideoSrc').value.trim();
  const finalDescRu = document.getElementById('editDescRu').value.trim() || `Спецпроект лаборатории GoshaTurboTech: ${rawNameRu}. Доработка силового агрегата, калибровка Motec/Syvecs и настройка телеметрии.`;
  const finalObjPos = document.getElementById('editObjectPosition')?.value || 'center 50%';

  const existingCar = idInput ? projects.find(c => c.id === idInput) : null;
  const isFeaturedCheckbox = document.getElementById('editIsFeatured');
  let isFeaturedVal = 0;
  if (isFeaturedCheckbox) {
    isFeaturedVal = isFeaturedCheckbox.checked ? 1 : 0;
  } else if (currentTargetFeaturedSlot !== null) {
    isFeaturedVal = 1;
  } else if (existingCar) {
    isFeaturedVal = (existingCar.is_featured === 1 || existingCar.is_featured === true || existingCar.is_featured === '1' || existingCar.isFeatured === true) ? 1 : 0;
  }

  const catSelect = document.getElementById('editCategory');
  const finalCategory = catSelect ? catSelect.value : (existingCar?.category || 'race');

  const pubCheckbox = document.getElementById('editIsPublished');
  const finalIsPublished = pubCheckbox ? (pubCheckbox.checked ? 1 : 0) : (existingCar?.is_published !== undefined ? existingCar.is_published : 1);

  const carData = {
    ...(existingCar || {}),
    id: idInput || ('gtt_car_' + Date.now()),
    brand: finalBrand,
    type: finalType,
    category: finalCategory,
    is_published: finalIsPublished,
    isPublished: finalIsPublished === 1,
    name_ru: rawNameRu,
    nameRu: rawNameRu,
    name_en: finalNameEn,
    nameEn: finalNameEn,
    hp: finalHp,
    quarter_mile: finalQuarter,
    quarterMile: finalQuarter,
    top_speed: finalTopSpeed,
    topSpeed: finalTopSpeed,
    img: finalImg,
    is_photo: 1,
    isPhoto: true,
    object_position: finalObjPos,
    objectPosition: finalObjPos,
    video_src: finalVideoSrc,
    videoSrc: finalVideoSrc,
    desc_ru: finalDescRu,
    descRu: finalDescRu,
    tag_ru: existingCar?.tag_ru || (finalCategory === 'street' ? 'ГРАЖДАНСКИЙ ТЮНИНГ' : 'RDRC БОЛИД'),
    tag_en: existingCar?.tag_en || (finalCategory === 'street' ? 'STREET DIVISION' : 'RDRC CAR'),
    badge_ru: existingCar?.badge_ru || (finalCategory === 'street' ? 'City Spec GTT' : 'GTT Spec'),
    badge_en: existingCar?.badge_en || (finalCategory === 'street' ? 'City Spec GTT' : 'GTT Spec'),
    is_featured: isFeaturedVal,
    isFeatured: isFeaturedVal === 1,
    sort_order: (existingCar && existingCar.sort_order !== undefined) ? existingCar.sort_order : (projects.length + 1)
  };

  const nextProjects = JSON.parse(JSON.stringify(projects));
  if (idInput) {
    const idx = nextProjects.findIndex(c => c.id === idInput);
    if (idx !== -1) {
      nextProjects[idx] = { ...nextProjects[idx], ...carData };
      if (currentTargetFeaturedSlot !== null && currentTargetFeaturedSlot >= 0 && currentTargetFeaturedSlot < nextProjects.length && idx !== currentTargetFeaturedSlot) {
        const temp = nextProjects[currentTargetFeaturedSlot];
        nextProjects[currentTargetFeaturedSlot] = nextProjects[idx];
        nextProjects[idx] = temp;
      }
    } else {
      if (currentTargetFeaturedSlot !== null && currentTargetFeaturedSlot >= 0 && currentTargetFeaturedSlot <= nextProjects.length) {
        nextProjects.splice(currentTargetFeaturedSlot, 0, carData);
      } else {
        nextProjects.push(carData);
      }
    }
  } else {
    if (currentTargetFeaturedSlot !== null && currentTargetFeaturedSlot >= 0 && currentTargetFeaturedSlot <= nextProjects.length) {
      nextProjects.splice(currentTargetFeaturedSlot, 0, carData);
    } else {
      nextProjects.push(carData);
    }
  }

  const submitBtn = document.querySelector('#carEditForm button[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>⏳ Сохраняем...</span>';
  }

  const wasTargetSlot = (currentTargetFeaturedSlot !== null);
  let offlineSaved = false;

  try {
    // 1. Persist to SQLite backend FIRST so errors are never hidden by fake success
    let savedCar = null;
    if (idInput) {
      savedCar = await apiFetch(`/api/cars/${encodeURIComponent(idInput)}`, {
        method: 'PUT',
        body: JSON.stringify(carData)
      });
    } else {
      savedCar = await apiFetch('/api/cars', {
        method: 'POST',
        body: JSON.stringify(carData)
      });
    }

    if (savedCar && savedCar.id) {
      const targetIdx = nextProjects.findIndex(c => c.id === carData.id);
      carData.id = savedCar.id;
      if (targetIdx !== -1) {
        nextProjects[targetIdx] = {
          ...nextProjects[targetIdx],
          ...savedCar,
          object_position: savedCar.object_position || finalObjPos,
          objectPosition: savedCar.object_position || finalObjPos
        };
      }
    }

    await syncFeaturedOrderToBackend(nextProjects, true);
  } catch (err) {
    if (!isNetworkOrOfflineError(err)) {
      console.error('[GTT API] Car save failed:', err);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Сохранить изменения';
      }
      if (err && err.status === 401) {
        showToast('Сессия истекла', 'Войдите заново в админ-панель, чтобы изменения сохранялись в базе данных!', 'error', 6500);
      } else {
        showToast('Ошибка сохранения', 'Не удалось сохранить изменения на сервере: ' + (err.message || err), 'error', 6500);
      }
      return false;
    }
    offlineSaved = true;
    console.warn('[GTT API] Offline or static hosting mode: saving car locally');
  }

  // 2. Commit confirmed state to localStorage & cross-tab channel
  saveDB(ADMIN_STORAGE_KEY, nextProjects);
  try {
    localStorage.setItem('gtt_projects_v2', JSON.stringify(nextProjects));
  } catch (e) {
    console.warn('[GTT Admin] Secondary localStorage quota note:', e);
  }

  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'projects_updated', projects: nextProjects });
    } catch (e) {}
  }

  // 3. Re-render admin table & featured slots, close modal
  lastUpdatedCarId = carData.id;
  renderCarsTable();
  closeCarEditModal();

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Сохранить изменения';
  }

  // 4. Rich confirmation toast using exact saved objectPosition
  const hasValidPhoto = carData.img && !carData.img.includes('classified') && !carData.img.endsWith('.svg');
  showToast(
    idInput ? 'Проект обновлен' : 'Проект добавлен',
    offlineSaved
      ? `Болид «${rawNameRu}» сохранен локально в браузере.`
      : `Болид «${rawNameRu}» сохранен в базе и применен на сайте!`,
    offlineSaved ? 'warning' : 'success',
    4800,
    hasValidPhoto ? carData.img : null,
    hasValidPhoto ? (offlineSaved ? 'ЛОКАЛЬНО' : 'СОХРАНЕНО') : 'ОК',
    hasValidPhoto ? finalObjPos : 'center 50%'
  );

  recordAuditEvent({
    section: wasTargetSlot ? 'Флагманы ТОП-4' : 'Гараж проектов',
    action: idInput ? 'Обновлен болид' : 'Добавлен новый болид',
    item: rawNameRu,
    details: `${finalHp} • ${finalQuarter} • Позиция: ${finalObjPos}`
  });

  return true;
}

async function deleteCarProject(carId) {
  if (!confirm('Вы уверены, что хотите удалить этот проект из базы GTT?')) return;

  // 1. Delete from SQLite backend FIRST
  try {
    await apiFetch(`/api/cars/${encodeURIComponent(carId)}`, { method: 'DELETE' });
  } catch (err) {
    if (!isNetworkOrOfflineError(err)) {
      console.error('[GTT API] Car backend deletion failed:', err);
      showToast('Ошибка удаления', 'Не удалось удалить проект из базы: ' + (err.message || err), 'error');
      return;
    }
    console.warn('[GTT API] Offline or static hosting: deleting car locally in browser database');
  }

  // 2. Update local state
  const projects = getDB(ADMIN_STORAGE_KEY, defaultProjects).filter(c => c.id !== carId);
  saveDB(ADMIN_STORAGE_KEY, projects);
  localStorage.setItem('gtt_projects_v2', JSON.stringify(projects));

  // 3. Broadcast to official site
  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'projects_updated', projects });
    } catch (e) {}
  }

  renderCarsTable();
  showToast('Проект удален', `Болид ${carId} успешно удален из базы данных`, 'info');

  recordAuditEvent({
    section: 'Гараж проектов',
    action: 'Удален болид',
    item: carId,
    details: 'Удален из базы ателье'
  });
}

// ================= MODULE: TRAFFIC & VISITORS TELEMETRY =================
async function renderTrafficModule() {
  const defaultStats = {
    totalViews: 0,
    uniqueVisitors: 0,
    todayViews: 0,
    log: []
  };

  let stats = getDB(TRAFFIC_STORAGE_KEY, defaultStats);

  try {
    const liveTraffic = await apiFetch('/api/traffic');
    if (liveTraffic && typeof liveTraffic.totalViews === 'number') {
      stats = liveTraffic;
      saveDB(TRAFFIC_STORAGE_KEY, stats);
    }
  } catch (e) {
    // Offline / fallback mode
  }

  const totalEl = document.getElementById('statTotalViews');
  const uniqueEl = document.getElementById('statUniqueVisitors');
  const todayEl = document.getElementById('statTodayViews');
  const tbody = document.getElementById('trafficTableBody');

  if (totalEl) totalEl.textContent = (stats.totalViews || 0).toLocaleString('ru-RU');
  if (uniqueEl) uniqueEl.textContent = (stats.uniqueVisitors || 0).toLocaleString('ru-RU');
  if (todayEl) todayEl.textContent = '+' + (stats.todayViews || 0).toLocaleString('ru-RU');

  if (!tbody) return;

  const logList = (stats.log && stats.log.length > 0) ? stats.log : [];

  if (logList.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-dim); padding: 24px;">Визиты не зафиксированы или база была очищена.</td></tr>`;
    return;
  }

  tbody.innerHTML = logList.map(entry => `
    <tr>
      <td style="font-family: var(--font-mono); font-weight: 700; color: #fff;">${entry.time || '—'}</td>
      <td style="color: var(--text-muted); font-size: 13px;">${entry.date || 'Сегодня'}</td>
      <td>
        <span style="display: inline-flex; align-items: center; gap: 6px; font-weight: 600;">
          ${entry.device && entry.device.includes('Mobile') ? '📱' : (entry.device && entry.device.includes('Mac') ? '💻' : '🖥️')}
          ${escapeHTML(entry.device || 'Веб-клиент')}
        </span>
      </td>
      <td>
        <span style="color: var(--text-muted); font-family: var(--font-mono); font-size: 12.5px;">
          ${escapeHTML(entry.source || 'Прямой заход')}
        </span>
      </td>
      <td>
        <code style="background: rgba(255,255,255,0.06); padding: 3px 8px; border-radius: 4px; font-size: 11px;">/${escapeHTML(entry.page || 'index.html')}</code>
      </td>
      <td>
        <span style="font-size: 11px; padding: 3px 8px; border-radius: 12px; background: ${entry.is_new_session || entry.isNewSession ? 'rgba(34, 197, 94, 0.15)' : 'rgba(255, 255, 255, 0.08)'}; color: ${entry.is_new_session || entry.isNewSession ? '#22c55e' : 'var(--text-dim)'}; border: 1px solid ${entry.is_new_session || entry.isNewSession ? 'rgba(34, 197, 94, 0.3)' : 'transparent'};">
          ${entry.is_new_session || entry.isNewSession ? 'Новый визит' : 'Возврат'}
        </span>
      </td>
    </tr>
  `).join('');
}

function refreshTrafficAnalytics() {
  renderTrafficModule();
  showToast('Аналитика обновлена', 'Получены свежие данные телеметрии визитов', 'info');
}

async function resetTrafficAnalytics() {
  if (!confirm('Сбросить накопленную статистику просмотров и визитов?')) return;
  try {
    await apiFetch('/api/traffic/reset', { method: 'POST' });
  } catch (e) {}

  const resetStats = {
    totalViews: 0,
    uniqueVisitors: 0,
    todayViews: 0,
    log: []
  };
  saveDB(TRAFFIC_STORAGE_KEY, resetStats);
  renderTrafficModule();
  showToast('Аналитика очищена', 'Счетчики просмотров и лог визитов успешно сброшены', 'info');
}

// ================= MODULE 2: GALLERY (ЖИВЫЕ КАДРЫ) =================
function renderGalleryTable(directList) {
  const gallery = (Array.isArray(directList) && directList.length > 0) ? directList : getDB(GALLERY_STORAGE_KEY, defaultGallery);
  const tbody = document.getElementById('galleryTableBody');
  if (!tbody) return;

  tbody.innerHTML = gallery.map(item => {
    const id = escapeJS(item.id);
    const title = escapeHTML(item.title || 'Кадр RDRC');
    const tag = escapeHTML(item.tag || 'RDRC');
    const img = escapeHTML(item.img || 'assets/photos/huracan_zelenka_gtt.jpg');
    const objPos = escapeHTML(item.object_position || item.objectPosition || 'center 50%');
    return `
    <tr>
      <td>
        <img src="${img}" alt="${title}" class="car-thumb" loading="lazy" decoding="async" style="width: 54px; height: 38px; object-fit: cover; object-position: ${objPos}; border-radius: 4px; border: 1px solid rgba(255,255,255,0.12);" onerror="this.onerror=null; this.src='assets/photos/huracan_zelenka_gtt.jpg'">
      </td>
      <td><span class="tag-pill" style="color: var(--gtt-orange);">${tag}</span></td>
      <td style="font-weight: 600; color: #fff;">${title}</td>
      <td style="font-family: var(--font-mono); font-size: 11px; color: var(--text-dim); max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
        ${img}
      </td>
      <td>
        <div class="row-actions">
          <button class="table-btn" onclick="openGalleryPhotoModal('${id}')">Изменить</button>
          <button class="table-btn delete" onclick="deleteGalleryPhoto('${id}')">Удалить</button>
        </div>
      </td>
    </tr>
  `;
  }).join('');
}

function openGalleryPhotoModal(id) {
  const modal = document.getElementById('galleryPhotoModal');
  const title = document.getElementById('galleryModalTitle');
  const form = document.getElementById('galleryPhotoForm');
  modal.style.display = 'flex';

  if (id) {
    const gallery = getDB(GALLERY_STORAGE_KEY, defaultGallery);
    const item = gallery.find(g => g.id === id);
    if (!item) return;
    title.textContent = `Редактирование кадра: ${item.title}`;
    document.getElementById('editGalleryId').value = item.id;
    document.getElementById('editGalleryTitle').value = item.title;
    document.getElementById('editGalleryTag').value = item.tag;
    document.getElementById('editGalleryImg').value = item.img;
    const pos = item.object_position || item.objectPosition || 'center 50%';
    const match = pos.match(/(\d+)%/);
    const posNum = match ? parseInt(match[1], 10) : 50;
    handleGalleryPhotoPositionChange(posNum);
    handleGalleryPhotoInput(item.img);
  } else {
    title.textContent = 'Добавить новый кадр в галерею';
    form.reset();
    document.getElementById('editGalleryId').value = '';
    handleGalleryPhotoPositionChange(50);
    clearGalleryPhotoPreview();
  }
}

function closeGalleryPhotoModal() {
  document.getElementById('galleryPhotoModal').style.display = 'none';
  clearGalleryPhotoPreview();
}

async function saveGalleryPhoto(e) {
  if (e && e.preventDefault) e.preventDefault();
  const idInput = document.getElementById('editGalleryId').value;
  const gallery = [...getDB(GALLERY_STORAGE_KEY, defaultGallery)];

  let rawTitle = document.getElementById('editGalleryTitle').value.trim();
  if (!rawTitle) {
    const metaEl = document.getElementById('galleryImgMetaName');
    const metaTxt = metaEl ? metaEl.textContent.trim() : '';
    if (metaTxt && !metaTxt.includes('не выбран')) {
      rawTitle = metaTxt.replace(/\.[^/.]+$/, '').replace(/[_\-]+/g, ' ').trim();
      rawTitle = rawTitle.charAt(0).toUpperCase() + rawTitle.slice(1);
    } else {
      rawTitle = 'Кадр ателье GTT ' + new Date().toLocaleDateString('ru-RU');
    }
  }

  let imgVal = document.getElementById('editGalleryImg').value.trim();
  if (!imgVal) {
    const previewEl = document.getElementById('galleryImgPreview');
    if (previewEl && previewEl.src && !previewEl.src.endsWith('.svg') && !previewEl.src.includes('error')) {
      imgVal = previewEl.src;
    }
  }
  if (!imgVal) {
    imgVal = 'assets/photos/huracan_zelenka_gtt.jpg';
  }

  const photoData = {
    id: idInput || ('gal_' + Date.now()),
    title: rawTitle,
    tag: document.getElementById('editGalleryTag').value.trim() || 'RDRC',
    img: imgVal,
    object_position: document.getElementById('editGalleryObjectPosition')?.value || 'center 50%'
  };

  // 1. OPTIMISTIC INSTANT UPDATE (0ms)
  if (idInput) {
    const idx = gallery.findIndex(g => g.id === idInput);
    if (idx !== -1) gallery[idx] = photoData;
    else gallery.push(photoData);
  } else {
    gallery.push(photoData);
  }

  saveDB(GALLERY_STORAGE_KEY, gallery);

  // 2. Broadcast to official site
  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'gallery_updated', gallery });
    } catch (e) {}
  }

  renderGalleryTable(gallery);
  closeGalleryPhotoModal();

  showToast(
    idInput ? 'Кадр обновлен' : 'Кадр добавлен',
    `Фотография «${photoData.title}» сохранена в базе и применилась на сайте!`,
    'success',
    4500,
    photoData.img,
    'ФОТО СОХРАНЕНО'
  );

  recordAuditEvent({
    section: 'Живая галерея',
    action: idInput ? 'Обновлен кадр' : 'Добавлен кадр',
    item: photoData.title,
    details: `${photoData.tag}`
  });

  // 3. Background non-blocking sync to SQLite backend
  (async () => {
    try {
      if (idInput) {
        await apiFetch(`/api/gallery/${encodeURIComponent(idInput)}`, {
          method: 'PUT',
          body: JSON.stringify(photoData)
        });
      } else {
        const res = await apiFetch('/api/gallery', {
          method: 'POST',
          body: JSON.stringify(photoData)
        });
        if (res && res.id) photoData.id = res.id;
      }
    } catch (err) {
      console.warn('[GTT API] Gallery background sync note:', err);
    }
  })();
}

async function deleteGalleryPhoto(id) {
  if (!confirm('Удалить кадр из живой галереи?')) return;

  // 1. Delete from SQLite backend FIRST
  try {
    await apiFetch(`/api/gallery/${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch (err) {
    if (!isNetworkOrOfflineError(err)) {
      console.error('[GTT API] Gallery delete failed:', err);
      showToast('Ошибка удаления', 'Не удалось удалить кадр из базы: ' + (err.message || err), 'error');
      return;
    }
    console.warn('[GTT API] Offline or static hosting: deleting gallery locally in browser database');
  }

  // 2. Update local state
  const gallery = getDB(GALLERY_STORAGE_KEY, defaultGallery).filter(g => g.id !== id);
  saveDB(GALLERY_STORAGE_KEY, gallery);

  // 3. Broadcast to official site
  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'gallery_updated', gallery });
    } catch (e) {}
  }

  renderGalleryTable(gallery);
  showToast('Кадр удален', 'Фотография удалена из живой галереи и базы данных', 'info');

  recordAuditEvent({
    section: 'Живая галерея',
    action: 'Удален кадр',
    item: id,
    details: 'Удален из галереи трека'
  });
}


// ================= MODULE 3: TEAM =================
let selectedInspectorMemberId = null;

function selectTeamMemberForInspection(id) {
  const team = getDB(TEAM_STORAGE_KEY, defaultTeam);
  const m = team.find(item => item.id === id) || team[0];
  if (!m) return;
  selectedInspectorMemberId = m.id;

  const img = document.getElementById('inspectorMemberImg');
  const nameEl = document.getElementById('inspectorMemberName');
  const roleEl = document.getElementById('inspectorMemberRole');
  const statusEl = document.getElementById('inspectorMemberStatus');
  const badgeEl = document.getElementById('inspectorMemberBadge');
  const editBtn = document.getElementById('inspectorEditBtn');

  const hasPhoto = Boolean(m.photo && m.photo.trim());
  const photo = hasPhoto ? m.photo : 'assets/photos/gtt_shield_2025.svg';
  const objPos = m.object_position || m.objectPosition || 'center 20%';
  if (img) {
    img.src = photo;
    if (!hasPhoto) {
      img.style.objectFit = 'contain';
      img.style.padding = '30px';
      img.style.background = 'radial-gradient(circle at center, rgba(230,0,0,0.08), rgba(0,0,0,0.85))';
      img.style.objectPosition = 'center center';
    } else {
      img.style.objectFit = 'cover';
      img.style.padding = '0';
      img.style.background = 'none';
      img.style.objectPosition = objPos;
    }
  }
  if (nameEl) nameEl.textContent = m.name;
  if (roleEl) roleEl.textContent = m.role;

  const statusMap = {
    active: '● В основном составе RDRC',
    atelier: '🔧 В лаборатории GTT',
    paddock: '🏁 На выездном этапе паддока'
  };
  if (statusEl) statusEl.textContent = statusMap[m.status] || m.status;
  if (badgeEl) badgeEl.textContent = hasPhoto 
    ? (m.status === 'active' ? 'RDRC Core' : (m.status === 'atelier' ? 'Lab Spec' : 'Paddock'))
    : 'Ожидает фото';
  if (editBtn) editBtn.setAttribute('onclick', `openTeamMemberModal('${escapeJS(m.id)}')`);

  // Highlight selected table row
  document.querySelectorAll('#teamTableBody tr').forEach(tr => {
    tr.classList.remove('active-inspector-row');
    if (tr.getAttribute('data-team-id') === m.id) {
      tr.classList.add('active-inspector-row');
    }
  });
}

let draggingTeamRowId = null;

function handleTeamRowDragStart(e, memberId) {
  if (e.target.closest('button, select, input, label, a')) {
    e.preventDefault();
    return;
  }
  draggingTeamRowId = memberId;
  try {
    e.dataTransfer.setData('text/plain', 'team_row:' + memberId);
    e.dataTransfer.effectAllowed = 'move';
  } catch (err) {}
  const tr = e.currentTarget;
  if (tr) tr.classList.add('is-row-dragging');
}

function handleTeamRowDragEnd() {
  draggingTeamRowId = null;
  document.querySelectorAll('#teamTableBody tr').forEach(tr => {
    tr.classList.remove('is-row-dragging', 'is-drop-above', 'is-drop-below');
  });
}

function handleTeamRowDragOver(e, targetId) {
  if (!draggingTeamRowId || draggingTeamRowId === targetId) return;
  e.preventDefault();
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
  const tr = e.currentTarget;
  if (tr) {
    const rect = tr.getBoundingClientRect();
    const relY = e.clientY - rect.top;
    if (relY < rect.height / 2) {
      tr.classList.add('is-drop-above');
      tr.classList.remove('is-drop-below');
    } else {
      tr.classList.add('is-drop-below');
      tr.classList.remove('is-drop-above');
    }
  }
}

function handleTeamRowDragLeave(e) {
  const tr = e.currentTarget;
  if (tr) tr.classList.remove('is-drop-above', 'is-drop-below');
}

function handleTeamRowDrop(e, targetId) {
  e.preventDefault();
  e.stopPropagation();
  const tr = e.currentTarget;
  let placeAfter = false;
  if (tr) {
    placeAfter = tr.classList.contains('is-drop-below');
    tr.classList.remove('is-drop-above', 'is-drop-below');
  }
  if (!draggingTeamRowId || draggingTeamRowId === targetId) return;
  reorderTeamInList(draggingTeamRowId, targetId, placeAfter);
}

async function reorderTeamInList(sourceId, targetId, placeAfter = false) {
  const team = getDB(TEAM_STORAGE_KEY, defaultTeam);
  const prevTeam = JSON.parse(JSON.stringify(team));
  const nextTeam = JSON.parse(JSON.stringify(team));
  const sourceIdx = nextTeam.findIndex(m => m.id === sourceId);
  if (sourceIdx === -1) return false;

  const [draggedMember] = nextTeam.splice(sourceIdx, 1);
  let targetIdx = nextTeam.findIndex(m => m.id === targetId);
  if (targetIdx === -1) {
    nextTeam.push(draggedMember);
  } else {
    if (placeAfter) targetIdx++;
    nextTeam.splice(targetIdx, 0, draggedMember);
  }

  nextTeam.forEach((m, idx) => { m.sort_order = idx + 1; });

  saveDB(TEAM_STORAGE_KEY, nextTeam);
  try { localStorage.setItem('gtt_team_v2', JSON.stringify(nextTeam)); } catch (e) {}
  if (window.BroadcastChannel) {
    try { new BroadcastChannel('gtt_channel').postMessage({ type: 'team_updated', team: nextTeam }); } catch (e) {}
  }

  renderTeamTable();

  const sourceName = draggedMember.name || draggedMember.id;
  const targetMember = nextTeam.find(m => m.id === targetId);
  const targetName = targetMember ? targetMember.name : '';

  try {
    await apiFetch('/api/team/reorder', {
      method: 'POST',
      body: JSON.stringify({ member_ids: nextTeam.map(m => m.id) })
    });
    showToast('Порядок изменен', `«${sourceName}» перемещен ${placeAfter ? 'после' : 'перед'} «${targetName}»`, 'success');
    return true;
  } catch (err) {
    if (isNetworkOrOfflineError(err)) {
      showToast('Порядок изменен', `«${sourceName}» перемещен ${placeAfter ? 'после' : 'перед'} «${targetName}»`, 'success');
      return true;
    }
    saveDB(TEAM_STORAGE_KEY, prevTeam);
    try { localStorage.setItem('gtt_team_v2', JSON.stringify(prevTeam)); } catch (e) {}
    if (window.BroadcastChannel) {
      try { new BroadcastChannel('gtt_channel').postMessage({ type: 'team_updated', team: prevTeam }); } catch (e) {}
    }
    renderTeamTable();
    showToast('Ошибка порядка', (err && err.status === 401) ? 'Войдите заново, чтобы сохранить порядок в базе' : (err.message || 'Не удалось сохранить порядок'), 'error');
    return false;
  }
}

function moveTeamRowByOffset(memberId, offset) {
  const team = getDB(TEAM_STORAGE_KEY, defaultTeam);
  const currIdx = team.findIndex(m => m.id === memberId);
  if (currIdx === -1) return Promise.resolve(false);
  const newIdx = currIdx + offset;
  if (newIdx < 0 || newIdx >= team.length) return Promise.resolve(false);
  return reorderTeamInList(memberId, team[newIdx].id, offset > 0);
}

function renderTeamTable() {
  const team = getDB(TEAM_STORAGE_KEY, defaultTeam);
  const tbody = document.getElementById('teamTableBody');
  if (!tbody) return;

  const statusMap = {
    active: '<span style="color: #22c55e;">● Основной состав RDRC</span>',
    atelier: '<span style="color: #38bdf8;">🔧 Лаборатория GTT</span>',
    paddock: '<span style="color: #f59e0b;">🏁 Паддок RDRC</span>'
  };

  tbody.innerHTML = team.map((m, idx) => {
    const hasPhoto = Boolean(m.photo && m.photo.trim());
    const photoUrl = escapeHTML(hasPhoto ? m.photo : 'assets/photos/gtt_shield_2025.svg');
    const name = escapeHTML(m.name);
    const role = escapeHTML(m.role);
    const id = escapeJS(m.id);
    const statusHtml = statusMap[m.status] || escapeHTML(m.status);
    const objPos = escapeHTML(m.object_position || m.objectPosition || 'center 20%');
    const thumbStyle = hasPhoto 
      ? `width: 44px; height: 44px; border-radius: 6px; object-fit: cover; object-position: ${objPos}; border: 1px solid rgba(255,255,255,0.15); display: block;` 
      : 'width: 44px; height: 44px; border-radius: 6px; object-fit: contain; padding: 6px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12); display: block; opacity: 0.75;';
    return `
    <tr class="tr-draggable"
        data-team-id="${id}"
        draggable="true"
        ondragstart="handleTeamRowDragStart(event, '${id}')"
        ondragover="handleTeamRowDragOver(event, '${id}')"
        ondragleave="handleTeamRowDragLeave(event)"
        ondrop="handleTeamRowDrop(event, '${id}')"
        ondragend="handleTeamRowDragEnd(event)"
        onclick="selectTeamMemberForInspection('${id}')"
        style="cursor: pointer;"
        title="Перетащите строку или используйте стрелки ▲/▼ для изменения порядка">
      <td style="color: var(--text-dim); font-family: var(--font-mono); white-space: nowrap;">
        <span class="car-row-drag-handle" title="Зажмите и перетащите" style="display:inline-flex; vertical-align:middle; margin-right:6px;">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="8" cy="6" r="2.2"></circle><circle cx="16" cy="6" r="2.2"></circle>
            <circle cx="8" cy="12" r="2.2"></circle><circle cx="16" cy="12" r="2.2"></circle>
            <circle cx="8" cy="18" r="2.2"></circle><circle cx="16" cy="18" r="2.2"></circle>
          </svg>
        </span>${idx + 1}
      </td>
      <td>
        <img src="${photoUrl}" alt="${name}" class="team-member-thumb" loading="lazy" decoding="async" style="${thumbStyle}" onerror="this.src='assets/photos/gtt_shield_2025.svg'">
      </td>
      <td style="font-weight: 700; color: #fff;">${name}</td>
      <td>${role}</td>
      <td>${statusHtml}</td>
      <td>
        <div class="row-actions" onclick="event.stopPropagation()">
          <div class="row-order-btns">
            <button type="button" class="btn-slot-arrow" onclick="moveTeamRowByOffset('${id}', -1)" title="Поднять выше" ${idx === 0 ? 'disabled style="opacity:0.25;cursor:not-allowed;"' : ''}>▲</button>
            <button type="button" class="btn-slot-arrow" onclick="moveTeamRowByOffset('${id}', 1)" title="Опустить ниже" ${idx === team.length - 1 ? 'disabled style="opacity:0.25;cursor:not-allowed;"' : ''}>▼</button>
          </div>
          <button class="table-btn" onclick="openTeamMemberModal('${id}')">Изменить</button>
          <button class="table-btn delete" onclick="deleteTeamMember('${id}')">Удалить</button>
        </div>
      </td>
    </tr>
    `;
  }).join('');

  if (team.length > 0) {
    selectTeamMemberForInspection(selectedInspectorMemberId || team[0].id);
  }
}

function openTeamMemberModal(id) {
  const modal = document.getElementById('teamModal');
  const title = document.getElementById('teamModalTitle');
  const form = document.getElementById('teamEditForm');
  if (!modal) return;
  modal.style.display = 'flex';

  if (id) {
    const team = getDB(TEAM_STORAGE_KEY, defaultTeam);
    const m = team.find(item => item.id === id);
    if (!m) return;
    title.textContent = `Редактирование: ${m.name}`;
    document.getElementById('editMemberId').value = m.id;
    document.getElementById('editMemberName').value = m.name;
    document.getElementById('editMemberRole').value = m.role;
    document.getElementById('editMemberStatus').value = m.status;
    const photo = (m.photo && !m.photo.includes('team_pilot_paddock') && !m.photo.includes('rdrc_team_huddle')) ? m.photo : '';
    if (document.getElementById('editMemberPhoto')) {
      document.getElementById('editMemberPhoto').value = photo;
      handleTeamPhotoInput(photo);
    }
    const rawPos = m.object_position || m.objectPosition || 'center 20%';
    let currentY = 20;
    const match = rawPos.match(/(\d+)%/);
    if (match) currentY = parseInt(match[1], 10);
    else if (rawPos.includes('top')) currentY = 15;
    else if (rawPos.includes('bottom')) currentY = 80;
    else if (rawPos.includes('center')) currentY = 50;
    handleTeamPhotoPositionChange(currentY);
  } else {
    title.textContent = 'Добавить специалиста в команду';
    if (form) form.reset();
    document.getElementById('editMemberId').value = '';
    clearTeamPhotoPreview();
    handleTeamPhotoPositionChange(20);
  }
  updateTeamLiveCardPreview();
}

function closeTeamModal() {
  const modal = document.getElementById('teamModal');
  if (modal) modal.style.display = 'none';
  clearTeamPhotoPreview();
}

async function saveTeamMember(e) {
  if (e && e.preventDefault) e.preventDefault();
  const idInput = document.getElementById('editMemberId').value;
  const team = getDB(TEAM_STORAGE_KEY, defaultTeam);

  const rawName = document.getElementById('editMemberName').value.trim();
  if (!rawName) {
    showToast('Укажите имя', 'Введите имя специалиста команды GTT', 'warning');
    document.getElementById('editMemberName')?.focus();
    return;
  }

  const existingMember = idInput ? team.find(m => m.id === idInput) : null;
  const photoVal = document.getElementById('editMemberPhoto')?.value.trim() || '';
  const objPos = document.getElementById('editMemberObjectPosition')?.value || 'center 20%';

  const memberData = {
    id: idInput || ('team_' + Date.now()),
    name: rawName,
    role: document.getElementById('editMemberRole').value.trim() || 'Инженер GTT Atelier',
    status: document.getElementById('editMemberStatus').value || 'active',
    photo: photoVal,
    object_position: objPos,
    objectPosition: objPos,
    social: existingMember ? existingMember.social : undefined,
    sort_order: existingMember ? existingMember.sort_order : (team.length + 1),
    name_en: existingMember ? existingMember.name_en : '',
    role_en: existingMember ? existingMember.role_en : '',
    dept: existingMember ? existingMember.dept : ''
  };

  // 1. OPTIMISTIC INSTANT UPDATE (0ms delay)
  if (idInput) {
    const idx = team.findIndex(m => m.id === idInput);
    if (idx !== -1) team[idx] = Object.assign({}, existingMember, memberData);
    else team.push(memberData);
  } else {
    team.push(memberData);
  }

  saveDB(TEAM_STORAGE_KEY, team);
  localStorage.setItem('gtt_team_v2', JSON.stringify(team));

  // 2. Broadcast to all open tabs of the site
  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'team_updated', team });
    } catch (e) {}
  }

  renderTeamTable();
  selectTeamMemberForInspection(memberData.id);
  closeTeamModal();

  const hasPhoto = Boolean(memberData.photo && !memberData.photo.includes('shield'));
  showToast(
    idInput ? 'Сотрудник обновлен' : 'Сотрудник добавлен',
    `Специалист «${memberData.name}» успешно сохранен в базе и применен на сайте!`,
    'success',
    4500,
    hasPhoto ? memberData.photo : null,
    hasPhoto ? 'ФОТО СОХРАНЕНО' : 'КОМАНДА GTT'
  );

  recordAuditEvent({
    section: 'Команда GTT',
    action: idInput ? 'Обновлен специалист' : 'Добавлен специалист',
    item: memberData.name,
    details: `${memberData.role}`
  });

  // 3. Background non-blocking sync to SQLite backend
  (async () => {
    try {
      if (idInput) {
        await apiFetch(`/api/team/${encodeURIComponent(idInput)}`, {
          method: 'PUT',
          body: JSON.stringify(memberData)
        });
      } else {
        const res = await apiFetch('/api/team', {
          method: 'POST',
          body: JSON.stringify(memberData)
        });
        if (res && res.id) memberData.id = res.id;
      }
    } catch (err) {
      console.warn('[GTT API] Team backend save note:', err);
    }
  })();
}

async function deleteTeamMember(id) {
  if (!confirm('Удалить сотрудника из списка команды?')) return;

  // 1. Delete from SQLite backend FIRST
  try {
    await apiFetch(`/api/team/${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch (err) {
    if (!isNetworkOrOfflineError(err)) {
      console.error('[GTT API] Team backend deletion failed:', err);
      showToast('Ошибка удаления', 'Не удалось удалить специалиста из базы: ' + (err.message || err), 'error');
      return;
    }
    console.warn('[GTT API] Offline or static hosting: deleting team member locally in browser database');
  }

  // 2. Update local state
  const team = getDB(TEAM_STORAGE_KEY, defaultTeam).filter(m => m.id !== id);
  saveDB(TEAM_STORAGE_KEY, team);
  localStorage.setItem('gtt_team_v2', JSON.stringify(team));

  // 3. Broadcast to site
  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'team_updated', team });
    } catch (e) {}
  }

  renderTeamTable();
  showToast('Сотрудник удален', 'Специалист исключен из базы данных ателье', 'info');

  recordAuditEvent({
    section: 'Команда GTT',
    action: 'Удален специалист',
    item: id,
    details: 'Исключен из состава команды'
  });
}

// ================= MODULE 3: RECORDS =================
function renderRecordsTable() {
  const records = getDB(RECORDS_STORAGE_KEY, defaultRecords);
  const tbody = document.getElementById('recordsTableBody');
  if (!tbody) return;

  tbody.innerHTML = records.map(rec => {
    const id = escapeJS(rec.id);
    const year = escapeHTML(rec.year);
    const car = escapeHTML(rec.car);
    const telemetry = escapeHTML(rec.telemetry);
    const desc = escapeHTML(rec.desc);
    const rawImg = rec.img || 'assets/photos/gtt_shield_2025.svg';
    const img = escapeHTML(convertGoogleDriveUrl(rawImg) || rawImg);
    const objPos = escapeHTML(rec.objectPosition || rec.object_position || 'center 50%');
    return `
    <tr>
      <td><span class="tag-pill" style="color: var(--gtt-orange);">${year}</span></td>
      <td style="text-align: center;">
        <img src="${img}" alt="${car}" class="car-thumb" loading="lazy" decoding="async" style="width: 54px; height: 38px; object-fit: cover; object-position: ${objPos}; border-radius: 4px; border: 1px solid rgba(255,255,255,0.12); display: inline-block; vertical-align: middle;" onerror="this.onerror=null; this.src='assets/photos/gtt_shield_2025.svg';">
      </td>
      <td style="font-weight: 700; color: #fff;">${car}</td>
      <td style="font-family: var(--font-mono);">${telemetry}</td>
      <td style="color: var(--text-muted); font-size: 11.5px;">${desc}</td>
      <td>
        <div class="row-actions">
          <button class="table-btn" onclick="openRecordEditModal('${id}')">Изменить</button>
          <button class="table-btn delete" onclick="deleteRecord('${id}')">Удалить</button>
        </div>
      </td>
    </tr>
  `;
  }).join('');
}

function handleRecordPhotoPositionChange(val) {
  const parsed = parseInt(val, 10);
  const num = Number.isNaN(parsed) ? 50 : Math.max(0, Math.min(100, parsed));
  const display = document.getElementById('recordPosValueDisplay');
  const hiddenInput = document.getElementById('editRecordObjectPosition');
  const slider = document.getElementById('editRecordPositionY');
  const previewImg = document.getElementById('recordImgPreview');
  if (display) display.textContent = `${num}%`;
  const posString = `center ${num}%`;
  if (hiddenInput) hiddenInput.value = posString;
  if (slider && slider.value !== String(num)) slider.value = num;
  if (previewImg) previewImg.style.objectPosition = posString;
}

function setRecordPhotoPreset(preset) {
  let val = 50;
  if (preset === 'top') val = 15;
  if (preset === 'center') val = 50;
  if (preset === 'bottom') val = 65;
  handleRecordPhotoPositionChange(val);
}

function openRecordEditModal(id) {
  const modal = document.getElementById('recordModal');
  const title = document.getElementById('recordModalTitle');
  const form = document.getElementById('recordEditForm');
  if (!modal) return;
  modal.style.display = 'flex';

  if (id) {
    const records = getDB(RECORDS_STORAGE_KEY, defaultRecords);
    const rec = records.find(r => r.id === id);
    if (!rec) return;
    title.textContent = `Редактирование рекорда: ${rec.car}`;
    document.getElementById('editRecordId').value = rec.id;
    document.getElementById('editRecordYear').value = rec.year;
    document.getElementById('editRecordCar').value = rec.car;
    document.getElementById('editRecordTelemetry').value = rec.telemetry;
    document.getElementById('editRecordDesc').value = rec.desc;
    const imgVal = rec.img || '';
    if (document.getElementById('editRecordImg')) {
      document.getElementById('editRecordImg').value = imgVal;
      handleRecordPhotoInput(imgVal);
    }
    let currentY = 50;
    const rawPos = rec.object_position || rec.objectPosition || 'center center';
    const match = rawPos.match(/(\d+)%/);
    if (match) {
      currentY = parseInt(match[1], 10);
    } else if (rawPos.includes('top')) {
      currentY = 15;
    } else if (rawPos.includes('bottom')) {
      currentY = 65;
    } else {
      currentY = 50;
    }
    handleRecordPhotoPositionChange(currentY);
  } else {
    title.textContent = 'Внести новый рекорд в зал славы';
    if (form) form.reset();
    document.getElementById('editRecordId').value = '';
    handleRecordPhotoPositionChange(50);
    clearRecordPhotoPreview();
  }
}

function closeRecordModal() {
  const modal = document.getElementById('recordModal');
  if (modal) modal.style.display = 'none';
  clearRecordPhotoPreview();
}

async function saveRecord(e) {
  if (e && e.preventDefault) e.preventDefault();
  const idInput = document.getElementById('editRecordId').value;
  const records = getDB(RECORDS_STORAGE_KEY, defaultRecords);

  const rawCar = document.getElementById('editRecordCar').value.trim();
  if (!rawCar) {
    showToast('Укажите болид', 'Введите название автомобиля или болида рекорда', 'warning');
    document.getElementById('editRecordCar')?.focus();
    return;
  }

  const finalRecordPos = document.getElementById('editRecordObjectPosition')?.value || 'center 50%';

  const recData = {
    id: idInput || ('rec_' + Date.now()),
    year: document.getElementById('editRecordYear').value.trim() || '2024 • Рекорд GTT',
    car: rawCar,
    telemetry: document.getElementById('editRecordTelemetry').value.trim() || '—',
    desc: document.getElementById('editRecordDesc').value.trim() || 'Официально зафиксированный заезд GoshaTurboTech в RDRC.',
    img: document.getElementById('editRecordImg')?.value.trim() || '',
    object_position: finalRecordPos,
    objectPosition: finalRecordPos
  };

  // 1. Direct reliable save to SQLite backend FIRST
  try {
    if (idInput) {
      await apiFetch(`/api/records/${encodeURIComponent(idInput)}`, {
        method: 'PUT',
        body: JSON.stringify(recData)
      });
    } else {
      const res = await apiFetch('/api/records', {
        method: 'POST',
        body: JSON.stringify(recData)
      });
      if (res && res.id) recData.id = res.id;
    }
  } catch (err) {
    if (!isNetworkOrOfflineError(err)) {
      console.error('[GTT API] Record backend save failed:', err);
      showToast('Ошибка сохранения', 'Не удалось сохранить рекорд в базе: ' + (err.message || err), 'error');
      return;
    }
    console.warn('[GTT API] Offline or static hosting: saving record locally in browser database');
  }

  // 2. Update local state
  if (idInput) {
    const idx = records.findIndex(r => r.id === idInput);
    if (idx !== -1) records[idx] = recData;
    else records.push(recData);
  } else {
    records.push(recData);
  }

  saveDB(RECORDS_STORAGE_KEY, records);
  localStorage.setItem('gtt_records_v2', JSON.stringify(records));

  // 3. Broadcast to official site in real time
  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'records_updated', records });
    } catch (e) {}
  }

  renderRecordsTable();
  closeRecordModal();

  showToast(
    idInput ? 'Рекорд обновлен' : 'Рекорд внесен',
    `Запись «${recData.car}» сохранена в базе и применилась на сайте!`,
    'success'
  );

  recordAuditEvent({
    section: 'Доска рекордов',
    action: idInput ? 'Обновлен рекорд' : 'Внесен новый рекорд',
    item: recData.car,
    details: `${recData.year} • ${recData.telemetry}`
  });
}

async function deleteRecord(id) {
  if (!confirm('Удалить рекорд из зала славы?')) return;

  // 1. Delete from SQLite backend FIRST
  try {
    await apiFetch(`/api/records/${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch (err) {
    if (!isNetworkOrOfflineError(err)) {
      console.error('[GTT API] Record backend deletion failed:', err);
      showToast('Ошибка удаления', 'Не удалось удалить рекорд из базы: ' + (err.message || err), 'error');
      return;
    }
    console.warn('[GTT API] Offline or static hosting: deleting record locally in browser database');
  }

  // 2. Update local state
  const records = getDB(RECORDS_STORAGE_KEY, defaultRecords).filter(r => r.id !== id);
  saveDB(RECORDS_STORAGE_KEY, records);
  localStorage.setItem('gtt_records_v2', JSON.stringify(records));

  // 3. Broadcast to official site in real time
  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'records_updated', records });
    } catch (e) {}
  }

  renderRecordsTable();
  showToast('Рекорд удален', 'Запись рекорда удалена из Зала славы и базы данных', 'info');

  recordAuditEvent({
    section: 'Доска рекордов',
    action: 'Удален рекорд',
    item: id,
    details: 'Запись удалена из Зала славы'
  });
}

// ================= MODULE 4: MEDIA =================
function renderMediaTable() {
  const media = getDB(MEDIA_STORAGE_KEY, defaultMedia);
  const tbody = document.getElementById('mediaTableBody');
  if (!tbody) return;

  tbody.innerHTML = media.map(item => {
    const id = escapeJS(item.id);
    const title = escapeHTML(item.title);
    const type = escapeHTML((item.type || '').toUpperCase());
    const url = escapeHTML(item.url);
    const car = escapeHTML(item.car);
    const isVideo = !(/\.(jpg|jpeg|png|webp|gif|avif|svg)$/i.test(item.url || ''));
    return `
    <tr>
      <td style="text-align: center;">
        <div style="width: 54px; height: 38px; border-radius: 4px; overflow: hidden; background: #000; border: 1px solid rgba(255,255,255,0.12); display: inline-flex; align-items: center; justify-content: center; position: relative;">
          ${isVideo ? `
            <video src="${url}" preload="none" muted playsinline style="width: 100%; height: 100%; object-fit: cover;"></video>
            <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.35); display: flex; align-items: center; justify-content: center;">
              <span style="font-size: 10px; color: #fff;">▶</span>
            </div>
          ` : `
            <img src="${url}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.onerror=null; this.src='assets/photos/gtt_shield_2025.svg';">
          `}
        </div>
      </td>
      <td style="font-weight: 600; color: #fff;">${title}</td>
      <td><span class="tag-pill">${type}</span></td>
      <td style="font-family: var(--font-mono); font-size: 11px; color: var(--text-dim); max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
        ${url}
      </td>
      <td><span class="tag-pill" style="color: var(--gtt-orange);">${car}</span></td>
      <td>
        <div class="row-actions">
          <button class="table-btn" onclick="openMediaEditModal('${id}')">Изменить</button>
          <button class="table-btn delete" onclick="deleteMediaItem('${id}')">Удалить</button>
        </div>
      </td>
    </tr>
  `;
  }).join('');
}

function openMediaEditModal(id) {
  const modal = document.getElementById('mediaModal');
  const title = document.getElementById('mediaModalTitle');
  const form = document.getElementById('mediaEditForm');
  modal.style.display = 'flex';

  if (id) {
    const media = getDB(MEDIA_STORAGE_KEY, defaultMedia);
    const item = media.find(m => m.id === id);
    if (!item) return;
    title.textContent = `Редактирование: ${item.title}`;
    document.getElementById('editMediaId').value = item.id;
    document.getElementById('editMediaTitle').value = item.title;
    document.getElementById('editMediaType').value = item.type;
    document.getElementById('editMediaCar').value = item.car;
    document.getElementById('editMediaUrl').value = item.url;
    if (item.url) {
      updateMediaFilePreviewUI(item.url, item.url.split('/').pop(), 'Текущий файл');
    } else {
      updateMediaFilePreviewUI('');
    }
  } else {
    title.textContent = 'Добавить видеоматериал / Reels';
    form.reset();
    document.getElementById('editMediaId').value = '';
    updateMediaFilePreviewUI('');
  }
}

function closeMediaModal() {
  document.getElementById('mediaModal').style.display = 'none';
  clearMediaFilePreview();
}

async function saveMediaItem(e) {
  if (e && e.preventDefault) e.preventDefault();
  const idInput = document.getElementById('editMediaId').value;
  const media = getDB(MEDIA_STORAGE_KEY, defaultMedia);

  const rawTitle = document.getElementById('editMediaTitle').value.trim();
  if (!rawTitle) {
    showToast('Укажите название', 'Введите название ролика или Reels', 'warning');
    document.getElementById('editMediaTitle')?.focus();
    return;
  }

  const rawUrl = document.getElementById('editMediaUrl').value.trim();
  const mediaData = {
    id: idInput || ('med_' + Date.now()),
    title: rawTitle,
    type: document.getElementById('editMediaType').value || 'mp4',
    car: document.getElementById('editMediaCar').value.trim() || 'GTT Atelier Supercar',
    url: rawUrl || 'assets/videos/hero_burnout_action.mp4'
  };

  // 1. Direct reliable save to SQLite backend FIRST
  try {
    if (idInput) {
      await apiFetch(`/api/media/${encodeURIComponent(idInput)}`, {
        method: 'PUT',
        body: JSON.stringify(mediaData)
      });
    } else {
      const res = await apiFetch('/api/media', {
        method: 'POST',
        body: JSON.stringify(mediaData)
      });
      if (res && res.id) mediaData.id = res.id;
    }
  } catch (err) {
    if (!isNetworkOrOfflineError(err)) {
      console.error('[GTT API] Media save failed:', err);
      showToast('Ошибка сохранения', 'Не удалось сохранить видео в базе: ' + (err.message || err), 'error');
      return;
    }
    console.warn('[GTT API] Offline or static hosting: saving media locally in browser database');
  }

  // 2. Update local state
  if (idInput) {
    const idx = media.findIndex(m => m.id === idInput);
    if (idx !== -1) media[idx] = mediaData;
    else media.push(mediaData);
  } else {
    media.push(mediaData);
  }

  saveDB(MEDIA_STORAGE_KEY, media);

  // 3. Broadcast to official site
  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'media_updated', media });
    } catch (e) {}
  }

  renderMediaTable();
  closeMediaModal();

  showToast(
    idInput ? 'Медиа обновлено' : 'Медиа добавлено',
    `Видео «${mediaData.title}» сохранено в базе и применилось на сайте!`,
    'success'
  );

  recordAuditEvent({
    section: 'Медиатека / Reels',
    action: idInput ? 'Обновлено видео' : 'Добавлено видео',
    item: mediaData.title,
    details: `${mediaData.type.toUpperCase()} • ${mediaData.car}`
  });
}

async function deleteMediaItem(id) {
  if (!confirm('Удалить видео из медиатеки?')) return;

  // 1. Delete from SQLite backend FIRST
  try {
    await apiFetch(`/api/media/${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch (err) {
    if (!isNetworkOrOfflineError(err)) {
      console.error('[GTT API] Media delete failed:', err);
      showToast('Ошибка удаления', 'Не удалось удалить видео из базы: ' + (err.message || err), 'error');
      return;
    }
    console.warn('[GTT API] Offline or static hosting: deleting media locally in browser database');
  }

  // 2. Update local state
  const media = getDB(MEDIA_STORAGE_KEY, defaultMedia).filter(m => m.id !== id);
  saveDB(MEDIA_STORAGE_KEY, media);

  // 3. Broadcast to official site
  if (window.BroadcastChannel) {
    try {
      new BroadcastChannel('gtt_channel').postMessage({ type: 'media_updated', media });
    } catch (e) {}
  }

  renderMediaTable();
  showToast('Видео удалено', 'Медиаматериал удален из базы данных', 'info');

  recordAuditEvent({
    section: 'Медиатека / Reels',
    action: 'Удалено видео',
    item: id,
    details: 'Удалено из медиатеки'
  });
}

// ==========================================================================
// NOTIFICATION BELL & LIVE AUDIT TRAIL SYSTEM
// ==========================================================================
const AUDIT_STORAGE_KEY = 'gtt_admin_audit_log';

function getAuditLogs() {
  try {
    const raw = localStorage.getItem(AUDIT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveAuditLogs(logs) {
  try {
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(logs.slice(0, 50)));
  } catch (e) {}
}

let currentAuditFilter = 'all';

function getEventCategory(action) {
  const act = (action || '').toLowerCase();
  if (act.includes('удал') || act.includes('исключ')) return 'removed';
  if (act.includes('добав') || act.includes('внесен')) return 'added';
  if (act.includes('топ-4') || act.includes('слот') || act.includes('позиц')) return 'featured';
  return 'updated';
}

function filterAuditNotifications(filter, btn) {
  currentAuditFilter = filter || 'all';
  document.querySelectorAll('.notif-filter-chip').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderNotificationsDropdown(currentAuditFilter);
}

function recordAuditEvent({ section, action, item, details }) {
  const author = localStorage.getItem(USER_NAME_KEY) || 'gosha';
  const now = new Date();
  const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = now.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });

  const eventData = {
    id: 'audit_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
    section: section || 'Система',
    action: action || 'Изменение',
    item: item || '',
    details: details || '',
    author: author,
    time: timeStr,
    date: dateStr,
    timestamp: Date.now()
  };

  const logs = getAuditLogs();
  logs.unshift(eventData);
  saveAuditLogs(logs);

  updateAdminBellUI();
  // Duplicate popup card eliminated: only the single primary toast is shown on screen

  // Broadcast to other open tabs / windows in real time
  if (window.BroadcastChannel) {
    try {
      const ch = new BroadcastChannel('gtt_channel');
      ch.postMessage({ type: 'audit_event', eventData });
    } catch (e) {}
  }
}

function updateAdminBellUI() {
  const badge = document.getElementById('adminBellBadge');
  const totalBadge = document.getElementById('adminNotifTotalBadge');
  const logs = getAuditLogs();
  if (badge) {
    if (logs.length > 0) {
      badge.textContent = logs.length > 99 ? '99+' : logs.length;
      badge.style.display = 'inline-flex';
    } else {
      badge.style.display = 'none';
    }
  }
  if (totalBadge) {
    totalBadge.textContent = logs.length;
  }
}

function toggleAdminNotifications(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  const dropdown = document.getElementById('adminNotificationsDropdown');
  if (!dropdown) return;
  const isHidden = dropdown.style.display === 'none' || !dropdown.style.display;
  dropdown.style.display = isHidden ? 'block' : 'none';
  if (isHidden) {
    renderNotificationsDropdown(currentAuditFilter);
  }
}

function clearAdminNotifications() {
  localStorage.removeItem(AUDIT_STORAGE_KEY);
  updateAdminBellUI();
  const list = document.getElementById('adminNotifList');
  if (list) {
    list.innerHTML = `
      <div class="admin-notif-empty">
        <div style="font-size: 24px; margin-bottom: 6px;">📋</div>
        <div>Журнал очищен. Новые действия будут отображаться здесь.</div>
      </div>
    `;
  }
  showToast('Журнал очищен', 'История действий ателье успешно сброшена', 'info');
}

function renderNotificationsDropdown(filter = 'all') {
  const list = document.getElementById('adminNotifList');
  if (!list) return;
  let logs = getAuditLogs();

  if (filter && filter !== 'all') {
    logs = logs.filter(log => getEventCategory(log.action) === filter);
  }

  updateAdminBellUI();

  if (logs.length === 0) {
    const emptyLabels = {
      all: 'Журнал пуст. Все изменения проектов, рекордов и команды фиксируются здесь в реальном времени.',
      removed: 'В журнале нет удаленных объектов.',
      added: 'В журнале нет недавно добавленных объектов.',
      updated: 'В журнале нет измененных объектов.',
      featured: 'Порядок слотов ТОП-4 болидов не изменялся.'
    };
    list.innerHTML = `
      <div class="admin-notif-empty">
        <div style="font-size: 26px; margin-bottom: 8px;">📋</div>
        <div>${emptyLabels[filter] || emptyLabels.all}</div>
      </div>
    `;
    return;
  }

  const tagConfig = {
    removed: { cls: 'tag-removed', label: 'УБРАНО ИЗ БАЗЫ', icon: '🗑️' },
    added: { cls: 'tag-added', label: 'ДОБАВЛЕНО В БАЗУ', icon: '✨' },
    featured: { cls: 'tag-featured', label: 'ТОП-4 ФЛАГМАНЫ', icon: '⚡' },
    updated: { cls: 'tag-updated', label: 'ОСТАВЛЕНО / ИЗМЕНЕНО', icon: '✏️' }
  };

  list.innerHTML = logs.map(log => {
    const cat = getEventCategory(log.action);
    const tagInfo = tagConfig[cat] || tagConfig.updated;
    const section = escapeHTML(log.section);
    const action = escapeHTML(log.action);
    const time = escapeHTML(log.time);
    const date = escapeHTML(log.date || '');
    const item = escapeHTML(log.item);
    const details = log.details ? escapeHTML(log.details) : '';
    const author = escapeHTML(log.author);

    return `
    <div class="admin-notif-item item-cat-${cat}">
      <div class="admin-notif-topbar">
        <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
          <span class="admin-notif-action-tag ${tagInfo.cls}">${tagInfo.icon} ${tagInfo.label}</span>
          <span class="admin-notif-sec-pill">[${section}]</span>
        </div>
        <span class="admin-notif-time">${date ? date + ' ' : ''}${time}</span>
      </div>
      <div class="admin-notif-text">
        <div class="admin-notif-item-title">${item}</div>
        ${details ? `<div class="admin-notif-item-sub">${details}</div>` : ''}
      </div>
      <div class="admin-notif-footer">
        <span class="admin-notif-act-desc">${action}</span>
        <span class="admin-notif-author">👤 ${author}</span>
      </div>
    </div>
    `;
  }).join('');
}

// Deprecated: No more secondary duplicate popup card on screen
function showRightLiveNotification() {
  // Intentional no-op to eliminate redundant screen popups
}

// Close notifications dropdown when clicking outside
document.addEventListener('click', (e) => {
  const wrap = document.getElementById('adminBellWrap');
  const dropdown = document.getElementById('adminNotificationsDropdown');
  if (dropdown && dropdown.style.display !== 'none' && wrap && !wrap.contains(e.target)) {
    dropdown.style.display = 'none';
  }
});

// Global Exports
function exportDataJSON() {
  const exportBundle = {
    cars: getDB(ADMIN_STORAGE_KEY, defaultProjects),
    team: getDB(TEAM_STORAGE_KEY, defaultTeam),
    records: getDB(RECORDS_STORAGE_KEY, defaultRecords),
    media: getDB(MEDIA_STORAGE_KEY, defaultMedia),
    exportedAt: new Date().toISOString()
  };

  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportBundle, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `gtt_full_atelier_hub_${Date.now()}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();

  showToast('Экспорт базы', 'Резервная копия базы данных скачана в формате JSON', 'success');
}

window.handleAdminLogin = handleAdminLogin;
window.handleAdminLogout = handleAdminLogout;
window.switchAdminTab = switchAdminTab;

window.openCarEditModal = openCarEditModal;
window.closeCarEditModal = closeCarEditModal;
window.saveCarProject = saveCarProject;
window.deleteCarProject = deleteCarProject;

window.openGalleryPhotoModal = openGalleryPhotoModal;
window.closeGalleryPhotoModal = closeGalleryPhotoModal;
window.saveGalleryPhoto = saveGalleryPhoto;
window.deleteGalleryPhoto = deleteGalleryPhoto;

window.openTeamMemberModal = openTeamMemberModal;
window.closeTeamModal = closeTeamModal;
window.saveTeamMember = saveTeamMember;
window.deleteTeamMember = deleteTeamMember;

window.openRecordEditModal = openRecordEditModal;
window.closeRecordModal = closeRecordModal;
window.saveRecord = saveRecord;
window.deleteRecord = deleteRecord;

window.openMediaEditModal = openMediaEditModal;
window.closeMediaModal = closeMediaModal;
window.saveMediaItem = saveMediaItem;
window.deleteMediaItem = deleteMediaItem;

window.refreshTrafficAnalytics = refreshTrafficAnalytics;
window.resetTrafficAnalytics = resetTrafficAnalytics;

window.exportDataJSON = exportDataJSON;

// ================= MODULE 5: SETTINGS & SECURITY =================
async function populateSettingsInputs() {
  const urlDisplay = document.getElementById('secretUrlDisplay');
  if (urlDisplay) {
    try {
      const info = await apiFetch('/api/auth/gateway-info');
      if (info && info.adminUrl) {
        urlDisplay.textContent = info.adminUrl;
      }
    } catch (e) {
      urlDisplay.textContent = 'Не удалось загрузить ссылку шлюза';
    }
  }

}

window.rotateGatewayToken = async function() {
  if (!confirm('Перевыпустить секретный токен доступа? Старая ссылка перестанет работать, а все текущие сессии будут завершены.')) return;
  try {
    const res = await apiFetch('/api/auth/rotate-token', { method: 'POST' });
    const urlDisplay = document.getElementById('secretUrlDisplay');
    if (urlDisplay && res.adminUrl) {
      urlDisplay.textContent = res.adminUrl;
    }
    if (res.token) {
      inMemoryGateToken = res.token;
    }
    showToast('Токен перевыпущен', 'Новая секретная ссылка активна. Скопируйте её и войдите повторно.', 'success', 6000);
  } catch (err) {
    showToast('Ошибка', err.message || 'Не удалось перевыпустить токен', 'error');
  }
};

window.revokeAllAdminSessions = async function() {
  if (!confirm('Завершить все активные сессии администраторов?')) return;
  try {
    await apiFetch('/api/auth/revoke-all-sessions', { method: 'POST' });
    sessionStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem('gtt_session_token');
    showToast('Сессии завершены', 'Все активные сессии закрыты', 'info');
    checkAuth();
  } catch (err) {
    showToast('Ошибка', err.message || 'Не удалось завершить сессии', 'error');
  }
};

window.loadAdminAuditLogs = async function() {
  const box = document.getElementById('auditLogsContainer');
  if (!box) return;
  box.innerHTML = '<div style="color: rgba(255,255,255,0.5);">Загрузка журнала...</div>';
  try {
    const res = await apiFetch('/api/admin/audit?limit=50');
    const logs = Array.isArray(res?.logs) ? res.logs : [];
    if (!logs.length) {
      box.innerHTML = '<div style="color: rgba(255,255,255,0.5);">Событий пока нет.</div>';
      return;
    }
    box.innerHTML = logs.map(item => {
      const act = escapeHtml(item.action || '');
      const color = act.includes('failed') || act.includes('honeypot') ? '#f87171' : (act.includes('success') ? '#4ade80' : '#fb923c');
      return `<div style="display: grid; grid-template-columns: 145px 150px 90px 115px 1fr; gap: 8px; padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.06); align-items: center;">
        <span style="color: rgba(255,255,255,0.45);">${escapeHtml(item.created_at || '')}</span>
        <span style="color: ${color}; font-weight: 700;">${act}</span>
        <span style="color: #fff;">${escapeHtml(item.operator || '-')}</span>
        <span style="color: rgba(255,255,255,0.65);">${escapeHtml(item.ip || '')}</span>
        <span style="color: rgba(255,255,255,0.5); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${escapeHtml(item.details || '')}">${escapeHtml(item.details || '')}</span>
      </div>`;
    }).join('');
  } catch (err) {
    box.innerHTML = `<div style="color: #f87171;">Ошибка загрузки: ${escapeHtml(err.message || '')}</div>`;
  }
};

async function handlePasswordChange(e) {
  if (e && e.preventDefault) e.preventDefault();
  const currentInput = document.getElementById('currentPassInput');
  const newInput = document.getElementById('newPassInput');
  const statusEl = document.getElementById('passChangeStatus');
  if (!currentInput || !newInput || !statusEl) return;

  const enteredCurrent = currentInput.value.trim();
  const enteredNew = newInput.value.trim();

  if (!enteredCurrent) {
    statusEl.style.display = 'block';
    statusEl.style.background = 'rgba(239, 68, 68, 0.15)';
    statusEl.style.color = '#ef4444';
    statusEl.style.border = '1px solid rgba(239, 68, 68, 0.3)';
    statusEl.textContent = '❌ Введите текущий пароль доступа!';
    showToast('Ошибка пароля', 'Введите текущий пароль!', 'warning');
    currentInput.focus();
    return;
  }

  if (enteredNew.length < 8) {
    statusEl.style.display = 'block';
    statusEl.style.background = 'rgba(239, 68, 68, 0.15)';
    statusEl.style.color = '#ef4444';
    statusEl.style.border = '1px solid rgba(239, 68, 68, 0.3)';
    statusEl.textContent = '❌ Новый пароль должен содержать минимум 8 символов!';
    showToast('Ошибка пароля', 'Пароль должен содержать минимум 8 символов!', 'warning');
    newInput.focus();
    return;
  }

  try {
    await apiFetch('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({
        current_password: enteredCurrent,
        new_password: enteredNew
      })
    });
  } catch (err) {
    const serverErrorMsg = err.message || 'Не удалось обновить пароль на сервере';
    statusEl.style.display = 'block';
    statusEl.style.background = 'rgba(239, 68, 68, 0.15)';
    statusEl.style.color = '#ef4444';
    statusEl.style.border = '1px solid rgba(239, 68, 68, 0.3)';
    statusEl.textContent = '❌ Ошибка: ' + serverErrorMsg;
    showToast('Ошибка пароля', serverErrorMsg, 'error');
    return;
  }

  currentInput.value = '';
  newInput.value = '';

  recordAuditEvent({
    section: 'Безопасность',
    action: 'Обновлен пароль',
    item: 'Мастер-пароль GTT',
    details: 'Сохранён в SQLite в виде PBKDF2-хэша'
  });

  statusEl.style.display = 'block';
  statusEl.style.background = 'rgba(34, 197, 94, 0.15)';
  statusEl.style.color = '#22c55e';
  statusEl.style.border = '1px solid rgba(34, 197, 94, 0.3)';
  const successDesc = '✅ Новый пароль успешно установлен и сохранён в базе SQLite!';
  statusEl.textContent = successDesc;
  showToast('Пароль обновлен', successDesc, 'success');
}

window.handlePasswordChange = handlePasswordChange;
window.populateSettingsInputs = populateSettingsInputs;

// Car modal & file picker exports
window.openCarEditModal = openCarEditModal;
window.closeCarEditModal = closeCarEditModal;
window.saveCarProject = saveCarProject;
window.deleteCarProject = deleteCarProject;
window.triggerCarPhotoPicker = triggerCarPhotoPicker;
window.handleCarPhotoSelected = handleCarPhotoSelected;
window.handleCarVideoSelected = handleCarVideoSelected;
window.handleCarVideoPathInput = handleCarVideoPathInput;
window.clearCarVideoPreview = clearCarVideoPreview;
window.updateCarVideoPreviewUI = updateCarVideoPreviewUI;
window.handleCarPhotoPathInput = handleCarPhotoPathInput;
window.clearCarPhotoPreview = clearCarPhotoPreview;
window.autoTrimCurrentCarPhoto = autoTrimCurrentCarPhoto;
window.applyAdminCarFraming = applyAdminCarFraming;
window.detectSolidBordersFromImageData = detectSolidBordersFromImageData;
window.trimSolidImageBordersFromCanvas = trimSolidImageBordersFromCanvas;
window.withLocalAssetVersion = withLocalAssetVersion;

// Top-N Featured slots & row dragging exports
window.renderFeaturedSlots = renderFeaturedSlots;
window.handleFeaturedSlotSelectChange = handleFeaturedSlotSelectChange;
window.moveFeaturedSlot = moveFeaturedSlot;
window.syncFeaturedOrderToBackend = syncFeaturedOrderToBackend;
window.toggleCarFeatured = toggleCarFeatured;
window.insertCarIntoFeaturedSlot = insertCarIntoFeaturedSlot;
window.handleCarRowDragStart = handleCarRowDragStart;
window.handleCarRowDragEnd = handleCarRowDragEnd;
window.handleCarRowDragOver = handleCarRowDragOver;
window.handleCarRowDragLeave = handleCarRowDragLeave;
window.handleCarRowDrop = handleCarRowDrop;
window.reorderCarsInList = reorderCarsInList;
window.moveCarRowByOffset = moveCarRowByOffset;
window.handleSlotsAreaDragOver = handleSlotsAreaDragOver;
window.handleSlotsAreaDragLeave = handleSlotsAreaDragLeave;
window.handleDropIntoNewSlot = handleDropIntoNewSlot;
window.handleFeaturedDragStart = handleFeaturedDragStart;
window.handleFeaturedDragOver = handleFeaturedDragOver;
window.handleFeaturedDragLeave = handleFeaturedDragLeave;
window.handleFeaturedDrop = handleFeaturedDrop;
window.handleFeaturedDragEnd = handleFeaturedDragEnd;

// Team modal & photo exports
window.openTeamMemberModal = openTeamMemberModal;
window.closeTeamModal = closeTeamModal;
window.saveTeamMember = saveTeamMember;
window.deleteTeamMember = deleteTeamMember;
window.handleTeamPhotoSelected = handleTeamPhotoSelected;
window.handleTeamPhotoInput = handleTeamPhotoInput;
window.clearTeamPhotoPreview = clearTeamPhotoPreview;
window.handleTeamPhotoPositionChange = handleTeamPhotoPositionChange;
window.setTeamPhotoPreset = setTeamPhotoPreset;
window.updateTeamLiveCardPreview = updateTeamLiveCardPreview;
window.selectTeamMemberForInspection = selectTeamMemberForInspection;
window.handleTeamRowDragStart = handleTeamRowDragStart;
window.handleTeamRowDragEnd = handleTeamRowDragEnd;
window.handleTeamRowDragOver = handleTeamRowDragOver;
window.handleTeamRowDragLeave = handleTeamRowDragLeave;
window.handleTeamRowDrop = handleTeamRowDrop;
window.reorderTeamInList = reorderTeamInList;
window.moveTeamRowByOffset = moveTeamRowByOffset;

// Records modal & photo exports
window.openRecordEditModal = openRecordEditModal;
window.closeRecordModal = closeRecordModal;
window.saveRecord = saveRecord;
window.deleteRecord = deleteRecord;
window.handleRecordPhotoSelected = handleRecordPhotoSelected;
window.handleRecordPhotoInput = handleRecordPhotoInput;
window.clearRecordPhotoPreview = clearRecordPhotoPreview;
window.handleRecordPhotoPositionChange = handleRecordPhotoPositionChange;
window.setRecordPhotoPreset = setRecordPhotoPreset;

// Media modal & video exports
window.openMediaEditModal = openMediaEditModal;
window.closeMediaModal = closeMediaModal;
window.saveMediaItem = saveMediaItem;
window.deleteMediaItem = deleteMediaItem;
window.handleMediaFileSelected = handleMediaFileSelected;
window.handleMediaFileInput = handleMediaFileInput;
window.clearMediaFilePreview = clearMediaFilePreview;
window.updateMediaFilePreviewUI = updateMediaFilePreviewUI;

// Gallery modal & photo exports
window.triggerGalleryPhotoPicker = triggerGalleryPhotoPicker;
window.handleGalleryPhotoSelected = handleGalleryPhotoSelected;
window.openGalleryPhotoModal = openGalleryPhotoModal;
window.closeGalleryPhotoModal = closeGalleryPhotoModal;
window.saveGalleryPhoto = saveGalleryPhoto;
window.deleteGalleryPhoto = deleteGalleryPhoto;

// ================= PARTNERS CRUD MODULE =================

function renderPartnersTable() {
  let partners = getDB(PARTNERS_STORAGE_KEY, defaultPartners);
  if (!Array.isArray(partners)) {
    partners = defaultPartners;
    saveDB(PARTNERS_STORAGE_KEY, partners);
  } else {
    let updated = false;
    partners = partners.map(p => {
      if (!p.logo || p.logo.includes('partners_banner.png') || p.logo.endsWith('.svg') || p.logo === '#') {
        const match = defaultPartners.find(d => d.id === p.id);
        if (match) {
          updated = true;
          return { ...p, logo: match.logo };
        }
      }
      return p;
    });
    if (updated) {
      saveDB(PARTNERS_STORAGE_KEY, partners);
    }
  }

  const tbody = document.getElementById('partnersTableBody');
  if (!tbody) return;

  partners.sort((a, b) => (parseInt(a.sort_order || 0) - parseInt(b.sort_order || 0)));

  tbody.innerHTML = partners.map((p, idx) => {
    const id = escapeJS(p.id);
    const name = escapeHTML(p.name);
    const category = escapeHTML(p.category || 'Партнер');
    const desc = escapeHTML(p.desc || '');
    const sortOrder = parseInt(p.sort_order || idx + 1);
    const isActive = (p.is_active === 1 || p.is_active === true || p.is_active === '1');
    const statusHtml = isActive 
      ? '<span style="color: #22c55e; font-size: 11.5px; font-weight: 600;">● Активен</span>'
      : '<span style="color: #64748b; font-size: 11.5px;">Скрыт</span>';

    const logoSrc = p.logo ? escapeHTML(p.logo) : '';
    const monogram = escapeHTML(p.name ? p.name.substring(0, 2).toUpperCase() : 'PT');
    const hasRealLogo = logoSrc && logoSrc !== '#' && !logoSrc.includes('partners_banner.png');
    const logoHtml = hasRealLogo
      ? `<div style="width: 44px; height: 44px; border-radius: 8px; background: rgba(0,0,0,0.6); border: 1px solid rgba(255,255,255,0.12); display: flex; align-items: center; justify-content: center; padding: 4px; overflow: hidden; margin: 0 auto;">
           <img src="${logoSrc}" alt="${name}" style="max-width: 100%; max-height: 100%; object-fit: contain;" onerror="this.parentElement.replaceChildren(document.createTextNode(this.alt.slice(0, 2).toUpperCase()));">
         </div>`
      : `<div style="width: 44px; height: 44px; border-radius: 8px; background: rgba(234, 91, 12, 0.1); border: 1px dashed rgba(234, 91, 12, 0.35); display: flex; align-items: center; justify-content: center; margin: 0 auto;">
           <span style="font-family: var(--font-mono); font-size: 12px; font-weight: 800; color: var(--gtt-orange);">${monogram}</span>
         </div>`;

    return `
    <tr>
      <td style="color: var(--text-dim); font-family: var(--font-mono); text-align: center;">${idx + 1}</td>
      <td style="text-align: center;">${logoHtml}</td>
      <td>
        <div style="font-weight: 700; color: #fff;">${name}</div>
        ${/^https?:\/\//i.test(p.link || '') ? `<a href="${escapeHTML(p.link)}" target="_blank" rel="noopener" style="font-size: 11px; color: #38bdf8; text-decoration: none;">Перейти ↗</a>` : ''}
      </td>
      <td><span class="tag-pill" style="color: var(--gtt-orange); border-color: rgba(255,100,37,0.3); font-size: 10.5px;">${category}</span></td>
      <td style="font-size: 12.5px; color: var(--text-muted); line-height: 1.45; max-width: 300px;">
        ${desc}
      </td>
      <td style="font-family: var(--font-mono); font-size: 12px; color: var(--text-dim); text-align: center;">${sortOrder}</td>
      <td>${statusHtml}</td>
      <td>
        <div class="row-actions">
          <button class="table-btn" onclick="openPartnerModal('${id}')">Изменить</button>
          <button class="table-btn delete" onclick="deletePartner('${id}')">Удалить</button>
        </div>
      </td>
    </tr>
    `;
  }).join('');
}

function updatePartnerLogoPreview(url) {
  const box = document.getElementById('partnerLogoPreviewBox');
  const img = document.getElementById('partnerLogoPreviewImg');
  const txt = document.getElementById('partnerLogoPreviewText');
  if (!box || !img) return;
  const cleanUrl = (url || '').trim();
  if (cleanUrl && cleanUrl !== '#' && !cleanUrl.includes('partners_banner.png')) {
    img.src = cleanUrl;
    img.style.display = 'block';
    if (txt) txt.textContent = cleanUrl.startsWith('data:') ? 'Пользовательское изображение (Base64)' : cleanUrl;
    box.style.display = 'flex';
  } else {
    img.src = '';
    img.style.display = 'none';
    if (txt) txt.textContent = 'Маленькая картинка / логотип не заданы (будет использована стильная монограмма)';
    box.style.display = 'flex';
  }
}
window.updatePartnerLogoPreview = updatePartnerLogoPreview;

function openPartnerModal(id) {
  const modal = document.getElementById('partnerModal');
  const title = document.getElementById('partnerModalTitle');
  const form = document.getElementById('partnerForm');
  if (!modal) return;
  modal.style.display = 'flex';

  if (id) {
    const partners = getDB(PARTNERS_STORAGE_KEY, defaultPartners);
    const p = partners.find(item => item.id === id);
    if (!p) return;
    title.textContent = `Редактирование: ${p.name}`;
    document.getElementById('editPartnerId').value = p.id;
    document.getElementById('editPartnerName').value = p.name || '';
    document.getElementById('editPartnerCategory').value = p.category || '';
    document.getElementById('editPartnerSortOrder').value = p.sort_order || 0;
    document.getElementById('editPartnerDesc').value = p.desc || '';
    document.getElementById('editPartnerLink').value = p.link || '';
    document.getElementById('editPartnerLogo').value = p.logo || '';
    updatePartnerLogoPreview(p.logo || '');
    document.getElementById('editPartnerIsActive').checked = (p.is_active === 1 || p.is_active === true || p.is_active === '1');
  } else {
    title.textContent = 'Добавить нового партнера';
    if (form) form.reset();
    document.getElementById('editPartnerId').value = '';
    document.getElementById('editPartnerSortOrder').value = 0;
    document.getElementById('editPartnerLogo').value = '';
    updatePartnerLogoPreview('');
    document.getElementById('editPartnerIsActive').checked = true;
  }
}

function closePartnerModal() {
  const modal = document.getElementById('partnerModal');
  if (modal) modal.style.display = 'none';
}

function handlePartnerLogoSelected(event) {
  const file = event.target.files[0];
  if (!file) return;
  const input = document.getElementById('editPartnerLogo');
  const reader = new FileReader();
  reader.onload = async (e) => {
    let base64 = e.target.result;
    try {
      base64 = await compressImageClientSide(base64, 400, 300, 0.85);
    } catch (err) {}
    if (input) input.value = base64;
    updatePartnerLogoPreview(base64);
    showToast('Логотип загружен', `Файл «${file.name}» оптимизирован для витрины`, 'success');
  };
  reader.readAsDataURL(file);
}

async function savePartner(e) {
  if (e && e.preventDefault) e.preventDefault();
  const idInput = document.getElementById('editPartnerId').value;
  const rawName = document.getElementById('editPartnerName').value.trim();
  const rawCategory = document.getElementById('editPartnerCategory').value.trim();

  if (!rawName) {
    showToast('Укажите название', 'Введите имя бренда или партнера', 'warning');
    document.getElementById('editPartnerName')?.focus();
    return;
  }

  const partnerData = {
    id: idInput || ('prt_' + Date.now()),
    name: rawName,
    category: rawCategory || 'Технические партнеры',
    sort_order: parseInt(document.getElementById('editPartnerSortOrder').value) || 0,
    desc: document.getElementById('editPartnerDesc').value.trim(),
    link: document.getElementById('editPartnerLink').value.trim() || '#',
    logo: document.getElementById('editPartnerLogo').value.trim() || 'assets/photos/partners_banner.png',
    is_active: document.getElementById('editPartnerIsActive').checked ? 1 : 0
  };

  // 1. OPTIMISTIC INSTANT UPDATE (0ms)
  const partners = getDB(PARTNERS_STORAGE_KEY, defaultPartners);
  const existingIdx = partners.findIndex(p => p.id === partnerData.id);

  if (existingIdx !== -1) {
    partners[existingIdx] = partnerData;
  } else {
    partners.push(partnerData);
  }
  saveDB(PARTNERS_STORAGE_KEY, partners);

  // 2. Real-time broadcast sync across all browser tabs
  if (window.BroadcastChannel) {
    try {
      const ch = new BroadcastChannel('gtt_channel');
      ch.postMessage({ type: 'partners_updated', partners: partners });
    } catch (bcErr) {}
  }

  closePartnerModal();
  renderPartnersTable();
  showToast(
    'Партнер сохранен',
    `Данные партнера «${partnerData.name}» успешно сохранены и применены!`,
    'success',
    4200,
    partnerData.logo,
    'ПАРТНЕР GTT'
  );

  // 3. Background non-blocking sync to SQLite backend
  (async () => {
    try {
      const method = idInput ? 'PUT' : 'POST';
      const url = idInput ? `/api/partners/${encodeURIComponent(partnerData.id)}` : '/api/partners';
      await apiFetch(url, {
        method: method,
        body: JSON.stringify(partnerData)
      });
    } catch (err) {
      console.warn('[GTT API] Partner backend save note:', err);
    }
  })();
}

async function deletePartner(id) {
  if (!confirm('Вы уверены, что хотите удалить этого партнера?')) return;

  // 1. Backend delete first
  try {
    await apiFetch(`/api/partners/${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch (err) {
    if (!isNetworkOrOfflineError(err)) {
      console.error('[GTT API] Partner delete failed:', err);
      showToast('Ошибка удаления', 'Не удалось удалить партнера из базы: ' + (err.message || err), 'error');
      return;
    }
    console.warn('[GTT API] Offline or static hosting: deleting partner locally in browser database');
  }

  // 2. Local state
  const partners = getDB(PARTNERS_STORAGE_KEY, defaultPartners);
  const updated = partners.filter(p => p.id !== id);
  saveDB(PARTNERS_STORAGE_KEY, updated);

  if (window.BroadcastChannel) {
    try {
      const ch = new BroadcastChannel('gtt_channel');
      ch.postMessage({ type: 'partners_updated', partners: updated });
    } catch (bcErr) {}
  }

  renderPartnersTable();
  showToast('Удалено', 'Партнер успешно удален из базы', 'info');
}

// Partner module exports
window.renderPartnersTable = renderPartnersTable;
window.openPartnerModal = openPartnerModal;
window.closePartnerModal = closePartnerModal;
window.savePartner = savePartner;
window.deletePartner = deletePartner;
window.handlePartnerLogoSelected = handlePartnerLogoSelected;

// Notification Bell & Audit Trail exports
window.toggleAdminNotifications = toggleAdminNotifications;
window.clearAdminNotifications = clearAdminNotifications;
window.updateAdminBellUI = updateAdminBellUI;

// ================= MOTO SHOWCASE BANNERS MANAGER =================
const MOTO_BANNERS_STORAGE_KEY = 'gtt_moto_banners';
const defaultMotoBanners = {
  banner1: {
    img: 'assets/moto/bmw_m1000rr_cafe.jpg',
    badge: 'FLAGSHIP // BMW M1000RR GOSHATURBOTECH',
    object_position: 'center 50%'
  },
  banner2: {
    img: 'assets/moto/gtt_superbikes_trio_night.jpg',
    badge: 'GTT MOTORSPORT FLEET',
    object_position: 'center 50%'
  }
};

async function loadMotoBanners() {
  let banners = defaultMotoBanners;
  try {
    const raw = localStorage.getItem(MOTO_BANNERS_STORAGE_KEY);
    if (raw) banners = JSON.parse(raw);
  } catch (e) {}

  try {
    const serverData = await apiFetch('/api/moto/banners');
    if (serverData && (serverData.banner1 || serverData.banner2)) {
      banners = serverData;
      localStorage.setItem(MOTO_BANNERS_STORAGE_KEY, JSON.stringify(banners));
    }
  } catch (err) {}

  const b1 = banners.banner1 || defaultMotoBanners.banner1;
  const b2 = banners.banner2 || defaultMotoBanners.banner2;

  // Banner 1
  const b1Url = document.getElementById('adminMotoBanner1Url');
  const b1Badge = document.getElementById('adminMotoBanner1Badge');
  const b1Img = document.getElementById('adminMotoBanner1Preview');
  const b1BadgePrev = document.getElementById('adminMotoBanner1BadgePreview');
  if (b1Url) b1Url.value = b1.img || '';
  if (b1Badge) b1Badge.value = b1.badge || '';
  if (b1Img && b1.img) b1Img.src = b1.img;
  if (b1BadgePrev && b1.badge) b1BadgePrev.textContent = b1.badge;
  const pos1 = b1.object_position || 'center 50%';
  const match1 = pos1.match(/(\d+)%/);
  const num1 = match1 ? parseInt(match1[1], 10) : 50;
  handleMotoBannerPosChange(1, num1);

  // Banner 2
  const b2Url = document.getElementById('adminMotoBanner2Url');
  const b2Badge = document.getElementById('adminMotoBanner2Badge');
  const b2Img = document.getElementById('adminMotoBanner2Preview');
  const b2BadgePrev = document.getElementById('adminMotoBanner2BadgePreview');
  if (b2Url) b2Url.value = b2.img || '';
  if (b2Badge) b2Badge.value = b2.badge || '';
  if (b2Img && b2.img) b2Img.src = b2.img;
  if (b2BadgePrev && b2.badge) b2BadgePrev.textContent = b2.badge;
  const pos2 = b2.object_position || 'center 50%';
  const match2 = pos2.match(/(\d+)%/);
  const num2 = match2 ? parseInt(match2[1], 10) : 50;
  handleMotoBannerPosChange(2, num2);
}

function handleMotoBannerPosChange(idx, val) {
  const parsed = parseInt(val, 10);
  const num = Number.isNaN(parsed) ? 50 : Math.max(0, Math.min(100, parsed));
  const badge = document.getElementById(`motoBanner${idx}PosBadge`);
  const slider = document.getElementById(`adminMotoBanner${idx}Slider`);
  const hidden = document.getElementById(`adminMotoBanner${idx}Pos`);
  const preview = document.getElementById(`adminMotoBanner${idx}Preview`);
  const posString = `center ${num}%`;
  if (badge) badge.textContent = `${num}%`;
  if (slider && slider.value !== String(num)) slider.value = num;
  if (hidden) hidden.value = posString;
  if (preview) preview.style.objectPosition = posString;
}

function setMotoBannerPreset(idx, preset) {
  let val = 50;
  if (preset === 'top') val = 15;
  if (preset === 'center') val = 50;
  if (preset === 'bottom') val = 75;
  handleMotoBannerPosChange(idx, val);
}

function handleMotoBannerUrlInput(idx, val) {
  const trimmed = (val || '').trim();
  const preview = document.getElementById(`adminMotoBanner${idx}Preview`);
  if (preview && trimmed) {
    preview.src = trimmed;
  }
}

function handleMotoBannerFileSelected(idx, e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  handleGenericUpload(file, {
    inputId: `adminMotoBanner${idx}Url`,
    previewImgId: `adminMotoBanner${idx}Preview`,
    folder: 'photos',
    isVideo: false,
    successMsg: `Баннер #${idx} «${file.name}» загружен`
  });
}

async function saveMotoBanners() {
  const banner1 = {
    img: document.getElementById('adminMotoBanner1Url')?.value.trim() || 'assets/moto/bmw_m1000rr_cafe.jpg',
    badge: document.getElementById('adminMotoBanner1Badge')?.value.trim() || 'FLAGSHIP // BMW M1000RR GOSHATURBOTECH',
    object_position: document.getElementById('adminMotoBanner1Pos')?.value || 'center 50%'
  };
  const banner2 = {
    img: document.getElementById('adminMotoBanner2Url')?.value.trim() || 'assets/moto/gtt_superbikes_trio_night.jpg',
    badge: document.getElementById('adminMotoBanner2Badge')?.value.trim() || 'GTT MOTORSPORT FLEET',
    object_position: document.getElementById('adminMotoBanner2Pos')?.value || 'center 50%'
  };

  const payload = { banner1, banner2 };
  localStorage.setItem(MOTO_BANNERS_STORAGE_KEY, JSON.stringify(payload));

  if (window.BroadcastChannel) {
    try {
      const ch = new BroadcastChannel('gtt_channel');
      ch.postMessage({ type: 'moto_banners_updated', banners: payload });
    } catch (e) {}
  }

  try {
    await apiFetch('/api/moto/banners', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    showToast('Баннеры Moto сохранены', 'Фото и кадрирование баннеров применены на сайте!', 'success');
  } catch (err) {
    showToast('Сохранено локально', 'Синхронизация с сервером будет повторена позже', 'warning');
  }

  recordAuditEvent({
    section: 'Moto Division',
    action: 'Обновлены фото баннеров',
    item: 'M1000RR & Мотопарк GTT',
    details: 'Настроено кадрирование по высоте'
  });
}

// ================= MOTO CRUD MODULE =================

function renderMotoTable() {
  loadMotoBanners();
  let moto = getDB(MOTO_STORAGE_KEY, defaultMoto);
  const tbody = document.getElementById('motoTableBody');
  if (!tbody) return;

  let needSave = false;
  moto = moto.map(m => {
    if (m.img && (m.img.includes('partners_banner') || m.img.includes('placeholder'))) {
      needSave = true;
      m.img = '';
    }
    return m;
  });
  if (needSave) {
    saveDB(MOTO_STORAGE_KEY, moto);
  }

  moto.sort((a, b) => (parseInt(a.sort_order || 0) - parseInt(b.sort_order || 0)));

  tbody.innerHTML = moto.map((m, idx) => {
    const id = escapeJS(m.id);
    const title = escapeHTML(m.title);
    const code = escapeHTML(m.code || 'GTT MOTO');
    const desc = escapeHTML(m.desc || '');
    const bullets = (m.bullets || '').split('\n').filter(Boolean).map(b => `<div style="font-size: 11.5px; color: #94a3b8;">• ${escapeHTML(b)}</div>`).join('');
    const sortOrder = parseInt(m.sort_order || idx + 1);
    const isActive = (m.is_active === 1 || m.is_active === true || m.is_active === '1');
    const statusHtml = isActive 
      ? '<span style="color: #22c55e; font-size: 11.5px; font-weight: 600;">● Опубликован</span>'
      : '<span style="color: #64748b; font-size: 11.5px;">Скрыт</span>';

    return `
    <tr>
      <td style="color: var(--text-dim); font-family: var(--font-mono);">${idx + 1}</td>
      <td>
        <div style="display: flex; align-items: center; gap: 10px;">
          ${m.img ? `
            <div style="width: 50px; height: 36px; border-radius: 4px; overflow: hidden; background: #000; border: 1px solid rgba(255,255,255,0.12); flex-shrink: 0;">
              <img src="${escapeHTML(m.img)}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover; object-position: ${escapeHTML(m.object_position || m.objectPosition || 'center 50%')};" onerror="this.style.display='none'">
            </div>
          ` : ''}
          <div>
            <div style="font-weight: 700; color: #fff;">${title}</div>
            ${m.img ? `<div style="font-size: 10.5px; color: var(--text-dim); max-width: 170px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHTML(m.img)}</div>` : ''}
          </div>
        </div>
      </td>
      <td><span class="tag-pill" style="color: var(--gtt-cyan); border-color: rgba(56,189,248,0.3); font-size: 10.5px;">${code}</span></td>
      <td style="font-size: 12.5px; color: var(--text-muted); line-height: 1.45; max-width: 340px;">
        <div style="margin-bottom: 4px;">${desc}</div>
        ${bullets}
      </td>
      <td style="font-family: var(--font-mono); font-size: 12px; color: var(--text-dim); text-align: center;">${sortOrder}</td>
      <td>${statusHtml}</td>
      <td>
        <div class="row-actions">
          <button class="table-btn" onclick="openMotoModal('${id}')">Изменить</button>
          <button class="table-btn delete" onclick="deleteMoto('${id}')">Удалить</button>
        </div>
      </td>
    </tr>
    `;
  }).join('');
}

function updateMotoPhotoPreview(url) {
  const imgEl = document.getElementById('motoPhotoPreviewImg');
  const textEl = document.getElementById('motoPhotoPreviewText');
  const placeholderEl = document.getElementById('motoPhotoPlaceholderText');
  if (!imgEl || !textEl) return;
  const clean = (url || '').trim();
  const objPos = document.getElementById('editMotoObjectPosition')?.value || 'center 50%';

  imgEl.onerror = () => {
    imgEl.style.display = 'none';
    if (placeholderEl) {
      placeholderEl.style.display = 'block';
      placeholderEl.innerHTML = '<span style="color: #ef4444; font-weight: 600;">⚠️ Файл не может быть отображен в браузере. Поддерживаются только JPG, PNG, WebP и AVIF (исходные файлы Photoshop .PSD требуют экспорта в JPG).</span>';
    }
  };

  if (clean) {
    imgEl.src = clean;
    imgEl.style.display = 'block';
    imgEl.style.objectPosition = objPos;
    if (placeholderEl) placeholderEl.style.display = 'none';
    textEl.textContent = clean.startsWith('data:') ? 'Файл загружен (Base64)' : clean;
  } else {
    imgEl.src = '';
    imgEl.style.display = 'none';
    if (placeholderEl) {
      placeholderEl.style.display = 'block';
      placeholderEl.innerHTML = 'Предпросмотр фото мотоцикла отобразится здесь (рекомендуются форматы: JPG, PNG, WebP)';
    }
    textEl.textContent = 'Файл не выбран';
  }
}

function handleMotoPhotoPositionChange(val) {
  const parsed = parseInt(val, 10);
  const num = Number.isNaN(parsed) ? 50 : Math.max(0, Math.min(100, parsed));
  const posStr = `center ${num}%`;

  const hiddenInput = document.getElementById('editMotoObjectPosition');
  if (hiddenInput) hiddenInput.value = posStr;

  const slider = document.getElementById('editMotoPositionY');
  if (slider && String(slider.value) !== String(num)) slider.value = num;

  const display = document.getElementById('motoPosValueDisplay');
  if (display) display.textContent = `${num}%`;

  const previewImg = document.getElementById('motoPhotoPreviewImg');
  if (previewImg) {
    previewImg.style.objectPosition = posStr;
  }
}

function setMotoPhotoPreset(preset) {
  let val = 50;
  if (preset === 'top') val = 15;
  else if (preset === 'center') val = 50;
  else if (preset === 'bottom') val = 80;

  handleMotoPhotoPositionChange(val);
}

function clearMotoPhotoPreview() {
  const input = document.getElementById('editMotoImg');
  const fileInput = document.getElementById('motoPhotoFileInput');
  if (input) input.value = '';
  if (fileInput) fileInput.value = '';
  handleMotoPhotoPositionChange(50);
  updateMotoPhotoPreview('');
}

function handleMotoPhotoSelected(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const fileNameLower = (file.name || '').toLowerCase();
  const unsupportedExts = /\.(psd|ai|eps|pdf|tiff|tif|raw|cr2|nef|dng)$/i;
  if (unsupportedExts.test(fileNameLower)) {
    const extMatch = fileNameLower.match(/\.([a-z0-9]+)$/);
    const ext = extMatch ? extMatch[1].toUpperCase() : 'файла';
    showToast(
      `Формат ${ext} не поддерживается`,
      `Браузеры не умеют отображать файлы Photoshop (${ext}). В Photoshop нажмите «Файл → Экспортировать как... → JPG» и загрузите полученный JPG.`,
      'warning',
      8000
    );
    if (event.target) event.target.value = '';
    return;
  }

  const isKnownWebImg = /\.(jpg|jpeg|png|webp|avif|gif|svg)$/i.test(fileNameLower);
  const isImageMime = file.type && file.type.startsWith('image/') && !file.type.includes('photoshop') && !file.type.includes('psd');
  if (!isKnownWebImg && !isImageMime) {
    showToast('Неверный формат', 'Пожалуйста, выберите изображение в формате JPG, PNG или WebP', 'warning', 6000);
    if (event.target) event.target.value = '';
    return;
  }

  const input = document.getElementById('editMotoImg');
  const reader = new FileReader();
  reader.onload = async (e) => {
    let base64 = e.target.result;
    try {
      base64 = await compressImageClientSide(base64, 1400, 900, 0.88);
    } catch (err) {}
    if (input) input.value = base64;
    updateMotoPhotoPreview(base64);
    showToast('Фото загружено', `Файл «${file.name}» готов к сохранению`, 'success');
  };
  reader.readAsDataURL(file);
}

function openMotoModal(id) {
  const modal = document.getElementById('motoModal');
  const title = document.getElementById('motoModalTitle');
  const form = document.getElementById('motoForm');
  if (!modal) return;
  modal.style.display = 'flex';

  if (id) {
    const moto = getDB(MOTO_STORAGE_KEY, defaultMoto);
    const m = moto.find(item => item.id === id);
    if (!m) return;
    title.textContent = `Редактирование: ${m.title}`;
    document.getElementById('editMotoId').value = m.id;
    document.getElementById('editMotoTitle').value = m.title || '';
    document.getElementById('editMotoCode').value = m.code || '';
    document.getElementById('editMotoSortOrder').value = m.sort_order || 0;
    document.getElementById('editMotoDesc').value = m.desc || '';
    document.getElementById('editMotoBullets').value = m.bullets || '';
    document.getElementById('editMotoImg').value = m.img || '';

    const rawPos = m.object_position || m.objectPosition || 'center 50%';
    let currentY = 50;
    const match = rawPos.match(/(\d+)%/);
    if (match) currentY = parseInt(match[1], 10);
    else if (rawPos.includes('top')) currentY = 15;
    else if (rawPos.includes('bottom')) currentY = 80;
    else if (rawPos.includes('center')) currentY = 50;
    handleMotoPhotoPositionChange(currentY);
    updateMotoPhotoPreview(m.img || '');

    document.getElementById('editMotoIsActive').checked = (m.is_active === 1 || m.is_active === true || m.is_active === '1');
  } else {
    title.textContent = 'Добавить новый мотопроект';
    if (form) form.reset();
    document.getElementById('editMotoId').value = '';
    document.getElementById('editMotoSortOrder').value = 0;
    document.getElementById('editMotoImg').value = '';
    handleMotoPhotoPositionChange(50);
    updateMotoPhotoPreview('');
    document.getElementById('editMotoIsActive').checked = false;
  }
}

function closeMotoModal() {
  const modal = document.getElementById('motoModal');
  if (modal) modal.style.display = 'none';
}

async function saveMoto(e) {
  if (e) e.preventDefault();
  const id = document.getElementById('editMotoId').value;
  const title = document.getElementById('editMotoTitle').value.trim();
  const code = document.getElementById('editMotoCode').value.trim();
  const sortOrder = parseInt(document.getElementById('editMotoSortOrder').value || 0);
  const desc = document.getElementById('editMotoDesc').value.trim();
  const bullets = document.getElementById('editMotoBullets').value.trim();
  const img = document.getElementById('editMotoImg').value.trim();
  const objPos = document.getElementById('editMotoObjectPosition')?.value || 'center 50%';
  const isActive = document.getElementById('editMotoIsActive').checked ? 1 : 0;

  if (!title || !code) {
    showToast('Ошибка', 'Укажите название и код мотопроекта', 'error');
    return;
  }

  const motoList = getDB(MOTO_STORAGE_KEY, defaultMoto).slice();
  let payload;

  if (id) {
    const existingIdx = motoList.findIndex(m => m.id === id);
    payload = {
      id,
      title,
      code,
      desc,
      bullets,
      img,
      object_position: objPos,
      objectPosition: objPos,
      sort_order: sortOrder,
      is_active: isActive
    };
    if (existingIdx !== -1) {
      motoList[existingIdx] = payload;
    } else {
      motoList.push(payload);
    }
  } else {
    const newId = 'moto_' + Date.now();
    payload = {
      id: newId,
      title,
      code,
      desc,
      bullets,
      img,
      object_position: objPos,
      objectPosition: objPos,
      sort_order: sortOrder || motoList.length + 1,
      is_active: isActive
    };
    motoList.push(payload);
  }

  try {
    const method = id ? 'PUT' : 'POST';
    const url = id ? `/api/moto/${id}` : '/api/moto';
    const res = await apiFetch(url, {
      method,
      body: JSON.stringify(payload)
    });
    if (res && (res.id || res.status === 'ok' || !res.error)) {
      saveDB(MOTO_STORAGE_KEY, motoList);
      renderMotoTable();
      closeMotoModal();

      if (window.BroadcastChannel) {
        try {
          const ch = new BroadcastChannel('gtt_channel');
          ch.postMessage({ type: 'moto_updated', moto: motoList });
        } catch (bcErr) {}
      }
      showToast('Успешно', `Мотопроект "${title}" сохранен в БД`, 'success');
      addAuditNotification('updated', `Мотопроект: ${title} (${code})`);
    }
  } catch (err) {
    showToast('Ошибка', err.message || 'Мотопроект не сохранён', 'error');
  }
}

async function deleteMoto(id) {
  if (!confirm('Вы уверены, что хотите удалить этот мотопроект?')) return;
  const motoList = getDB(MOTO_STORAGE_KEY, defaultMoto);
  const m = motoList.find(item => item.id === id);
  const title = m ? m.title : id;
  const filtered = motoList.filter(item => item.id !== id);
  saveDB(MOTO_STORAGE_KEY, filtered);
  renderMotoTable();

  if (window.BroadcastChannel) {
    try {
      const ch = new BroadcastChannel('gtt_channel');
      ch.postMessage({ type: 'moto_updated', moto: filtered });
    } catch (bcErr) {}
  }

  try {
    const res = await apiFetch(`/api/moto/${id}`, { method: 'DELETE' });
    if (res && (res.status === 'ok' || !res.error)) {
      showToast('Удалено', `Мотопроект "${title}" удален из базы данных`, 'info');
      addAuditNotification('removed', `Удален мотопроект: ${title}`);
    }
  } catch (err) {
    showToast('Удалено локально', 'Удалено из памяти браузера', 'warning');
  }
}

// Moto module exports
window.renderMotoTable = renderMotoTable;
window.openMotoModal = openMotoModal;
window.closeMotoModal = closeMotoModal;
window.saveMoto = saveMoto;
window.deleteMoto = deleteMoto;
window.handleMotoPhotoSelected = handleMotoPhotoSelected;
window.updateMotoPhotoPreview = updateMotoPhotoPreview;
window.handleMotoPhotoPositionChange = handleMotoPhotoPositionChange;
window.setMotoPhotoPreset = setMotoPhotoPreset;
window.clearMotoPhotoPreview = clearMotoPhotoPreview;
window.loadMotoBanners = loadMotoBanners;
window.saveMotoBanners = saveMotoBanners;
window.handleMotoBannerPosChange = handleMotoBannerPosChange;
window.setMotoBannerPreset = setMotoBannerPreset;
window.handleMotoBannerUrlInput = handleMotoBannerUrlInput;
window.handleMotoBannerFileSelected = handleMotoBannerFileSelected;

// Gallery Framing & Preview Exports
window.handleGalleryPhotoInput = handleGalleryPhotoInput;
window.clearGalleryPhotoPreview = clearGalleryPhotoPreview;
window.handleGalleryPhotoPositionChange = handleGalleryPhotoPositionChange;
window.setGalleryPhotoPreset = setGalleryPhotoPreset;

// Car Framing & Preview Exports
window.parseAdminCarObjectPositionY = parseAdminCarObjectPositionY;
window.applyAdminCarFraming = applyAdminCarFraming;
window.syncCarPreviewFraming = syncCarPreviewFraming;
window.handleCarPhotoPositionChange = handleCarPhotoPositionChange;
window.setCarPhotoPreset = setCarPhotoPreset;
window.handleCarImgPreviewError = handleCarImgPreviewError;
window.renderCarsTable = renderCarsTable;

// Project Name Auto-Translate & Edit Exports
window.handleNameRuInput = handleNameRuInput;
window.toggleManualNameEn = toggleManualNameEn;
window.handleManualNameEnInput = handleManualNameEnInput;
window.autoTranslateRuToEn = autoTranslateRuToEn;
window.togglePasswordVisibility = togglePasswordVisibility;
window.copySecretAdminUrl = copySecretAdminUrl;
window.switchAdminTab = switchAdminTab;
window.updateTabStripScrollFade = updateTabStripScrollFade;
window.initDraggableAdminTabs = initDraggableAdminTabs;
window.initFeaturedPointerEvents = initFeaturedPointerEvents;
window.initAdminModalContainment = initAdminModalContainment;
window.syncAdminModalOpenState = syncAdminModalOpenState;
window.findScrollableParentInsideModal = findScrollableParentInsideModal;
window.migrateLegacyR8RokotVideoStorage = migrateLegacyR8RokotVideoStorage;
window.scrubLegacyTeamPlaceholders = scrubLegacyTeamPlaceholders;
window.checkAuth = checkAuth;

let adminResizeFramingTimer = null;
window.addEventListener('resize', () => {
  if (adminResizeFramingTimer) clearTimeout(adminResizeFramingTimer);
  adminResizeFramingTimer = setTimeout(() => {
    if (typeof refreshAdminGridFraming === 'function') {
      const ratio = window.innerWidth <= 650 ? (4 / 3) : 1.6;
      refreshAdminGridFraming('#featuredSlotsGrid .featured-slot-img', ratio);
    }
  }, 120);
}, { passive: true });

document.addEventListener('DOMContentLoaded', checkAuth);


