/**
 * GOSHA TURBOTECH - Interactive Engine & Dataset
 * Strictly visual, data-driven, authentic engineering showcase
 */

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
window.escapeHtml = escapeHtml;

function escapeJS(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '&quot;');
}
window.escapeJS = escapeJS;

function isStaticHost() {
  const h = (window.location && window.location.hostname) || '';
  return h.endsWith('github.io') || (window.location && window.location.protocol === 'file:');
}
window.isStaticHost = isStaticHost;

// Anti-cloning: prevent unauthorized iframe embedding & casual media ripping
(function initAntiCloneShield() {
  try {
    if (window.top !== window.self) {
      window.top.location = window.self.location.href;
    }
  } catch (e) {}

  document.addEventListener('dragstart', function(e) {
    const t = e.target;
    if (t && (t.tagName === 'IMG' || t.tagName === 'VIDEO')) {
      e.preventDefault();
    }
  });

  document.addEventListener('contextmenu', function(e) {
    const t = e.target;
    if (t && (t.tagName === 'IMG' || t.tagName === 'VIDEO' || (t.closest && t.closest('.car-card-media, .marquee-card, .founder-img-wrapper, .moto-stage-media')))) {
      e.preventDefault();
    }
  });

  document.addEventListener('keydown', function(e) {
    const h = (window.location && window.location.hostname) || '';
    if (h === '127.0.0.1' || h === 'localhost') return;
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && (e.key === 's' || e.key === 'S' || e.key === 'u' || e.key === 'U')) {
      e.preventDefault();
    }
  });
})();

// Dynamic LocalStorage Invalidation Guard (Clears stale caches including site_config, hero_telemetry & moto_banners)
const GTT_APP_DATA_VERSION = 'v70_mobile_overhaul_20261227';
try {
  if (localStorage.getItem('gtt_data_version') !== GTT_APP_DATA_VERSION) {
    [
      'gtt_admin_cars_db',
      'gtt_projects_v2',
      'gtt_admin_records_db',
      'gtt_records_v2',
      'gtt_admin_team_db',
      'gtt_team_v2',
      'gtt_team_data_version',
      'gtt_admin_partners_db',
      'gtt_admin_moto_db',
      'gtt_moto_banners',
      'gtt_admin_gallery_db',
      'gtt_site_config_custom',
      'gtt_hero_telemetry_custom'
    ].forEach(k => localStorage.removeItem(k));
    localStorage.setItem('gtt_data_version', GTT_APP_DATA_VERSION);
  }
} catch (e) {}

let gttProjects = [
  {
    "id": "r8_rokot",
    "brand": "AUDI & GTT",
    "type": "audi",
    "name": {
      "ru": "AUDI R8 V10 PLUS TWIN TURBO «ROKOT» GTT",
      "en": "AUDI R8 V10 PLUS TWIN TURBO «ROKOT» GTT"
    },
    "tag": {
      "ru": "РЕКОРД РОССИИ ДЛЯ AUDI • 7.877 СЕК",
      "en": "RUSSIAN RECORD FOR AUDI • 7.877 SEC"
    },
    "hp": "1,600+ HP",
    "quarterMile": "7.877 сек",
    "topSpeed": "288.35 км/ч",
    "badge": {
      "ru": "Рекорд России для Audi 7.877s",
      "en": "Russia Audi Record 7.877s"
    },
    "img": "assets/cars/audi_r8_tsmr_launch.jpg",
    "fallbackImg": "assets/archive_tilda/audi_r8_tonystark.png",
    "isPhoto": true,
    "objectPosition": "center 55%",
    "videoSrc": "assets/videos/r8_rokot_action.mp4",
    "videoTitle": "AUDI R8 V10 PLUS TWIN TURBO «ROKOT» GTT",
    "desc": {
      "ru": "Боевая Audi R8 «ROKOT» от GoshaTurboTech под управлением Эдуарда Саркисяна и Руслана Арефьева. Абсолютный национальный рекорд России для марки Audi на 1/4 мили (7.877 сек). Первый и единственный автомобиль марки Audi в стране, выехавший из 8 секунд!",
      "en": "Competition Audi R8 «ROKOT» by GoshaTurboTech piloted by Eduard Sarkisyan and Ruslan Arefyev. Absolute Russian National Record for Audi on the 1/4 mile (7.877 sec). The first and only Audi in Russia to conquer the 7-second barrier!"
    },
    "specs": {
      "engine": "5.2L FSI V10 Twin Turbo Mid-Engine GTT Stage 3",
      "turbos": "Mirror Twin Turbo Kit with Air-to-Water Intercooling",
      "cooling": "CSF Triple Billet Heat Exchangers",
      "ecu": "Syvecs S12 Standalone Motorsport Setup",
      "clutch": "GTT Upgraded Billet 9-Plate Dual Clutch"
    },
    "is_featured": 1,
    "isFeatured": true,
    "sort_order": 1
  },
  {
    "id": "draco_promod",
    "brand": "NISSAN & DRACO",
    "type": "gtr",
    "category": "race",
    "is_published": 1,
    "isPublished": true,
    "name": {
      "ru": "GT-R R35 «DRACO» GTT #300",
      "en": "GT-R R35 «DRACO» GTT #300"
    },
    "tag": {
      "ru": "РЕКОРД RDRC 7.694 СЕК • ПИЛОТ Р. АРЕФЬЕВ #300",
      "en": "RDRC RECORD 7.694 SEC • PILOT R. AREFYEV #300"
    },
    "hp": "3,000+ HP",
    "quarterMile": "7.694 сек",
    "topSpeed": "304.44 км/ч",
    "badge": {
      "ru": "Белый Рекордный GT-R #300",
      "en": "White Record GT-R #300"
    },
    "img": "assets/cars/gtr_draco_promod_front.jpg",
    "fallbackImg": "assets/cars/gtr_draco_wrap_detail.jpg",
    "isPhoto": true,
    "objectPosition": "center 65%",
    "videoSrc": "assets/videos/draco_gtr_action.mp4",
    "videoTitle": "Nissan GT-R Draco 3000+ HP — боевой рекордный заезд RDRC",
    "desc": {
      "ru": "Легендарный белый флагман дрэг-стрипа RDRC под управлением Руслана Арефьева (борт №300). Официальное время 7.694 сек со скоростью 304.44 км/ч на 1/4 мили (RDRC этап 5, заезд №537) и 323.88 км/ч на 1/2 мили. Специально построенное шасси на биллетовом блоке VR38 и свыше 3000 л.с.",
      "en": "Legendary white flagship of the RDRC drag strip piloted by Ruslan Arefyev (race car #300). Official verified time 7.694 sec at 304.44 km/h on the 1/4 mile (RDRC Stage 5, pass #537) and 323.88 km/h on the 1/2 mile."
    },
    "specs": {
      "engine": "4.3L Billet VR38 Race Block GTT / Draco Spec",
      "turbos": "Dual Precision 88mm Gen2 Billet Race Turbos",
      "fuel": "Methanol M1 Injected + Dual Billet Fuel Rails",
      "ecu": "Motec M150 Standalone Pro Drag System",
      "chassis": "Full Chrome-Moly Tube Chassis & Carbon Body"
    },
    "is_featured": 1,
    "isFeatured": true,
    "sort_order": 2
  },
  {
    "id": "gtr_lucifer",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "name": {
      "ru": "GT-R R35 «LUCIFER» GTT #71",
      "en": "GT-R R35 «LUCIFER» GTT #71"
    },
    "tag": {
      "ru": "ЧЕМПИОН RDRC • ПИЛОТ ГОША ПЕРЦХЕЛИЯ #71",
      "en": "RDRC CHAMPION • PILOT GOSHA PERTSKHELIYA #71"
    },
    "hp": "1,850+ HP",
    "quarterMile": "8.400 сек",
    "topSpeed": "262.00 км/ч",
    "badge": {
      "ru": "Боевой Огненный Болид Гоши #71",
      "en": "Gosha Fire Drag Weapon #71"
    },
    "img": "assets/cars/gtr_lucifer_solo.jpg",
    "fallbackImg": "assets/cars/gtr_lucifer_full.jpg",
    "isPhoto": true,
    "objectPosition": "center 61%",
    "videoSrc": "assets/videos/gosha_na_svoem_lucifer_web.mp4",
    "videoTitle": "Гоша на своей // GT-R Lucifer RDRC",
    "desc": {
      "ru": "Победоносный огненный болид Гоши Перцхелия, борт №71. Личный драг-монстр в культовой ливрее адского пламени — триумфатор и победитель чемпионата России RDRC (лучшее время 8.400 сек / 1/2 мили 13.690 с / 343.67 км/ч).",
      "en": "Victorious hellfire-liveried race weapon piloted by Gosha Pertskheliya himself (race car #71). Built in the GoshaTurboTech skunkworks — champion and winner of Russian Drag Racing Championship (RDRC) finals."
    },
    "specs": {
      "engine": "4.1L Billet Stroker VR38DETT GTT Race Spec",
      "turbos": "Dual Precision 7675 Gen2 Pro Mod Billet Turbos",
      "fuel": "VP Racing Ethanol M5 / Dual In-Tank 1700cc Injection",
      "ecu": "Motec M150 Drag AWD Management + GTT Flame Map",
      "chassis": "Full Drag Suspension, Parachute System & Weld Beadlocks"
    },
    "is_featured": 1,
    "isFeatured": true,
    "sort_order": 3
  },
  {
    "id": "gtr_kurdalagon",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "name": {
      "ru": "GT-R R35 GTT «KURDALAGON»",
      "en": "GT-R R35 GTT «KURDALAGON»"
    },
    "tag": {
      "ru": "РЕКОРД БЫКОВО 26.10.2026 • 7.766 СЕК",
      "en": "BYKOVO RECORD 26.10.2026 • 7.766 SEC"
    },
    "hp": "1,650+ HP",
    "quarterMile": "7.766 сек",
    "topSpeed": "300.00 км/ч",
    "badge": {
      "ru": "Рекорд трек-дня 7.766s",
      "en": "Track-Day Record 7.766s"
    },
    "img": "assets/cars/gtr_kurdalagon_white.jpg",
    "fallbackImg": "assets/cars/gtr_kurdalagon_white.jpg",
    "isPhoto": true,
    "objectPosition": "center 65%",
    "videoSrc": "assets/videos/gtr_kurdalagon_776.mp4",
    "videoTitle": "GT-R R35 GTT «KURDALAGON»",
    "desc": {
      "ru": "Боевой болид Nissan GT-R R35 «Kurdalagon» — имя древнего осетинского бога-кузнеца. 26 октября 2026 года на трек-дне в Быково установил новый личный рекорд команды: 7.766 сек на 402 метра со скоростью на выходе 300.00 км/ч.",
      "en": "Mythical Kurdalagon GT-R named after the ancient blacksmith deity. Set a brand new personal best of 7.766 sec at 300.00 km/h on October 26, 2026 at Bykovo Drag Track."
    },
    "specs": {
      "engine": "4.1L Billet VR38 Race Assembly",
      "turbos": "Dual Precision 7275 Billet Gen2",
      "fuel": "VP Racing Ethanol M5",
      "ecu": "Motec M150 Standalone Drag Management",
      "chassis": "Drag Parachute & Weld Racing Beadlocks"
    },
    "is_featured": 1,
    "isFeatured": true,
    "sort_order": 4
  },
  {
    "id": "bezzubik",
    "brand": "LAMBORGHINI & GTT",
    "type": "lambo",
    "name": {
      "ru": "HURACAN TWIN TURBO GTT-BEZZUBIK",
      "en": "HURACAN TWIN TURBO GTT-BEZZUBIK"
    },
    "tag": {
      "ru": "РЕКОРД ЕВРОПЫ 353 КМ/Ч • RACE 1000",
      "en": "EUROPE RECORD 353 KM/H • RACE 1000"
    },
    "hp": "1,500+ HP",
    "quarterMile": "8.054 сек",
    "topSpeed": "283.46 км/ч",
    "badge": {
      "ru": "Рекорд Европы 353 км/ч",
      "en": "Race 1000 Europe Record"
    },
    "img": "assets/archive_tilda/huracan_bezzubik.webp",
    "fallbackImg": "assets/archive_tilda/huracan_bezzubik.webp",
    "isPhoto": true,
    "objectPosition": "center 50%",
    "videoSrc": "",
    "desc": {
      "ru": "Культовый европейский триумфатор Race 1000 в Германии и звезда RDRC. Официальный рекорд Европы со скоростью 353.02 км/ч на дистанции 804 метра и лучший квотер 8.054 сек. Построен и настроен в ателье GoshaTurboTech.",
      "en": "Iconic European champion of Race 1000 in Germany and RDRC superstar. Official European record with 353.02 km/h on 804m distance and 8.054 sec best 1/4 mile. Built and tuned by GoshaTurboTech."
    },
    "specs": {
      "engine": "5.2L V10 FSI Twin Turbo GTT Stage 3",
      "turbos": "Precision Dual Mirror V-Band Turbos",
      "exhaust": "GTT Inconel Custom Straight System",
      "ecu": "Syvecs Dual-CAN Motorsport Management",
      "fuel": "100 RON Daily / Ethanol E85 Race Map"
    },
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 5
  },
  {
    "id": "porsche_911_imba",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "name": {
      "ru": "PORSCHE 911 TURBO S (992) GTT-IMBA",
      "en": "PORSCHE 911 TURBO S (992) GTT-IMBA"
    },
    "tag": {
      "ru": "РЕКОРД RDRC 992 • 9.167 СЕК • М. КУТЫЧКИНА",
      "en": "RDRC 992 RECORD • 9.167 SEC • M. KUTYCHKINA"
    },
    "hp": "1,050+ HP",
    "quarterMile": "9.167 сек",
    "topSpeed": "236.92 км/ч",
    "badge": {
      "ru": "Рекорд RDRC 992 • 9.167s",
      "en": "RDRC 992 Record • 9.167s"
    },
    "img": "assets/cars/porsche_992_imba_silver.jpg",
    "fallbackImg": "assets/cars/porsche_992_imba_silver.jpg",
    "isPhoto": true,
    "objectPosition": "center 81%",
    "videoSrc": "",
    "videoTitle": "Porsche 911 Turbo S IMBA — заезд RDRC 9.167 сек",
    "desc": {
      "ru": "Официальный рекордсмен RDRC среди Porsche поколения 992 под управлением Марии Кутычкиной. Подтвержденное время 9.167 сек со скоростью 236.92 км/ч на 1/4 мили (RDRC 2025, заезд 528). Кастомный интеркулер GTT и метаноловый впрыск.",
      "en": "Official RDRC record holder among Porsche 992 generation piloted by Maria Kutychkina. Verified time 9.167 sec at 236.92 km/h on 1/4 mile (RDRC 2025, pass 528). Custom GTT intercoolers and direct port methanol injection."
    },
    "specs": {
      "engine": "3.8L Twin-Turbo Boxer-6",
      "turbos": "GTT Billet High-Flow Turbos",
      "fuel": "100 RON + Methanol Injection",
      "ecu": "Syvecs S7 Plus Standalone Porsche Kit"
    },
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 6
  },
  {
    "id": "bmw_m5",
    "brand": "BMW M-POWER",
    "type": "bmw",
    "name": {
      "ru": "BMW M5 G90 COMPETITION GTT-STAGE 3",
      "en": "BMW M5 G90 COMPETITION GTT-STAGE 3"
    },
    "tag": {
      "ru": "RDRC ДРЭГ-КИЛЛЕР • БОЛИД GTT G90",
      "en": "RDRC DRAG WEAPON • GTT G90 BULLET"
    },
    "hp": "1,050+ HP",
    "quarterMile": "10.212 сек",
    "topSpeed": "224.37 км/ч",
    "badge": {
      "ru": "Боевая BMW G90 Гоши Турботех",
      "en": "GoshaTurboTech Race BMW G90"
    },
    "img": "assets/cars/bmw_m5_rdrc_race.jpg",
    "fallbackImg": "assets/cars/bmw_m5_paddock_front.jpg",
    "isPhoto": true,
    "objectPosition": "center 54%",
    "videoSrc": "",
    "videoTitle": "BMW M5 G90 Competition GTT — боевой разгон",
    "desc": {
      "ru": "Заряженная боевая BMW M5 поколения G90 от GoshaTurboTech, выступающая в чемпионате России по дрэг-рейсингу RDRC. Полный привод M xDrive, гибридные турбины GTT и усиленная поршневая группа.",
      "en": "Competition BMW M5 G90 built by GoshaTurboTech competing in RDRC. M xDrive AWD system, custom GTT hybrid billet turbos, and reinforced engine internals."
    },
    "specs": {
      "engine": "4.4L V8 TwinPower Turbo Hybrid Powertrain",
      "turbos": "GTT Custom Billet Hybrid Turbos",
      "fuel": "100 RON + Methanol Direct Port Injected",
      "ecu": "GTT Custom Dual ECU & 8HP Transmission Flash",
      "exhaust": "Inconel Catless Downpipes + Full Titanium System"
    },
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 7
  },
  {
    "id": "dodge_demon",
    "brand": "DODGE SRT",
    "type": "other",
    "name": {
      "ru": "DODGE CHALLENGER SRT DEMON GTT",
      "en": "DODGE CHALLENGER SRT DEMON GTT"
    },
    "tag": {
      "ru": "",
      "en": ""
    },
    "hp": "1,200+ HP",
    "quarterMile": "9.891 сек",
    "topSpeed": "231.36 км/ч",
    "badge": {
      "ru": "SRT Demon 1200+ HP",
      "en": "SRT Demon 1200+ HP"
    },
    "img": "assets/cars/dodge_burnout_sunset.jpg",
    "fallbackImg": "assets/cars/challenger_srt_gtt.jpg",
    "isPhoto": true,
    "objectPosition": "center 58%",
    "videoSrc": "",
    "videoTitle": "Dodge Challenger SRT Demon GTT — дымный бернаут RDRC",
    "desc": {
      "ru": "Dodge Challenger SRT Demon.",
      "en": "Dodge Challenger SRT Demon."
    },
    "specs": {
      "engine": "6.2L Supercharged HEMI V8 Built by GTT",
      "blower": "Whipple 3.8L Gen 5 Supercharger Kit",
      "fuel": "Triple Fore Innovations Fuel Pumps + 1700cc Injectors",
      "driveshaft": "QA1 Carbon Fiber Driveshaft + GTT 9-inch Rear End",
      "tires": "Mickey Thompson ET Street R Drag Radials"
    },
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 8
  },
  {
    "id": "dodge_demon_170",
    "brand": "DODGE SRT",
    "type": "other",
    "name": {
      "ru": "DODGE CHALLENGER SRT DEMON 170 GTT",
      "en": "DODGE CHALLENGER SRT DEMON 170 GTT"
    },
    "tag": {
      "ru": "ЗАВОДСКОЙ ВЫХОД НА ВИЛЛИ • 1025 HP",
      "en": "FACTORY WHEELIE DRAG MONSTER • 1025 HP"
    },
    "hp": "1,025+ HP",
    "quarterMile": "9.150 сек",
    "topSpeed": "335+ км/ч",
    "badge": {
      "ru": "Demon 170 Crate",
      "en": "Demon 170 Crate"
    },
    "img": "assets/cars/challenger_burnout_close.jpg",
    "fallbackImg": "assets/cars/dodge_srt_front.jpg",
    "isPhoto": true,
    "objectPosition": "center center",
    "desc": {
      "ru": "Финальный коллекционный шедевр эпохи HEMI — Demon 170. Калибровка датчиков этанола flex-fuel, усиленный карданный вал и разгон с отрывом передних колес от стрипа.",
      "en": "The pinnacle of the HEMI era — Demon 170. Flex-fuel ethanol auto-tuning, reinforced drivetrain and wheelie-popping launches on VHT prepped tracks."
    },
    "specs": {
      "engine": "6.2L Supercharged D170 HEMI Crate Engine",
      "blower": "3.0L High-Helix Whipple Supercharger",
      "fuel": "Ethanol E85 Flex Fuel Auto-Calibration",
      "chassis": "Transbrake Pro Drag Launch System"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 9
  },
  {
    "id": "audi_zlayazaya",
    "brand": "AUDI & GTT",
    "type": "audi",
    "name": {
      "ru": "AUDI R8 V10 PLUS TWIN TURBO «ZLAYAZAYA»",
      "en": "AUDI R8 V10 PLUS TWIN TURBO «ZLAYAZAYA»"
    },
    "tag": {
      "ru": "RDRC БОЕВОЙ БОЛИД • ПИЛОТ Р. АРЕФЬЕВ",
      "en": "RDRC WEAPON • PILOT R. AREFYEV"
    },
    "hp": "1,200+ HP",
    "quarterMile": "9.048 сек",
    "topSpeed": "237.39 км/ч",
    "badge": {
      "ru": "R8 «Злая Зая» GTT",
      "en": "R8 «ZlayaZaya» GTT"
    },
    "img": "assets/cars/audi_r8_zlayazaya_launch.jpg",
    "fallbackImg": "assets/cars/audi_r8_zlayazaya_launch.jpg",
    "isPhoto": true,
    "objectPosition": "center 50%",
    "videoSrc": "",
    "videoTitle": "Audi R8 «Злая Зая» — боевой выезд RDRC",
    "desc": {
      "ru": "Культовая Audi R8 «Злая Зая» Руслана Арефьева (борт №6303). Призер этапов чемпионата RDRC, стабильный запуск на полном приводе quattro и двухтурбинный пакет GTT.",
      "en": "Renowned Audi R8 ZlayaZaya piloted by Ruslan Arefyev (#6303). RDRC podium finisher with custom twin turbo package and relentless quattro AWD launches."
    },
    "specs": {
      "engine": "5.2L V10 FSI Reinforced Internals GTT",
      "turbos": "Dual Mirror Precision Turbos",
      "fuel": "Direct Port Fuel Injected 100 RON",
      "ecu": "Syvecs Powertrain Management"
    },
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 10
  },
  {
    "id": "zelenka",
    "brand": "LAMBORGHINI",
    "type": "lambo",
    "name": {
      "ru": "HURACAN TWIN TURBO «ЗЕЛЕНКА» GTT",
      "en": "HURACAN TWIN TURBO «ZELENKA» GTT"
    },
    "tag": {
      "ru": "КУЛЬТОВЫЙ 1500+ СИЛЬНЫЙ БОЛИД RDRC",
      "en": "CULT 1500+ HP RDRC CHAMPIONSHIP BULLET"
    },
    "hp": "1,500+ HP",
    "quarterMile": "8.373 сек",
    "topSpeed": "275.26 км/ч",
    "badge": {
      "ru": "Легендарная «Зеленка» GTT",
      "en": "Legendary «Zelenka» GTT"
    },
    "img": "assets/photos/huracan_zelenka_gtt.jpg",
    "fallbackImg": "assets/cars/huracan_green_grey_rdrc.jpg",
    "isPhoto": true,
    "objectPosition": "center 47%",
    "videoSrc": "",
    "videoTitle": "Lamborghini Huracan Twin Turbo «Зеленка» GTT — боевой заезд RDRC",
    "desc": {
      "ru": "Знаменитая ядовито-зеленая Lamborghini Huracan Twin Turbo «Зеленка» — легенда паддока RDRC и уличных дуэлей. Кастомный твин-турбо кит от GoshaTurboTech, задние бедлоки и выстрел за 8 секунд (1/2 мили 14.041 с / 327.86 км/ч).",
      "en": "The legendary acid-green Lamborghini Huracan Twin Turbo «Zelenka» — racing icon of the RDRC paddock. Built by GoshaTurboTech with custom mirror turbos, rear beadlock drag wheels and low 8-second passes."
    },
    "specs": {
      "engine": "5.2L V10 FSI GTT Built Engine",
      "turbos": "Precision Mirror Dual Ball-Bearing Turbos",
      "fuel": "Dual Billet Fuel Rails + 100 RON / E85 Maps",
      "trans": "GTT Upgraded Billet Dual Clutch 10-Plate",
      "wheels": "Weld Racing Rear Beadlocks with Mickey Thompson ET"
    },
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 11
  },
  {
    "id": "lambo_maxpain",
    "brand": "LAMBORGHINI & GTT",
    "type": "lambo",
    "name": {
      "ru": "HURACAN PERFORMANTE TT GTT-MAXPAIN",
      "en": "HURACAN PERFORMANTE TT GTT-MAXPAIN"
    },
    "tag": {
      "ru": "FORGED COMPOSITES • 1600+ HP TWIN TURBO",
      "en": "FORGED COMPOSITES • 1600+ HP TWIN TURBO"
    },
    "hp": "1,600+ HP",
    "quarterMile": "8.150 сек",
    "topSpeed": "360+ км/ч",
    "badge": {
      "ru": "GTT-MAXPAIN Performante",
      "en": "GTT-MAXPAIN Performante"
    },
    "img": "assets/cars/huracan_maxpain_purple.jpg",
    "fallbackImg": "assets/cars/huracan_maxpain_purple.jpg",
    "isPhoto": true,
    "objectPosition": "center center",
    "desc": {
      "ru": "Безупречный Huracan Performante в заводском кованом карбоне Forged Composites с установленным биллетовым твин-турбо китом GTT. Чудовищная отдача 1600+ л.с. и активная аэродинамика ALA.",
      "en": "Forged Composites masterpiece Lamborghini Huracan Performante empowered by bespoke GTT 1600+ HP twin turbo system and calibrated ALA active aero."
    },
    "specs": {
      "engine": "5.2L V10 FSI GTT Billet Rods & Pistons",
      "turbos": "Mirror Twin Billet Precision Turbos Gen2",
      "clutch": "GTT Dual-Clutch Billet 10-Plate Basket",
      "ecu": "Syvecs S12 Standalone Motorsport Management"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 12
  },
  {
    "id": "lambo_spyder_800",
    "brand": "LAMBORGHINI & GTT",
    "type": "lambo",
    "name": {
      "ru": "HURACAN SPYDER GTT-800 STAGE 2",
      "en": "HURACAN SPYDER GTT-800 STAGE 2"
    },
    "tag": {
      "ru": "ЧЕМПИОНАТ ПФО 2 МЕСТО • 9.988 СЕК",
      "en": "PFO CHAMPIONSHIP PODIUM • 9.988 SEC"
    },
    "hp": "850+ HP",
    "quarterMile": "9.988 сек",
    "topSpeed": "222.35 км/ч",
    "badge": {
      "ru": "Spyder GTT-800",
      "en": "Spyder GTT-800"
    },
    "img": "assets/cars/huracan_spyder_orange.jpg",
    "fallbackImg": "assets/cars/huracan_spyder_orange.jpg",
    "isPhoto": true,
    "objectPosition": "center 50%",
    "desc": {
      "ru": "Открытый родстер Huracan Spyder с доработанной выхлопной трассой Inconel и пакетом GTT Stage 2. Официальное 2-е место на Чемпионате ПФО с результатом 9.988 сек на 402 метра.",
      "en": "Atmospheric open-top roadster tuned with Inconel race exhaust and GTT Stage 2 package. PFO Championship podium with 9.988 sec quarter mile pass."
    },
    "specs": {
      "engine": "5.2L V10 Naturally Aspirated GTT Tune",
      "exhaust": "Inconel Valvetronic Full System Handcrafted",
      "intake": "Carbon Ram-Air Box",
      "ecu": "GTT Dual ECU Custom Calibration"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 13
  },
  {
    "id": "moses",
    "brand": "NISSAN",
    "type": "gtr",
    "name": {
      "ru": "GT-R R35 GTT-1800 «MOSES» #712",
      "en": "GT-R R35 GTT-1800 «MOSES» #712"
    },
    "tag": {
      "ru": "РЕКОРД ЕВРОПЫ UNLIM 500+ КРИТ • 7.810 СЕК",
      "en": "UNLIM 500+ CRETE EUROPE RECORD • 7.810 SEC"
    },
    "hp": "1,800+ HP",
    "quarterMile": "7.526 сек",
    "topSpeed": "304.36 км/ч",
    "badge": {
      "ru": "Легендарный Moses #712",
      "en": "Legendary Moses #712"
    },
    "img": "assets/archive_tilda/gtr_moses.png",
    "fallbackImg": "assets/cars/gtr_draco_connections.jpg",
    "isPhoto": false,
    "desc": {
      "ru": "Культовый белый Nissan GT-R R35 «MOSES» борт №712. Европейский рекорд времени на Unlim 500+ Greece (остров Крит) — 7.810 сек / 287.65 км/ч и личный рекорд 7.526 сек со скоростью 304.36 км/ч в ОАЭ. 3-й результат в мире на момент постройки.",
      "en": "Iconic white Nissan GT-R R35 MOSES #712. European record holder at Unlim 500+ Greece (Crete) with 7.810 sec pass and personal best 7.526 sec at 304.36 km/h in UAE tests."
    },
    "specs": {
      "engine": "4.1L Billet Stroker VR38DETT",
      "turbos": "Dual Precision Ball-Bearing Race Turbos",
      "fuel": "VP Racing C16 / 100 RON Dual Fuel Map",
      "ecu": "Motec M1 + Custom GTT Drag AWD Logic",
      "trans": "GTT Billet PPG Sequential Dog-Box"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 14,
    "objectPosition": "center center"
  },
  {
    "id": "gtr_korzhik",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "name": {
      "ru": "GT-R R35 GTT «KORZHIK» #712",
      "en": "GT-R R35 GTT «KORZHIK» #712"
    },
    "tag": {
      "ru": "РЕКОРД РОССИИ 334 КМ/Ч • Н. КОРЖОВ",
      "en": "RUSSIAN RECORD 334 KM/H • N. KORZHOV"
    },
    "hp": "1,600+ HP",
    "quarterMile": "8.602 сек",
    "topSpeed": "275.43 км/ч",
    "badge": {
      "ru": "Рекорд России 334 км/ч",
      "en": "Russian Record 334 km/h"
    },
    "img": "assets/cars/gtr_korzhik_712.jpg",
    "fallbackImg": "assets/cars/gtr_korzhik_712.jpg",
    "isPhoto": true,
    "desc": {
      "ru": "Боевой болид Николая Коржова. Рекорд России на Московской миле (1/2 мили: 13.435 сек со скоростью 334.41 км/ч) и 8.602 сек на 402 метра. Вице-чемпион абсолютного зачета Чемпионата SMP RDRC в классе FSL.",
      "en": "Competition build piloted by Nikolay Korzhov. Russian Record at Moscow Mile (1/2 mile: 13.435 sec at 334.41 km/h) and 8.602 sec 1/4 mile. Vice-champion of SMP RDRC FSL class."
    },
    "specs": {
      "engine": "4.0L Forged VR38",
      "turbos": "Precision Gen2 Billet Race Turbos",
      "fuel": "VP Racing Ethanol Map",
      "transmission": "Dodson Promax Heavy Duty Clutch"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "objectPosition": "center 50%",
    "sort_order": 15
  },
  {
    "id": "gtr_baloo",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "name": {
      "ru": "GT-R R35 GTT «BALOO»",
      "en": "GT-R R35 GTT «BALOO»"
    },
    "tag": {
      "ru": "МОСКОВСКАЯ МИЛЯ • 8.875 СЕК • 322 КМ/Ч",
      "en": "MOSCOW MILE • 8.875 SEC • 322 KM/H"
    },
    "hp": "1,450+ HP",
    "quarterMile": "8.875 сек",
    "topSpeed": "262.39 км/ч",
    "badge": {
      "ru": "GT-R Baloo GTT",
      "en": "GT-R Baloo GTT"
    },
    "img": "assets/archive_tilda/nissan_gtr_baloo.webp",
    "fallbackImg": "assets/archive_tilda/nissan_gtr_baloo.webp",
    "isPhoto": true,
    "objectPosition": "center center",
    "desc": {
      "ru": "Уникальный проект «Baloo» с мощнейшим средним диапазоном оборотов и полным приводом. Личные показатели команды: 8.875 сек на 402 м со скоростью 262.39 км/ч и 13.726 сек на 1/2 мили со скоростью 322.00 км/ч.",
      "en": "Unique Baloo build optimized for high mid-range torque and lethal AWD traction. Official team records: 8.875 sec at 262.39 km/h on 1/4 mile and 13.726 sec at 322.00 km/h on 1/2 mile."
    },
    "specs": {
      "engine": "3.8L VR38 Reinforced GTT Block",
      "turbos": "Garrett G30 Billet Turbos",
      "cooling": "GTT Dual Radiator Pack",
      "fuel": "Dual In-Tank Fuel Rail"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 16
  },
  {
    "id": "gtr_blue_888",
    "brand": "NISSAN",
    "type": "gtr",
    "name": {
      "ru": "GT-R R35 MIDNIGHT BLUE GTT #888",
      "en": "GT-R R35 MIDNIGHT BLUE GTT #888"
    },
    "tag": {
      "ru": "RDRC ЧЕМПИОНАТ РОССИИ • БОРТ #888",
      "en": "RDRC RUSSIAN CHAMPIONSHIP • CAR #888"
    },
    "hp": "1,550+ HP",
    "quarterMile": "8.120 сек",
    "topSpeed": "348+ км/ч",
    "badge": {
      "ru": "Синий GT-R #888",
      "en": "Blue GT-R #888"
    },
    "img": "assets/photos/gtr_blue_888_rdrc.jpg",
    "fallbackImg": "assets/cars/gtr_blue_rdrc_888.jpg",
    "isPhoto": true,
    "objectPosition": "center 49%",
    "videoSrc": "",
    "videoTitle": "Nissan GT-R #888 Midnight Blue GTT — боевой заезд RDRC",
    "desc": {
      "ru": "Знаменитый синий Nissan GT-R R35 со стартовым номером #888, постоянный участник и призер этапов Чемпионата России RDRC. Калибровка лаунч-контроля GTT и кованый 3.8L VR38.",
      "en": "The renowned Midnight Blue Nissan GT-R R35 carrying race #888, competing consistently on RDRC stages. Calibrated GTT launch control algorithms and bulletproof forged 3.8L VR38."
    },
    "specs": {
      "engine": "3.8L Forged VR38DETT",
      "turbos": "Dual Garrett G30-900 Turbochargers",
      "cooling": "ETS 4-inch Race Intercooler Kit",
      "ecu": "Syvecs S6+ ECU with GTT Drag Launch Strategy",
      "trans": "Dodson Pro-Max 8-Plate Drag Clutch"
    },
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 17
  },
  {
    "id": "gtr_rocket",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "name": {
      "ru": "GT-R R35 GTT «ROCKET»",
      "en": "GT-R R35 GTT «ROCKET»"
    },
    "tag": {
      "ru": "СПЕЦПРОЕКТ GTT • КАРБОНОВЫЙ БОДИКИТ",
      "en": "GTT ATELIER SPEC • FULL CARBON AERO"
    },
    "hp": "1,500+ HP",
    "quarterMile": "8.350 сек",
    "topSpeed": "345+ км/ч",
    "badge": {
      "ru": "GTT Rocket Spec",
      "en": "GTT Rocket Spec"
    },
    "img": "assets/cars/gtr_rocket_card.jpg",
    "fallbackImg": "assets/cars/gtr_rocket_grey.jpg",
    "isPhoto": true,
    "objectPosition": "center 50%",
    "desc": {
      "ru": "Экстремальный проект Nissan GT-R R35 «Rocket» ателье GoshaTurboTech. Двухтурбинный наддув, титановый прямой выхлоп и облегченная гоночная конфигурация кузова.",
      "en": "Extreme project Nissan GT-R R35 Rocket by GoshaTurboTech. Twin turbo package, titanium straight pipes and ultra-lightweight race setup."
    },
    "specs": {
      "engine": "3.8L VR38DETT Built by GTT",
      "turbos": "Dual Precision High-Boost Turbos",
      "ecu": "Motec M1 Drag Calibration",
      "fuel": "100 RON + Ethanol Map"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 19
  },
  {
    "id": "gtr_alpha12x",
    "brand": "NISSAN & GTT",
    "type": "gtr",
    "name": {
      "ru": "GT-R R35 GTT ALPHA12X",
      "en": "GT-R R35 GTT ALPHA12X"
    },
    "tag": {
      "ru": "КУЛЬТОВАЯ АЛЬФА GTT • 1500 HP",
      "en": "CULT ALPHA GTT • 1500 HP"
    },
    "hp": "1,500+ HP",
    "quarterMile": "8.250 сек",
    "topSpeed": "350+ км/ч",
    "badge": {
      "ru": "Alpha 12X GTT",
      "en": "Alpha 12X GTT"
    },
    "img": "assets/cars/gtr_alpha12x_launch.jpg",
    "fallbackImg": "assets/cars/gtr_alpha12x_launch.jpg",
    "isPhoto": true,
    "objectPosition": "center center",
    "desc": {
      "ru": "Проект на базе культового пакета Alpha 12X, доработанный инженерами GTT. Кастомное охлаждение, усиленная трансмиссия GR6 и индивидуальная прошивка блока управления.",
      "en": "Build based on the legendary Alpha 12X package, heavily refined by GTT engineers. Upgraded GR6 transmission and bespoke engine management."
    },
    "specs": {
      "engine": "4.0L Stroker VR38",
      "turbos": "AMS Alpha 12X Turbo Kit",
      "transmission": "ShepTrans Stage 4 GR6",
      "ecu": "Syvecs S8 Dual ECU"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 20
  },
  {
    "id": "porsche_991_1200",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "name": {
      "ru": "PORSCHE 911 TURBO (991.1) GTT-1200",
      "en": "PORSCHE 911 TURBO (991.1) GTT-1200"
    },
    "tag": {
      "ru": "РЕКОРД РОССИИ/ЕВРОПЫ • А. САГАЛ",
      "en": "RUSSIA/EUROPE RECORD • A. SAGAL"
    },
    "hp": "1,200+ HP",
    "quarterMile": "9.086 сек",
    "topSpeed": "259.64 км/ч",
    "badge": {
      "ru": "991.1 GTT-1200",
      "en": "991.1 GTT-1200"
    },
    "img": "assets/cars/porsche_991_1200_white.jpg",
    "fallbackImg": "assets/cars/porsche_991_1200_white.jpg",
    "isPhoto": true,
    "objectPosition": "center center",
    "desc": {
      "ru": "Безумный 991.1 Turbo Алексея Сагала. Официальный рекорд России/Европы на RDRC RacePark: 9.086 сек со скоростью 259.64 км/ч на 402 м и 14.186 сек со скоростью 312.77 км/ч на 1/2 мили.",
      "en": "Savage 991.1 Turbo piloted by Alexey Sagal. Official Russia/Europe Record at RDRC RacePark: 9.086 sec at 259.64 km/h on 1/4 mile and 14.186 sec at 312.77 km/h on 1/2 mile."
    },
    "specs": {
      "engine": "3.8L Twin-Turbo Boxer-6 Built Internals",
      "turbos": "GTT Dual Billet High-Flow Turbos",
      "transmission": "Reinforced PDK Dual-Clutch Pack",
      "fuel": "Methanol Direct Port Injection"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 21
  },
  {
    "id": "porsche_991_felix",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "name": {
      "ru": "PORSCHE 911 TURBO S (991.2) FELIX FERRO",
      "en": "PORSCHE 911 TURBO S (991.2) FELIX FERRO"
    },
    "tag": {
      "ru": "FELIX FERRO EDITION • 9.601 СЕК",
      "en": "FELIX FERRO EDITION • 9.601 SEC"
    },
    "hp": "950+ HP",
    "quarterMile": "9.601 сек",
    "topSpeed": "232.40 км/ч",
    "badge": {
      "ru": "Felix Ferro Edition",
      "en": "Felix Ferro Edition"
    },
    "img": "assets/cars/porsche_991_felix_grey.jpg",
    "fallbackImg": "assets/cars/porsche_991_felix_grey.jpg",
    "isPhoto": true,
    "objectPosition": "center center",
    "desc": {
      "ru": "Лимитированная инженерная серия Felix Ferro Edition. Индивидуальный аэродинамический пакет, облегченные кованые диски и настройка блока управления Syvecs. 9.601 сек на квотере.",
      "en": "Exclusive Felix Ferro Edition bespoke engineering build. Lightweight aero package, forged monoblocks and Syvecs ECU calibration. 9.601 sec quarter mile."
    },
    "specs": {
      "engine": "3.8L Twin-Turbo Boxer-6 GTT RS Spec",
      "turbos": "Billet Hybrid Turbos Gen2",
      "exhaust": "Titanium Valved System Handcrafted",
      "ecu": "Syvecs S7 Standalone Engine Management"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 22
  },
  {
    "id": "bmw_m7_gtt",
    "category": "street",
    "brand": "BMW M-POWER",
    "type": "bmw",
    "name": {
      "ru": "BMW M7 GTT",
      "en": "BMW M7 GTT"
    },
    "tag": {
      "ru": "EXECUTIVE FLAGSHIP • 900 HP V12",
      "en": "EXECUTIVE FLAGSHIP • 900 HP V12"
    },
    "hp": "900+ HP",
    "quarterMile": "11.945 сек",
    "topSpeed": "190.47 км/ч",
    "badge": {
      "ru": "M7 Executive GTT",
      "en": "M7 Executive GTT"
    },
    "img": "assets/cars/bmw_m7_gtt_blue.jpg",
    "fallbackImg": "assets/cars/bmw_m7_gtt_blue.jpg",
    "isPhoto": true,
    "objectPosition": "center 71%",
    "desc": {
      "ru": "Представительский флагман BMW 7 серии в глубокой доработке GoshaTurboTech. Двухтурбинный V8/V12, бесшумный акустический комфорт в салоне и ураганная динамика на скоростных прямых.",
      "en": "Executive flagship 7-series heavily enhanced by GoshaTurboTech. Twin-turbocharged powertrain offering silent luxury alongside autobahn supremacy."
    },
    "specs": {
      "engine": "4.4L V8 TwinPower Turbo GTT Stage 2",
      "turbos": "Billet Hybrid Turbochargers",
      "exhaust": "Bespoke Stainless Valvetronic System",
      "transmission": "ZF 8HP Reinforced Calibration"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 23
  },
  {
    "id": "volga_kgb",
    "brand": "ГАЗ & GTT",
    "type": "other",
    "name": {
      "ru": "ВОЛГА ГАЗ-24 «КГБ» GTT",
      "en": "VOLGA GAZ-24 «KGB» GTT"
    },
    "tag": {
      "ru": "2JZ-GTE",
      "en": "2JZ-GTE"
    },
    "hp": "",
    "quarterMile": "",
    "topSpeed": "",
    "badge": {
      "ru": "Волга «КГБ»",
      "en": "Volga «KGB»"
    },
    "img": "assets/cars/volga_kgb_v8_workshop.jpg",
    "fallbackImg": "assets/cars/volga_kgb_v8_workshop.jpg",
    "isPhoto": true,
    "objectPosition": "center center",
    "desc": {
      "ru": "ГАЗ-24 с двигателем 2JZ-GTE и пустым салоном с каркасом безопасности.",
      "en": "GAZ-24 with a 2JZ-GTE engine and a stripped interior with a roll cage."
    },
    "specs": {
      "engine": "2JZ-GTE",
      "interior": "Пустой салон с каркасом безопасности"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 24
  },
  {
    "id": "ferrari_512tr",
    "category": "street",
    "brand": "FERRARI & GTT",
    "type": "other",
    "name": {
      "ru": "FERRARI 512 TR GTT",
      "en": "FERRARI 512 TR GTT"
    },
    "tag": {
      "ru": "",
      "en": ""
    },
    "hp": "",
    "quarterMile": "",
    "topSpeed": "",
    "badge": {
      "ru": "Ferrari 512 TR",
      "en": "Ferrari 512 TR"
    },
    "img": "assets/cars/ferrari_512tr_dyno_red.jpg",
    "fallbackImg": "assets/cars/ferrari_512tr_dyno_red.jpg",
    "isPhoto": true,
    "isClassified": true,
    "objectPosition": "center center",
    "desc": {
      "ru": "Ferrari 512 TR",
      "en": "Ferrari 512 TR"
    },
    "specs": {},
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "sort_order": 25
  },
  {
    "id": "porsche_991_900",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "name": {
      "ru": "PORSCHE 911 TURBO S (991.2) GTT-900",
      "en": "PORSCHE 911 TURBO S (991.2) GTT-900"
    },
    "tag": {
      "ru": "GTT STAGE 2+ • 900 HP НА 100 БЕНЗИНЕ",
      "en": "GTT STAGE 2+ • 900 HP PUMP FUEL"
    },
    "hp": "—",
    "quarterMile": "—",
    "topSpeed": "—",
    "badge": {
      "ru": "GTT-900 Stage 2+",
      "en": "GTT-900 Stage 2+"
    },
    "img": "assets/cars/gtt_classified_car.svg",
    "fallbackImg": "assets/cars/gtt_classified_car.svg",
    "isPhoto": false,
    "objectPosition": "center center",
    "desc": {
      "ru": "Идеальный баланс повседневного суперкара и рекордного темпа. 900 сил на товарном 100-м бензине с ресурсом заводского мотора.",
      "en": "The quintessential balance of daily driveability and track dominance. 900 reliable horsepower on pump 100 RON gasoline."
    },
    "specs": {
      "engine": "3.8L Boxer-6 Twin-Turbo GTT Stage 2",
      "turbos": "Upgraded High-Efficiency Turbos",
      "intercoolers": "CSF High-Capacity Charge Coolers",
      "ecu": "Custom GTT ECU & TCU Map"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "isClassified": true,
    "isTeaser": true,
    "sort_order": 27
  },
  {
    "id": "porsche_992_puncher",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "name": {
      "ru": "PORSCHE 911 TURBO S (992) GTT «PUNCHER»",
      "en": "PORSCHE 911 TURBO S (992) GTT «PUNCHER»"
    },
    "tag": {
      "ru": "МИРОВОЙ РЕКОРД В КАТЕГОРИИ • 9.303 СЕК",
      "en": "WORLD CATEGORY RECORD • 9.303 SEC"
    },
    "hp": "—",
    "quarterMile": "9.303 сек",
    "topSpeed": "235.83 км/ч",
    "badge": {
      "ru": "Puncher 992 GTT",
      "en": "Puncher 992 GTT"
    },
    "img": "assets/cars/porsche_992_puncher.jpg",
    "fallbackImg": "assets/cars/porsche_992_puncher.jpg",
    "isPhoto": true,
    "objectPosition": "center center",
    "desc": {
      "ru": "Культовый Porsche 992 Turbo S «Puncher» Сергея Никитина. Мировой рекорд в категории на UNLIM FEST 2021: 9.303 сек со скоростью 235.83 км/ч на 1/4 мили и 14.778 сек со скоростью 276.92 км/ч на 1/2 мили.",
      "en": "Iconic Porsche 992 Turbo S Puncher driven by Sergey Nikitin. World Category Record at UNLIM FEST 2021: 9.303 sec at 235.83 km/h on 1/4 mile and 14.778 sec at 276.92 km/h on 1/2 mile."
    },
    "specs": {
      "engine": "3.8L Boxer-6 992",
      "turbos": "Billet Precision Mirror Turbos",
      "intercooling": "High-Flow Core Package",
      "fuel": "Methanol Multi-Port System"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "isClassified": false,
    "isTeaser": false,
    "sort_order": 28
  },
  {
    "id": "mercedes_e63",
    "brand": "MERCEDES-AMG & GTT",
    "type": "other",
    "name": {
      "ru": "MERCEDES-AMG E63S 4MATIC+ GTT-950",
      "en": "MERCEDES-AMG E63S 4MATIC+ GTT-950"
    },
    "tag": {
      "ru": "RDRC 2026 • 9.880 СЕК • ПИЛОТ В. ЩЕД",
      "en": "RDRC 2026 • 9.880 SEC • PILOT V. SHCHED"
    },
    "hp": "—",
    "quarterMile": "—",
    "topSpeed": "—",
    "badge": {
      "ru": "E63S GTT-950",
      "en": "E63S GTT-950"
    },
    "img": "assets/cars/gtt_classified_car.svg",
    "fallbackImg": "assets/cars/gtt_classified_car.svg",
    "isPhoto": false,
    "isClassified": true,
    "objectPosition": "center center",
    "desc": {
      "ru": "Беспощадный бизнес-седан с 4.0L V8 Biturbo, форсированный до 950 л.с. Пилот В. Щед на RDRC 2026 показал подтвержденное время 9.880 сек со скоростью 234.91 км/ч на 1/4 мили.",
      "en": "Savage executive sedan boasting 950 horsepower from 4.0L V8 Biturbo. Piloted by V. Shched on RDRC 2026 with verified 9.880 sec pass at 234.91 km/h."
    },
    "specs": {
      "engine": "4.0L V8 Biturbo M177 Built by GTT",
      "turbos": "Billet Upgraded Stage 3 Turbos",
      "downpipes": "Inconel Catless Thermal-Wrapped Pipes",
      "transmission": "AMG SPEEDSHIFT MCT 9G Flashed"
    },
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "isTeaser": true,
    "sort_order": 29
  },
  {
    "id": "tesla_plaid",
    "brand": "TESLA & GTT",
    "type": "other",
    "name": {
      "ru": "TESLA MODEL S PLAID GTT",
      "en": "TESLA MODEL S PLAID GTT"
    },
    "tag": {
      "ru": "",
      "en": ""
    },
    "hp": "",
    "quarterMile": "",
    "topSpeed": "",
    "badge": {
      "ru": "Tesla Plaid GTT",
      "en": "Tesla Plaid GTT"
    },
    "img": "assets/cars/tesla_model_s_plaid.jpg",
    "fallbackImg": "assets/cars/tesla_model_s_plaid.jpg",
    "isPhoto": true,
    "isClassified": false,
    "objectPosition": "center center",
    "desc": {
      "ru": "Tesla Model S Plaid",
      "en": "Tesla Model S Plaid"
    },
    "specs": {},
    "videoSrc": "",
    "is_featured": 0,
    "isFeatured": false,
    "isTeaser": false,
    "sort_order": 30
  },
  {
    "id": "tonystark",
    "brand": "AUDI & ЦМРБАНК",
    "type": "audi",
    "name": {
      "ru": "R8 V10 PLUS TWIN TURBO TONY STARK / RDRC",
      "en": "R8 V10 PLUS TWIN TURBO TONY STARK / RDRC"
    },
    "tag": {
      "ru": "ПОКОРИТЕЛЬ БАЙКАЛА & RDRC • 8.948 СЕК",
      "en": "BAIKAL ICE & RDRC FIGHTER • 8.948 SEC"
    },
    "hp": "—",
    "quarterMile": "8.948 сек",
    "topSpeed": "247.68 км/ч",
    "badge": {
      "ru": "Tony Stark 1400+ HP",
      "en": "Tony Stark 1400+ HP"
    },
    "img": "assets/cars/audi_r8_tonystark_rdrc.jpg",
    "fallbackImg": "assets/cars/audi_r8_tonystark_rdrc.jpg",
    "isPhoto": true,
    "objectPosition": "center 50%",
    "videoSrc": "",
    "videoTitle": "Audi R8 V10 Twin Turbo Tony Stark — боевой заезд",
    "desc": {
      "ru": "Боевая Audi R8 V10 Twin Turbo под эгидой ЦМРБанк и GTT на треке RDRC. Официальное время 8.948 сек со скоростью 247.68 км/ч на Record Days 2023 и 287.19 км/ч на 1/2 мили.",
      "en": "Race Audi R8 V10 Twin Turbo backed by CMRBank and GTT on the RDRC strip. Record Days 2023 8.948 sec pass at 247.68 km/h."
    },
    "specs": {
      "engine": "5.2L FSI V10 Twin Turbo Mid-Engine",
      "turbos": "Mirror Twin Turbo Kit with Air-to-Water Intercooling",
      "cooling": "CSF Triple Billet Heat Exchangers",
      "ecu": "Syvecs S12 Standalone Motorsport Setup"
    },
    "is_featured": 0,
    "isFeatured": false,
    "isClassified": true,
    "isTeaser": true,
    "sort_order": 31
  },
  {
    "id": "street_bmw_m3_g80",
    "brand": "BMW & GTT",
    "type": "bmw",
    "name": {
      "ru": "BMW M3 G80",
      "en": "BMW M3 G80"
    },
    "tag": {
      "ru": "ГРАЖДАНСКИЙ ТЮНИНГ GTT",
      "en": "GTT STREET DIVISION"
    },
    "hp": "750+ HP",
    "quarterMile": "10.2 сек",
    "topSpeed": "320+ км/ч",
    "badge": {
      "ru": "Гошина М3",
      "en": "Gosha Personal Car"
    },
    "img": "assets/cars/gtt_classified_car.svg",
    "fallbackImg": "assets/cars/gtt_classified_car.svg",
    "isPhoto": false,
    "isClassified": true,
    "objectPosition": "center center",
    "videoSrc": "",
    "desc": {
      "ru": "Личный гражданский проект Гоши Перцхелия. Комплексный тюнинг двигателя S58, титановый выхлоп GTT, индивидуальная калибровка блока управления и спортивная подвеска.",
      "en": "Personal street project of Gosha Pertskheliya. S58 twin-turbo tuning, custom titanium exhaust and ECU calibration."
    },
    "specs": {
      "engine": "3.0L Twin-Turbo S58 GTT Stage 2",
      "exhaust": "GTT Custom Titanium Exhaust",
      "ecu": "Custom ECU Calibration"
    },
    "sort_order": 101,
    "category": "street",
    "is_published": 1,
    "isPublished": true,
    "completeness": 45
  },
  {
    "id": "street_bentley_continental_gt",
    "brand": "BENTLEY & GTT",
    "type": "other",
    "name": {
      "ru": "BENTLEY CONTINENTAL GT GTT",
      "en": "BENTLEY CONTINENTAL GT GTT"
    },
    "tag": {
      "ru": "ГРАЖДАНСКИЙ ТЮНИНГ GTT",
      "en": "GTT STREET DIVISION"
    },
    "hp": "800+ HP",
    "quarterMile": "10.5 сек",
    "topSpeed": "335+ км/ч",
    "badge": {
      "ru": "Bentley GT",
      "en": "Luxury Grand Tourer"
    },
    "img": "assets/cars/gtt_classified_car.svg",
    "fallbackImg": "assets/cars/gtt_classified_car.svg",
    "isPhoto": false,
    "isClassified": true,
    "objectPosition": "center center",
    "videoSrc": "",
    "desc": {
      "ru": "Премиальный гран-туризмо Continental GT. Индивидуальная настройка W12 / V8 Twin-Turbo, доработка охлаждения и выхлопной системы под заказ-наряд клиента.",
      "en": "Premium Grand Tourer Continental GT tuned by GTT skunkworks."
    },
    "specs": {
      "engine": "Twin-Turbo W12 / V8",
      "tuning": "Stage 2 Performance Kit"
    },
    "sort_order": 102,
    "category": "street",
    "is_published": 1,
    "isPublished": true,
    "completeness": 40
  },
  {
    "id": "street_porsche_gt3rs_mcqueen",
    "brand": "PORSCHE & GTT",
    "type": "porsche",
    "name": {
      "ru": "PORSCHE 911 GT3 RS «MCQUEEN»",
      "en": "PORSCHE 911 GT3 RS «MCQUEEN»"
    },
    "tag": {
      "ru": "ГРАЖДАНСКИЙ ТЮНИНГ GTT",
      "en": "GTT STREET DIVISION"
    },
    "hp": "525+ HP",
    "quarterMile": "10.8 сек",
    "topSpeed": "300+ км/ч",
    "badge": {
      "ru": "GT3 RS «McQueen»",
      "en": "GT3 RS «McQueen»"
    },
    "img": "assets/cars/porsche_911_gt3rs_mcqueen_front_wide.webp",
    "fallbackImg": "assets/cars/porsche_911_gt3rs_mcqueen_front.webp",
    "isPhoto": true,
    "isClassified": false,
    "objectPosition": "center 55%",
    "videoSrc": "",
    "desc": {
      "ru": "Атмосферный трековый шедевр Porsche 911 GT3 RS в эксклюзивной стилистике «McQueen». Высокоточные настройки шасси, выхлопная трасса Inconel и трековая телеметрия.",
      "en": "Naturally aspirated track weapon 911 GT3 RS in iconic McQueen livery."
    },
    "specs": {
      "engine": "4.0L Flat-6 Naturally Aspirated",
      "exhaust": "Inconel Race System"
    },
    "sort_order": 10,
    "category": "street",
    "is_published": 1,
    "isPublished": true,
    "completeness": 45
  }
];

// Full Bilingual Dictionary (Russian & English)
const i18n = {
  ru: {
    nav_garage: "Гараж проектов",
    nav_founder: "О Гоше",
    nav_records: "Рекорды RDRC",
    nav_team: "Команда GTT",
    nav_moto: "Moto Division",
    nav_gallery: "Жизнь ателье",
    nav_partners: "Партнеры",
    nav_contact: "Связь",
    nav_telegram: "Telegram Канал",
    preloader_tag: "Инженерия Скорости & Мощности • Москва",
    hero_tag: "GoshaTurboTech • Try to catch up",
    hero_title: `Инженерия <br><span class="gradient-text">запредельной</span> <br>скорости`,
    hero_desc: "Инжиниринг и тюнинг Гоши Перцхелия (GoshaTurboTech). Рекордсмены соревнований по дрэг-рейсингу. Постройка, форсировка и калибровка суперкаров BMW M, Nissan GT-R, Audi, Porsche и супербайков.",
    unit_sec: "сек",
    unit_kmh: "км/ч",
    unit_hp: "л.с.",
    telemetry_gtr: "1/4 мили (Nissan GT-R Moses)",
    telemetry_record: "Рекорд Европы (1/2 мили)",
    telemetry_output: "Предельная отдача автомобиля",
    hero_btn_explore: "Исследовать проекты GTT",
    hero_btn_video: "<span>▶</span> Видео заезда HURACAN TWIN TURBO «ЗЕЛЕНКА» GTT",
    hero_switch_video: "ВИДЕО RDRC",
    hero_switch_photo: "ФОТО АТЕЛЬЕ",
    garage_tag: "01 // ШОУРУМ И ПРОЕКТЫ GTT",
    garage_title: "Проекты GTT",
    garage_subtitle: "Каждый автомобиль собран вручную в ателье GoshaTurboTech с персональной калибровкой блоков управления и двойного турбонаддува.",
    cat_race: "Гоночные болиды RDRC",
    cat_street: "Гражданский тюнинг",
    hangar_bg_lbl: "Фон:",
    hangar_bg_1: "1. Бокс GTT",
    hangar_bg_2: "2. Искры + Свет",
    hangar_bg_3: "3. Видео-бернаут",
    hangar_bg_4: "4. Сетка + Щит",
    view_mode_grid2: "2 в ряд",
    view_mode_slider: "Слайдер",
    view_mode_wide: "Крупно",
    drawer_hq_lbl: "Штаб",
    drawer_hq_addr: "Можайское ш., 168",
    drawer_phone_lbl: "Связь",
    filter_all: "Все проекты (32)",
    filter_other: "Эксклюзив &amp; Маслкары",
    spec_power: "Мощность",
    spec_402: "1/4 мили",
    spec_speed: "Скорость",
    btn_passport: "Паспорт GTT",
    gallery_drag_hint: "Листайте тачпадом, мышью или стрелками",
    discuss_tg: "Обсудить проект в Telegram GTT",
    partners_show_all: "Все партнеры (32)",
    partners_collapse: "Свернуть",
    contact_social_title: "Соцсети ателье",
    contact_social_desc: "Мы на связи в мессенджерах для обсуждения Stage-пакетов, Twin Turbo систем и обслуживания вашей техники.",
    mobile_bar_tg: "Telegram GTT",
    mobile_bar_navi: "Навигатор",
    mobile_bar_call: "Позвонить",
    contact_tag: "08 // ШТАБ-КВАРТИРА АТЕЛЬЕ",
    contact_hq_eyebrow: "Штаб-квартира и лаборатория RDRC",
    contact_hq_title: "ТЮНИНГ-АТЕЛЬЕ GOSHATURBOTECH",
    contact_hq_desc: "Москва, Можайское шоссе, 168. Постройка рекордных драг-проектов, комплексный тюнинг суперкаров и супербайков.",
    contact_hq_tag: "ШТАБ-КВАРТИРА &amp; ИНЖИНИРИНГ GTT",
    contact_phone_label: "Прямая линия",
    contact_phone_badge: "ВЫЗОВ",
    contact_phone_sub: "Нажмите для звонка • Быстрый вызов с телефона или Mac",
    contact_tg_title: "Telegram Канал",
    contact_tg_hint: "Прямая связь с ателье и фотоотчеты постройки",
    contact_vk_title: "ВКонтакте",
    contact_vk_hint: "Официальное сообщество, видео заездов и тесты",
    contact_mail_title: "Электронная почта",
    contact_mail_hint: "Технические задания и коммерческие запросы",
    contact_media_title: "Реклама и сотрудничество",
    contact_spec_hours_lbl: "ГРАФИК РАБОТЫ",
    contact_spec_hours_val: "Ежедневно 09:00–20:00",
    contact_spec_park_lbl: "ТЕРРИТОРИЯ И ПАРКИНГ",
    contact_spec_park_val: "Закрытая стоянка GTT",
    contact_spec_park_sub: "Круглосуточная охрана",
    contact_location_lbl: "Локация и адрес",
    contact_center_addr: "Можайское шоссе, 168",
    contact_copy_addr: "Скопировать адрес",
    contact_nav_channels_lbl: "Маршрут и каналы",
    map_open_yandex: "Открыть в Яндекс Картах ↗",
    map_mode_dark: "Тёмная",
    map_mode_light: "Светлая",
    map_mode_sat: "Спутник",
    map_mode_hybrid: "Гибрид",
    cookie_text_prefix: "Мы используем технические файлы cookie и анонимную статистику посещений для корректной работы сайта и аналитики трафика (в соответствии с 152-ФЗ). Оставаясь на сайте, вы соглашаетесь с ",
    cookie_policy_link: "Политикой конфиденциальности",
    cookie_accept_btn: "Принять",
    contact_btn_copy: "Скопировать адрес",
    contact_btn_route: "Построить маршрут",
    contact_sub_yandex: "Яндекс Карты",
    contact_sub_2gis: "2ГИС",
    contact_guidance_text: "Заезд осуществляется с дублёра Можайского шоссе при движении из центра в область (р.п. Новоивановское). Для автовозов и прицепов с гоночной техникой открыт широкий въездной створ.",
    contact_phone_lbl: "Телефон мастерской",
    contact_tg_lbl: "Официальный Telegram канал",
    contact_media_lbl: "Реклама и сотрудничество",
    contact_loc_lbl: "Локация ателье",
    contact_loc_val: "Можайское ш., 168 (Новоивановское)",
    contact_btn_call: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> <span>Позвонить в GTT</span>',
    contact_btn_navi: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg> <span>Яндекс Навигатор</span>',
    partners_tag: "07 // ТЕХНИЧЕСКИЕ ПАРТНЕРЫ",
    partners_title: "Партнеры",
    partners_subtitle: "Ведущие мировые бренды автоспорта, компонентов трансмиссии, турбонаддува и смазочных материалов, с которыми побеждает GoshaTurboTech.",
    // Records
    records_tag: "03 // ЗАЛ СЛАВЫ И РЕКОРДЫ",
    records_eyebrow: "// ТЕЛЕМЕТРИЯ И РЕКОРДЫ RDRC — ХРОНИКА ПОБЕД",
    records_title: "Мировые рекорды и победы RDRC",
    records_title_prefix: "Мировые рекорды и победы",
    contact_route_lbl: "Навигатор",
    records_subtitle: "Более 15 лет непрерывных побед на дистанциях 402 м, 804 м и 1000 м.",
    records_stream_label: "GTT RECORD STREAM",
    records_stream_hint: "Наведите курсор для паузы • Свайп или стрелки для перелистывания",
    rec1_badge: "2022 • Мировой рекорд",
    rec1_title: "Быстрейший Porsche 992 на заводских турбинах",
    rec1_telemetry: "1/4 мили: 9.252 сек • 231.80 км/ч",
    rec1_text: "Официально подтвержденный рекорд RDRC для кузова 992 со стандартным блоком цилиндров, заводскими турбинами и коробкой PDK.",
    rec2_badge: "2022 • Абсолютный рекорд льда",
    rec2_title: "Дни скорости на льду озера Байкал",
    rec2_telemetry: "1 км с места на льду: 124 км/ч средняя скорость",
    rec2_text: "Подготовленный совместно с Kiwamaru болид стал абсолютным триумфатором ледовых гонок за всю историю российского автоспорта.",
    rec3_badge: "2021 • Мировой ориентир",
    rec3_title: "Триумф на фестивале Unlim Fest",
    rec3_telemetry: "1/4 мили: 9.303 сек • 235.83 км/ч",
    rec3_text: "Пилот Сергей Никитин установил рекорд соревнований, подтвердив статус Stage 2 от GTT как эталона точности настройки.",
    rec4_badge: "2019 • Рекорд России SMP RDRC",
    rec4_title: "Чемпионат SMP RDRC FSL",
    rec4_telemetry: "1/2 мили: 13.435 сек • 334.41 км/ч",
    rec4_text: "Николай Коржов на легендарном GT-R занял 2-е место в абсолютном зачете Чемпионата SMP RDRC в классе FSL.",
    rec5_badge: "2017 • Рекорд Европы",
    rec5_title: "Race 1000 Германия",
    rec5_telemetry: "1/2 мили (804 м): 353 км/ч",
    rec5_text: "Европейский рекорд скорости на 804 метра среди полноприводных суперкаров, построенных для дорог общего пользования.",
    rec6_badge: "2014 • Рекорд Европы",
    rec6_title: "UNLIM 500+ Greece (Остров Крит)",
    rec6_telemetry: "1/4 мили: 7.810 сек • 287.65 км/ч",
    rec6_text: "Европейский рекорд времени и 3-й результат в мире на тот момент. Мощность более 1800 л.с. на топливе VP Racing.",
    // Founder
    founder_caption: "Гоша на дрэг-стрипе RDRC",
    founder_caption_0: "Гоша на дрэг-стрипе RDRC",
    founder_caption_1: "Гоша Перцхелия — Основатель GTT",
    founder_caption_2: "Контроль боевого выезда на клей",
    founder_tagline: "Основатель & Главный идеолог GTT",
    founder_manifesto: "02 // ОСНОВАТЕЛЬ И ФИЛОСОФИЯ",
    founder_name: "Гоша Перцхелия",
    founder_quote: "«Настоящий тюнинг — это не просто прикрутить турбину большего размера. Это искусство собрать сложнейший механизм так, чтобы он разгонялся до 350 км/ч на треке, а затем с абсолютным комфортом вез вас домой по вечернему городу».",
    founder_bio: "Более 15 лет в большом автоспорте основатель и главный идеолог GoshaTurboTech Гоша Перцхелия строит инженерное ателье мирового уровня — от первых кастомных турбо-проектов до рекордных гиперкаров и драг-болидов. Под его руководством коллектив мотористов, инженеров и калибровщиков проектирует силовые установки, настраивает электронику и выводит автомобили на главные рекорды треков и дрэг-стрипов RDRC.",
    founder_stat1: "Лет в автоспорте",
    founder_stat2: "Мировых & Евро рекордов",
    founder_stat3: "Кастомный инжиниринг",
    sig_name: "G. Pertskheliya",
    sig_badge: "Личная подпись основателя GTT",
    sig_replay: "Повторить росчерк",
    founder_achieve_tag: "// КЛЮЧЕВЫЕ ВЕХИ И ИНЖЕНЕРНЫЕ ЗАСЛУГИ",
    achieve1_title: "Абсолютные рекорды RDRC",
    achieve1_desc: "Многократные абсолютные чемпионы России в классе 1/4 мили",
    achieve2_title: "3000+ HP «Draco»",
    achieve2_desc: "Гоночный Nissan GT-R R35 с двигателем VR38 Billet",
    achieve3_title: "Европейский триумф на Unlim 500+",
    achieve3_desc: "Nissan GT-R Moses 7.810 сек на Крите и 353 км/ч Huracan в Германии",
    achieve4_title: "Собственная разработка Twin Turbo",
    achieve4_desc: "Авторские киты с титановым выхлопом для Lambo Huracan, R8, BMW M и 911",
    // Team (15 Members)
    team_badge: "ATELIER CREW // 35+ СПЕЦИАЛИСТОВ",
    team_tag: "04 // КОМАНДА И ПИЛОТЫ",
    team_title: "Команда GoshaTurboTech",
    team_subtitle: "Люди, которые куют рекорды на дрэг-стрипе RDRC и в стенах ателье.",
    team_pill_all: "Все специалисты (35+)",
    team_pill_mgmt: "Руководство &amp; Тюнинг",
    team_pill_eng: "Инженеры &amp; Мотористы",
    team_pill_mech: "Механики цеха",
    team_pill_fab: "Сварка &amp; Фабрикация",
    team_stat_label: "Специалистов цеха и гонок",
    team_summary_desc: "Собственный сборочный цех, аргонная фабрикация выхлопных трасс из титана и инконеля, настройка и калибровка ЭБУ MoTeC и Syvecs, а также выездная гоночная команда паддока RDRC.",
    team_role_1: "Основатель",
    team_name_1: "Гоша",
    team_role_2: "Технический директор",
    team_name_2: "Эдик",
    team_role_3: "Администратор",
    team_name_3: "Дмитрий",
    team_role_4: "Делопроизводитель",
    team_name_4: "Мария",
    team_role_5: "Делопроизводитель",
    team_name_5: "Павел",
    team_role_6: "Инженер-электрик",
    team_name_6: "Георгий",
    team_role_7: "Моторист",
    team_name_7: "Рустам",
    team_role_8: "Механик",
    team_name_8: "Никита",
    team_role_9: "Механик",
    team_name_9: "Иван",
    team_role_10: "Механик",
    team_name_10: "Алексей",
    team_role_11: "Механик",
    team_name_11: "Фазик",
    team_role_12: "Механик",
    team_name_12: "Степан",
    team_role_13: "Механик",
    team_name_13: "Алексей",
    team_role_14: "Сварщик-фабрикатор",
    team_name_14: "Роман",
    team_role_15: "Диагност",
    team_name_15: "Евгений",
    // Moto
    moto_tag: "05 // МОТО ПОДРАЗДЕЛЕНИЕ",
    moto_badge: "NEW DIVISION 2025",
    moto_title: "GTT Moto Division",
    moto_subtitle: "Сверхмощный инжиниринг теперь на двух колесах: личные супербайки Гоши, трековые болиды и титановые выхлопные системы.",
    moto_hero_badge: "GTT MOTO FLEET // 200+ HP",
    moto_hero_desc: "Личный боевой супербайк Гоши BMW M1000RR M-Performance. Полный цикл спортивной калибровки ECU, снятие заводских лимитов, титановые выхлопные трассы ручной сварки и сухой автоклавный карбон.",
    moto_stat1_lbl: "14 500 RPM • Двигатель ShiftCam",
    moto_stat2_lbl: "Сухой вес супербайка",
    moto_stat3_lbl: "Прижимная сила M-Winglets",
    moto_stat4_lbl: "Full Titanium Race Exhaust",
    moto_spec_1: "212 л.с. при 14 500 об/мин • Сухой вес 168 кг",
    moto_spec_2: "Титановый выпуск Akrapovic Full System с отстрелами огнем",
    moto_spec_3: "M-Winglets карбоновые крылья с прижимной силой 16.3 кг",
    moto_banner_badge: "Личный супербайк Гоши BMW M1000RR & Флот GTT",
    moto_banner_title: "Страсть к двум колесам",
    moto_banner_text: "BMW M1000RR M-Performance, Yamaha R1M Carbon, Ducati Panigale V4. Полный спектр калибровок блоков управления, сухого карбона, выхлопа из титана и снятия лимитов оборотов.",
    moto_bullet_1: "Калибровка электронного дросселя и квикшифтера без задержек",
    moto_bullet_2: "Кастомный титановый выпуск GTT Moto с огненными отстрелами",
    moto_bullet_3: "Индивидуальные прошивки под 100 RON и гоночное топливо",
    moto_card1_title: "Трековая калибровка ECU",
    moto_card1_desc: "Индивидуальная настройка блоков управления для BMW S1000RR, Ducati Panigale V4, Yamaha R1. Снятие заводских ограничителей, квикшифтер, автоблип и контроль тяги.",
    moto_card1_b1: "Индивидуальные топливные карты под 100 RON",
    moto_card1_b2: "Оптимизация Wheelie & Launch Control",
    moto_card1_b3: "Калибровка электронного дросселя без задержек",
    moto_card2_title: "Титановый выпуск GTT Moto",
    moto_card2_desc: "Ручная аргоновая сварка титана и инконеля для мотоциклов. Экстремальное снижение веса, породистый акустический звук и прибавка крутящего момента во всем диапазоне.",
    moto_card2_b1: "Ультралегкие коллекторы из сплава Titan-Gr5",
    moto_card2_b2: "Кастомная фрезеровка насадок",
    moto_card2_b3: "Огненные отстрелы и сочный басовитый тон",
    moto_card3_title: "Bespoke кастомизация",
    moto_card3_desc: "Полный цикл доработки премиальной мототехники: кованые сверхлегкие диски, сухое сцепление, карбоновое оперение и комплексное предсезонное ТО.",
    moto_card3_b1: "Сухой автоклавный карбон 3K/12K",
    moto_card3_b2: "Тормозные системы Brembo Racing / GP4",
    moto_card3_b3: "Индивидуальный дизайн и покраска",
    // Gallery captions
    gallery_tag: "06 // ФОТОГАЛЕРЕЯ RDRC",
    gallery_title: "Фотогалерея RDRC",
    gallery_subtitle: "Кадры с этапов Чемпионата России RDRC и паддока команды GoshaTurboTech.",
    gallery_cap_zelenka: "Легендарная Lamborghini Huracan TT «Зеленка» RDRC",
    gallery_cap_dodge: "Dodge Demon: дымный прогрев сликов на закате RDRC",
    gallery_cap_draco: "3000+ HP Nissan GT-R Draco на сликах RDRC",
    gallery_cap_r8: "Audi R8 V10 Plus TT «Rokot» на стартовой черте RDRC",
    gallery_cap_gtr_blue: "Боевой синий Nissan GT-R R35 #888 на закате RDRC",
    gallery_cap_box: "Бокс GTT: Паддок команды и Nissan GT-R",
    gallery_cap_track: "Гоша Перцхелия контролирует подготовку трассы RDRC",
    // Contact & Footer Legal
    contact_email_lbl: "Электронная почта",
    footer_copy: "© GOSHATURBOTECH. TRY TO CATCH UP.",
    footer_privacy: "Политика обработки персональных данных",
    footer_offer: "Публичная оферта",
    footer_requisites: "Реквизиты организации",
    footer_disclaimer: "Информация на сайте не является публичной офертой (ст. 437 ГК РФ)",
    mobile_bar_tg: "Telegram",
    mobile_bar_navi: "Навигатор",
    mobile_bar_call: "Позвонить"
  },
  en: {
    nav_garage: "Garage Builds",
    nav_founder: "About Gosha",
    nav_records: "RDRC Records",
    nav_team: "GTT Crew",
    nav_moto: "Moto Division",
    nav_gallery: "Motorsport Life",
    nav_partners: "Partners",
    nav_contact: "Contact",
    nav_telegram: "Telegram Channel",
    preloader_tag: "Speed & Power Engineering • Moscow",
    hero_tag: "GoshaTurboTech • Try to catch up",
    hero_title: `Engineering of <br><span class="gradient-text">ultimate</span> <br>velocity`,
    hero_desc: "Engineering and tuning atelier by Gosha Pertskheliya (GoshaTurboTech). Drag racing champions. High-performance engineering for BMW M, Nissan GT-R, Audi, Porsche and superbikes.",
    unit_sec: "sec",
    unit_kmh: "km/h",
    unit_hp: "HP",
    telemetry_gtr: "1/4 Mile (Nissan GT-R Moses)",
    telemetry_record: "European Record (1/2 Mile)",
    telemetry_output: "Maximum Output (Supercar)",
    hero_btn_explore: "Explore GTT Projects",
    hero_btn_video: "<span>▶</span> Race Video: HURACAN TWIN TURBO «ZELENKA» GTT",
    hero_switch_video: "VIDEO RDRC",
    hero_switch_photo: "PHOTO ATELIER",
    garage_tag: "01 // SHOWROOM & MOTORSPORT BUILDS",
    garage_title: "GTT Projects",
    garage_subtitle: "Hand-built in the GoshaTurboTech atelier with bespoke ECU calibration and twin turbo engineering.",
    cat_race: "Race Builds RDRC",
    cat_street: "Street Division",
    hangar_bg_lbl: "Backdrop:",
    hangar_bg_1: "1. GTT Bay",
    hangar_bg_2: "2. Sparks + Light",
    hangar_bg_3: "3. Burnout Video",
    hangar_bg_4: "4. Grid + Shield",
    view_mode_grid2: "2-Up",
    view_mode_slider: "Swipe",
    view_mode_wide: "Large",
    drawer_hq_lbl: "HQ",
    drawer_hq_addr: "168 Mozhayskoye Hwy",
    drawer_phone_lbl: "Phone",
    filter_all: "All Projects (32)",
    filter_other: "Exclusive &amp; Muscle",
    spec_power: "Output",
    spec_402: "1/4 Mile",
    spec_speed: "Top Speed",
    btn_passport: "GTT Passport",
    gallery_drag_hint: "Swipe with trackpad or drag with mouse",
    discuss_tg: "Discuss Project on Telegram GTT",
    partners_show_all: "All Partners (32)",
    partners_collapse: "Collapse",
    contact_social_title: "Atelier Social Networks",
    contact_social_desc: "We are available on messaging platforms to discuss Stage packages, Twin Turbo setups, and supercar maintenance.",
    mobile_bar_tg: "Telegram GTT",
    mobile_bar_navi: "Navigator",
    mobile_bar_call: "Call Atelier",
    contact_tag: "08 // HEADQUARTERS & ATELIER",
    contact_hq_eyebrow: "Headquarters & RDRC Motorsport Lab",
    contact_hq_title: "GOSHATURBOTECH TUNING ATELIER",
    contact_hq_desc: "168 Mozhayskoye Hwy, Moscow. Bespoke drag builds, turnkey supercar &amp; superbike engineering.",
    contact_hq_tag: "HQ &amp; MOTORSPORT ENGINEERING GTT",
    contact_phone_label: "Direct Line",
    contact_phone_badge: "CALL",
    contact_phone_sub: "Click to call • Quick dial from phone or Mac",
    contact_tg_title: "Telegram Channel",
    contact_tg_hint: "Direct line to the atelier & live build reports",
    contact_vk_title: "VK Community",
    contact_vk_hint: "Official community, race footage & test passes",
    contact_mail_title: "Email Direct",
    contact_mail_hint: "Technical specifications & project inquiries",
    contact_media_title: "Advertising and partnerships",
    contact_spec_hours_lbl: "OPERATING HOURS",
    contact_spec_hours_val: "Daily 09:00–20:00",
    contact_spec_park_lbl: "FACILITY & PARKING",
    contact_spec_park_val: "Secured GTT Parking",
    contact_spec_park_sub: "24/7 Security Patrol",
    contact_location_lbl: "Location & Address",
    contact_center_addr: "168 Mozhayskoye Hwy, Moscow",
    contact_copy_addr: "Copy Address",
    contact_nav_channels_lbl: "Directions & Channels",
    map_open_yandex: "Open in Yandex Maps ↗",
    map_mode_dark: "Dark",
    map_mode_light: "Light",
    map_mode_sat: "Satellite",
    map_mode_hybrid: "Hybrid",
    cookie_text_prefix: "We use technical cookies and anonymous visit statistics for proper website operation and traffic analytics (in compliance with 152-FZ). By continuing to use the site, you agree to the ",
    cookie_policy_link: "Privacy Policy",
    cookie_accept_btn: "Accept",
    contact_btn_copy: "Copy Address",
    contact_btn_route: "Get Directions",
    contact_sub_yandex: "Yandex Maps",
    contact_sub_2gis: "2GIS",
    contact_guidance_text: "Access via Mozhayskoye Highway service lane outbound from central Moscow (Novoivanovskoye). Wide commercial gate available for car haulers and race trailers.",
    contact_phone_lbl: "Workshop Direct Line",
    contact_tg_lbl: "Official Telegram Channel",
    contact_media_lbl: "PR, Media & Partnerships",
    contact_loc_lbl: "Atelier Location",
    contact_loc_val: "168 Mozhayskoye Hwy (Novoivanovskoye)",
    contact_btn_call: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> <span>Call GTT Workshop</span>',
    contact_btn_navi: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg> <span>Yandex Navigator</span>',
    partners_tag: "07 // TECHNICAL & MOTORSPORT PARTNERS",
    partners_title: "Partners",
    partners_subtitle: "World-leading motorsport brands, transmission components, turbochargers and racing lubricants powering GoshaTurboTech victories.",
    // Records
    records_tag: "03 // HALL OF FAME",
    records_eyebrow: "// RDRC TELEMETRY & RECORDS — CHRONICLE OF VICTORIES",
    records_title: "World Records & RDRC Victories",
    records_title_prefix: "World Records & Victories",
    contact_route_lbl: "Navigation",
    records_subtitle: "Over 15 years of uninterrupted victories across 1/4 mile, 1/2 mile and 1000 m.",
    records_stream_label: "GTT RECORD STREAM",
    records_stream_hint: "Hover to pause • Swipe or use arrows to navigate",
    rec1_badge: "2022 • World Record",
    rec1_title: "Fastest Porsche 992 on Stock Turbochargers",
    rec1_telemetry: "1/4 Mile: 9.252 sec • 231.80 km/h",
    rec1_text: "Officially certified RDRC record for the 992 chassis with stock engine block, factory turbochargers and OEM PDK transmission.",
    rec2_badge: "2022 • Absolute Ice Record",
    rec2_title: "Days of Speed on Lake Baikal Ice",
    rec2_telemetry: "1 km from standstill on ice: 124 km/h average speed",
    rec2_text: "Engineered in collaboration with Kiwamaru, becoming the absolute champion of ice speed records in Russian motorsport history.",
    rec3_badge: "2021 • Global Benchmark",
    rec3_title: "Triumph at Unlim Fest",
    rec3_telemetry: "1/4 Mile: 9.303 sec • 235.83 km/h",
    rec3_text: "Pilot Sergey Nikitin set the event record, establishing GTT Stage 2 as the gold standard of precision calibration.",
    rec4_badge: "2019 • Russian Record SMP RDRC",
    rec4_title: "SMP RDRC FSL Championship",
    rec4_telemetry: "1/2 Mile: 13.435 sec • 334.41 km/h",
    rec4_text: "Nikolay Korzhov in the legendary GT-R took 2nd place overall in the SMP RDRC FSL Championship standings.",
    rec5_badge: "2017 • European Record",
    rec5_title: "Race 1000 Germany",
    rec5_telemetry: "1/2 Mile (804 m): 353 km/h",
    rec5_text: "European standing 804-meter speed record among street-legal all-wheel-drive supercars.",
    rec6_badge: "2014 • European Record",
    rec6_title: "UNLIM 500+ Greece (Crete Island)",
    rec6_telemetry: "1/4 Mile: 7.810 sec • 287.65 km/h",
    rec6_text: "European record time and 3rd fastest in the world at the time. Over 1,800 HP output on VP Racing fuel.",
    // Founder
    founder_caption: "Gosha on the RDRC Drag Strip",
    founder_caption_0: "Gosha on the RDRC Drag Strip",
    founder_caption_1: "Gosha Pertskheliya — GTT Founder",
    founder_caption_2: "Track VHT Glue Launch Prep",
    founder_tagline: "Founder & Chief Visionary of GTT",
    founder_manifesto: "02 // THE FOUNDER & PHILOSOPHY",
    founder_name: "Gosha Pertskheliya",
    founder_quote: "“True tuning is never just about bolting on a larger turbocharger. It is the fine art of crafting a sophisticated machine that accelerates to 350 km/h on the track, yet drives you home in total comfort through city streets.”",
    founder_bio: "Over 15+ years of chasing ultimate speed, Gosha Pertskheliya and the GoshaTurboTech team have grown from early custom turbo projects to engineering world-renowned hypercars and drag builds. Together with a dedicated crew of engineers, engine builders, and calibrators, he develops bespoke powertrains, tunes ECUs, and pushes builds to record-breaking runs on dragstrips and RDRC championships.",
    founder_stat1: "Years in Motorsport",
    founder_stat2: "World & Euro Records",
    founder_stat3: "Custom Engineering",
    sig_name: "G. Pertskheliya",
    sig_badge: "Verified GTT Founder Signature",
    sig_replay: "Replay Stroke",
    founder_achieve_tag: "// KEY MILESTONES & ENGINEERING ACCOLADES",
    achieve1_title: "Absolute RDRC National Records",
    achieve1_desc: "Multiple all-time Russian national champions in 1/4-mile drag racing",
    achieve2_title: "3,000+ HP «Draco»",
    achieve2_desc: "Nissan GT-R R35 race car with a billet VR38 engine",
    achieve3_title: "European Glory at Unlim 500+",
    achieve3_desc: "Nissan GT-R Moses 7.810s in Crete and 353 km/h Huracan in Germany",
    achieve4_title: "Proprietary Twin Turbo Kits",
    achieve4_desc: "In-house titanium exhaust & TT packages for Huracan, R8, BMW M & 911",
    // Team (15 Members)
    team_badge: "ATELIER CREW // 35+ SPECIALISTS",
    team_tag: "04 // RACING CREW & PILOTS",
    team_title: "GoshaTurboTech Team",
    team_subtitle: "The people forging records on the RDRC drag strip and inside the atelier.",
    team_pill_all: "All Specialists (35+)",
    team_pill_mgmt: "Management &amp; Tuning",
    team_pill_eng: "Engineers &amp; Engine Builders",
    team_pill_mech: "Workshop Mechanics",
    team_pill_fab: "Fabrication &amp; Welding",
    team_stat_label: "Specialists in Workshop & Racing",
    team_summary_desc: "In-house assembly bays, titanium and Inconel TIG fabrication, MoTeC and Syvecs ECU calibration facility, plus the traveling RDRC trackside race crew.",
    team_role_1: "Founder",
    team_name_1: "Gosha",
    team_role_2: "Technical Director",
    team_name_2: "Edik",
    team_role_3: "Administrator",
    team_name_3: "Dmitriy",
    team_role_4: "Records Manager",
    team_name_4: "Mariya",
    team_role_5: "Records Manager",
    team_name_5: "Pavel",
    team_role_6: "Electrical Engineer",
    team_name_6: "Georgy",
    team_role_7: "Engine Builder",
    team_name_7: "Rustam",
    team_role_8: "Race Mechanic",
    team_name_8: "Nikita",
    team_role_9: "Race Mechanic",
    team_name_9: "Ivan",
    team_role_10: "Race Mechanic",
    team_name_10: "Aleksey",
    team_role_11: "Race Mechanic",
    team_name_11: "Fazik",
    team_role_12: "Race Mechanic",
    team_name_12: "Stepan",
    team_role_13: "Race Mechanic",
    team_name_13: "Aleksey",
    team_role_14: "Welder & Fabricator",
    team_name_14: "Roman",
    team_role_15: "Diagnostics Engineer",
    team_name_15: "Evgeniy",
    // Moto
    moto_tag: "05 // MOTO DIVISION",
    moto_badge: "NEW DIVISION 2025",
    moto_title: "GTT Moto Division",
    moto_subtitle: "Extreme engineering now unleashed on two wheels: Gosha's personal superbikes, track weapons, and bespoke titanium exhaust systems.",
    moto_hero_badge: "GTT MOTO FLEET // 200+ HP",
    moto_hero_desc: "Gosha's personal race-prepped BMW M1000RR M-Performance superbike. Complete motorsport ECU calibrations, factory rev limiter removal, custom handcrafted titanium exhaust, and autoclave dry carbon fiber.",
    moto_stat1_lbl: "14,500 RPM • ShiftCam Engine",
    moto_stat2_lbl: "Superbike Dry Weight",
    moto_stat3_lbl: "M-Winglets Downforce",
    moto_stat4_lbl: "Full Titanium Race Exhaust",
    moto_spec_1: "212 HP @ 14,500 RPM • Dry Weight 168 kg",
    moto_spec_2: "Akrapovic Full System Titanium Exhaust with flame backfires",
    moto_spec_3: "M-Winglets carbon aerodynamic wings with 16.3 kg downforce",
    moto_banner_badge: "Gosha's Personal BMW M1000RR & GTT Fleet",
    moto_banner_title: "Passion for Two Wheels",
    moto_banner_text: "BMW M1000RR M-Performance, Yamaha R1M Carbon, Ducati Panigale V4. Complete ECU calibrations, autoclave carbon fiber, custom titanium exhausts and rev-limiter removal.",
    moto_bullet_1: "Instant throttle calibration and lag-free quickshifter tuning",
    moto_bullet_2: "Custom GTT Moto titanium exhaust with violent flame sputters",
    moto_bullet_3: "Tailored maps for 100 RON and high-octane race fuels",
    moto_card1_title: "Track ECU Calibration",
    moto_card1_desc: "Custom ECU calibrations for BMW S1000RR, Ducati Panigale V4, Yamaha R1. Factory limiter removal, quickshifter, autoblipper and traction control tuning.",
    moto_card1_b1: "Custom fuel maps for 100 RON & race gas",
    moto_card1_b2: "Wheelie & Launch Control optimization",
    moto_card1_b3: "Zero-latency ride-by-wire throttle mapping",
    moto_card2_title: "GTT Moto Titanium Exhaust",
    moto_card2_desc: "Handcrafted argon-welded titanium and Inconel systems for superbikes. Drastic weight reduction, deep acoustic tone, and torque gains across the entire rev band.",
    moto_card2_b1: "Ultralight headers crafted from Titan-Gr5 alloy",
    moto_card2_b2: "Bespoke CNC-milled tips",
    moto_card2_b3: "Crisp flame backfires and rich bass tone",
    moto_card3_title: "Bespoke Customization",
    moto_card3_desc: "Full bespoke engineering for flagship motorcycles: forged ultralight wheels, dry clutch conversions, carbon bodywork, and comprehensive pre-season service.",
    moto_card3_b1: "Autoclave dry carbon fiber 3K/12K",
    moto_card3_b2: "Brembo Racing / GP4 brake systems",
    moto_card3_b3: "Individual aerodynamic design and livery",
    // Gallery captions
    gallery_tag: "06 // RDRC GALLERY",
    gallery_title: "RDRC Photo Gallery",
    gallery_subtitle: "Moments from the Russian Drag Racing Championship (RDRC) and GoshaTurboTech paddock.",
    gallery_cap_zelenka: "Legendary Lamborghini Huracan TT «Zelenka» RDRC",
    gallery_cap_dodge: "Dodge Demon: Smoky Burnout at Sunset RDRC",
    gallery_cap_draco: "3,000+ HP Nissan GT-R Draco on RDRC Slicks",
    gallery_cap_r8: "Audi R8 V10 Plus TT «Rokot» on the RDRC Starting Line",
    gallery_cap_gtr_blue: "GTT Race Midnight Blue Nissan GT-R R35 #888 at RDRC",
    gallery_cap_box: "GTT Garage Pit: Team Paddock & Nissan GT-R",
    gallery_cap_track: "Georgy Pertskheliya Supervising RDRC Track Glue Preparation",
    // Contact & Footer Legal
    contact_email_lbl: "Email Address",
    footer_copy: "© GOSHATURBOTECH. TRY TO CATCH UP.",
    footer_privacy: "Privacy Policy & Data Processing",
    footer_offer: "Public Offer",
    footer_requisites: "Company Details & Requisites",
    footer_disclaimer: "The information on this website is for reference only and does not constitute a public offer (Art. 437 Civil Code of the RF)",
    mobile_bar_tg: "Telegram",
    mobile_bar_navi: "Navigator",
    mobile_bar_call: "Call Workshop"
  }
};

let currentLang = 'ru';
try {
  const savedLang = localStorage.getItem('gtt_lang');
  if (savedLang === 'ru' || savedLang === 'en') currentLang = savedLang;
} catch (e) {}

window.setLanguage = function(lang) {
  if (lang !== 'ru' && lang !== 'en') return;
  currentLang = lang;
  document.documentElement.lang = lang;
  try { localStorage.setItem('gtt_lang', lang); } catch (e) {}

  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(lang === 'ru' ? 'langRu' : 'langEn');
  const activeMobileBtn = document.getElementById(lang === 'ru' ? 'mobileLangRu' : 'mobileLangEn');
  if (activeBtn) activeBtn.classList.add('active');
  if (activeMobileBtn) activeMobileBtn.classList.add('active');

  // Update DOM elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang] && i18n[lang][key]) {
      el.innerHTML = i18n[lang][key];
    }
  });

  if (typeof applySiteConfig === 'function') {
    applySiteConfig();
  }
  if (typeof applyCustomHeroTelemetry === 'function') {
    applyCustomHeroTelemetry();
  }
  if (typeof triggerHeroReveal === 'function') {
    triggerHeroReveal();
  }
  if (typeof window.refreshGttScrollLetters === 'function') {
    window.refreshGttScrollLetters();
  }

  // Update founder photo caption according to new language
  if (typeof updateFounderPhoto === 'function') {
    updateFounderPhoto();
  }

  // Update gallery cards titles and tags
  if (typeof updateGalleryTranslations === 'function') {
    updateGalleryTranslations();
  }

  // Re-render garage grid with translated spec labels
  const activeFilter = document.querySelector('.filter-pill.active')?.getAttribute('data-filter') || 'all';
  renderGarageGrid(activeFilter);
  if (typeof updateFilterPillsCounts === 'function') {
    updateFilterPillsCounts();
  }
  if (typeof updateGarageSliderStatus === 'function') {
    updateGarageSliderStatus();
  }
  if (cachedTeamData) {
    renderTeamGrid(cachedTeamData);
  } else {
    syncTeamFromAPI();
  }
  if (cachedRecordsData && typeof renderRecordsEditorial === 'function') {
    renderRecordsEditorial(cachedRecordsData);
  }
  if (typeof renderPartnersGrid === 'function') {
    renderPartnersGrid(cachedPartnersData || defaultPartnersList);
  }
  if (typeof syncPartnersExpandBtnLabel === 'function') {
    syncPartnersExpandBtnLabel();
  }
  if (typeof renderMotoGrid === 'function') {
    renderMotoGrid(cachedMotoData || defaultMotoList);
  }
  const openCarModalEl = document.getElementById('carModal');
  if (openCarModalEl && openCarModalEl.classList.contains('active') && window.__currentOpenCarId && typeof openCarModal === 'function') {
    openCarModal(window.__currentOpenCarId);
  }
};

// Ensure browser starts at top and disables scroll restoration
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// NOTE: Do NOT attach non-passive touchmove on window — doing so blocks iOS Safari's hardware scroll compositor
document.addEventListener('gesturestart', function(e) { e.preventDefault(); }, { passive: false });

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo(0, 0);
  if (typeof initGarageViewMode === 'function') {
    initGarageViewMode();
  }
  if (typeof initHeroReveal === 'function') {
    initHeroReveal();
  }
  initPreloader();
  if (currentLang === 'en') {
    window.setLanguage('en');
  } else {
    document.documentElement.lang = 'ru';
    renderGarageGrid('all');
    updateFilterPillsCounts();
  }
  syncProjectsFromAPI();
  syncTeamFromAPI();
  syncGalleryFromAPI();
  syncRecordsFromAPI();
  syncPartnersFromAPI();
  syncMotoFromAPI();
  syncMotoBannersFromAPI();
  if (typeof syncSiteConfigFromAPI === 'function') {
    syncSiteConfigFromAPI();
  }
  initNavigation();
  initFilters();
  initModal();
  initSpecialEffects();
  updateFounderPhoto();
  updateGalleryTranslations();
  initGalleryMarqueeInteractions();
  initFounderGestures();
  initMobileStickyBar();
  initBackToTopButton();
  initTelemetryCounters();
  initFounderStatRadars();
});

function initFounderStatRadars() {
  const items = document.querySelectorAll('#founder .founder-stat-item[data-radar-target]');
  if (!items.length) return;

  let animated = false;
  const runAnimation = () => {
    if (animated) return;
    animated = true;
    items.forEach((item, idx) => {
      const target = parseInt(item.getAttribute('data-radar-target') || '0', 10);
      const fillPct = parseInt(item.getAttribute('data-radar-fill') || '100', 10);
      const counterEl = item.querySelector('.founder-stat-counter');
      const fillEl = item.querySelector('.founder-stat-radar-fill');
      if (fillEl) {
        setTimeout(() => {
          fillEl.style.width = `${Math.min(100, Math.max(0, fillPct))}%`;
        }, 120 + idx * 120);
      }
      if (!counterEl || !target) return;
      const duration = 1100;
      const startTs = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - startTs) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        counterEl.textContent = String(Math.round(target * eased));
        if (t < 1) requestAnimationFrame(tick);
        else counterEl.textContent = String(target);
      };
      requestAnimationFrame(tick);
    });
  };

  if (typeof IntersectionObserver !== 'undefined') {
    const obs = new IntersectionObserver((entries) => {
      if (entries.some(e => e.isIntersecting)) {
        runAnimation();
        obs.disconnect();
      }
    }, { threshold: 0.2 });
    const statsWrap = document.querySelector('#founder .founder-stats');
    if (statsWrap) obs.observe(statsWrap);
  } else {
    runAnimation();
  }
}

// Dynamic SQLite & LocalStorage Synchronization for Cars
const GTT_R8_ROKOT_VIDEO_TARGET = 'assets/videos/r8_rokot_action.mp4';
const GTT_R8_ROKOT_VIDEO_LEGACY = 'assets/videos/gtr_launch_pass.mp4';
const GTT_R8_ROKOT_VIDEO_MIGRATION_KEY = 'gtt_r8_rokot_video_v20261110';

function migrateLegacyR8RokotVideo(carList) {
  if (!Array.isArray(carList) || carList.length === 0) return carList;
  let alreadyMigrated = false;
  try {
    alreadyMigrated = localStorage.getItem(GTT_R8_ROKOT_VIDEO_MIGRATION_KEY) === '1';
  } catch (e) {}
  if (alreadyMigrated) return carList;

  let modified = false;
  const migrated = carList.map(car => {
    if (!car || car.id !== 'r8_rokot') return car;
    const currentVideo = String(car.videoSrc || car.video_src || '').trim();
    if (!currentVideo || currentVideo === GTT_R8_ROKOT_VIDEO_LEGACY) {
      modified = true;
      return {
        ...car,
        videoSrc: GTT_R8_ROKOT_VIDEO_TARGET,
        video_src: GTT_R8_ROKOT_VIDEO_TARGET
      };
    }
    return car;
  });

  try {
    if (modified) {
      if (localStorage.getItem('gtt_admin_cars_db')) {
        localStorage.setItem('gtt_admin_cars_db', JSON.stringify(migrated));
      }
      if (localStorage.getItem('gtt_projects_v2')) {
        localStorage.setItem('gtt_projects_v2', JSON.stringify(migrated));
      }
    }
    localStorage.setItem(GTT_R8_ROKOT_VIDEO_MIGRATION_KEY, '1');
  } catch (e) {}

  return migrated;
}
window.migrateLegacyR8RokotVideo = migrateLegacyR8RokotVideo;

async function syncProjectsFromAPI() {
  // 1. Instant render from local cache (ONLY if valid and contains projects)
  try {
    const local = localStorage.getItem('gtt_admin_cars_db') || localStorage.getItem('gtt_projects_v2');
    if (local) {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        applyCarsData(migrateLegacyR8RokotVideo(parsed));
      }
    }
  } catch (e) {}

  // 2. Fetch live data from SQLite backend or static data/cars.json fallback
  try {
    let serverCars = null;
    if (!isStaticHost()) {
      try {
        const res = await fetch('/api/cars');
        if (res.ok) {
          serverCars = await res.json();
        }
      } catch (e) {}
    }

    // Fallback to static data/cars.json on GitHub Pages or when backend is offline
    if (!serverCars || !Array.isArray(serverCars) || serverCars.length === 0) {
      try {
        const res = await fetch('data/cars.json?v=' + Date.now());
        if (res.ok) {
          const staticCars = await res.json();
          if (Array.isArray(staticCars) && staticCars.length > 0) {
            serverCars = staticCars;
          }
        }
      } catch (e) {}
    }

    if (Array.isArray(serverCars) && serverCars.length > 0) {
      localStorage.setItem('gtt_admin_cars_db', JSON.stringify(serverCars));
      localStorage.setItem('gtt_projects_v2', JSON.stringify(serverCars));
      applyCarsData(serverCars);
    }
  } catch (err) {
    // Offline or static fallback
  }
}

function sanitizeCarRecord(c) {
  if (!c || typeof c !== 'object') return c;
  const rawName = String(c.name_ru || c.nameRu || (c.name && (c.name.ru || c.name.en)) || c.id || '').toUpperCase();

  // 1. Repair Volga KGB records (including user-created slot gtt_car_1793314607236)
  const isVolga = c.id === 'volga_kgb' || c.id === 'gtt_car_1793314607236' || rawName.includes('ВОЛГА') || rawName.includes('VOLGA');
  if (isVolga) {
    if (!c.img || c.img.includes('gtr-min.png') || c.img.includes('7tuUxJxwl5e8') || c.img.includes('bmw_m5')) {
      c.img = 'assets/cars/volga_kgb_v8_workshop.jpg';
    }
    c.fallbackImg = 'assets/cars/volga_kgb_v8_workshop.jpg';
    if (c.name && typeof c.name === 'object') {
      if (c.name.ru === 'ВОЛГА КГБНА' || c.name.ru === 'Волга КГБна') c.name.ru = 'ВОЛГА КГБ';
      if (!c.name.en) c.name.en = 'VOLGA GAZ-24 «KGB» GTT';
    }
  }

  // 2. Clear broken phantom paths (e.g. assets/cars/7tuUx...)
  if (c.img && typeof c.img === 'string' && c.img.startsWith('assets/cars/') && c.img.includes('7tuUxJxwl5e8')) {
    c.img = 'assets/cars/volga_kgb_v8_workshop.jpg';
  }

  return c;
}

function applyCarsData(carList) {
  const prevById = new Map((Array.isArray(gttProjects) ? gttProjects : []).map(p => [p.id, p]));
  const cleanList = Array.isArray(carList) ? carList.filter(c => c && c.id) : [];
  let listToUse = (cleanList.length > 0 ? cleanList : carList).map(sanitizeCarRecord);

  // Guarantee street projects are included in listToUse so street category is never 0
  const existingIds = new Set(listToUse.map(c => c.id));
  const fallbackStreetProjects = [
    {
      id: "street_bmw_m3_g80",
      brand: "BMW & GTT",
      type: "bmw",
      name_ru: "BMW M3 G80",
      name_en: "BMW M3 G80",
      tag_ru: "ГРАЖДАНСКИЙ ТЮНИНГ GTT",
      tag_en: "GTT STREET DIVISION",
      hp: "750+ HP",
      quarter_mile: "10.2 сек",
      top_speed: "320+ км/ч",
      badge_ru: "Личный автомобиль Гоши",
      badge_en: "Gosha Personal Car",
      desc_ru: "Личный городской BMW M3 G80 Гоши Перцхелия. Кастомная калибровка блока управления S58, спортивная выхлопная система и сохранение заводского комфорта на каждый день.",
      desc_en: "Gosha Pertskheliya's personal daily-driven BMW M3 G80. Bespoke S58 ECU calibration, motorsport exhaust setup, and effortless everyday drivability.",
      img: "assets/cars/gtt_classified_car.svg",
      fallback_img: "assets/cars/gtt_classified_car.svg",
      is_photo: 0,
      object_position: "center center",
      category: "street",
      is_published: 1,
      sort_order: 101
    },
    {
      id: "street_bentley_continental_gt",
      brand: "BENTLEY & GTT",
      type: "other",
      name_ru: "BENTLEY CONTINENTAL GT GTT",
      name_en: "BENTLEY CONTINENTAL GT GTT",
      tag_ru: "ГРАЖДАНСКИЙ ТЮНИНГ GTT",
      tag_en: "GTT STREET DIVISION",
      hp: "800+ HP",
      quarter_mile: "10.5 сек",
      top_speed: "335+ км/ч",
      badge_ru: "Luxury Grand Tourer",
      badge_en: "Luxury Grand Tourer",
      desc_ru: "Комплексная доработка гран-турера Bentley Continental GT в подразделении гражданского тюнинга GoshaTurboTech: программное увеличение отдачи W12 и настройка коробки передач.",
      desc_en: "Comprehensive Grand Tourer upgrade by GoshaTurboTech Street Division: bespoke W12 ECU & TCU calibration delivering 800+ HP with OEM refinement.",
      img: "assets/cars/gtt_classified_car.svg",
      fallback_img: "assets/cars/gtt_classified_car.svg",
      is_photo: 0,
      object_position: "center center",
      category: "street",
      is_published: 1,
      sort_order: 102
    },
    {
      id: "street_porsche_gt3rs_mcqueen",
      brand: "PORSCHE & GTT",
      type: "porsche",
      name_ru: "PORSCHE 911 GT3 RS «MCQUEEN»",
      name_en: "PORSCHE 911 GT3 RS «MCQUEEN»",
      tag_ru: "ГРАЖДАНСКИЙ ТЮНИНГ GTT",
      tag_en: "GTT STREET DIVISION",
      hp: "525+ HP",
      quarter_mile: "10.8 сек",
      top_speed: "300+ км/ч",
      badge_ru: "Track-Day Spec «McQueen»",
      badge_en: "Track-Day Spec McQueen",
      desc_ru: "Трековый атмосферный Porsche 911 GT3 RS (992) «McQueen» в фирменной подготовке GoshaTurboTech: настройка подвески, углов установки колес и терморежима для тайм-аттак.",
      desc_en: "Naturally aspirated Porsche 911 GT3 RS (992) «McQueen» prepped by GoshaTurboTech: precision suspension geometry, corner-balancing, and thermal management for circuit time-attack.",
      img: "assets/cars/porsche_911_gt3rs_mcqueen_front.webp",
      fallback_img: "assets/cars/porsche_911_gt3rs_mcqueen_front_wide.webp",
      is_photo: 1,
      object_position: "center 55%",
      category: "street",
      is_published: 1,
      sort_order: 103
    }
  ];

  fallbackStreetProjects.forEach(fp => {
    if (!existingIds.has(fp.id)) {
      listToUse.push(fp);
      existingIds.add(fp.id);
    }
  });

  listToUse.forEach(c => {
    if (c.id && c.id.startsWith('street_') && (!c.category || c.category !== 'street')) {
      c.category = 'street';
    }
  });

  // Sort so featured cars come first if sort_order isn't doing so
  listToUse.sort((a, b) => {
    const aOrder = (a.sort_order !== undefined && a.sort_order !== null) ? a.sort_order : ((a.sortOrder !== undefined && a.sortOrder !== null) ? a.sortOrder : 9999);
    const bOrder = (b.sort_order !== undefined && b.sort_order !== null) ? b.sort_order : ((b.sortOrder !== undefined && b.sortOrder !== null) ? b.sortOrder : 9999);
    if (aOrder !== bOrder) return aOrder - bOrder;
    const aFeat = (a.is_featured === 1 || a.is_featured === true || a.is_featured === '1' || a.isFeatured === true) ? 1 : 0;
    const bFeat = (b.is_featured === 1 || b.is_featured === true || b.is_featured === '1' || b.isFeatured === true) ? 1 : 0;
    return bFeat - aFeat;
  });

  const featuredCarsSet = new Set(listToUse.filter(c => c.is_featured === 1 || c.is_featured === true || c.is_featured === '1' || c.isFeatured === true).map(c => c.id));
  if (featuredCarsSet.size === 0) {
    listToUse.slice(0, 4).forEach(c => featuredCarsSet.add(c.id));
  }

  gttProjects = listToUse.map(c => {
    const isFeat = featuredCarsSet.has(c.id);
    const prev = prevById.get(c.id);
    const prevDescEn = (prev && prev.desc && prev.desc.en && !/[А-Яа-яЁё]/.test(prev.desc.en)) ? prev.desc.en : '';
    return {
      id: c.id,
      brand: c.brand || '',
      isFeatured: isFeat,
      is_featured: isFeat ? 1 : 0,
      name: {
        ru: c.name_ru || c.nameRu || (c.name && c.name.ru) || c.name || '',
        en: c.name_en || c.nameEn || (c.name && c.name.en) || (prev && prev.name && prev.name.en) || c.name_ru || c.nameRu || ''
      },
      type: c.type || 'other',
      tag: {
        ru: c.tag_ru || c.tagRu || (c.tag && c.tag.ru) || c.tag || 'RDRC БОЛИД',
        en: c.tag_en || c.tagEn || (c.tag && c.tag.en) || (prev && prev.tag && prev.tag.en) || c.tag || 'RDRC CAR'
      },
      hp: c.hp || '',
      quarterMile: c.quarter_mile || c.quarterMile || '',
      topSpeed: c.top_speed || c.topSpeed || '',
      badge: {
        ru: c.badge_ru || c.badgeRu || (c.badge && c.badge.ru) || c.badge || '',
        en: c.badge_en || c.badgeEn || (c.badge && c.badge.en) || (prev && prev.badge && prev.badge.en) || c.badge || ''
      },
      img: c.img || '',
      fallbackImg: c.fallback_img || c.fallbackImg || c.img || '',
      isPhoto: (c.is_photo !== undefined ? Boolean(c.is_photo) : true) && !(c.img || '').toLowerCase().includes('.svg'),
      isClassified: Boolean(c.is_classified) || Boolean(c.isClassified) || (c.img || '').includes('classified') || (c.img || '').toLowerCase().endsWith('.svg'),
      objectPosition: c.object_position || c.objectPosition || 'center center',
      videoSrc: c.video_src || c.videoSrc || '',
      videoTitle: c.video_title || c.videoTitle || '',
      desc: {
        ru: c.desc_ru || c.descRu || (c.desc && c.desc.ru) || c.desc || '',
        en: c.desc_en || c.descEn || (c.desc && c.desc.en) || prevDescEn || c.desc_ru || c.descRu || ''
      },
      specs: (typeof c.specs === 'object' && c.specs !== null) ? c.specs : {},
      isTeaser: c.isTeaser || c.is_teaser || c.hp === '?' || !c.img,
      isNew: false,
      category: (c.category || 'race').toLowerCase(),
      is_published: (c.is_published !== undefined) ? c.is_published : (c.isPublished !== undefined ? (c.isPublished ? 1 : 0) : 1),
      isPublished: (c.is_published !== 0 && c.is_published !== false && c.isPublished !== false),
      completeness: c.completeness || 100
    };
  });

  const activeFilter = document.querySelector('#carsFilterPills .filter-pill.active')?.getAttribute('data-filter') || 'all';
  renderGarageGrid(activeFilter);
  updateFilterPillsCounts();
  if (cachedRecordsData && typeof renderRecordsEditorial === 'function') {
    renderRecordsEditorial(cachedRecordsData, true);
  }
}

function updateFilterPillsCounts() {
  if (!Array.isArray(gttProjects)) return;
  const activeCat = (typeof currentProjectCategory !== 'undefined' && currentProjectCategory)
    ? currentProjectCategory
    : 'race';
  const pool = gttProjects.filter(c => {
    const cat = (c.category || 'race').toLowerCase();
    const isPub = (c.is_published !== 0 && c.is_published !== false && c.isPublished !== false);
    return cat === activeCat && isPub;
  });

  const gtrCount = pool.filter(c => c.type === 'gtr').length;
  const porscheCount = pool.filter(c => c.type === 'porsche').length;
  const lamboCount = pool.filter(c => c.type === 'lambo').length;
  const audiCount = pool.filter(c => c.type === 'audi').length;
  const bmwCount = pool.filter(c => c.type === 'bmw').length;
  const otherCount = pool.filter(c => c.type === 'other').length;
  const allCount = pool.length;

  const pillAll = document.querySelector('#carsFilterPills .filter-pill[data-filter="all"]');
  if (pillAll) pillAll.textContent = currentLang === 'ru' ? `Все проекты (${allCount})` : `All Projects (${allCount})`;

  const pillGtr = document.querySelector('#carsFilterPills .filter-pill[data-filter="gtr"]');
  if (pillGtr) pillGtr.textContent = `Nissan GT-R (${gtrCount})`;

  const pillPorsche = document.querySelector('#carsFilterPills .filter-pill[data-filter="porsche"]');
  if (pillPorsche) pillPorsche.textContent = `Porsche GTT (${porscheCount})`;

  const pillLambo = document.querySelector('#carsFilterPills .filter-pill[data-filter="lambo"]');
  if (pillLambo) pillLambo.textContent = `Lamborghini TT (${lamboCount})`;

  const pillAudi = document.querySelector('#carsFilterPills .filter-pill[data-filter="audi"]');
  if (pillAudi) pillAudi.textContent = `Audi R8 TT (${audiCount})`;

  const pillBmw = document.querySelector('#carsFilterPills .filter-pill[data-filter="bmw"]');
  if (pillBmw) pillBmw.textContent = `BMW M-Power (${bmwCount})`;

  const pillOther = document.querySelector('#carsFilterPills .filter-pill[data-filter="other"]');
  if (pillOther) pillOther.textContent = currentLang === 'ru' ? `Эксклюзив (${otherCount})` : `Exclusive (${otherCount})`;
}

// Pre-configured official team assets & photos map (photos cleared awaiting official shoot)
const defaultTeamPhotos = {
  m_gosha: { photo: '', social: '@goshaturbotech' }
};

let cachedTeamData = null;

function sanitizeTeamMemberApp(m) {
  if (!m || typeof m !== 'object') return m;
  if (m.photo && typeof m.photo === 'string' && (m.photo.includes('team_pilot_paddock') || m.photo.includes('rdrc_team_huddle') || m.photo.includes('team_female_pilot'))) {
    m.photo = '';
  }
  return m;
}

const TEAM_DATA_CACHE_VERSION = '20261227-team-order-v3';

async function syncTeamFromAPI() {
  let cachedLocalTeam = null;
  try {
    const local = localStorage.getItem('gtt_admin_team_db') || localStorage.getItem('gtt_team_v2');
    if (local) {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        cachedLocalTeam = parsed.map(sanitizeTeamMemberApp);
        if (localStorage.getItem('gtt_team_data_version') === TEAM_DATA_CACHE_VERSION) {
          cachedTeamData = cachedLocalTeam;
          renderTeamGrid(cachedLocalTeam);
        }
      }
    }
  } catch (e) {}

  // Fetch live data from SQLite backend or static data/team.json fallback
  try {
    let serverTeam = null;
    if (!isStaticHost()) {
      try {
        const res = await fetch('/api/team');
        if (res.ok) {
          serverTeam = await res.json();
        }
      } catch (e) {}
    }

    if (!serverTeam || !Array.isArray(serverTeam) || serverTeam.length === 0) {
      try {
        const res = await fetch('data/team.json?v=' + Date.now());
        if (res.ok) serverTeam = await res.json();
      } catch (e) {}
    }

    if (Array.isArray(serverTeam) && serverTeam.length > 0) {
      const cleanServerTeam = serverTeam.map(sanitizeTeamMemberApp);
      cachedTeamData = cleanServerTeam;
      localStorage.setItem('gtt_admin_team_db', JSON.stringify(cleanServerTeam));
      localStorage.setItem('gtt_team_v2', JSON.stringify(cleanServerTeam));
      localStorage.setItem('gtt_team_data_version', TEAM_DATA_CACHE_VERSION);
      renderTeamGrid(cleanServerTeam);
    } else if (cachedLocalTeam && !cachedTeamData) {
      cachedTeamData = cachedLocalTeam;
      renderTeamGrid(cachedLocalTeam);
    }
  } catch (err) {
    // Offline / static fallback
  }
}

// Dynamic Gallery Synchronization
async function syncGalleryFromAPI() {
  try {
    const local = localStorage.getItem('gtt_admin_gallery_db');
    if (local) {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        renderGalleryTrack(parsed);
      }
    }
  } catch (e) {}

  try {
    let serverGal = null;
    if (!isStaticHost()) {
      try {
        const res = await fetch('/api/gallery');
        if (res.ok) {
          serverGal = await res.json();
        }
      } catch (e) {}
    }

    if (!serverGal || !Array.isArray(serverGal) || serverGal.length === 0) {
      try {
        const res = await fetch('data/gallery.json?v=' + Date.now());
        if (res.ok) serverGal = await res.json();
      } catch (e) {}
    }

    if (Array.isArray(serverGal) && serverGal.length > 0) {
      localStorage.setItem('gtt_admin_gallery_db', JSON.stringify(serverGal));
      renderGalleryTrack(serverGal);
    }
  } catch (err) {}
}

// Technical & Motorsport Partners (28 Authentic GTT Motorsport & Technical Partners)
const defaultPartnersList = [
  { id: 'rog', name: 'Republic of Gamers', category: 'Телеметрия & Софт', desc: 'Телеметрия и даталоггинг для трека и стенда', logo: 'assets/partners/rog.png', link: 'https://rog.asus.com', sort_order: 1, is_active: 1 },
  { id: 'toys_detailing', name: 'Toys Detailing', category: 'Детейлинг & Защита', desc: 'Керамика и полиуретановая защита кузова', logo: 'assets/partners/toys_detailing.png', link: 'https://toysdetailing.ru', sort_order: 2, is_active: 1 },
  { id: 'felix_ferro', name: 'Felix Ferro', category: 'Интерьер & Стиль', desc: 'Эксклюзивные ювелирные ключи и аксессуары', logo: 'assets/partners/felix_ferro.png', link: 'https://felixferro.com', sort_order: 3, is_active: 1 },
  { id: 'vp_racing', name: 'VP Racing Fuels', category: 'Спортивное топливо', desc: 'Гоночный кислородный бензин и чистый метанол M1', logo: 'assets/partners/vp_racing.png', link: 'https://vpracingfuels.com', sort_order: 4, is_active: 1 },
  { id: 'je_pistons', name: 'JE Pistons', category: 'Кованая поршневая', desc: 'Кованые поршни под экстремальный наддув 2000+ HP', logo: 'assets/partners/je_pistons.png', link: 'https://jepistons.com', sort_order: 5, is_active: 1 },
  { id: 'link_ecu', name: 'Link Engine Management', category: 'Спортивные ЭБУ', desc: 'Блоки управления двигателем и даталоггеры', logo: 'assets/partners/link_ecu.png', link: 'https://linkecu.com', sort_order: 6, is_active: 1 },
  { id: 'mainline_dyno', name: 'Mainline DynoLog', category: 'Диностенды до 3000 HP', desc: 'Прецизионные мощностные стенды замера', logo: 'assets/partners/mainline_dyno.png', link: 'https://mainlinedyno.com.au', sort_order: 7, is_active: 1 },
  { id: 'redline_oil', name: 'Red Line Synthetic Oil', category: 'Спортивные масла', desc: 'Трансмиссионные жидкости ShockProof и присадки', logo: 'assets/partners/redline_oil.png', link: 'https://redlineoil.com', sort_order: 8, is_active: 1 },
  { id: 'syvecs', name: 'Syvecs Powertrain Control', category: 'ЭБУ & Контроллеры AWD', desc: 'Гоночные блоки управления ДВС и полным приводом', logo: 'assets/partners/syvecs.png', link: 'https://syvecs.com', sort_order: 9, is_active: 1 },
  { id: 'plazmaman', name: 'Plazmaman Pro Billet', category: 'Впуск & Интеркулеры', desc: 'Фрезерованные коллекторы и кулеры VR38 / V10', logo: 'assets/partners/plazmaman.png', link: 'https://plazmaman.com', sort_order: 10, is_active: 1 },
  { id: 'ppg_gearboxes', name: 'PPG (Pfitzner Gearboxes)', category: 'Кулачковые КПП', desc: 'Усиленные кулачковые и секвентальные ряды передач', logo: 'assets/partners/ppg_gearboxes.png', link: 'https://ppgearbox.com.au', sort_order: 11, is_active: 1 },
  { id: 'ticon_titanium', name: 'Ticon Titanium', category: 'Титановые компоненты', desc: 'Сверхлегкие титановые трубы и отводы выхлопа', logo: 'assets/partners/ticon_titanium.png', link: 'https://ticontitanium.com', sort_order: 12, is_active: 1 },
  { id: 'cobb_tuning', name: 'COBB Tuning', category: 'Accessport & Софт', desc: 'Платформа калибровки и перепрошивки Accessport', logo: 'assets/partners/cobb_tuning.png', link: 'https://cobbtuning.com', sort_order: 13, is_active: 1 },
  { id: 'bell_intercoolers', name: 'Bell Intercoolers', category: 'Теплообменники & Кулеры', desc: 'Высокоэффективные интеркулерные ядра', logo: 'assets/partners/bell_intercoolers.png', link: 'https://bellintercoolers.com', sort_order: 14, is_active: 1 },
  { id: 'armytrix', name: 'Armytrix', category: 'Valvetronic Выхлоп', desc: 'Титановые выхлопные системы с заслонками', logo: 'assets/partners/armytrix.png', link: 'https://armytrix.com', sort_order: 15, is_active: 1 },
  { id: 'ecutek', name: 'Ecutek Technology', category: 'Программное обеспечение', desc: 'Инженерная калибровка заводских блоков ЭБУ', logo: 'assets/partners/ecutek.png', link: 'https://ecutek.com', sort_order: 16, is_active: 1 },
  { id: 'precision_turbo', name: 'Precision Turbo & Engine', category: 'Турбокомпрессоры CEA', desc: 'Гоночные турбины Pro Mod и GEN2 CEA до 3500 л.с.', logo: 'assets/partners/precision_turbo.png', link: 'https://precisionturbo.net', sort_order: 17, is_active: 1 },
  { id: 'motec', name: 'MoTeC Systems', category: 'Электроника M1 & PDM', desc: 'Управляющие процессоры, приборные панели и телеметрия', logo: 'assets/partners/motec.png', link: 'https://motec.com.au', sort_order: 18, is_active: 1 },
  { id: 'motul', name: 'Motul Motorsport', category: 'Моторные масла 300V', desc: 'Синтетические масла 300V Motorsport Line', logo: 'assets/partners/motul.png', link: 'https://motul.com', sort_order: 19, is_active: 1 },
  { id: 'injector_dynamics', name: 'Injector Dynamics', category: 'Топливные форсунки', desc: 'Высокоточные спортивные форсунки подачи топлива', logo: 'assets/partners/injector_dynamics.png', link: 'https://injectordynamics.com', sort_order: 20, is_active: 1 },
  { id: 'dodson_motorsport', name: 'Dodson Motorsport', category: 'Сцепления GR6 / DL800', desc: 'Усиленные сцепления для GT-R и Huracan/R8', logo: 'assets/partners/dodson_motorsport.png', link: 'https://dodsonmotorsport.com', sort_order: 21, is_active: 1 },
  { id: 't1_race', name: 'T1 Race Development', category: 'Инженерия VR38 & V10', desc: 'Компоненты топливных рамп и картера GT-R', logo: 'assets/partners/t1_race.png', link: 'https://t1racedevelopment.com', sort_order: 22, is_active: 1 },
  { id: 'csf_radiators', name: 'CSF Radiators', category: 'Радиаторы охлаждения', desc: 'Алюминиевые радиаторы ДВС и масляные кулеры', logo: 'assets/partners/csf_radiators.png', link: 'https://csfradiators.com', sort_order: 23, is_active: 1 },
  { id: 'dragtimes', name: 'Dragtimes', category: 'Суперкары & Дрэг', desc: 'Медиа-сообщество суперкаров и хронометраж', logo: 'assets/partners/dragtimes.png', link: 'https://dragtimes.ru', sort_order: 24, is_active: 1 },
  { id: 'rdrc_racepark', name: 'RDRC Racepark', category: 'Дрэг-стрип RDRC', desc: 'Главный гоночный автодром Чемпионата России', logo: 'assets/partners/rdrc_racepark.png', link: 'https://rdrc.ru', sort_order: 25, is_active: 1 },
  { id: 'dsc_off', name: 'DSC OFF', category: 'Автоспортивное медиа', desc: 'Медиа-проект Гурама Инцкирвели о рекордах GTT', logo: 'assets/partners/dsc_off.png', link: 'https://youtube.com/@dscoff', sort_order: 26, is_active: 1 },
  { id: 'pride_jfc', name: 'Pride JFC', category: 'Партнерский клуб', desc: 'Официальный клуб и спортивная лига', logo: 'assets/partners/pride_jfc.png', link: 'https://goshaturbotech.ru', sort_order: 27, is_active: 1 },
  { id: 'deikin_exhaust', name: 'Deikin Exhaust', category: 'Титановый выхлоп', desc: 'Кастомные титановые выхлопные системы', logo: 'assets/partners/deikin_exhaust.png', link: 'https://goshaturbotech.ru', sort_order: 28, is_active: 1 },
  { id: 'ams_performance', name: 'AMS Performance', category: 'Турбосистемы & Alpha Packages', desc: 'Рекордные турбо-киты Alpha для Nissan GT-R и Lamborghini Huracan', logo: 'assets/partners/ams_performance.png', link: 'https://www.amsperformance.com/', sort_order: 29, is_active: 1 },
  { id: 'real_street', name: 'Real Street Performance', category: 'Компоненты ДВС & Автоспорт', desc: 'Топовые компоненты ЦПГ, шатуны и коленвалы для 1500+ л.с. моторов', logo: 'assets/partners/real_street.png', link: 'https://www.realstreetperformance.com/', sort_order: 30, is_active: 1 },
  { id: 'high_horse', name: 'High Horse Performance', category: 'HEMI & Дрэг-Тюнинг', desc: 'Мировой лидер постройки рекордных моторов HEMI Gen III и Hellcat', logo: 'assets/partners/high_horse.png', link: 'https://highhorseperformance.com/', sort_order: 31, is_active: 1 },
  { id: 'platinum_racing', name: 'Platinum Racing Products', category: 'Billet-инженерия & Зажигание', desc: 'Фрезерованные billet-узлы, комплекты зажигания R35 и масляные системы', logo: 'assets/partners/platinum_racing.png', link: 'https://platinumracingproducts.com/', sort_order: 32, is_active: 1 }
];

let cachedPartnersData = null;
let currentPartnerFilter = 'all';

function normalizePartnerList(list) {
  if (!Array.isArray(list) || list.length === 0) return defaultPartnersList;
  return list.map(p => {
    let logo = p.logo;
    const match = defaultPartnersList.find(d => d.id === p.id);
    if (!logo || logo.includes('partners_banner.png') || logo.endsWith('.svg') || logo === '#') {
      logo = match ? match.logo : `assets/partners/${p.id}.png`;
    }
    return { ...p, logo };
  });
}

function renderPartnersMarquee(partners) {
  const marqueeTrack = document.getElementById('partnersMarqueeTrack');
  if (!marqueeTrack) return;

  const list = normalizePartnerList(Array.isArray(partners) && partners.length > 0 ? partners : (cachedPartnersData || defaultPartnersList));
  const activePartners = list
    .filter(p => p.is_active === 1 || p.is_active === true || p.is_active === '1' || p.is_active === undefined)
    .sort((a, b) => (parseInt(a.sort_order || 0) - parseInt(b.sort_order || 0)));

  if (activePartners.length === 0) {
    marqueeTrack.innerHTML = '';
    return;
  }

  // Duplicate for seamless infinite marquee loop
  const loopList = [...activePartners, ...activePartners];
  marqueeTrack.innerHTML = loopList.map(p => {
    const name = escapeHtml(p.name || '');
    const logoSrc = escapeHtml(p.logo || '');
    const link = escapeHtml(p.link || '#');
    const hasLink = link && link !== '#';
    
    if (hasLink) {
      return `
        <a href="${link}" target="_blank" rel="noopener noreferrer" class="partners-marquee-item" title="${name}">
          ${logoSrc ? `<img src="${logoSrc}" alt="${name}" class="partners-marquee-logo" loading="lazy" onerror="this.style.display='none'">` : ''}
          <span class="partners-marquee-text">${name}</span>
        </a>
      `;
    }

    return `
      <div class="partners-marquee-item" title="${name}">
        ${logoSrc ? `<img src="${logoSrc}" alt="${name}" class="partners-marquee-logo" loading="lazy" onerror="this.style.display='none'">` : ''}
        <span class="partners-marquee-text">${name}</span>
      </div>
    `;
  }).join('');
}

function getOptimalPartnerColumns(count) {
  if (count <= 2) return count;
  if (count <= 4) return 2;
  if (count <= 6) return 3;

  // Exact division with zero orphans
  if (count % 4 === 0) return 4;
  if (count % 3 === 0) return 3;

  // Remainder analysis to eliminate lonely single orphan cards
  const rem4 = count % 4; // e.g. for 21: 1 (orphan!)
  const rem3 = count % 3; // e.g. for 21: 0 (perfect!)

  if (rem4 === 1 && rem3 !== 1) return 3;
  if (rem3 === 1 && rem4 !== 1) return 4;

  return rem4 >= rem3 ? 4 : 3;
}

const partnerCategoryTranslations = {
  // Electronics, Dyno & Telemetry
  'Телеметрия & Электроника': 'Telemetry & Electronics',
  'Телеметрия & Софт': 'Telemetry & Software',
  'Электроника & ЭБУ': 'Engine Management & ECUs',
  'Спортивные ЭБУ': 'Motorsport ECUs',
  'Калибровка & Софт': 'ECU Tuning & Software',
  'Accessport & Софт': 'Accessport & Software',
  'Программное обеспечение': 'ECU Tuning Software',
  'Диностенды & Замеры': 'Dyno Systems & Telemetry',
  'Диностенды до 3000 HP': 'Dyno Systems to 3000 HP',

  // Engine, Pistons & Turbocharging
  'Кованая поршневая': 'Forged Pistons & Internals',
  'Турбосистемы': 'Turbo Systems & Boost',
  'Турбокомпрессоры': 'Turbochargers',
  'Турбокомпрессоры CEA': 'CEA Turbochargers',
  'Впуск & Охлаждение': 'Intake & Intercooling',
  'Впуск & Интеркулеры': 'Intake & Intercoolers',
  'Охлаждение & Впуск': 'Intercoolers & Induction',
  'Теплообменники & Кулеры': 'Heat Exchangers & Intercoolers',
  'Охлаждение & Радиаторы': 'Cooling & Race Radiators',
  'Радиаторы охлаждения': 'Cooling Radiators',
  'Инженерия VR38 & V10': 'VR38 & V10 Engineering',

  // Fuel Systems
  'Топливо & Метанол': 'Racing Fuel & Methanol',
  'Спортивное топливо': 'Race Fuel & Methanol',
  'Топливные системы': 'Fuel Systems & Rails',
  'Топливные форсунки': 'High-Flow Fuel Injectors',

  // Transmission & Drivetrain
  'Сцепления & Трансмиссия': 'Clutches & Transmissions',
  'Сцепления GR6 / DL800': 'GR6 / DL800 Clutches',
  'Трансмиссия & Сцепление': 'Transmission & Clutch',
  'Трансмиссия & КПП': 'Sequential Gearboxes & Transmissions',
  'Кулачковые КПП': 'Dog Box Gearboxes',
  'ЭБУ & Контроллеры AWD': 'AWD Controllers & ECUs',

  // Exhaust & Titanium
  'Титановые компоненты': 'Titanium Exhaust Components',
  'Титановый выхлоп': 'Titanium Exhaust Systems',
  'Выхлопные системы': 'Exhaust Systems',
  'Valvetronic Выхлоп': 'Valvetronic Exhaust',
  'Exhaust Systems': 'Exhaust Systems',

  // Lubricants & Fluids
  'Смазочные материалы': 'Lubricants & Oils',
  'Спортивные масла': 'Motorsport Lubricants',
  'Моторные масла 300V': '300V Motorsport Oils',
  'Lubricants & Oils': 'Lubricants & Oils',

  // Detailing, Styling & Interior
  'Детейлинг & Защита': 'Detailing & Protection',
  'Detailing & Protection': 'Detailing & Protection',
  'Интерьер & Стиль': 'Interior & Bespoke',
  'Interior & Bespoke': 'Interior & Bespoke',
  'Кованые диски': 'Forged Wheels',
  'Тормозные системы': 'Braking Systems',
  'Шины & Слики': 'Tires & Racing Slicks',
  'Спортивные ремни & Экипировка': 'Racing Harnesses & Gear',

  // Media, Motorsport & Racetracks
  'Автоспорт & Трассы': 'Motorsport & Racetracks',
  'Дрэг-стрип RDRC': 'RDRC Drag Strip',
  'Дрэг-стрип & Трек': 'Dragstrip & Circuit',
  'Автоспорт & Стиль': 'Motorsport & Lifestyle',
  'Автоспорт': 'Motorsport',
  'Автоспортивное медиа': 'Motorsport Media',
  'Медиа & Автоспорт': 'Media & Motorsport',
  'Медиа & Суперкары': 'Media & Supercars',
  'Суперкары & Дрэг': 'Supercars & Drag Racing',
  'Медиа & Хроника': 'Media & Chronicle',
  'Партнерский клуб': 'Official Partner Club',
  'Партнер GTT': 'GTT Technical Partner'
};

function getActivePartnersCount() {
  const list = normalizePartnerList(cachedPartnersData || defaultPartnersList);
  return list.filter(p => p.is_active === 1 || p.is_active === true || p.is_active === '1' || p.is_active === undefined).length;
}

window.syncPartnersExpandBtnLabel = function() {
  const grid = document.getElementById('partnersGrid');
  const btn = document.getElementById('partnersExpandBtn');
  if (!btn) return;
  const textSpan = btn.querySelector('.expand-btn-text');
  if (!textSpan) return;
  const isExpanded = Boolean(grid && grid.classList.contains('is-expanded'));
  const lang = (typeof currentLang !== 'undefined') ? currentLang : 'ru';
  const total = getActivePartnersCount();
  if (isExpanded) {
    textSpan.textContent = (lang === 'en') ? 'Collapse' : 'Свернуть';
  } else {
    textSpan.textContent = (lang === 'en') ? `All Partners (${total})` : `Все партнеры (${total})`;
  }
};

function renderPartnersGrid(partners) {
  const container = document.getElementById('partnersGrid');
  if (!container) return;

  const rawList = Array.isArray(partners) && partners.length > 0 ? partners : (cachedPartnersData || defaultPartnersList);
  const normalizedList = normalizePartnerList(rawList);
  cachedPartnersData = normalizedList;

  const activePartners = normalizedList
    .filter(p => p.is_active === 1 || p.is_active === true || p.is_active === '1' || p.is_active === undefined)
    .sort((a, b) => (parseInt(a.sort_order || 0) - parseInt(b.sort_order || 0)));

  const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');

  if (activePartners.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 48px 20px; color: var(--text-muted); font-family: var(--font-mono); font-size: 14px; width: 100%;">
        ${isEn ? '// Updating partner roster' : '// Список партнеров обновляется'}
      </div>
    `;
    window.syncPartnersExpandBtnLabel();
    return;
  }

  container.classList.add('partners-dual-marquee-host');
  container.removeAttribute('data-cols');

  const rowCount = activePartners.length >= 8 ? 4 : (activePartners.length >= 4 ? 2 : 1);
  const chunkSize = Math.ceil(activePartners.length / rowCount);
  const rows = [];
  for (let r = 0; r < rowCount; r++) {
    const slice = activePartners.slice(r * chunkSize, (r + 1) * chunkSize);
    if (slice.length > 0) rows.push(slice);
  }

  const renderPartnerLogoItem = (p) => {
    const name = escapeHtml(p.name || '');
    const logoSrc = escapeHtml(p.logo || '');
    return `
      <div class="partner-marquee-logo-item" data-partner-id="${escapeHtml(p.id || '')}" title="${name}">
        ${logoSrc ? `<img src="${logoSrc}" alt="${name}" class="partner-marquee-logo-img" loading="eager" decoding="async" onerror="this.onerror=null; this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">` : ''}
        <span class="partner-marquee-fallback" style="${logoSrc ? 'display:none;' : 'display:inline-flex;'}">${name}</span>
      </div>
    `;
  };

  const buildRowHtml = (items, dir) => {
    const itemsHtml = items.map(renderPartnerLogoItem).join('');
    return `
      <div class="partners-marquee-row" data-dir="${dir}">
        <div class="partners-marquee-lane">
          <div class="partners-marquee-group">${itemsHtml}</div>
          <div class="partners-marquee-group" aria-hidden="true">${itemsHtml}</div>
        </div>
      </div>
    `;
  };

  container.innerHTML = `
    <div class="partners-dual-marquee partners-quad-marquee">
      ${rows.map((items, idx) => buildRowHtml(items, idx % 2 === 0 ? 'left' : 'right')).join('')}
    </div>
  `;
  window.syncPartnersExpandBtnLabel();
  if (typeof refreshRevealObserver === 'function') refreshRevealObserver();
}

window.filterPartners = function() {
  renderPartnersGrid(cachedPartnersData || defaultPartnersList);
};

window.togglePartnersExpand = function() {
  const grid = document.getElementById('partnersGrid');
  const btn = document.getElementById('partnersExpandBtn');
  if (!grid || !btn) return;

  const isExpanded = grid.classList.toggle('is-expanded');
  const icon = btn.querySelector('.expand-btn-icon');
  window.syncPartnersExpandBtnLabel();

  if (isExpanded) {
    if (icon) icon.style.transform = 'rotate(180deg)';
  } else {
    if (icon) icon.style.transform = 'rotate(0deg)';
    const partnersSection = document.getElementById('partners');
    if (partnersSection) {
      partnersSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
};

async function syncPartnersFromAPI() {
  // 0. Render default partners & marquee immediately so UI is instant and never empty
  renderPartnersMarquee(defaultPartnersList);
  renderPartnersGrid(defaultPartnersList);

  // 1. Instant check from localStorage with auto-upgrade of legacy data
  try {
    const local = localStorage.getItem('gtt_admin_partners_db');
    if (local) {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const upgraded = normalizePartnerList(parsed);
        cachedPartnersData = upgraded;
        localStorage.setItem('gtt_admin_partners_db', JSON.stringify(upgraded));
        renderPartnersMarquee(upgraded);
        renderPartnersGrid(upgraded);
      }
    }
  } catch (e) {}

  // 2. Fetch from backend API or static data fallback
  try {
    let serverPartners = null;
    if (!isStaticHost()) {
      try {
        const res = await fetch('/api/partners');
        if (res.ok) serverPartners = await res.json();
      } catch (e) {}
    }

    if (!serverPartners || !Array.isArray(serverPartners) || serverPartners.length === 0) {
      try {
        const res = await fetch('data/partners.json?v=' + Date.now());
        if (res.ok) serverPartners = await res.json();
      } catch (e) {}
    }

    if (Array.isArray(serverPartners) && serverPartners.length > 0) {
      const upgraded = normalizePartnerList(serverPartners);
      cachedPartnersData = upgraded;
      localStorage.setItem('gtt_admin_partners_db', JSON.stringify(upgraded));
      renderPartnersMarquee(upgraded);
      renderPartnersGrid(upgraded);
    }
  } catch (err) {}
}

const defaultMotoList = [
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

let cachedMotoData = null;

const motoTranslationsEn = {
  'moto_bmw_m1000rr': {
    title: 'BMW M 1000 RR',
    code: 'BMW MOTORSPORT // M-PERFORMANCE',
    desc: 'Flagship liter-class superbike. 999cc BMW ShiftCam inline-4, Akrapovič full titanium exhaust, M carbon aerodynamic winglets and bespoke race track ECU calibration.',
    bullets: [
      '212 HP // 14,500 RPM',
      'M-Carbon aerodynamic winglets',
      'Dry weight 170 kg'
    ]
  },
  'moto_ducati_v4s': {
    title: 'Ducati Panigale V4 S',
    code: 'BORGO PANIGALE // DESMOSEDICI',
    desc: 'Italian track masterpiece powered by 1,103cc Desmosedici Stradale V4. Öhlins Smart EC 2.0 electronic suspension, STM EVO dry clutch and titanium racing exhaust.',
    bullets: [
      '215.5 HP // 13,000 RPM',
      'Öhlins Smart EC 2.0 electronic suspension',
      'STM EVO racing dry clutch'
    ]
  },
  'moto_mv_superveloce_800': {
    title: 'MV Agusta Superveloce 800',
    code: 'SCHIRANNA // NEO-RETRO RACER',
    desc: 'Exclusive neo-retro racing superbike. 798cc Triple with counter-rotating crankshaft, signature SC-Project exhaust, CNC-machined components and exquisite aerodynamic silhouette.',
    bullets: [
      '147 HP // 13,000 RPM',
      'Counter-rotating crankshaft Triple',
      'SC-Project bespoke exhaust'
    ]
  },
  'moto_mv_superveloce_1000': {
    title: 'MV Agusta Superveloce 1000 Serie Oro',
    code: 'LIMITED EDITION // HYPERBIKE',
    desc: 'Limited-edition collector hyperbike from Schiranna. 208 HP inline-4, quad titanium Arrow underseat exhaust, carbon aerodynamic bodywork with active wings and titanium valves.',
    bullets: [
      '208 HP // 13,200 RPM',
      'Arrow quad titanium exhaust',
      'Ultra-limited Serie Oro build'
    ]
  },
  'moto_kawasaki_zx10r': {
    title: 'Kawasaki Ninja ZX-10R',
    code: 'WSBK CHAMPION // NINJA',
    desc: 'Multi-time WSBK World Championship winning platform. High-revving 998cc inline-4, integrated aerodynamic cowl winglets, Showa BFF suspension and race-spec launch control.',
    bullets: [
      '203 HP (213 HP with Ram-Air)',
      'Integrated aerodynamic winglets',
      'Showa BFF race suspension'
    ]
  },
  'moto_honda_cbr1000rrr': {
    title: 'Honda CBR1000RR-R Fireblade SP',
    code: 'HRC RACING // TRIPLE-R',
    desc: 'Uncompromising superbike engineered with MotoGP DNA. RC213V-S bore and stroke architecture, Akrapovič titanium muffler, Öhlins Smart-EC suspension and HRC aero winglets.',
    bullets: [
      '217 HP // 14,500 RPM',
      'MotoGP RC213V-S engine geometry',
      'Öhlins Smart-EC semi-active suspension'
    ]
  },
  'moto_yamaha_r1m': {
    title: 'Yamaha YZF-R1M',
    code: 'FACTORY RACING // CROSSPLANE CP4',
    desc: 'Factory race edition powered by iconic Crossplane CP4 engine. Autoclave carbon fiber fairings, Öhlins ERS NPX gas-charged electronic suspension and Y-TRAC telemetry logger.',
    bullets: [
      '200 HP // 13,500 RPM',
      'Crossplane CP4 firing order engine',
      'Full autoclave carbon fiber bodywork'
    ]
  },
  'moto_suzuki_gsxr1000r': {
    title: 'Suzuki GSX-R1000R',
    code: 'LEGENDARY GIXER // SR-VVT',
    desc: 'Legendary flagship GSX-R in peak R-specification. MotoGP-developed Suzuki Racing Variable Valve Timing (SR-VVT), Showa BFF suspension, bi-directional quickshifter and Brembo Monoblocs.',
    bullets: [
      '202 HP // 13,200 RPM',
      'MotoGP-derived SR-VVT valve timing',
      'Brembo Monobloc radial brakes'
    ]
  }
};

let cachedMotoBanners = null;
let activeMotoSlideIdx = 0;
let activeMotoSlideId = '__flagship__';

function normalizeMotoUnit(rawUnit, isEn) {
  const u = String(rawUnit || '').trim().toLowerCase();
  if (u === 'л.с.' || u === 'hp') return isEn ? 'HP' : 'Л.С.';
  if (u === 'кг' || u === 'kg') return isEn ? 'KG' : 'КГ';
  if (u === 'см³' || u === 'cc') return isEn ? 'CC' : 'СМ³';
  if (u === 'об/мин' || u === 'rpm') return 'RPM';
  if (u === 'нм' || u === 'nm') return isEn ? 'NM' : 'НМ';
  return String(rawUnit || '').toUpperCase();
}

function translateMotoMetricLabel(rawLabel, isEn) {
  const str = String(rawLabel || '').trim();
  if (!isEn || !str) return str;
  let out = str
    .replace(/Сухой вес супербайка/gi, 'Superbike Dry Weight')
    .replace(/Сухой вес/gi, 'Dry Weight')
    .replace(/Снаряженная масса/gi, 'Curb Weight')
    .replace(/Прижимная сила/gi, 'Downforce')
    .replace(/Карбоновые винглеты/gi, 'Carbon Winglets')
    .replace(/Титановый выхлоп/gi, 'Titanium Exhaust')
    .replace(/об\/мин/gi, 'RPM')
    .replace(/л\.с\./gi, 'HP')
    .replace(/кг/gi, 'KG')
    .replace(/см³/gi, 'cc')
    .replace(/\bс\s+Ram-Air/gi, 'w/ Ram-Air');
  if (/[А-Яа-яЁё]/.test(out) && typeof transliterateRussian === 'function') {
    out = transliterateRussian(out);
  }
  return out;
}

function parseMotoBulletToStat(rawBullet, idx, isEn) {
  const text = String(rawBullet || '').trim();
  if (!text) return null;

  // Format: "212 л.с. // 14 500 об/мин" or "212 HP • 14,500 RPM"
  const splitMatch = text.match(/^(.+?)\s*(?:\/\/|•|\|)\s*(.+)$/);
  if (splitMatch) {
    const left = splitMatch[1].trim();
    const right = translateMotoMetricLabel(splitMatch[2].trim(), isEn);
    const unitMatch = left.match(/^([\d.,+\-\s()]+)\s*(л\.с\.|HP|кг|KG|см³|cc|об\/мин|RPM|нм|Nm)$/i);
    if (unitMatch) {
      return { val: unitMatch[1].trim(), unit: normalizeMotoUnit(unitMatch[2], isEn), label: right, isTextOnly: false };
    }
    const cleanLeft = translateMotoMetricLabel(left, isEn);
    return { val: cleanLeft, unit: '', label: right, isTextOnly: cleanLeft.length > 14 };
  }

  // Format: "Сухой вес 170 кг"
  const trailingMetric = text.match(/^(.+?)\s+([\d.,]+)\s*(кг|KG|л\.с\.|HP)$/i);
  if (trailingMetric) {
    return {
      val: trailingMetric[2].trim(),
      unit: normalizeMotoUnit(trailingMetric[3], isEn),
      label: translateMotoMetricLabel(trailingMetric[1].trim(), isEn),
      isTextOnly: false
    };
  }

  // Format: "203 л.с. (213 л.с. с Ram-Air)"
  const leadingMetric = text.match(/^([\d.,+]+)\s*(л\.с\.|HP|кг|KG|см³|cc)\s*\((.+)\)$/i);
  if (leadingMetric) {
    return {
      val: leadingMetric[1].trim(),
      unit: normalizeMotoUnit(leadingMetric[2], isEn),
      label: translateMotoMetricLabel(leadingMetric[3].trim(), isEn),
      isTextOnly: false
    };
  }

  return {
    val: translateMotoMetricLabel(text, isEn),
    unit: '',
    label: isEn ? `SPEC 0${idx + 1}` : `ПАРАМЕТР 0${idx + 1}`,
    isTextOnly: true
  };
}

function buildMotoSlides(motoList) {
  const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
  const b1 = (cachedMotoBanners && cachedMotoBanners.banner1) || {};
  const b2 = (cachedMotoBanners && cachedMotoBanners.banner2) || {};
  const defaultStats = [
    { val: '212', unit: isEn ? 'HP' : 'HP', label: isEn ? '14,500 RPM • ShiftCam Engine' : '14 500 RPM • Двигатель ShiftCam', isTextOnly: false },
    { val: '168', unit: isEn ? 'KG' : 'KG', label: isEn ? 'Superbike Dry Weight' : 'Сухой вес супербайка', isTextOnly: false },
    { val: '16.3', unit: isEn ? 'KG' : 'KG', label: isEn ? 'M-Winglets Downforce' : 'Прижимная сила M-Winglets', isTextOnly: false },
    { val: 'AKRAPOVIČ', unit: '', label: isEn ? 'Full Titanium Race Exhaust' : 'Титановый гоночный выхлоп', isTextOnly: false }
  ];
  const customStats = Array.isArray(cachedMotoBanners && cachedMotoBanners.stageStats) && cachedMotoBanners.stageStats.length
    ? cachedMotoBanners.stageStats.map((st, idx) => ({
        val: (st && st.val) ? st.val : (defaultStats[idx]?.val || ''),
        unit: (st && st.unit !== undefined) ? st.unit : (defaultStats[idx]?.unit || ''),
        label: isEn
          ? translateMotoMetricLabel((st && (st.label_en || st.label)) || defaultStats[idx]?.label || '', true)
          : ((st && st.label) || defaultStats[idx]?.label || ''),
        isTextOnly: false
      }))
    : defaultStats;

  const flagshipSlide = {
    id: '__flagship__',
    isFlagship: true,
    code: 'GTT MOTO FLEET // 200+ HP',
    shortTag: isEn ? 'FLAGSHIP' : 'ФЛАГМАН',
    title: (cachedMotoBanners && cachedMotoBanners.stageTitle) || 'BMW M1000RR M-Performance',
    desc: isEn
      ? ((cachedMotoBanners && cachedMotoBanners.stageDescEn) || "Gosha's personal race-prepped BMW M1000RR M-Performance superbike. Complete motorsport ECU calibrations, factory rev limiter removal, custom handcrafted titanium exhaust, and autoclave dry carbon fiber.")
      : ((cachedMotoBanners && cachedMotoBanners.stageDescRu) || 'Личный боевой супербайк Гоши BMW M1000RR M-Performance. Полный цикл спортивной калибровки ECU, снятие заводских лимитов, титановые выхлопные трассы ручной сварки и сухой автоклавный карбон.'),
    img: b1.img || 'assets/moto/bmw_m1000rr_cafe.jpg',
    img2: b2.img || 'assets/moto/gtt_superbikes_trio_night.jpg',
    objectPosition: b1.object_position || b1.objectPosition || 'center 78%',
    objectPosition2: b2.object_position || b2.objectPosition || 'center 66%',
    stats: customStats
  };

  const rawList = Array.isArray(motoList) ? motoList : defaultMotoList;
  const activeMoto = rawList
    .filter(m => m.is_active === 1 || m.is_active === true || m.is_active === '1' || m.is_active === undefined)
    .sort((a, b) => (parseInt(a.sort_order || 0, 10) - parseInt(b.sort_order || 0, 10)));

  const bikeSlides = activeMoto.map((m, idx) => {
    let title = m.title || '';
    let code = m.code || 'GTT // MOTO';
    let desc = m.desc || '';
    let rawBullets = m.bullets || '';
    let bullets = (Array.isArray(rawBullets) ? rawBullets : String(rawBullets).split('\n'))
      .map(b => b.trim())
      .filter(Boolean);

    if (isEn) {
      const en = motoTranslationsEn[m.id];
      if (m.title_en) title = m.title_en;
      else if (en && en.title) title = en.title;
      else if (title === 'Титановый выпуск GTT Moto') title = 'GTT Moto Titanium Exhaust';
      else if (title === 'Bespoke кастомизация') title = 'Bespoke Customization';
      else if (title.toLowerCase().includes('калибровка')) title = 'Track ECU Calibration';
      else if (/[А-Яа-яЁё]/.test(title) && typeof transliterateRussian === 'function') title = transliterateRussian(title);

      if (m.code_en) code = m.code_en;
      else if (en && en.code) code = en.code;

      if (m.desc_en) desc = m.desc_en;
      else if (en && en.desc) desc = en.desc;
      else if (/[А-Яа-яЁё]/.test(desc)) desc = 'Custom GTT Moto Division engineering, full ECU calibration, and motorsport setup.';

      if (en && en.bullets) bullets = en.bullets;
    }

    let cleanCode = code;
    if (code.includes('STAGE')) {
      cleanCode = 'STAGE 1 / 2 • ECU';
    } else if (code.includes('TITANIUM') || code.includes('EXH') || code.includes('ТИТАН')) {
      cleanCode = isEn ? 'TITANIUM EXHAUST' : 'ТИТАНОВЫЙ ВЫПУСК';
    } else if (code.includes('BESPOKE') || code.includes('CNC') || code.includes('КАРБОН')) {
      cleanCode = isEn ? 'BESPOKE & CARBON' : 'BESPOKE & КАРБОН';
    }

    const shortTag = (cleanCode.split('//')[0] || cleanCode).trim();
    const stats = bullets
      .slice(0, 4)
      .map((b, bIdx) => parseMotoBulletToStat(b, bIdx, isEn))
      .filter(Boolean);

    if (stats.length === 0) {
      stats.push({
        val: 'GTT MOTO',
        unit: '',
        label: isEn ? 'Track & Street Calibration' : 'Спортивная калибровка GTT',
        isTextOnly: false
      });
    }

    return {
      id: m.id || `moto_${idx}`,
      isFlagship: false,
      code: cleanCode,
      shortTag,
      title,
      desc,
      img: (m.img && String(m.img).trim()) ? String(m.img).trim() : '',
      img2: '',
      objectPosition: m.object_position || m.objectPosition || 'center 50%',
      objectPosition2: 'center 50%',
      stats
    };
  });

  return [flagshipSlide, ...bikeSlides];
}

function renderMotoStageSlide(slide, index, total, animate) {
  const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
  const stageEl = document.getElementById('motoStage');
  const mediaEl = document.getElementById('motoStageMedia');
  const badgeEl = document.getElementById('motoStageBadge');
  const titleEl = document.getElementById('motoHeroTitle');
  const descEl = document.getElementById('motoHeroDesc');
  const specsEl = document.getElementById('motoBannerSpecs');
  const counterPill = document.getElementById('motoStageCounterPill');
  const counterText = document.getElementById('motoStageCounterText');
  const arrowsEl = document.getElementById('motoStageArrows');

  if (!stageEl || !mediaEl) return;

  if (animate) {
    stageEl.classList.remove('moto-stage--switching');
    void stageEl.offsetWidth;
    stageEl.classList.add('moto-stage--switching');
  }

  const counterLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  if (counterPill && counterText) {
    counterText.textContent = counterLabel;
    counterPill.hidden = total <= 1;
  }
  if (arrowsEl) {
    arrowsEl.hidden = total <= 1;
  }

  mediaEl.classList.remove('moto-stage-media--diptych', 'moto-stage-media--single', 'moto-stage-media--empty');

  const counterHtml = `<div class="moto-stage-counter-pill" id="motoStageCounterPill"${total <= 1 ? ' hidden' : ''}><span id="motoStageCounterText">${counterLabel}</span></div>`;

  if (slide.isFlagship && slide.img && slide.img2) {
    mediaEl.classList.add('moto-stage-media--diptych');
    mediaEl.innerHTML = `
      <div class="moto-stage-photo-wrap" data-moto-lightbox-src="${escapeHtml(slide.img)}" data-moto-lightbox-title="${escapeHtml(slide.title)}">
        <img decoding="async" src="${escapeHtml(slide.img)}" alt="${escapeHtml(slide.title)}" class="moto-stage-img" id="motoHeroImg1" style="object-position: ${escapeHtml(slide.objectPosition)} !important;">
      </div>
      <div class="moto-stage-photo-wrap" data-moto-lightbox-src="${escapeHtml(slide.img2)}" data-moto-lightbox-title="${escapeHtml(slide.title)} — GTT Fleet">
        <img decoding="async" src="${escapeHtml(slide.img2)}" alt="${escapeHtml(slide.title)} Fleet" class="moto-stage-img" id="motoHeroImg2" style="object-position: ${escapeHtml(slide.objectPosition2)} !important;">
      </div>
      ${counterHtml}
    `;
  } else if (slide.img) {
    mediaEl.classList.add('moto-stage-media--single');
    mediaEl.innerHTML = `
      <div class="moto-stage-photo-wrap" data-moto-lightbox-src="${escapeHtml(slide.img)}" data-moto-lightbox-title="${escapeHtml(slide.title)}">
        <img decoding="async" src="${escapeHtml(slide.img)}" alt="${escapeHtml(slide.title)}" class="moto-stage-img" id="motoHeroImg1" style="object-position: ${escapeHtml(slide.objectPosition)} !important;">
      </div>
      ${counterHtml}
    `;
  } else {
    mediaEl.classList.add('moto-stage-media--empty');
    mediaEl.innerHTML = `
      <div class="moto-stage-placeholder">
        <span class="moto-placeholder-code">${escapeHtml(slide.code)}</span>
        <span class="moto-placeholder-title">${escapeHtml(slide.title)}</span>
        <span class="moto-placeholder-note">${isEn ? 'PHOTO SHOOT IN PROGRESS // MOSCOW GTT' : 'СЪЁМКА В ПРОЦЕССЕ // GTT MOTO MOSCOW'}</span>
      </div>
      ${counterHtml}
    `;
  }

  mediaEl.querySelectorAll('.moto-stage-photo-wrap[data-moto-lightbox-src]').forEach(wrap => {
    wrap.addEventListener('click', () => {
      const src = wrap.getAttribute('data-moto-lightbox-src');
      const cap = wrap.getAttribute('data-moto-lightbox-title') || slide.title;
      if (src && typeof openGalleryLightbox === 'function') {
        openGalleryLightbox(src, cap);
      }
    });
  });

  if (badgeEl) badgeEl.textContent = slide.code;
  if (titleEl) titleEl.textContent = slide.title;
  if (descEl) descEl.textContent = slide.desc;

  if (specsEl) {
    specsEl.innerHTML = slide.stats.map(st => `
      <div class="moto-spec-stat-card">
        <span class="m-stat-val${st.isTextOnly ? ' m-stat-val--text' : ''}">${escapeHtml(st.val)}${st.unit ? ` <small>${escapeHtml(st.unit)}</small>` : ''}</span>
        <span class="m-stat-lbl">${escapeHtml(st.label)}</span>
      </div>
    `).join('');
  }
}

function renderMotoFleetGrid(bikeSlides) {
  const fleetWrap = document.getElementById('motoFleetWrap');
  const fleetGrid = document.getElementById('motoFleetGrid');
  const barTitle = document.getElementById('motoFleetBarTitle');
  const barCount = document.getElementById('motoFleetBarCount');
  if (!fleetWrap || !fleetGrid) return;

  const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
  if (barTitle) barTitle.textContent = isEn ? 'GTT Superbike Fleet' : 'Мотопарк GTT';

  if (!Array.isArray(bikeSlides) || bikeSlides.length === 0) {
    fleetWrap.hidden = true;
    fleetGrid.innerHTML = '';
    if (barCount) barCount.textContent = '0';
    return;
  }

  fleetWrap.hidden = false;
  if (barCount) barCount.textContent = String(bikeSlides.length);
  const cols = Math.min(4, Math.max(1, bikeSlides.length));
  fleetGrid.setAttribute('data-cols', String(cols));

  fleetGrid.innerHTML = bikeSlides.map((s) => {
    const specs = (s.stats || []).slice(0, 2);
    const mediaHtml = s.img
      ? `<img decoding="async" loading="lazy" src="${escapeHtml(withLocalAssetVersion(s.img))}" alt="${escapeHtml(s.title)}" class="moto-fleet-card-img" style="object-position: ${escapeHtml(s.objectPosition)} !important;">`
      : `
        <div class="moto-fleet-card-placeholder">
          <img src="assets/photos/gtt_shield_2025.svg" alt="" class="moto-fleet-card-shield" aria-hidden="true">
          <span>${isEn ? 'PHOTO COMING SOON' : 'ФОТО В ПРОЦЕССЕ'}</span>
        </div>`;

    const specsHtml = specs.length
      ? `
        <div class="moto-fleet-card-specs">
          ${specs.map(st => `
            <div class="moto-fleet-spec-cell">
              <span class="moto-fleet-spec-lbl">${escapeHtml(st.label)}</span>
              <span class="moto-fleet-spec-val">${escapeHtml(st.val)}${st.unit ? `<span class="moto-fleet-spec-unit">${escapeHtml(st.unit)}</span>` : ''}</span>
            </div>
          `).join('')}
        </div>`
      : '';

    const safeImg = s.img ? escapeJS(withLocalAssetVersion(s.img)) : '';
    const safeCap = escapeJS(`${s.title}${s.desc ? ' — ' + s.desc : ''}`);
    const clickAttr = safeImg
      ? `onclick="if(typeof openGalleryLightbox==='function') openGalleryLightbox('${safeImg}', '${safeCap}', true);"`
      : '';

    return `
      <article class="moto-fleet-card${safeImg ? ' is-clickable' : ''}" ${clickAttr}>
        <div class="moto-fleet-card-media">
          ${mediaHtml}
        </div>
        <div class="moto-fleet-card-info">
          <div class="moto-fleet-card-head">
            <span class="moto-fleet-card-tag">${escapeHtml(s.shortTag)}</span>
            <h3 class="moto-fleet-card-title">${escapeHtml(s.title)}</h3>
          </div>
          ${specsHtml}
        </div>
      </article>
    `;
  }).join('');
}

window.selectMotoSlide = function() {};
window.stepMotoSlide = function() {};

function renderMotoGrid(motoList) {
  if (Array.isArray(motoList)) {
    cachedMotoData = motoList;
  }
  const slides = buildMotoSlides(cachedMotoData || defaultMotoList);
  if (!slides.length) return;

  // Flagship always occupies the main diptych stage; active bikes render in the grid below
  renderMotoStageSlide(slides[0], 0, 1, false);
  renderMotoFleetGrid(slides.slice(1));

  if (typeof refreshRevealObserver === 'function') refreshRevealObserver();
}

async function syncMotoFromAPI() {
  const urls = isStaticHost()
    ? ['data/moto.json?v=' + Date.now()]
    : ['/api/moto', 'data/moto.json?v=' + Date.now()];
  for (const url of urls) {
    try {
      const response = await fetch(url, { cache: 'no-cache' });
      if (!response.ok) continue;
      const moto = await response.json();
      if (!Array.isArray(moto)) continue;
      cachedMotoData = moto;
      renderMotoGrid(moto);
      return;
    } catch (error) {
      // Static hosting uses data/moto.json when the API is unavailable.
    }
  }
  if (!cachedMotoData) renderMotoGrid(defaultMotoList);
}

function applyMotoBanners(data) {
  if (!data) return;
  cachedMotoBanners = data;
  renderMotoGrid(cachedMotoData || defaultMotoList);
}

async function syncMotoBannersFromAPI() {
  try {
    const local = localStorage.getItem('gtt_moto_banners');
    if (local) {
      applyMotoBanners(JSON.parse(local));
    }
  } catch (e) {}

  try {
    let data = null;
    if (!isStaticHost()) {
      try {
        const res = await fetch('/api/moto/banners');
        if (res.ok) data = await res.json();
      } catch (e) {}
    }

    if (!data || (!data.banner1 && !data.banner2)) {
      try {
        const res = await fetch('data/moto_banners.json?v=' + Date.now());
        if (res.ok) data = await res.json();
      } catch (e) {}
    }

    if (data && (data.banner1 || data.banner2)) {
      localStorage.setItem('gtt_moto_banners', JSON.stringify(data));
      applyMotoBanners(data);
    }
  } catch (err) {}
}

function getGalleryBilingual(rawTitle, rawTag) {
  let title = rawTitle || '';
  let tag = rawTag || 'RDRC';

  // Strip test artifacts like "проверка"
  title = title.replace(/\s*проверка/gi, '').trim();

  const titleDict = {
    // 1. Zelenka
    'Huracan TT «Зеленка» GTT': {
      ru: 'Huracan TT «Зеленка» GTT',
      en: 'Huracan TT «Zelenka» GTT'
    },
    'Huracan Twin Turbo «Зеленка» GTT': {
      ru: 'Huracan Twin Turbo «Зеленка» GTT',
      en: 'Huracan Twin Turbo «Zelenka» GTT'
    },
    'Lamborghini Huracan «Зеленка» Twin Turbo на треке RDRC': {
      ru: 'Lamborghini Huracan «Зеленка» Twin Turbo на треке RDRC',
      en: 'Lamborghini Huracan «Zelenka» Twin Turbo at RDRC'
    },
    'Huracan TT «Зеленка» GTT проверка': {
      ru: 'Huracan TT «Зеленка» GTT',
      en: 'Huracan TT «Zelenka» GTT'
    },
    'Легендарная Lamborghini Huracan TT «Зеленка» RDRC': {
      ru: 'Легендарная Lamborghini Huracan TT «Зеленка» RDRC',
      en: 'Legendary Lamborghini Huracan TT «Zelenka» RDRC'
    },
    // Dodge Demon
    'Dodge Demon': {
      ru: 'Dodge Demon',
      en: 'Dodge Demon'
    },
    'Dodge Demon: дымный прогрев сликов на закате RDRC': {
      ru: 'Dodge Demon: дымный прогрев сликов на закате RDRC',
      en: 'Dodge Demon: Smoky Burnout at Sunset RDRC'
    },
    // Audi R8 Rokot
    'Audi R8 V10 Plus TT «Rokot»': {
      ru: 'Audi R8 V10 Plus TT «Rokot»',
      en: 'Audi R8 V10 Plus TT «Rokot»'
    },
    'Audi R8 V10 Plus TT «Rokot» на стартовой черте RDRC': {
      ru: 'Audi R8 V10 Plus TT «Rokot» на стартовой черте RDRC',
      en: 'Audi R8 V10 Plus TT «Rokot» on RDRC Starting Line'
    },
    // Nissan GT-R R35 «Draco»
    'Nissan GT-R R35 «Draco»': {
      ru: 'Nissan GT-R R35 «Draco»',
      en: 'Nissan GT-R R35 «Draco»'
    },
    '3000+ HP Nissan GT-R R35 Draco на сликах RDRC': {
      ru: '3000+ HP Nissan GT-R R35 Draco на сликах RDRC',
      en: '3000+ HP Nissan GT-R R35 Draco on RDRC Slicks'
    },
    // Nissan GT-R R35 Lucifer
    'Nissan GT-R R35 Lucifer': {
      ru: 'Nissan GT-R R35 Lucifer',
      en: 'Nissan GT-R R35 Lucifer'
    },
    'Nissan GT-R R35 Lucifer: чемпионский победный болид RDRC': {
      ru: 'Nissan GT-R R35 Lucifer: чемпионский победный болид RDRC',
      en: 'Nissan GT-R R35 Lucifer: RDRC Championship Winner'
    },
    // 2. Bezzubik
    'Huracan Twin Turbo «Беззубик»': {
      ru: 'Huracan Twin Turbo «Беззубик»',
      en: 'Huracan Twin Turbo «Bezzubik»'
    },
    'Lamborghini Huracan Беззубик Twin Turbo на треке': {
      ru: 'Lamborghini Huracan Беззубик Twin Turbo на треке',
      en: 'Lamborghini Huracan Bezzubik Twin Turbo on Track'
    },
    // 3. Gosha
    'Гоша Перцхелия на стрипе RDRC': {
      ru: 'Гоша Перцхелия на стрипе RDRC',
      en: 'Gosha Pertskheliya at RDRC Strip'
    },
    'Георгий Перцхелия на стрипе RDRC': {
      ru: 'Гоша Перцхелия на стрипе RDRC',
      en: 'Gosha Pertskheliya at RDRC Strip'
    },
    'Гоша Перцхелия контролирует подготовку трассы RDRC': {
      ru: 'Гоша Перцхелия контролирует подготовку трассы RDRC',
      en: 'Gosha Pertskheliya Supervising RDRC Glue Prep'
    },
    // 4. Box
    'Бокс GTT: BMW M4 G82 & GT-R': {
      ru: 'Бокс GTT: BMW M4 G82 & GT-R',
      en: 'GTT Pit: BMW M4 G82 & GT-R'
    },
    'Боксы GTT в паддоке RDRC': {
      ru: 'Боксы GTT в паддоке RDRC',
      en: 'GTT Boxes in RDRC Paddock'
    },
    'Паддок RDRC Быково: боксы GTT': {
      ru: 'Паддок RDRC Быково: боксы GTT',
      en: 'RDRC Bykovo Paddock: GTT Boxes'
    },
    'Гоша Перцхелия в GT-R R35 «Lucifer»': {
      ru: 'Гоша Перцхелия в GT-R R35 «Lucifer»',
      en: 'Gosha Pertskheliya in GT-R R35 «Lucifer»'
    },
    'Гоша Перцхелия за рулём Nissan GT-R R35 «Lucifer»': {
      ru: 'Гоша Перцхелия за рулём Nissan GT-R R35 «Lucifer»',
      en: 'Gosha Pertskheliya driving Nissan GT-R R35 «Lucifer»'
    },
    'Dodge Challenger SRT на прогреве': {
      ru: 'Dodge Challenger SRT на прогреве',
      en: 'Dodge Challenger SRT Burnout'
    },
    'Nissan GT-R R35': {
      ru: 'Nissan GT-R R35',
      en: 'Nissan GT-R R35'
    },
    'Nissan GT-R R35 #888': {
      ru: 'Nissan GT-R R35 #888',
      en: 'Nissan GT-R R35 #888'
    },
    // 10. Pair Huracans
    'Пара Lamborghini Huracan TT GTT': {
      ru: 'Пара Lamborghini Huracan TT GTT',
      en: 'Pair of Lamborghini Huracan TT GTT'
    },
    'Двойной удар V10 Twin Turbo: пара боевых Huracan команды GTT': {
      ru: 'Двойной удар V10 Twin Turbo: пара боевых Huracan команды GTT',
      en: 'Twin V10 Strike: Pair of Race Huracans from GTT'
    }
  };

  const tagDict = {
    'RDRC БЫКОВО': {
      ru: 'RDRC БЫКОВО',
      en: 'RDRC BYKOVO'
    },
    'RDRC // LUCIFER': {
      ru: 'RDRC // LUCIFER',
      en: 'RDRC // LUCIFER'
    },
    'CHIEF MOTORSPORT ENGINEER': {
      ru: 'CHIEF MOTORSPORT ENGINEER',
      en: 'CHIEF MOTORSPORT ENGINEER'
    },
    'ГЛАВНЫЙ ИНЖЕНЕР': {
      ru: 'ГЛАВНЫЙ ИНЖЕНЕР',
      en: 'CHIEF MOTORSPORT ENGINEER'
    }
  };

  let finalTitle = title;
  let finalTag = tag;

  if (titleDict[title]) {
    finalTitle = titleDict[title][currentLang] || title;
  } else if (currentLang === 'en') {
    finalTitle = finalTitle
      .replace(/«Зеленка»/gi, '«Zelenka»')
      .replace(/Зеленка/gi, 'Zelenka')
      .replace(/«Беззубик»/gi, '«Bezzubik»')
      .replace(/Беззубик/gi, 'Bezzubik')
      .replace(/Гоша Перцхелия/gi, 'Gosha Pertskheliya')
      .replace(/Георгий Перцхелия/gi, 'Gosha Pertskheliya')
      .replace(/на стрипе RDRC/gi, 'at RDRC Strip')
      .replace(/на прогреве/gi, 'in Staging')
      .replace(/на стартовом створе/gi, 'on Staging Lane')
      .replace(/Бокс GTT:/gi, 'GTT Pit:')
      .replace(/Паддок GTT:/gi, 'GTT Paddock:')
      .replace(/Пара Lamborghini/gi, 'Pair of Lamborghini')
      .replace(/Пилот Саркисян/gi, 'Pilot Sarkisyan')
      .replace(/Дрэг-подвеска/gi, 'Drag Suspension')
      .replace(/Облако дыма/gi, 'Cloud of Smoke')
      .trim();
    if (/[А-Яа-яЁё]/.test(finalTitle) && typeof transliterateRussian === 'function') {
      finalTitle = transliterateRussian(finalTitle);
    }
  }

  if (tagDict[tag]) {
    finalTag = tagDict[tag][currentLang] || tag;
  } else if (currentLang === 'en' && /[А-Яа-яЁё]/.test(finalTag) && typeof transliterateRussian === 'function') {
    finalTag = transliterateRussian(finalTag);
  }

  return { title: finalTitle, tag: finalTag };
}

let cachedGalleryData = null;

function updateGalleryTranslations() {
  if (Array.isArray(cachedGalleryData) && cachedGalleryData.length > 0) {
    renderGalleryTrack(cachedGalleryData);
    return;
  }
  const track = document.getElementById('marqueeTrackMain');
  if (!track) return;
  track.querySelectorAll('.marquee-card').forEach(card => {
    const rawTitle = card.getAttribute('data-raw-title') || card.querySelector('.marquee-card-title')?.textContent || '';
    const rawTag = card.getAttribute('data-raw-tag') || card.querySelector('.marquee-card-tag')?.textContent || '';
    if (!card.getAttribute('data-raw-title')) {
      card.setAttribute('data-raw-title', rawTitle);
    }
    if (!card.getAttribute('data-raw-tag')) {
      card.setAttribute('data-raw-tag', rawTag);
    }
    const bilingual = getGalleryBilingual(rawTitle, rawTag);
    const titleEl = card.querySelector('.marquee-card-title');
    const tagEl = card.querySelector('.marquee-card-tag');
    if (titleEl) titleEl.textContent = bilingual.title;
    if (tagEl) tagEl.textContent = bilingual.tag;
  });
}

function renderGalleryTrack(items) {
  const track = document.getElementById('marqueeTrackMain');
  if (!track || !Array.isArray(items) || items.length === 0) return;
  cachedGalleryData = items;
  track.innerHTML = items.map(g => {
    const rawTitle = (g.title || '').replace(/\s*проверка/gi, '').trim();
    const rawTag = g.tag || 'RDRC';
    const bilingual = getGalleryBilingual(rawTitle, rawTag);
    const objPos = escapeHtml(g.object_position || g.objectPosition || 'center 50%');
    const safeImg = escapeHtml(g.img || '');
    return `
    <div class="marquee-card" onclick="openGalleryLightbox('${escapeJS(g.img || '')}', '${escapeJS(bilingual.title || rawTitle)}')">
      <img src="${safeImg}" alt="${escapeHtml(bilingual.title || 'GTT')}" style="object-position: ${objPos} !important;" loading="lazy" decoding="async" onerror="this.onerror=null; this.src='assets/photos/gtt_shield_2025.svg';">
      <div class="marquee-card-meta">
        <span class="marquee-card-tag">${escapeHtml(bilingual.tag)}</span>
        <div class="marquee-card-title">${escapeHtml(bilingual.title)}</div>
      </div>
    </div>
  `;
  }).join('');
  initGalleryMarqueeInteractions();
}

// Dynamic Records Synchronization
let cachedRecordsData = null;

// ============================================================================
// GOSHA TURBOTECH: RDRC TIMING BOARD + LIVE CAR STAGE
// Ranked telemetry leaderboard with instant hover/click live preview
// ============================================================================

const RECORD_TO_CAR_ID = {
  rec_moses: 'moses',
  rec_draco: 'draco_promod',
  rec_kurdalagon: 'gtr_kurdalagon',
  rec_rokot: 'r8_rokot',
  rec_bezzubik: 'bezzubik',
  rec_zelenka: 'zelenka',
  rec_lucifer: 'gtr_lucifer',
  rec_korzhik: 'gtr_korzhik',
  rec_projects_05: 'gtr_baloo',
  rec_tonystark: 'tonystark',
  rec_projects_51: 'audi_zlayazaya',
  rec_gtt1200: 'porsche_991_1200',
  rec_imba: 'porsche_911_imba',
  rec_puncher: 'porsche_992_puncher',
  rec_projects_15: 'porsche_991_felix',
  rec_projects_14: 'mercedes_e63',
  rec_projects_12: 'dodge_demon',
  rec_projects_22: 'lambo_spyder_800',
  rec_projects_35: 'bmw_m5',
  rec_projects_36: 'bmw_m7_gtt',
  rec_projects_50: 'volga_kgb'
};

const recordsBoardState = {
  boardList: [],
  allList: [],
  activeIdx: 0,
  isExpanded: false
};

const RECORDS_COLLAPSED_COUNT = 8;

function findCarForRecord(rec) {
  if (!rec || !Array.isArray(gttProjects) || gttProjects.length === 0) return null;
  const isPublishedCar = (c) => c && c.is_published !== 0 && c.is_published !== false && c.isPublished !== false;

  const mappedId = RECORD_TO_CAR_ID[rec.id];
  if (mappedId) {
    const exact = gttProjects.find(c => c.id === mappedId && isPublishedCar(c));
    if (exact) return exact;
  }
  const title = (rec.car || '').toLowerCase();
  if (!title) return null;
  const keywords = [
    'moses', 'draco', 'kurdalagon', 'rokot', 'bezzubik', 'зеленка', 'zelenka',
    'lucifer', 'korzhik', 'baloo', 'tonystark', 'tony stark', 'zlayazaya', 'злая зая',
    'imba', 'puncher', 'demon мегон', 'demon 170', 'gtt-800 spyder', 'm5 g90', 'gtt-1200',
    'felix ferro', 'bmw m7', 'волга', 'e63'
  ];
  for (const kw of keywords) {
    if (title.includes(kw)) {
      const match = gttProjects.find(c => {
        if (!isPublishedCar(c)) return false;
        const ru = (c.name && c.name.ru ? c.name.ru : (c.name || '')).toLowerCase();
        const en = (c.name && c.name.en ? c.name.en : '').toLowerCase();
        return ru.includes(kw) || en.includes(kw) || c.id.toLowerCase().includes(kw.replace(/\s+/g, ''));
      });
      if (match) return match;
    }
  }
  return null;
}

function parseRecordTelemetry(rec) {
  const telemetry = (rec && rec.telemetry) ? rec.telemetry : '';
  const time = telemetry.match(/([\d.,]+)\s*(?:сек|sec|с(?=\s|$))/i)?.[1] || '';
  const speed = telemetry.match(/([\d.,]+)\s*(?:км\/ч|km\/h)/i)?.[1] || '';
  return { time, speed, telemetry };
}

function getRecordObjectPosition(rec) {
  const custom = rec && (rec.object_position || rec.objectPosition);
  if (custom) return custom;
  const src = ((rec && rec.img) || '').toLowerCase();
  if (src.includes('imba')) return 'center 75%';
  if (src.includes('lucifer')) return '55% 65%';
  if (src.includes('zelenka')) return '32% 60%';
  if (src.includes('draco')) return 'center 65%';
  if (src.includes('audi_r8') || src.includes('rokot')) return 'center 68%';
  if (src.includes('dodge_burnout')) return 'center 60%';
  if (src.includes('bmw_m5_rdrc')) return 'center 60%';
  if (src.includes('bmw_m5_paddock')) return 'center 55%';
  if (src.includes('bmw_m7_gtt')) return 'center 68%';
  if (src.includes('bmw_m4_g82')) return 'center 62%';
  if (src.includes('porsche_991_felix')) return 'center 62%';
  return 'center center';
}

function buildRecordSpecsLine(rec, car, isEn) {
  if (car && car.specs && typeof car.specs === 'object') {
    const vals = Object.values(car.specs).filter(Boolean).slice(0, 3);
    if (vals.length > 0) return vals.join(' · ');
  }
  if (car && car.hp) {
    return `${car.hp} · ${isEn ? 'GTT Motorsport Setup' : 'Калибровка GTT Motorsport'}`;
  }
  if (rec && rec.desc) return rec.desc;
  return isEn ? 'Built and calibrated by GoshaTurboTech' : 'Сборка и настройка GoshaTurboTech';
}

function translateRecordNote(rawNote, isEn) {
  if (!isEn || !rawNote) return rawNote || '';
  const replacements = [
    ['Абсолютный рекорд GTT', 'All-Time GTT Record'],
    ['Абсолютный рекорд льда', 'All-Time Ice Record'],
    ['Мировой рекорд • 1 миля (1609 м)', 'World Record • 1 Mile (1609 m)'],
    ['Мировой рекорд RDRC', 'RDRC World Record'],
    ['Мировой рекорд', 'World Record'],
    ['Мировой ориентир UNLIM FEST', 'UNLIM FEST World Benchmark'],
    ['Рекорд России для Audi', 'Russian Audi Record'],
    ['Рекорд России/Европы', 'Russian & European Record'],
    ['Рекорд России', 'Russian Record'],
    ['Рекорд Европы', 'European Record'],
    ['Рекорд Быково', 'Bykovo Record'],
    ['Рекорд RDRC', 'RDRC Record'],
    ['Суперкубок RDRC', 'RDRC Supercup'],
    ['1-е место в классе', '1st in Class'],
    ['Московская миля', 'Moscow Mile'],
    ['ОАЭ & Германия', 'UAE & Germany'],
    ['Официальный результат RDRC', 'Official RDRC Result'],
    ['Официальный результат', 'Official Result'],
    ['км/ч', 'km/h'],
    ['сек', 'sec']
  ];
  let out = String(rawNote);
  for (const [ru, en] of replacements) {
    out = out.split(ru).join(en);
  }
  if (/[А-Яа-яЁё]/.test(out) && typeof transliterateRussian === 'function') {
    out = transliterateRussian(out);
  }
  return out;
}

function translateRecordCarTitle(rawTitle, isEn) {
  if (!isEn || !rawTitle) return rawTitle || '';
  let out = String(rawTitle)
    .replace(/ЗЕЛЕНКА/gi, 'ZELENKA')
    .replace(/Волга КГБ/gi, 'Volga KGB')
    .replace(/Злая Зая\s*\/\s*ZlaяZaя/gi, 'ZlayaZaya')
    .replace(/Злая Зая/gi, 'ZlayaZaya')
    .replace(/ZlaяZaя/gi, 'ZlayaZaya')
    .replace(/Мегон/gi, 'Megon')
    .replace(/Перцхелия/gi, 'Pertskheliya')
    .replace(/Инцкирвели/gi, 'Intskirveli')
    .replace(/Кардан/gi, 'Kardan')
    .replace(/Тарэтов/gi, 'Taretov')
    .replace(/Авдейко/gi, 'Avdeyko')
    .replace(/Саркисян/gi, 'Sarkisyan')
    .replace(/Никитин/gi, 'Nikitin')
    .replace(/Щед/gi, 'Shched')
    .replace(/Курдалагон/gi, 'Kurdalagon')
    .replace(/Люцифер/gi, 'Lucifer')
    .replace(/Рокот/gi, 'Rokot')
    .replace(/Беззубик/gi, 'Bezzubik');
  if (/[А-Яа-яЁё]/.test(out) && typeof transliterateRussian === 'function') {
    out = transliterateRussian(out);
  }
  return out;
}

function renderRecordPreviewHtml(idx) {
  const list = recordsBoardState.boardList;
  const rec = list[idx];
  if (!rec) return '';

  const isEn = currentLang === 'en';
  const car = findCarForRecord(rec);
  const { time, speed } = parseRecordTelemetry(rec);
  const pos = getRecordObjectPosition(rec);
  const rawImg = String(rec.img || '').trim();
  const hasImg = Boolean(rawImg && !rawImg.includes('gtt_shield_2025.svg') && !rawImg.includes('gtt_classified_car.svg'));
  const hasVideo = Boolean(car && (car.videoSrc || car.video_src || car.youtubeId));
  const timeUnit = isEn ? 'sec' : 'сек';
  const speedUnit = isEn ? 'km/h' : 'км/ч';
  const carTitle = translateRecordCarTitle(rec.car || '', isEn);

  const topStageHtml = hasImg
    ? `
    <div class="records-preview-img-wrap" onclick="openRecordShowcaseDetail(${idx})" role="button" tabindex="0" aria-label="${escapeHtml(carTitle)}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openRecordShowcaseDetail(${idx});}">
      <img src="${escapeHtml(withLocalAssetVersion(rawImg))}"
           alt="${escapeHtml(carTitle)}"
           class="records-preview-img"
           style="object-position: ${escapeHtml(pos)};"
           onerror="this.onerror=null; this.classList.add('is-placeholder'); this.src='assets/photos/gtt_shield_2025.svg';">
    </div>`
    : `
    <div class="records-preview-protocol" onclick="openRecordShowcaseDetail(${idx})" style="cursor: pointer;">
      <img src="assets/photos/gtt_shield_2025.svg" alt="" class="records-protocol-watermark" aria-hidden="true">
      <div class="records-protocol-tag">${isEn ? 'Official RDRC Timing Log' : 'Официальный протокол RDRC'}</div>
      <h3 class="records-protocol-name">${escapeHtml(carTitle)}</h3>
      <div class="records-protocol-metrics">
        ${time ? `
        <div>
          <div class="records-protocol-val is-time">${escapeHtml(time)}<span>${timeUnit}</span></div>
          <div class="records-protocol-lbl">${isEn ? '1/4 Mile Elapsed Time' : 'Время 1/4 мили'}</div>
        </div>` : ''}
        ${speed ? `
        <div>
          <div class="records-protocol-val is-speed">${escapeHtml(speed)}<span>${speedUnit}</span></div>
          <div class="records-protocol-lbl">${isEn ? 'Trap Speed' : 'Скорость на финише'}</div>
        </div>` : ''}
      </div>
    </div>`;

  return `
    ${topStageHtml}
    <div class="records-preview-panel">
      <div class="records-preview-copy">
        <h3 class="records-preview-title">${escapeHtml(carTitle)}</h3>
      </div>
      <div class="records-preview-actions">
        ${(car || hasImg) ? `
        <button type="button" class="records-btn-passport" onclick="openRecordShowcaseDetail(${idx})">
          ${car ? (isEn ? 'Project Passport' : 'Паспорт проекта') : (isEn ? 'Enlarge Photo' : 'Открыть фото')}
        </button>` : ''}
        ${hasVideo ? `
        <button type="button" class="records-btn-video" onclick="openRecordShowcaseVideo(${idx})">
          <span>▶</span> ${isEn ? 'Video' : 'Видео'}
        </button>` : ''}
      </div>
    </div>
  `;
}

let recordsAutoRafId = null;

function stopRecordsAutoSync() {
  if (recordsAutoRafId) {
    cancelAnimationFrame(recordsAutoRafId);
    recordsAutoRafId = null;
  }
}

function startRecordsAutoSync() {
  // Disabled auto-scrolling marquee to prevent row jumping and keep #01 fastest record anchored at top
  stopRecordsAutoSync();
}

function updateActiveBoardRow(idx) {
  const list = recordsBoardState.boardList;
  if (!list.length) return;
  const normalized = ((idx % list.length) + list.length) % list.length;
  if (normalized === recordsBoardState.activeIdx && document.querySelector('.records-board-preview')?.innerHTML.trim()) {
    return;
  }
  recordsBoardState.activeIdx = normalized;

  const rows = document.querySelectorAll('#recordsBoardRows .records-board-row');
  rows.forEach((row) => {
    const rIdx = Number(row.getAttribute('data-idx'));
    row.classList.toggle('is-active', rIdx === normalized);
  });

  const previewEl = document.getElementById('recordsBoardPreview');
  if (previewEl) {
    previewEl.innerHTML = renderRecordPreviewHtml(normalized);
  }
}

function renderRecordRowHtml(rec, i, isActive, timeUnit, speedUnit, isEn) {
  const parsed = parseRecordTelemetry(rec);
  const noteText = translateRecordNote(rec.year || (isEn ? 'Official RDRC Result' : 'Официальный результат RDRC'), isEn);
  const carTitle = translateRecordCarTitle(rec.car || '', isEn);
  const rankStr = `#${String(i + 1).padStart(2, '0')}`;
  const mobileHiddenClass = (!recordsBoardState.isExpanded && i >= 5) ? ' is-mobile-hidden' : '';
  const matchedCar = findCarForRecord(rec);
  const thumbSrc = String(rec.img || (matchedCar && matchedCar.img) || 'assets/photos/gtt_shield_2025.svg').trim();

  return `
    <button type="button"
            class="records-board-row${isActive ? ' is-active' : ''}${mobileHiddenClass}"
            data-idx="${i}"
            onmouseenter="onBoardRowHover(${i})"
            onclick="onBoardRowClick(${i})">
      <span class="records-row-main">
        <img src="${escapeHtml(withLocalAssetVersion(thumbSrc))}" alt="" class="records-row-thumb" loading="lazy" decoding="async" onerror="this.onerror=null; this.src='assets/photos/gtt_shield_2025.svg';">
        <span class="records-row-car">
          <span class="records-row-title"><span class="records-row-rank">${rankStr}</span> ${escapeHtml(carTitle)}</span>
          <span class="records-row-note">${escapeHtml(noteText)}</span>
        </span>
      </span>
      <span class="records-row-time">${parsed.time ? `${escapeHtml(parsed.time)}<span>${timeUnit}</span>` : '—'}</span>
      <span class="records-row-speed">${parsed.speed ? `${escapeHtml(parsed.speed)}<span>${speedUnit}</span>` : '—'}</span>
    </button>
  `;
}

function renderRecordsBoardMarkup() {
  const box = document.getElementById('recordsShowcaseBox');
  if (!box) return;
  const list = recordsBoardState.boardList;
  if (!list.length) return;

  const isEn = currentLang === 'en';
  const timeUnit = isEn ? 'sec' : 'сек';
  const speedUnit = isEn ? 'km/h' : 'км/ч';
  const activeIdx = Math.min(recordsBoardState.activeIdx, list.length - 1);
  recordsBoardState.activeIdx = activeIdx;

  const rowsInnerHtml = list
    .map((rec, i) => renderRecordRowHtml(rec, i, i === activeIdx, timeUnit, speedUnit, isEn))
    .join('');

  const remainingMobile = Math.max(0, list.length - 5);
  const expandHtml = remainingMobile > 0
    ? `
      <div class="garage-expand-wrap records-mobile-expand-wrap" style="margin-top: 14px;">
        <button type="button" class="btn-garage-expand ${recordsBoardState.isExpanded ? 'is-expanded' : ''}" onclick="toggleRecordsExpand()">
          <span class="expand-text">${recordsBoardState.isExpanded
            ? (isEn ? 'Collapse Records ↑' : 'Свернуть таблицу рекордов ↑')
            : (isEn ? `Show All Records (+${remainingMobile})` : `Показать все рекорды (+${remainingMobile})`)}</span>
          <svg class="expand-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="${recordsBoardState.isExpanded ? 'transform: rotate(180deg);' : ''}"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
      </div>`
    : '';

  box.innerHTML = `
    <div class="records-board-layout">
      <div class="records-board-list-wrap">
        <div class="records-board-head">
          <span>${isEn ? 'Rank / Car' : 'Место / Автомобиль'}</span>
          <span class="records-board-head-right">${isEn ? '1/4 Mile' : '1/4 мили'}</span>
          <span class="records-board-head-right records-board-head-speed">${isEn ? 'Trap Speed' : 'Скорость'}</span>
        </div>

        <div class="records-board-rows" id="recordsBoardRows">
          ${rowsInnerHtml}
        </div>
        ${expandHtml}
      </div>

      <div class="records-board-preview" id="recordsBoardPreview">
        ${renderRecordPreviewHtml(activeIdx)}
      </div>
    </div>
  `;
}

window.onBoardRowHover = function(idx) {
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    updateActiveBoardRow(idx);
  }
};

window.onBoardRowClick = function(idx) {
  const hasHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wasActive = idx === recordsBoardState.activeIdx;
  updateActiveBoardRow(idx);
  if (hasHover || wasActive) {
    window.openRecordShowcaseDetail(idx);
  } else {
    const previewEl = document.getElementById('recordsBoardPreview');
    if (previewEl && window.innerWidth <= 1024) {
      const rect = previewEl.getBoundingClientRect();
      if (rect.top < 64) {
        const navHeight = document.querySelector('.navbar')?.getBoundingClientRect().height || 72;
        const targetY = rect.top + window.pageYOffset - navHeight - 10;
        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
      }
    }
  }
};

window.openRecordShowcaseDetail = function(idx) {
  const rec = recordsBoardState.boardList[idx ?? recordsBoardState.activeIdx];
  if (!rec) return;
  const car = findCarForRecord(rec);
  const isEn = currentLang === 'en';
  if (car && typeof window.openCarModal === 'function') {
    window.openCarModal(car.id);
  } else if (rec.img && !String(rec.img).includes('gtt_shield_2025.svg') && typeof window.openGalleryLightbox === 'function') {
    const title = translateRecordCarTitle(rec.car || '', isEn);
    const telem = isEn
      ? String(rec.telemetry || '').replace(/сек/gi, 'sec').replace(/км\/ч/gi, 'km/h')
      : (rec.telemetry || '');
    window.openGalleryLightbox(rec.img, `${title}${telem ? ' — ' + telem : ''}`, true);
  }
};

window.openRecordShowcaseVideo = function(idx) {
  const rec = recordsBoardState.boardList[idx ?? recordsBoardState.activeIdx];
  if (!rec) return;
  const car = findCarForRecord(rec);
  if (car && typeof window.openCarVideo === 'function') {
    window.openCarVideo(car.id);
  }
};

window.toggleRecordsExpand = function() {
  recordsBoardState.isExpanded = !recordsBoardState.isExpanded;
  renderRecordsBoardMarkup();
  if (!recordsBoardState.isExpanded) {
    const recSection = document.getElementById('records');
    if (recSection) {
      const navHeight = document.querySelector('.navbar')?.getBoundingClientRect().height || 76;
      const topOffset = recSection.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
    }
  }
};

window.recordsCarouselNext = function() {
  if (!recordsBoardState.boardList.length) return;
  updateActiveBoardRow(recordsBoardState.activeIdx + 1);
};

window.recordsCarouselPrev = function() {
  if (!recordsBoardState.boardList.length) return;
  updateActiveBoardRow(recordsBoardState.activeIdx - 1);
};

window.goToRecordSlide = function(idx) {
  if (!recordsBoardState.boardList.length) return;
  updateActiveBoardRow(idx);
};

function renderRecordsEditorial(recordsList, isCarSyncRefresh = false) {
  if (!Array.isArray(recordsList) || !recordsList.length) return;
  cachedRecordsData = recordsList;

  // Keep 1 best record per matched GTT car, sorted strictly by elapsed time ascending (fastest #01 first!)
  const bestByCarId = new Map();
  for (const rec of recordsList) {
    if (!rec) continue;
    const car = findCarForRecord(rec);
    if (!car) continue;
    const parsedTime = parseFloat(String(parseRecordTelemetry(rec).time || '').replace(',', '.'));
    const numericTime = Number.isFinite(parsedTime) ? parsedTime : 999;
    const existing = bestByCarId.get(car.id);
    if (!existing || numericTime < existing.numericTime) {
      bestByCarId.set(car.id, { rec, numericTime });
    }
  }

  const sortedRecords = Array.from(bestByCarId.values())
    .sort((a, b) => {
      if (a.numericTime !== b.numericTime) return a.numericTime - b.numericTime;
      return (parseInt(a.rec.sort_order || 999, 10) - parseInt(b.rec.sort_order || 999, 10));
    })
    .map(entry => entry.rec);

  recordsBoardState.boardList = sortedRecords;
  recordsBoardState.allList = sortedRecords;

  if (!isCarSyncRefresh && recordsBoardState.activeIdx >= recordsBoardState.boardList.length) {
    recordsBoardState.activeIdx = 0;
  }

  renderRecordsBoardMarkup();
}

async function syncRecordsFromAPI() {
  const urls = isStaticHost()
    ? ['data/records.json?v=' + Date.now()]
    : ['/api/records', 'data/records.json?v=' + Date.now()];
  for (const url of urls) {
    try {
      const response = await fetch(url);
      if (!response.ok) continue;
      const records = await response.json();
      if (!Array.isArray(records)) continue;
      renderRecordsEditorial(records);
      return;
    } catch (error) {
      // Static deployment uses data/records.json when the API is unavailable.
    }
  }
}

// Multi-Tab Real-Time Sync Listener
window.addEventListener('storage', (e) => {
  if (e.key === 'gtt_admin_cars_db' || e.key === 'gtt_projects_v2') {
    syncProjectsFromAPI();
  } else if (e.key === 'gtt_admin_team_db' || e.key === 'gtt_team_v2') {
    syncTeamFromAPI();
  } else if (e.key === 'gtt_admin_gallery_db') {
    syncGalleryFromAPI();
  } else if (e.key === 'gtt_admin_records_db' || e.key === 'gtt_records_v2') {
    syncRecordsFromAPI();
  } else if (e.key === 'gtt_admin_partners_db') {
    syncPartnersFromAPI();
  } else if (e.key === 'gtt_admin_moto_db') {
    syncMotoFromAPI();
  } else if (e.key === 'gtt_moto_banners') {
    syncMotoBannersFromAPI();
  } else if (e.key === 'gtt_hero_telemetry_custom') {
    if (typeof applyCustomHeroTelemetry === 'function') applyCustomHeroTelemetry();
  } else if (e.key === 'gtt_site_config_custom') {
    if (typeof applySiteConfig === 'function') applySiteConfig();
  }
});

if (window.BroadcastChannel) {
  try {
    const ch = new BroadcastChannel('gtt_channel');
    ch.onmessage = (e) => {
      if (e.data && e.data.type === 'records_updated' && Array.isArray(e.data.records)) {
        cachedRecordsData = e.data.records;
        renderRecordsEditorial(e.data.records);
      } else if (e.data && e.data.type === 'projects_updated' && Array.isArray(e.data.projects)) {
        applyCarsData(e.data.projects);
      } else if (e.data && e.data.type === 'team_updated') {
        syncTeamFromAPI();
      } else if (e.data && e.data.type === 'gallery_updated') {
        syncGalleryFromAPI();
      } else if (e.data && e.data.type === 'partners_updated') {
        if (Array.isArray(e.data.partners)) {
          renderPartnersMarquee(e.data.partners);
          renderPartnersGrid(e.data.partners);
        } else {
          syncPartnersFromAPI();
        }
      } else if (e.data && e.data.type === 'moto_updated') {
        if (Array.isArray(e.data.moto)) {
          renderMotoGrid(e.data.moto);
        } else {
          syncMotoFromAPI();
        }
      } else if (e.data && e.data.type === 'moto_banners_updated') {
        if (e.data.banners) {
          applyMotoBanners(e.data.banners);
        } else {
          syncMotoBannersFromAPI();
        }
      } else if (e.data && e.data.type === 'hero_telemetry_updated') {
        if (typeof applyCustomHeroTelemetry === 'function') applyCustomHeroTelemetry();
      } else if (e.data && e.data.type === 'site_config_updated') {
        if (e.data.config) {
          try { localStorage.setItem('gtt_site_config_custom', JSON.stringify(e.data.config)); } catch (err) {}
          if (typeof applySiteConfig === 'function') applySiteConfig(e.data.config);
        } else if (typeof syncSiteConfigFromAPI === 'function') {
          syncSiteConfigFromAPI();
        }
      }
    };
  } catch (err) {}
}

let currentTeamDept = 'all';
let isTeamExpanded = false;

function getDeptByRole(role) {
  if (!role) return 'management';
  const r = role.toLowerCase();
  if (r.includes('контент') || r.includes('медиа') || r.includes('media') || r.includes('content') || r.includes('video')) return 'media';
  if (r.includes('склад') || r.includes('закупк') || r.includes('хозяйственн') || r.includes('снабжен') || r.includes('logistics') || r.includes('procurement') || r.includes('warehouse') || r.includes('facilities') || r.includes('supply')) return 'logistics';
  if (r.includes('сварщик') || r.includes('фабрикатор') || r.includes('аргон') || r.includes('welder') || r.includes('fabricat') || r.includes('tig')) return 'fab';
  if (r.includes('инженер') || r.includes('электрик') || r.includes('диагност') || r.includes('калибровщик') || r.includes('телеметри') || r.includes('engineer') || r.includes('electrical') || r.includes('diagnostic') || r.includes('cad') || r.includes('ecu')) return 'engineers';
  if (r.includes('механик') || r.includes('моторист') || r.includes('агрегатчик') || r.includes('помощник моториста') || r.includes('мото-механик') || r.includes('mechanic') || r.includes('engine') || r.includes('powertrain') || r.includes('builder')) return 'mechanics';
  if (r.includes('основатель') || r.includes('босс') || r.includes('директор') || r.includes('руководитель') || r.includes('помощник руководителя') || r.includes('администратор') || r.includes('делопроизводитель') || r.includes('founder') || r.includes('director') || r.includes('boss') || r.includes('assistant') || r.includes('coordinator')) return 'management';
  return 'management';
}

function getDeptLabel(dept, lang = currentLang) {
  if (lang === 'en') {
    switch (dept) {
      case 'management': return 'MANAGEMENT';
      case 'engineers':
      case 'engineering': return 'ENGINEERING';
      case 'mechanics': return 'SERVICE & ENGINES';
      case 'fab': return 'WELDING & FABRICATION';
      case 'logistics': return 'LOGISTICS & SUPPLY';
      case 'media': return 'MEDIA & DESIGN';
      default: return 'GTT HQ';
    }
  }
  switch (dept) {
    case 'management': return 'РУКОВОДСТВО';
    case 'engineers':
    case 'engineering': return 'ИНЖИНИРИНГ';
    case 'mechanics': return 'СЕРВИС & МОТОРЫ';
    case 'fab': return 'СВАРКА & ФАБРИКАЦИЯ';
    case 'logistics': return 'ЛОГИСТИКА & СКЛАД';
    case 'media': return 'МЕДИА & ДИЗАЙН';
    default: return 'GTT ШТАБ';
  }
}

const teamMemberTranslations = {
  m_gosha: { name: 'Gosha Pertskheliya', role: 'Founder & Chief Constructor GTT', dept: 'management' },
  m_pertskheliya_givi: { name: 'Givi Pertskheliya', role: 'Managing Director', dept: 'management' },
  m_pertskheliya_mikhail: { name: 'Mikhail Pertskheliya', role: 'Executive Director', dept: 'management' },
  m_sarkisyan: { name: 'Eduard Sarkisyan', role: 'Technical Director', dept: 'management' },
  m_pertskheliya_zurab: { name: 'Zurab Pertskheliya', role: 'Executive Assistant', dept: 'management' },
  m_pashchenko: { name: 'Daniil Pashchenko', role: 'Head of Media Production', dept: 'media' },
  m_gurov: { name: 'Dmitry Gurov', role: 'CAD & Design Engineer', dept: 'engineers' },
  m_shevtsov: { name: 'Georgy Shevtsov', role: 'Lead Electrical Engineer', dept: 'engineers' },
  m_nikolaev: { name: 'Artem Nikolaev', role: 'Electrical Specialist', dept: 'engineers' },
  m_labkovich: { name: 'Evgeny Labkovich', role: 'Diagnostic & ECU Engineer', dept: 'engineers' },
  m_stotsky: { name: 'Sergey Stotsky', role: 'Powertrain & Engine Builder', dept: 'mechanics' },
  m_turdibaev: { name: 'Rustam Turdibaev', role: 'Powertrain & Engine Builder', dept: 'mechanics' },
  m_mazhnunov: { name: 'Solekhdzhon Mazhnunov', role: 'Assistant Engine Builder', dept: 'mechanics' },
  m_petrushin: { name: 'Pavel Petrushin', role: 'Assistant Engine Builder', dept: 'mechanics' },
  m_mamsurov: { name: 'Ksanti Mamsurov', role: 'TIG Welder & Fabricator', dept: 'fab' },
  m_fetkulin: { name: 'Roman Fetkulin', role: 'TIG Welder & Fabricator', dept: 'fab' },
  m_bagdasaryan: { name: 'Mikael Bagdasaryan', role: 'Race Mechanic', dept: 'mechanics' },
  m_burnashov: { name: 'Erik Burnashov', role: 'Race Mechanic', dept: 'mechanics' },
  m_ivanov: { name: 'Nikita Ivanov', role: 'Race Mechanic', dept: 'mechanics' },
  m_mazhorov: { name: 'Ivan Mazhorov', role: 'Race Mechanic', dept: 'mechanics' },
  m_malofeev: { name: 'Aleksey Malofeev', role: 'Race Mechanic', dept: 'mechanics' },
  m_marin: { name: 'Vadim Marin', role: 'Workshop Mechanic', dept: 'mechanics' },
  m_osipov: { name: 'Artem Osipov', role: 'Workshop Mechanic', dept: 'mechanics' },
  m_ponomarev: { name: 'Nikolay Ponomarev', role: 'Workshop Mechanic', dept: 'mechanics' },
  m_sergeev: { name: 'Andrey Sergeev', role: 'Workshop Mechanic', dept: 'mechanics' },
  m_shinkarenko: { name: 'Stepan Shinkarenko', role: 'Workshop Mechanic', dept: 'mechanics' },
  m_yakovlev: { name: 'Aleksey Yakovlev', role: 'Moto Specialist Mechanic', dept: 'mechanics' },
  m_barankin: { name: 'Dmitry Barankin', role: 'Procurement Manager', dept: 'logistics' },
  m_gazaryan: { name: 'Pavel Gazaryan', role: 'Procurement Manager', dept: 'logistics' },
  m_gusarov: { name: 'Ilya Gusarov', role: 'Warehouse & Parts Supervisor', dept: 'logistics' },
  m_zolotareva: { name: 'Maria Zolotareva', role: 'Office & Operations Coordinator', dept: 'management' },
  m_kopyl: { name: 'Ulyana Kopyl', role: 'Content Creator & Media', dept: 'media' },
  m_babyakin: { name: 'Nikita Babyakin', role: 'Facilities & Operations Specialist', dept: 'logistics' },
  m_moritz: { name: 'Vladislav Moritz', role: 'Sales Manager', dept: 'management' }
};

const teamRoleDict = {
  'Основатель & Главный конструктор GTT': 'Founder & Chief Constructor GTT',
  'Основатель': 'Founder',
  'Босс': 'Managing Director',
  'Исполнительный директор': 'Executive Director',
  'Технический директор': 'Technical Director',
  'Помощник руководителя': 'Executive Assistant',
  'Руководитель Медиа отдела': 'Head of Media Production',
  'Руководитель медиа отдела': 'Head of Media Production',
  'Менеджер по продажам': 'Sales Manager',
  'Инженер-проектировщик': 'CAD & Design Engineer',
  'Ст. Электрик': 'Lead Electrical Engineer',
  'Мл. Электрик': 'Electrical Specialist',
  'Диагност': 'Diagnostic & ECU Engineer',
  'Моторист-агрегатчик': 'Powertrain & Engine Builder',
  'Моторист': 'Engine Builder',
  'Помощник моториста': 'Assistant Engine Builder',
  'Сварщик-фабрикатор': 'TIG Welder & Fabricator',
  'Механик': 'Race Mechanic',
  'Мото-механик': 'Moto Specialist Mechanic',
  'Менеджер по закупкам': 'Procurement Manager',
  'Заведующий складом': 'Warehouse & Parts Supervisor',
  'Делопроизводитель': 'Office & Operations Coordinator',
  'Контент-Мейкер': 'Content Creator & Media',
  'Специалист по хозяйственному обеспечению': 'Facilities & Operations Specialist'
};

function transliterateRussian(text) {
  if (!text) return '';
  const ruMap = {
    'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D', 'Е': 'E', 'Ё': 'Yo', 'Ж': 'Zh',
    'З': 'Z', 'И': 'I', 'Й': 'Y', 'К': 'K', 'Л': 'L', 'М': 'M', 'Н': 'N', 'О': 'O',
    'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T', 'У': 'U', 'Ф': 'F', 'Х': 'Kh', 'Ц': 'Ts',
    'Ч': 'Ch', 'Ш': 'Sh', 'Щ': 'Shch', 'Ъ': '', 'Ы': 'Y', 'Ь': '', 'Э': 'E', 'Ю': 'Yu',
    'Я': 'Ya',
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo', 'ж': 'zh',
    'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o',
    'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts',
    'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu',
    'я': 'ya'
  };
  return text.split('').map(ch => ruMap[ch] !== undefined ? ruMap[ch] : ch).join('');
}

function updateTeamVisibility() {
  const grid = document.getElementById('teamGrid');
  const cards = document.querySelectorAll('#teamGrid .team-card');
  const expandWrap = document.getElementById('teamExpandWrap');
  const expandBtn = document.getElementById('btnTeamExpand');
  const expandText = document.getElementById('teamExpandText');

  if (grid) {
    grid.classList.toggle('is-expanded', isTeamExpanded || currentTeamDept !== 'all');
  }

  let visibleCount = 0;
  let totalMatching = 0;

  cards.forEach(card => {
    let dept = card.getAttribute('data-team-dept');
    if (!dept) {
      const roleText = card.querySelector('.team-role')?.textContent || '';
      dept = getDeptByRole(roleText);
      card.setAttribute('data-team-dept', dept);
    }

    const matches = (currentTeamDept === 'all') || (dept === currentTeamDept);
    if (!matches) {
      card.style.display = 'none';
      return;
    }

    totalMatching++;
    if (currentTeamDept === 'all' && !isTeamExpanded && totalMatching > 10) {
      card.style.display = 'none';
    } else {
      card.style.display = 'flex';
      visibleCount++;
    }
  });

  if (expandWrap) {
    if (currentTeamDept === 'all' && cards.length > 10) {
      expandWrap.style.display = 'flex';
      if (expandBtn) expandBtn.classList.toggle('is-expanded', isTeamExpanded);
      if (expandText) {
        if (currentLang === 'en') {
          expandText.textContent = isTeamExpanded
            ? 'Collapse Crew ↑'
            : `Show Full Crew (+${cards.length - 10})`;
        } else {
          expandText.textContent = isTeamExpanded
            ? 'Свернуть состав команды ↑'
            : `Показать всю команду (+${cards.length - 10})`;
        }
      }
    } else {
      expandWrap.style.display = 'none';
    }
  }
}

window.filterTeamDepartment = function(dept) {
  currentTeamDept = dept;
  document.querySelectorAll('#teamFilterPills .filter-pill').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-team-dept') === dept);
  });
  updateTeamVisibility();
};

window.toggleTeamExpand = function() {
  isTeamExpanded = !isTeamExpanded;
  updateTeamVisibility();
  if (!isTeamExpanded) {
    const teamEl = document.getElementById('team');
    if (teamEl) {
      const navHeight = document.querySelector('.navbar')?.getBoundingClientRect().height || 76;
      const topOffset = teamEl.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
    }
  }
};

function renderTeamGrid(teamList) {
  const grid = document.getElementById('teamGrid');
  if (!grid || !Array.isArray(teamList)) return;
  const visibleTeam = teamList.filter(m => {
    const photo = (m.photo && typeof m.photo === 'string') ? m.photo.trim() : '';
    const hasPhoto = Boolean(photo && !photo.includes('tildacdn.com') && !photo.includes('team_pilot_paddock') && !photo.includes('rdrc_team_huddle') && !photo.includes('team_female_pilot'));
    return hasPhoto || m.id === 'm_gosha' || m.id === 'm_pashchenko';
  });
  grid.innerHTML = visibleTeam.map((m, idx) => {
    const rawPhoto = (m.photo && typeof m.photo === 'string') ? m.photo.trim() : '';
    const hasPhoto = Boolean(rawPhoto && !rawPhoto.includes('tildacdn.com') && !rawPhoto.includes('team_pilot_paddock') && !rawPhoto.includes('rdrc_team_huddle') && !rawPhoto.includes('team_female_pilot'));
    const social = m.social ? String(m.social) : '';
    const rawId = m.id || '';
    const num = String(idx + 1).padStart(2, '0');
    const dept = m.dept || getDeptByRole(m.role || m.role_en);
    const deptLabel = getDeptLabel(dept, currentLang);
    let displayRole = m.role || '';
    let displayName = m.name || '';

    if (currentLang === 'en') {
      if (m.name_en && m.name_en.trim()) {
        displayName = m.name_en.trim();
      } else if (teamMemberTranslations[m.id]?.name) {
        displayName = teamMemberTranslations[m.id].name;
      } else if (teamRoleDict[m.name]) {
        displayName = teamRoleDict[m.name];
      } else {
        displayName = transliterateRussian(displayName);
      }

      if (m.role_en && m.role_en.trim()) {
        displayRole = m.role_en.trim();
      } else if (teamMemberTranslations[m.id]?.role) {
        displayRole = teamMemberTranslations[m.id].role;
      } else if (teamRoleDict[m.role]) {
        displayRole = teamRoleDict[m.role];
      }
    } else {
      if (m.name) displayName = m.name;
      if (m.role) displayRole = m.role;
    }

    displayName = String(displayName || '').trim().split(/\s+/)[0] || '';

    const objPos = escapeHtml(m.object_position || m.objectPosition || 'center 20%');
    const safePhoto = escapeHtml(rawPhoto);
    const safeName = escapeHtml(displayName);
    const photoMarkup = hasPhoto
      ? `<img src="${safePhoto}" alt="${safeName}" class="team-card-img" style="object-position: ${objPos} !important;" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\\'team-card-placeholder-photo\\'><div class=\\'team-placeholder-crest\\'><img src=\\'assets/photos/gtt_shield_2025.svg\\' alt=\\'GTT\\' class=\\'team-placeholder-crest-icon\\'><span class=\\'team-placeholder-id\\'>#${escapeHtml(num)}</span></div><span class=\\'team-placeholder-hint\\'>GTT Crew</span></div>'">`
      : `<div class="team-card-placeholder-photo">
          <div class="team-placeholder-crest">
            <img src="assets/photos/gtt_shield_2025.svg" alt="GTT" class="team-placeholder-crest-icon">
            <span class="team-placeholder-id">#${escapeHtml(num)}</span>
          </div>
          <span class="team-placeholder-hint">GTT Atelier</span>
        </div>`;

    return `
      <div class="team-card team-card-fade-in ${hasPhoto ? 'has-photo' : 'has-placeholder'}" data-team-dept="${escapeHtml(dept)}" style="animation-delay: ${(idx % 10) * 0.06}s">
        <div class="team-card-photo">
          ${photoMarkup}
        </div>
        <div class="team-card-body">
          <div class="team-badge-header">
            <span class="team-dept-pill">${escapeHtml(deptLabel)}</span>
          </div>
          <h3 class="team-name">${safeName}</h3>
          <span class="team-role">${escapeHtml(displayRole)}</span>
          ${social ? `<span class="team-social">${escapeHtml(social)}</span>` : ''}
        </div>
      </div>
    `;
  }).join('');
  updateTeamVisibility();
  if (typeof refreshRevealObserver === 'function') refreshRevealObserver();
}

// Reliable Multi-Platform Hero Video Engine with Instant Backdrop Fallback
function isSlowOrSaveDataConnection() {
  try {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return false;
    if (conn.saveData) return true;
    return conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g';
  } catch (e) {
    return false;
  }
}

function setupHeroVideo() {
  const heroVideo = document.querySelector('.hero-video-bg');
  const hero = document.getElementById('hero');
  if (!heroVideo) return;

  // Clear legacy sticky localStorage photo mode so fresh visits always default to Video RDRC
  try { localStorage.removeItem('gtt_hero_mode'); } catch (e) {}

  // Strict mobile autoplay compliance
  heroVideo.muted = true;
  heroVideo.defaultMuted = true;
  heroVideo.playsInline = true;
  heroVideo.setAttribute('muted', '');
  heroVideo.setAttribute('playsinline', '');
  heroVideo.setAttribute('webkit-playsinline', '');

  // Smooth cross-fade once frames are actually playing (eliminates black frames & hides photo to prevent ghosting)
  function markVideoActive() {
    if (!heroVideo.classList.contains('is-playing')) {
      heroVideo.classList.add('is-playing');
      if (hero && !hero.classList.contains('photo-only-mode')) {
        hero.classList.add('video-playing-active');
      }
    }
  }

  heroVideo.addEventListener('playing', markVideoActive);
  heroVideo.addEventListener('timeupdate', () => {
    if (heroVideo.currentTime > 0.05) markVideoActive();
  });

  function attemptPlay() {
    if (hero && hero.classList.contains('photo-only-mode')) return;
    if (heroVideo.preload !== 'auto') {
      heroVideo.preload = 'auto';
    }
    heroVideo.muted = true;
    const playPromise = heroVideo.play();
    if (playPromise !== undefined) {
      playPromise.then(markVideoActive).catch(() => {
        attachInteractionFallback();
      });
    }
  }

  function attachInteractionFallback() {
    const events = ['touchstart', 'pointerdown', 'mousedown', 'scroll', 'click', 'keydown'];
    const onAction = () => {
      if (hero && hero.classList.contains('photo-only-mode')) return;
      if (heroVideo.preload !== 'auto') {
        heroVideo.preload = 'auto';
      }
      heroVideo.muted = true;
      heroVideo.play().then(markVideoActive).catch(() => {});
      events.forEach(evt => window.removeEventListener(evt, onAction));
    };
    events.forEach(evt => window.addEventListener(evt, onAction, { passive: true, once: true }));
  }

  heroVideo.addEventListener('loadedmetadata', attemptPlay, { once: true });
  heroVideo.addEventListener('canplay', attemptPlay, { once: true });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && heroVideo.paused && (!hero || !hero.classList.contains('photo-only-mode'))) {
      attemptPlay();
    }
  });

  // Query parameter, session preference, & slow-connection check
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('hero') === 'photo' || params.get('mode') === 'photo') {
      window.setHeroMediaMode('photo', { persist: false });
      return;
    }
    if (sessionStorage.getItem('gtt_hero_mode') === 'photo') {
      window.setHeroMediaMode('photo', { persist: false });
      return;
    }
    if (isSlowOrSaveDataConnection()) {
      // On 2G / Save-Data: keep fast photo backdrop without choking bandwidth on heavy video
      window.setHeroMediaMode('photo', { persist: false });
      return;
    }
  } catch (e) {}

  // Immediately buffer & start hero video while the initial preloader plays
  heroVideo.preload = 'auto';
  heroVideo.setAttribute('preload', 'auto');
  if (heroVideo.readyState === 0) {
    try { heroVideo.load(); } catch (e) {}
  }
  window.setHeroMediaMode('video', { persist: false });
  attemptPlay();
}

window.setHeroMediaMode = function(mode, options) {
  const hero = document.getElementById('hero');
  const heroVideo = document.querySelector('.hero-video-bg');
  const btnVideo = document.getElementById('btnModeVideo');
  const btnPhoto = document.getElementById('btnModePhoto');
  if (!hero) return;

  const persist = !options || options.persist !== false;
  const isPhoto = (mode === 'photo');
  hero.classList.toggle('photo-only-mode', isPhoto);

  if (btnVideo && btnPhoto) {
    btnVideo.classList.toggle('active', !isPhoto);
    btnPhoto.classList.toggle('active', isPhoto);
  }

  if (isPhoto) {
    hero.classList.remove('video-playing-active');
    if (heroVideo) {
      heroVideo.pause();
    }
    if (persist) {
      try { sessionStorage.setItem('gtt_hero_mode', 'photo'); } catch (e) {}
    }
  } else {
    if (persist) {
      try { sessionStorage.removeItem('gtt_hero_mode'); } catch (e) {}
    }
    if (heroVideo) {
      if (heroVideo.preload !== 'auto') {
        heroVideo.preload = 'auto';
      }
      heroVideo.muted = true;
      heroVideo.play().then(() => {
        heroVideo.classList.add('is-playing');
        hero.classList.add('video-playing-active');
      }).catch(() => {});
    }
  }
};

window.toggleHeroMediaMode = function() {
  const hero = document.getElementById('hero');
  const isCurrentlyPhoto = hero && hero.classList.contains('photo-only-mode');
  window.setHeroMediaMode(isCurrentlyPhoto ? 'video' : 'photo');
};

window.testHeroBackdrop = function(showPhoto = true) {
  window.setHeroMediaMode(showPhoto ? 'photo' : 'video');
};

// GTT Atelier Navigation & Route Handlers
window.copyGttAddress = function(btn) {
  const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
  const address = isEn
    ? '168 Mozhayskoye Hwy, Moscow, Russia (GoshaTurboTech)'
    : 'Московская область, р.п. Новоивановское, Можайское шоссе, 168 (GoshaTurboTech)';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(address).then(() => {
      showCopyFeedback(btn);
    }).catch(() => fallbackCopy(address, btn));
  } else {
    fallbackCopy(address, btn);
  }

  function showCopyFeedback(element) {
    if (!element) return;
    const target = element.querySelector('span') || element;
    const enNow = (typeof currentLang !== 'undefined' && currentLang === 'en');
    target.textContent = enNow ? 'Address copied ✓' : 'Адрес скопирован ✓';
    element.classList.add('copied');
    setTimeout(() => {
      const enLater = (typeof currentLang !== 'undefined' && currentLang === 'en');
      const restoreLabel = (i18n[enLater ? 'en' : 'ru'] && i18n[enLater ? 'en' : 'ru'].contact_copy_addr)
        || (enLater ? 'Copy Address' : 'Скопировать адрес');
      target.textContent = restoreLabel;
      element.classList.remove('copied');
    }, 2000);
  }

  function fallbackCopy(text, element) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showCopyFeedback(element);
    } catch (e) {}
    document.body.removeChild(textarea);
  }
};
window.copyGttCoords = window.copyGttAddress;

window.openYandexNavi = function(event, link) {
  // If desktop browser, redirect directly to Yandex Maps web
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (!isMobile) {
    if (event) event.preventDefault();
    window.open('https://yandex.ru/maps/?rtext=~55.70845,37.38530&rtt=auto', '_blank', 'noopener,noreferrer');
    return;
  }
  // On mobile devices, try deep link into app with timer fallback to web
  const webFallback = 'https://yandex.ru/maps/?rtext=~55.70845,37.38530&rtt=auto';
  const start = Date.now();
  setTimeout(() => {
    // If user is still on page after 1.2s, app wasn't launched -> open web maps
    if (Date.now() - start < 1800 && !document.hidden) {
      window.location.href = webFallback;
    }
  }, 1200);
};

// Editorial Word-by-Word Reveal for Hero Headline & Dock
function prepareHeroTitleWords() {
  const titleEl = document.querySelector('#hero .hero-title');
  if (!titleEl) return;
  if (titleEl.querySelector('.hero-word')) return;

  let wordIndex = 0;

  function processNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent;
      if (!text || !text.trim()) return document.createTextNode(text || '');

      const frag = document.createDocumentFragment();
      const tokens = text.split(/(\s+)/);
      tokens.forEach(token => {
        if (!token) return;
        if (/^\s+$/.test(token)) {
          frag.appendChild(document.createTextNode(token));
        } else {
          const mask = document.createElement('span');
          mask.className = 'hero-word-mask';
          const word = document.createElement('span');
          word.className = 'hero-word';
          word.style.setProperty('--word-i', String(wordIndex++));
          word.textContent = token;
          mask.appendChild(word);
          frag.appendChild(mask);
        }
      });
      return frag;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.tagName === 'BR') {
        return node.cloneNode(false);
      }
      const clone = node.cloneNode(false);
      Array.from(node.childNodes).forEach(child => {
        const processed = processNode(child);
        if (processed) clone.appendChild(processed);
      });
      return clone;
    }

    return node.cloneNode(true);
  }

  const nextFrag = document.createDocumentFragment();
  Array.from(titleEl.childNodes).forEach(child => {
    const processed = processNode(child);
    if (processed) nextFrag.appendChild(processed);
  });

  titleEl.innerHTML = '';
  titleEl.appendChild(nextFrag);
}

function triggerHeroReveal() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  hero.classList.add('hero--anim-ready');
  hero.classList.remove('hero--revealed');
  prepareHeroTitleWords();
  void hero.offsetWidth;
  requestAnimationFrame(() => {
    hero.classList.add('hero--revealed');
  });
}

function initHeroReveal() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  hero.classList.add('hero--anim-ready');
  prepareHeroTitleWords();

  const preloader = document.getElementById('preloader');
  if (!preloader || preloader.style.display === 'none' || preloader.classList.contains('fade-out')) {
    triggerHeroReveal();
    return;
  }

  // Safety fallback so hero content is never stuck hidden
  setTimeout(() => {
    if (!hero.classList.contains('hero--revealed')) {
      triggerHeroReveal();
    }
  }, 4800);
}

// Clean Premium Motorsport Preloader (Cinematic, Seamless & Silky Smooth)
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const fill = document.getElementById('preloaderFill');
  
  window.scrollTo(0, 0);
  try { setupHeroVideo(); } catch (e) {}

  let finished = false;
  let pageLoaded = (document.readyState === 'complete');
  const startTime = performance.now();
  const minDuration = 2650; // 2.65s for unhurried letter-by-letter shimmer sweep

  window.addEventListener('load', () => { pageLoaded = true; });

  function dismiss() {
    if (finished) return;
    finished = true;
    if (fill) fill.style.width = '100%';
    try {
      const hero = document.getElementById('hero');
      const heroVideo = document.querySelector('.hero-video-bg');
      if (heroVideo && heroVideo.paused && (!hero || !hero.classList.contains('photo-only-mode'))) {
        if (heroVideo.preload !== 'auto') heroVideo.preload = 'auto';
        heroVideo.muted = true;
        heroVideo.play().catch(() => {});
      }
    } catch (e) {}
    if (preloader) {
      preloader.classList.add('fade-out');
      document.body.classList.remove('is-loading');
      window.scrollTo(0, 0);
      setTimeout(triggerHeroReveal, 90);
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    } else {
      triggerHeroReveal();
    }
  }

  function frame(now) {
    if (finished) return;
    const elapsed = now - startTime;
    const timeRatio = Math.min(elapsed / minDuration, 1);
    
    // Smooth cinematic curve: sin easing
    const eased = Math.sin((timeRatio * Math.PI) / 2);
    const targetPercent = Math.min(Math.round(eased * (pageLoaded ? 100 : 94)), 100);

    if (fill) fill.style.width = `${targetPercent}%`;

    if (timeRatio >= 1 && (pageLoaded || elapsed >= 2600)) {
      if (fill) fill.style.width = '100%';
      setTimeout(dismiss, 140);
    } else {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
  // Hard fallback: never stay visible longer than 4.5s under slow network
  setTimeout(dismiss, 4500);
}

// Master division switcher (Cars & Moto)
window.switchShowroomDivision = function(type) {
  const btnCars = document.getElementById('divBtnCars');
  const btnMoto = document.getElementById('divBtnMoto');
  const garageSection = document.getElementById('garage');
  const motoSection = document.getElementById('moto');

  if (type === 'cars') {
    if (btnCars) btnCars.classList.add('active');
    if (btnMoto) btnMoto.classList.remove('active');
    if (garageSection) {
      garageSection.scrollIntoView({ behavior: 'smooth' });
    }
  } else if (type === 'moto') {
    if (btnCars) btnCars.classList.remove('active');
    if (btnMoto) btnMoto.classList.add('active');
    if (motoSection) {
      motoSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
};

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

const GTT_ASSET_VERSION = '20261113_v1';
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
window.withLocalAssetVersion = withLocalAssetVersion;

function formatSpecVal(val, lang, type, asHtml = false) {
  let str = (typeof val === 'object' && val !== null) ? (val[lang] || val.ru || val.en || '') : String(val || '').trim();
  if (str === '—' || str === '-') {
    return '—';
  }
  const isDashOrEmpty = !str || str === 'undefined' || 
    str === '- HP' || str === '— HP' || 
    str === '- сек' || str === '— сек' || str === '- sec' || str === '— sec' || 
    str === '- км/ч' || str === '— км/ч' || str === '- km/h' || str === '— km/h';

  if (isDashOrEmpty) {
    return '—';
  }
  if (lang === 'en') {
    if (type === 'quarterMile') {
      str = str.replace(/сек\.?/gi, 'sec').replace(/\bс\b/gi, 'sec');
    }
    if (type === 'topSpeed') {
      str = str.replace(/км\/ч/gi, 'km/h');
    }
    if (type === 'hp') {
      str = str.replace(/л\.?с\.?/gi, 'HP');
    }
  } else {
    if (type === 'quarterMile') {
      str = str.replace(/sec\.?/gi, 'сек').replace(/\bs\b/gi, 'сек');
    }
    if (type === 'topSpeed') {
      str = str.replace(/km\/h/gi, 'км/ч');
    }
  }
  if (!asHtml) return str;
  const match = str.match(/^([\d,\.\+\?]+)\s*(.*)$/);
  if (match) {
    const num = match[1].trim();
    const unit = match[2].trim();
    if (unit) {
      return `<span class="spec-num">${num}</span><span class="spec-unit">${unit}</span>`;
    }
    return `<span class="spec-num">${num}</span>`;
  }
  return `<span class="spec-num">${str}</span>`;
}

let garageViewMode = 'grid2'; // 'grid2' | 'slider' | 'wide'

window.initGarageViewMode = function() {
  try {
    const saved = localStorage.getItem('gtt_garage_view_mode');
    if (saved === 'grid2' || saved === 'slider' || saved === 'wide') {
      garageViewMode = saved;
    }
  } catch (e) {}
  const grid = document.getElementById('garageGrid');
  if (grid) grid.setAttribute('data-view-mode', garageViewMode);
  document.querySelectorAll('#garageViewSwitcher .garage-view-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === garageViewMode);
  });
  const sliderNav = document.getElementById('garageSliderNav');
  if (sliderNav) sliderNav.style.display = (garageViewMode === 'slider') ? 'flex' : 'none';
  window.updateGarageSliderStatus();
};

window.updateGarageSliderStatus = function(countOverride) {
  const statusEl = document.getElementById('garageSliderStatus');
  if (!statusEl) return;
  const cardsCount = (typeof countOverride === 'number')
    ? countOverride
    : document.querySelectorAll('#garageGrid .car-card').length;
  const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
  if (cardsCount > 0) {
    statusEl.textContent = isEn
      ? `← Swipe sideways (${cardsCount} builds) →`
      : `← Листайте вбок (${cardsCount} авто) →`;
  } else {
    statusEl.textContent = isEn ? '← Swipe builds →' : '← Листайте проекты →';
  }
};

window.setGarageViewMode = function(mode) {
  if (mode !== 'grid2' && mode !== 'slider' && mode !== 'wide') return;
  garageViewMode = mode;
  try { localStorage.setItem('gtt_garage_view_mode', mode); } catch (e) {}

  const grid = document.getElementById('garageGrid');
  if (grid) {
    grid.setAttribute('data-view-mode', mode);
    grid.scrollLeft = 0;
  }
  document.querySelectorAll('#garageViewSwitcher .garage-view-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === mode);
  });
  const sliderNav = document.getElementById('garageSliderNav');
  if (sliderNav) sliderNav.style.display = (mode === 'slider') ? 'flex' : 'none';

  const activeFilter = document.querySelector('#carsFilterPills .filter-pill.active')?.getAttribute('data-filter') || 'all';
  renderGarageGrid(activeFilter);
};

window.stepGarageSlider = function(dir) {
  const grid = document.getElementById('garageGrid');
  if (!grid) return;
  const stepPx = Math.max(240, Math.round(grid.clientWidth * 0.82));
  grid.scrollBy({ left: dir * stepPx, behavior: 'smooth' });
};

function formatGarageExpandText(remaining, isExpanded, lang) {
  if (isExpanded) {
    return lang === 'ru' ? 'Свернуть к началу ↑' : 'Back to top builds ↑';
  }
  if (lang === 'ru') {
    return `Показать все проекты (+${remaining})`;
  }
  return `Show all projects (+${remaining})`;
}

let isGarageExpanded = false;

window.toggleGarageExpand = function() {
  const activeFilter = document.querySelector('#carsFilterPills .filter-pill.active')?.getAttribute('data-filter') || 'all';
  const filterPills = document.getElementById('carsFilterPills');

  // If currently expanded OR a non-'all' brand filter is active, collapse cleanly back to top builds
  if (isGarageExpanded || activeFilter !== 'all') {
    isGarageExpanded = false;
    const pills = document.querySelectorAll('#carsFilterPills .filter-pill');
    pills.forEach(p => p.classList.remove('active'));
    const pillAll = document.querySelector('#carsFilterPills .filter-pill[data-filter="all"]');
    if (pillAll) pillAll.classList.add('active');

    if (filterPills && garageViewMode !== 'slider') {
      filterPills.style.display = 'none';
      filterPills.classList.remove('is-revealed');
    }

    renderGarageGrid('all');

    const garageEl = document.getElementById('garage');
    if (garageEl) {
      const navHeight = document.querySelector('.navbar')?.getBoundingClientRect().height || 76;
      const topOffset = garageEl.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
    }
  } else {
    isGarageExpanded = true;
    if (filterPills) {
      filterPills.style.display = 'flex';
      filterPills.classList.add('is-revealed');
    }
    renderGarageGrid(activeFilter);
  }
};

function parseCarObjectPositionY(configuredPos) {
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

window.handleCarCardImgLoad = function(imgEl, configuredPos) {
  if (!imgEl) return;
  const mediaBox = imgEl.closest ? imgEl.closest('.car-card-media') : imgEl.parentElement;
  if (mediaBox) mediaBox.classList.add('is-img-loaded');
  if (!imgEl.naturalWidth || !imgEl.naturalHeight) return;
  const srcLower = (imgEl.getAttribute('src') || imgEl.src || '').toLowerCase();
  const isSvgOrCutout =
    srcLower.includes('.svg') ||
    srcLower.includes('gtr_moses.png') ||
    (srcLower.includes('-min.png') && !imgEl.classList.contains('photo-fit'));

  // Systematic detection: if the photo is portrait / vertical (height > width * 1.12)
  const isPortrait = imgEl.naturalHeight > imgEl.naturalWidth * 1.12;
  if (isPortrait) {
    imgEl.classList.add('is-portrait-car-photo');
  }

  const posInput = configuredPos !== undefined ? configuredPos : (imgEl.dataset.configuredPos || '');
  const parsedY = parseCarObjectPositionY(posInput);
  // Only auto-pin portrait images that still use default/unset positioning ('center center' or empty).
  // Explicit values like 'center 0%' or 'center 50%' must always be preserved verbatim.
  const effectiveY = parsedY !== null ? parsedY : (isPortrait ? 64 : 50);

  if (!srcLower.includes('.svg')) {
    imgEl.style.setProperty('object-position', `center ${effectiveY}%`, 'important');
  }

  if (isSvgOrCutout) {
    imgEl.style.setProperty('--gtt-scale', '1');
    imgEl.style.setProperty('--gtt-ty', '0%');
    return;
  }

  const boxEl = imgEl.parentElement || imgEl;
  const rect = boxEl.getBoundingClientRect();
  const boxRatio = (rect.width > 10 && rect.height > 10) ? (rect.width / rect.height) : 1.35;
  const natRatio = imgEl.naturalWidth / imgEl.naturalHeight;
  const coveredHeightRatio = natRatio < boxRatio ? (boxRatio / natRatio) : 1;

  const dev = Math.abs(effectiveY - 50) / 50;
  const targetHeightRatio = 1 + 0.52 * dev;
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
};

function refreshAllCarCardFraming() {
  document.querySelectorAll('#garageGrid .car-card-img').forEach(imgEl => {
    if (imgEl.complete && imgEl.naturalWidth) {
      window.handleCarCardImgLoad(imgEl, imgEl.dataset.configuredPos || '');
    }
  });
}
window.refreshAllCarCardFraming = refreshAllCarCardFraming;

if (!window._gttCarFramingResizeBound) {
  window._gttCarFramingResizeBound = true;
  let framingResizeTimer = null;
  let lastCarFramingWidth = window.innerWidth || 0;
  window.addEventListener('resize', () => {
    const curW = window.innerWidth || 0;
    // Ignore height-only resizes caused by iOS Safari address bar hide/show while scrolling
    if (Math.abs(curW - lastCarFramingWidth) < 2) return;
    lastCarFramingWidth = curW;
    clearTimeout(framingResizeTimer);
    framingResizeTimer = setTimeout(refreshAllCarCardFraming, 140);
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      setTimeout(refreshAllCarCardFraming, 60);
    }
  });
}

let currentProjectCategory = 'race'; // 'race' or 'street'

window.setProjectCategory = function(cat) {
  if (currentProjectCategory === cat) return;
  currentProjectCategory = cat;
  const garageEl = document.getElementById('garage');
  if (garageEl) garageEl.setAttribute('data-garage-cat', cat);
  
  // Update category tab buttons
  document.querySelectorAll('#projectCategoryTabs .category-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-category') === cat);
  });

  // Reset filter pill to 'all'
  const pills = document.querySelectorAll('#carsFilterPills .filter-pill');
  pills.forEach(p => p.classList.remove('active'));
  const pillAll = document.querySelector('#carsFilterPills .filter-pill[data-filter="all"]');
  if (pillAll) pillAll.classList.add('active');

  isGarageExpanded = false;
  updateFilterPillsCounts();
  renderGarageGrid('all');
};

let garageRenderTimer = null;

// Render Garage Grid with smooth animation & bilingual support
function renderGarageGrid(filterType) {
  const container = document.getElementById('garageGrid');
  if (!container) return;

  container.setAttribute('data-view-mode', garageViewMode);
  document.querySelectorAll('#garageViewSwitcher .garage-view-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === garageViewMode);
  });

  if (garageRenderTimer) {
    clearTimeout(garageRenderTimer);
    garageRenderTimer = null;
  }

  container.classList.add('filtering');

  // Update Category Counts
  const raceCars = gttProjects.filter(c => (c.category || 'race') === 'race' && (c.is_published !== 0 && c.is_published !== false && c.isPublished !== false));
  const streetCars = gttProjects.filter(c => (c.category || 'race') === 'street' && (c.is_published !== 0 && c.is_published !== false && c.isPublished !== false));
  
  const countRaceEl = document.getElementById('countRaceProjects');
  if (countRaceEl) countRaceEl.textContent = raceCars.length;
  const countStreetEl = document.getElementById('countStreetProjects');
  if (countStreetEl) countStreetEl.textContent = streetCars.length;

  const countEl = document.getElementById('divCarsCount');
  if (countEl) countEl.textContent = raceCars.length + streetCars.length;

  garageRenderTimer = setTimeout(() => {
    garageRenderTimer = null;
    try {
      // 1. Filter by Category ('race' vs 'street') AND must be published
      let categoryPool = gttProjects.filter(c => {
        const cat = (c.category || 'race').toLowerCase();
        const isPub = (c.is_published !== 0 && c.is_published !== false && c.isPublished !== false);
        return cat === currentProjectCategory && isPub;
      });

      // 2. Filter by car brand/type
      let filtered = (filterType === 'all')
        ? categoryPool
        : categoryPool.filter(c => c.type === filterType);

      // 3. Pagination & View Mode handling
      const expandWrap = document.getElementById('garageExpandWrap');
      const expandBtn = document.getElementById('btnGarageExpand');
      const expandText = document.getElementById('garageExpandText');
      const filterPills = document.getElementById('carsFilterPills');
      const sliderNav = document.getElementById('garageSliderNav');

      const featuredCount = categoryPool.filter(c => c.isFeatured || c.is_featured === 1 || c.is_featured === true).length || 4;
      const isSlider = (garageViewMode === 'slider');

      if (sliderNav) {
        sliderNav.style.display = (isSlider && filtered.length > 1) ? 'flex' : 'none';
      }

      let displayList = filtered;
      if (isSlider) {
        container.classList.remove('is-collapsed-4');
        const showPills = categoryPool.length > 6;
        if (filterPills) {
          filterPills.style.display = showPills ? 'flex' : 'none';
          filterPills.classList.toggle('is-revealed', showPills);
        }
        if (filterType !== 'all') {
          if (expandWrap) expandWrap.style.display = 'flex';
          if (expandBtn) expandBtn.classList.add('is-expanded');
          if (expandText) expandText.textContent = currentLang === 'ru' ? 'Сбросить фильтр ↑' : 'Reset filter ↑';
        } else {
          if (expandWrap) expandWrap.style.display = 'none';
        }
      } else if (filterType === 'all') {
        if (!isGarageExpanded && filtered.length > featuredCount && categoryPool.length > 6) {
          displayList = filtered.slice(0, featuredCount);
          container.classList.add('is-collapsed-4');
          if (filterPills) {
            filterPills.style.display = 'none';
            filterPills.classList.remove('is-revealed');
          }
          if (expandWrap) expandWrap.style.display = 'flex';
          if (expandBtn) expandBtn.classList.remove('is-expanded');
          if (expandText) expandText.textContent = formatGarageExpandText(filtered.length - featuredCount, false, currentLang);
        } else {
          container.classList.remove('is-collapsed-4');
          if (filterPills) {
            const shouldShowPills = isGarageExpanded && categoryPool.length > 6;
            filterPills.style.display = shouldShowPills ? 'flex' : 'none';
            filterPills.classList.toggle('is-revealed', shouldShowPills);
          }
          if (expandWrap) expandWrap.style.display = (categoryPool.length > featuredCount && categoryPool.length > 6) ? 'flex' : 'none';
          if (expandBtn) expandBtn.classList.add('is-expanded');
          if (expandText) expandText.textContent = formatGarageExpandText(0, true, currentLang);
        }
      } else {
        container.classList.remove('is-collapsed-4');
        if (filterPills) {
          filterPills.style.display = 'flex';
          filterPills.classList.add('is-revealed');
        }
        if (expandWrap) expandWrap.style.display = 'flex';
        if (expandBtn) expandBtn.classList.add('is-expanded');
        if (expandText) expandText.textContent = currentLang === 'ru' ? 'Сбросить фильтр и свернуть ↑' : 'Reset filter & collapse ↑';
      }

      container.innerHTML = displayList.map((car, idx) => {
        const name = (typeof car.name === 'object') ? (car.name[currentLang] || car.name.ru) : car.name;
        const isClass = car.isClassified || (car.img && (car.img.includes('classified') || car.img.endsWith('.svg')));
        const hasVideo = Boolean(car.videoSrc || car.video_src || car.youtubeId);
        const staggerMs = Math.min(idx, 7) * 45;

        return `
        <div class="car-card car-card-fade-in ${isClass ? 'is-classified' : ''}" data-id="${escapeHtml(car.id)}" onclick="openCarModal('${escapeJS(car.id)}')" style="cursor: pointer; animation-delay: ${staggerMs}ms;">
          <div class="car-card-media ${isClass ? 'classified-media' : ''}" style="position: relative;">
            <img class="car-card-img ${car.isPhoto ? 'photo-fit' : ''}"
                 src="${escapeHtml(withLocalAssetVersion(convertGoogleDriveUrl(car.img)))}"
                 alt="${escapeHtml(name)}"
                 ${idx < 4 ? 'fetchpriority="high"' : 'loading="lazy"'}
                 decoding="async"
                 data-configured-pos="${escapeHtml(car.objectPosition || '')}"
                 style="${car.objectPosition ? `object-position: ${escapeHtml(car.objectPosition)} !important;` : ''}"
                 onload="handleCarCardImgLoad(this, '${escapeJS(car.objectPosition || '')}')"
                 onerror="this.onerror=null; this.src='${escapeJS(withLocalAssetVersion(convertGoogleDriveUrl(car.fallbackImg || 'assets/cars/gtt_classified_car.svg')))}'; if(this.parentElement) this.parentElement.classList.add('is-img-loaded');">
          </div>
          <div class="car-card-info">
            <div class="car-card-head-line">
              <h3 class="car-model-title">${escapeHtml(name)}</h3>
              <span class="car-card-arrow" aria-hidden="true">↗</span>
            </div>
            <div class="car-specs-row">
              <div class="spec-cell">
                <span class="spec-lbl">${i18n[currentLang].spec_402}</span>
                <span class="spec-val">${car.quarterMile ? formatSpecVal(car.quarterMile, currentLang, 'quarterMile', true) : '—'}</span>
              </div>
              <div class="spec-cell">
                <span class="spec-lbl">${currentLang === 'ru' ? 'Скорость' : 'Speed'}</span>
                <span class="spec-val">${car.topSpeed ? formatSpecVal(car.topSpeed, currentLang, 'topSpeed', true) : '—'}</span>
              </div>
            </div>
            ${hasVideo ? `<button type="button" class="car-card-video-badge" onclick="event.stopPropagation(); openCarVideo('${escapeJS(car.id)}')">▶ ${currentLang === 'ru' ? 'Видео заезда' : 'Race Video'}</button>` : ''}
          </div>
        </div>
        `;
      }).join('');
      window.updateGarageSliderStatus(displayList.length);
      requestAnimationFrame(refreshAllCarCardFraming);
      observeCarSpecCounters();
      // Synchronously reveal any images already cached by browser
      container.querySelectorAll('.car-card-img').forEach(img => {
        if (img.complete && img.naturalWidth > 0) {
          window.handleCarCardImgLoad(img, img.dataset.configuredPos || '');
        }
      });
      // Watchdog fallback: ensure no image stays hidden if network hangs
      setTimeout(() => {
        container.querySelectorAll('.car-card-media:not(.is-img-loaded)').forEach(m => m.classList.add('is-img-loaded'));
      }, 2000);
    } catch (err) {
      console.error('Error in renderGarageGrid:', err);
    } finally {
      requestAnimationFrame(() => {
        container.classList.remove('filtering');
      });
      if (window.apply3DTiltCards) window.apply3DTiltCards();
    }
  }, 190);
}

// ==========================================================================
// INTERACTIVE MOTO STAGE (BMW / YAMAHA / DUCATI) & EXHAUST SOUND SYNTHESIZER
// ==========================================================================
const superbikeModels = {
  bmw: {
    title: 'BMW M1000RR M-Performance',
    desc: 'Личный боевой супербайк Гоши BMW M1000RR M-Performance. Полный цикл спортивной калибровки ECU, снятие заводских лимитов, титановые выхлопные трассы ручной сварки и сухой автоклавный карбон.',
    spec1: '212 л.с. при 14 500 об/мин • Сухой вес 168 кг',
    spec2: 'Титановый выпуск Akrapovic Full System с отстрелами огнем',
    spec3: 'M-Winglets карбоновые крылья с прижимной силой 16.3 кг',
    revPitch: 1.0
  },
  yamaha: {
    title: 'Yamaha YZF-R1M Carbon Edition',
    desc: 'Гоночная версия с полным карбоновым обвесом, крестообразным коленвалом Crossplane CP4 и активной подвеской Ohlins Electronic Racing Suspension.',
    spec1: '200 л.с. при 13 500 об/мин • Сухой вес 170 кг',
    spec2: 'Гоночный квикшифтер вверх/вниз без сцепления QSS',
    spec3: 'Двухканальная телеметрия Y-TRAC с GPS-логгером углов наклона',
    revPitch: 0.92
  },
  ducati: {
    title: 'Ducati Panigale V4 RDRC Spec',
    desc: 'Итальянский супербайк с двигателем Desmosedici Stradale V4 90°, сухим сцеплением STM EVO-SBK и аэродинамикой MotoGP.',
    spec1: '215 л.с. при 13 000 об/мин • Сухой вес 172 кг',
    spec2: 'Титановая система GTT Moto Exhaust с лаунч-отстрелами',
    spec3: 'Сухое сцепление STM EVO-SBK с открытой крышкой карбон',
    revPitch: 0.85
  }
};

window.switchSuperbikeModel = function(modelKey) {
  const model = superbikeModels[modelKey];
  if (!model) return;

  document.querySelectorAll('.moto-stage-tab').forEach(t => t.classList.remove('active'));
  const activeTab = event?.currentTarget || document.querySelector(`.moto-stage-tab[onclick*="${modelKey}"]`);
  if (activeTab) activeTab.classList.add('active');

  const titleEl = document.getElementById('motoHeroTitle');
  const descEl = document.getElementById('motoHeroDesc');
  const s1 = document.getElementById('motoSpec1');
  const s2 = document.getElementById('motoSpec2');
  const s3 = document.getElementById('motoSpec3');

  if (titleEl) titleEl.textContent = model.title;
  if (descEl) descEl.textContent = model.desc;
  if (s1) s1.textContent = model.spec1;
  if (s2) s2.textContent = model.spec2;
  if (s3) s3.textContent = model.spec3;
};

// Interactive Founder Photo Switcher
const founderPhotos = [
  {
    src: 'assets/photos/gosha_strip_selfie.jpg',
    caption: {
      ru: 'Гоша на дрэг-стрипе RDRC',
      en: 'Gosha on the RDRC Drag Strip'
    }
  },
  {
    src: 'assets/photos/gosha_zadorkin_new.jpg',
    caption: {
      ru: 'Гоша Перцхелия — Основатель GTT',
      en: 'Gosha Pertskheliya — GTT Founder'
    }
  },
  {
    src: 'assets/photos/gosha_on_track.jpg',
    caption: {
      ru: 'Контроль боевого выезда на клей',
      en: 'Track VHT Glue Launch Prep'
    }
  }
];

// Preload all founder photos immediately into browser cache
founderPhotos.forEach(item => {
  const p = new Image();
  p.src = item.src;
});

let currentFounderIndex = 0;
let isFounderAnimating = false;

window.switchFounderPhoto = function(step, explicitDir) {
  if (isFounderAnimating) return;
  const direction = explicitDir !== undefined ? explicitDir : (step > 0 ? 1 : -1);
  currentFounderIndex = (currentFounderIndex + step + founderPhotos.length) % founderPhotos.length;
  updateFounderPhoto(direction);
};

window.setFounderPhoto = function(idx) {
  if (isFounderAnimating || idx === currentFounderIndex) return;
  const direction = idx > currentFounderIndex ? 1 : -1;
  currentFounderIndex = idx;
  updateFounderPhoto(direction);
};

function updateFounderPhoto(direction = 1) {
  const img = document.getElementById('founderImg');
  const caption = document.getElementById('founderImgCaption');
  const dots = document.querySelectorAll('.gallery-dot');
  
  if (!img) return;

  const cur = founderPhotos[currentFounderIndex];
  if (!cur) return;

  const capText = (typeof cur.caption === 'object')
    ? (cur.caption[currentLang] || cur.caption.ru)
    : cur.caption;

  if (caption) {
    caption.style.opacity = '0';
    setTimeout(() => {
      caption.textContent = capText;
      caption.style.opacity = '1';
    }, 120);
  }

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentFounderIndex);
  });

  const curSrc = cur.src;
  const currentImgSrc = img.getAttribute('src');
  if (currentImgSrc && currentImgSrc.endsWith(curSrc)) {
    return;
  }

  isFounderAnimating = true;
  const exitX = direction > 0 ? -40 : 40;
  const enterX = direction > 0 ? 40 : -40;

  // Phase 1: Slide & fade out in the movement direction
  img.style.transition = 'transform 0.16s ease-in, opacity 0.16s ease-in, filter 0.16s ease-in';
  img.style.transform = `translateX(${exitX}px) scale(0.98)`;
  img.style.opacity = '0.2';
  img.style.filter = 'blur(3px)';

  setTimeout(() => {
    // Phase 2: Instant swap to new photo off-center
    img.src = curSrc;
    img.style.transition = 'none';
    img.style.transform = `translateX(${enterX}px) scale(0.98)`;

    // Phase 3: Smooth glide in to center
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        img.style.transition = 'transform 0.38s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.38s ease-out, filter 0.38s ease-out';
        img.style.transform = 'translateX(0) scale(1)';
        img.style.opacity = '1';
        img.style.filter = 'none';

        setTimeout(() => {
          isFounderAnimating = false;
        }, 400);
      });
    });
  }, 160);
}

// Navigation Scroll Effect & Active Section Scroll Spy
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = Array.from(navLinks).map(link => {
    const hash = link.getAttribute('href');
    if (hash && hash.startsWith('#') && hash.length > 1) {
      return document.querySelector(hash);
    }
    return null;
  });

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + 120;
    let currentIdx = -1;

    for (let i = sections.length - 1; i >= 0; i--) {
      const sec = sections[i];
      if (sec && sec.offsetTop <= scrollPos) {
        currentIdx = i;
        break;
      }
    }

    navLinks.forEach((link, idx) => {
      if (idx === currentIdx) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
  }, { passive: true });

  // Smooth scroll with precise navbar offset on click (desktop & mobile drawer)
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  allNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const hash = link.getAttribute('href');
      if (hash && hash.startsWith('#') && hash.length > 1) {
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          if (typeof toggleMobileNav === 'function') {
            toggleMobileNav(false);
          }
          setTimeout(() => {
            const navHeight = navbar.getBoundingClientRect().height;
            const targetTop = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({
              top: Math.max(0, targetTop),
              behavior: 'smooth'
            });
          }, 40);
          navLinks.forEach(l => l.classList.remove('active'));
          if (link.classList.contains('nav-link')) link.classList.add('active');
        }
      }
    });
  });

  updateActiveNavLink();
}

// Filter Navigation
function initFilters() {
  const pills = document.querySelectorAll('#carsFilterPills .filter-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.getAttribute('data-filter');
      renderGarageGrid(filter);
    });
  });
}

// Car Specification Modal
function initModal() {
  const modal = document.getElementById('carModal');
  const closeBtn = document.getElementById('modalClose');

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.classList.remove('modal-open');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
      }
    });
  }
}

window.openCarModal = function(carId) {
  const car = gttProjects.find(c => c.id === carId);
  if (!car) return;
  window.__currentOpenCarId = carId;

  const modalBody = document.getElementById('modalBody');
  const modal = document.getElementById('carModal');

  const name = (typeof car.name === 'object') ? (car.name[currentLang] || car.name.ru) : car.name;
  const desc = (typeof car.desc === 'object') ? (car.desc[currentLang] || car.desc.ru) : car.desc;
  const objPos = car.objectPosition || car.object_position || 'center center';

  const specRows = Object.entries(car.specs || {});
  modalBody.innerHTML = `
    <!-- Top Header -->
    <div class="carmodal-header">
      <h2 class="carmodal-title">${escapeHtml(name)}</h2>
    </div>

    <!-- Hero Media Stage (Widescreen + Atmosphere Glow) -->
    <div class="carmodal-hero-stage">
      <div class="carmodal-glow"></div>
      <button type="button" class="carmodal-photo-button" onclick="const photo = this.querySelector('img'); openGalleryLightbox(photo.currentSrc || photo.src, photo.alt, true);" aria-label="${currentLang === 'ru' ? 'Открыть фото на весь экран' : 'View full-size photo'}">
        <img src="${escapeHtml(withLocalAssetVersion(convertGoogleDriveUrl(car.img)))}" alt="${escapeHtml(name)}" class="carmodal-hero-img" style="object-position: ${escapeHtml(objPos)};" onerror="this.onerror=null; this.src='${escapeJS(withLocalAssetVersion(convertGoogleDriveUrl(car.fallbackImg || 'assets/cars/gtt_classified_car.svg')))}';">
        <span class="carmodal-photo-label">${currentLang === 'ru' ? 'На весь экран' : 'Full screen'}</span>
      </button>
    </div>

    ${(car.videoSrc || car.video_src || car.youtubeId) ? `
    <div class="carmodal-top-video-wrap">
      <button type="button" class="carmodal-top-video-btn" onclick="openCarVideo('${escapeJS(car.id)}')">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        ${currentLang === 'ru' ? 'Смотреть видео заезда' : 'Watch Race Video'}
      </button>
    </div>` : ''}

    ${car.hp || car.quarterMile || car.topSpeed ? `
    <!-- Big 3 Telemetry Metrics Grid -->
    <div class="carmodal-metrics-grid">
      <div class="carmodal-metric-card">
        <div class="carmodal-metric-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        </div>
        <div class="carmodal-metric-val">${formatSpecVal(car.hp, currentLang, 'hp', true)}</div>
        <div class="carmodal-metric-lbl">${i18n[currentLang].spec_power}</div>
      </div>
      <div class="carmodal-metric-card">
        <div class="carmodal-metric-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="9" y1="2" x2="15" y2="2"/></svg>
        </div>
        <div class="carmodal-metric-val">${formatSpecVal(car.quarterMile, currentLang, 'quarterMile', true)}</div>
        <div class="carmodal-metric-lbl">${i18n[currentLang].spec_402}</div>
      </div>
      <div class="carmodal-metric-card">
        <div class="carmodal-metric-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-4.2 4.2"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/></svg>
        </div>
        <div class="carmodal-metric-val">${formatSpecVal(car.topSpeed, currentLang, 'topSpeed', true)}</div>
        <div class="carmodal-metric-lbl">${i18n[currentLang].spec_speed}</div>
      </div>
    </div>

    ` : ''}
    <!-- Description & Engineering Story -->
    <div class="carmodal-desc-box">
      <div class="carmodal-desc-lbl">${currentLang === 'ru' ? 'Инженерная концепция' : 'Engineering Concept'}</div>
      <p class="carmodal-desc-text">${escapeHtml(desc)}</p>
    </div>

    ${specRows.length ? `
    <!-- Technical Specification Passport -->
    <div class="carmodal-specs-section">
      <div class="carmodal-specs-header">
        <span class="carmodal-specs-title">${currentLang === 'ru' ? 'Конфигурация и компоненты' : 'Configuration & Components'}</span>
      </div>
      <div class="carmodal-specs-grid">
        ${specRows.map(([key, val]) => `
          <div class="carmodal-spec-row">
            <span class="carmodal-spec-key">${escapeHtml(key)}</span>
            <span class="carmodal-spec-val">${escapeHtml(val)}</span>
          </div>
        `).join('')}
      </div>
    </div>

    ` : ''}
    <!-- Modal Actions Footer -->
    <div class="carmodal-footer-actions">
      ${(car.videoSrc || car.video_src || car.youtubeId) ? `
        <button class="carmodal-btn-video" onclick="openCarVideo('${escapeJS(car.id)}')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          ${currentLang === 'ru' ? 'Смотреть видео заезда' : 'Watch Race Video'}
        </button>
      ` : ''}
    </div>
  `;

  modal.classList.add('active');
  document.body.classList.add('modal-open');
};

// Dedicated Car Video Launcher
window.openCarVideo = async function(carId) {
  const car = gttProjects.find(c => c.id === carId);
  if (!car) return;
  const name = (typeof car.name === 'object') ? (car.name[currentLang] || car.name.ru) : car.name;
  const vidTitle = currentLang === 'en' ? name : (car.videoTitle || car.video_title || name);
  
  if (car.youtubeId) {
    window.openYouTubePlayer(car.youtubeId, car.videoStart, car.videoEnd, vidTitle);
  } else if (car.videoSrc || car.video_src) {
    let finalSrc = car.videoSrc || car.video_src;
    if (typeof GTTMediaDB !== 'undefined') {
      finalSrc = await GTTMediaDB.resolveMediaUrl(finalSrc);
    }
    window.openVideoPlayer(finalSrc, vidTitle);
  }
};

// YouTube Video Player Modal with exact clip timestamps (start & end)
window.openYouTubePlayer = function(youtubeId, startSec, endSec, title) {
  const modal = document.getElementById('videoModal');
  const container = document.getElementById('videoContainer');
  if (!modal || !container) return;

  const startParam = startSec ? `&start=${startSec}` : '';
  const endParam = endSec ? `&end=${endSec}` : '';
  const embedUrl = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1${startParam}${endParam}`;

  container.innerHTML = `
    <div style="position: relative; width: 100%; height: 100%; min-height: 240px; display: flex; flex-direction: column;">
      ${title ? `<div class="video-overlay-title">${title}</div>` : ''}
      <iframe 
        src="${embedUrl}" 
        style="width: 100%; height: 100%; min-height: 240px; border: 0; border-radius: 12px; background: #000;" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        allowfullscreen>
      </iframe>
    </div>
  `;
  modal.classList.add('active');
};

// Video Player Modal - Handles any video source dynamically with fullscreen support & IndexedDB resolution
window.openVideoPlayer = async function(videoSrc, title) {
  const modal = document.getElementById('videoModal');
  const container = document.getElementById('videoContainer');
  if (!modal || !container) return;

  let resolvedSrc = videoSrc;
  if (typeof GTTMediaDB !== 'undefined') {
    resolvedSrc = await GTTMediaDB.resolveMediaUrl(videoSrc);
  }
  const isEn = currentLang === 'en';
  const fsLabel = isEn ? 'Fullscreen' : 'Во весь экран';

  container.innerHTML = `
    <div style="position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #000; min-height: 200px;">
      ${title ? `<div class="video-overlay-title">${title}</div>` : ''}
      
      <!-- Fullscreen Toggle Button -->
      <button class="video-fullscreen-btn" onclick="togglePlayerFullscreen()" title="${fsLabel}" aria-label="${fsLabel}">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
        </svg>
      </button>

      <div id="videoSpinner" style="position: absolute; z-index: 1; color: var(--gtt-orange); font-family: var(--font-mono); font-size: 11px; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; padding: 12px; pointer-events: none;">
        <span style="display: inline-block; width: 24px; height: 24px; border: 2.5px solid rgba(255,100,37,0.3); border-top-color: var(--gtt-orange); border-radius: 50%; animation: spin 0.8s linear infinite;"></span>
        <span>${isEn ? 'Loading race footage...' : 'Загрузка боевого заезда...'}</span>
      </div>

      <div id="videoErrorFallback" style="display: none; position: absolute; inset: 0; z-index: 5; background: #0a0d14; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 24px;">
        <div style="font-family: var(--font-display); font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 6px;">${isEn ? 'Race footage unavailable on remote host' : 'Видео заезда недоступно на удаленном сервере'}</div>
        <p style="font-size: 12px; color: var(--text-muted); max-width: 380px; line-height: 1.5; margin-bottom: 16px;">
          ${isEn ? 'Media file not found on remote host. Play official atelier launch:' : 'Файл не найден на сервере GitHub. Включите официальное видео ателье:'}
        </p>
        <button class="btn-primary" style="padding: 9px 20px; font-size: 12px; cursor: pointer;" onclick="window.openVideoShowreel()">${isEn ? 'Watch R8 V10 TT Launch' : 'Смотреть боевой лаунч R8 V10 TT'}</button>
      </div>

      <video id="activeModalVideo" src="${resolvedSrc}" controls playsinline webkit-playsinline preload="auto" style="position: relative; z-index: 2; width: 100%; height: 100%; object-fit: contain; background: #000;">
        ${isEn ? 'Your browser does not support video.' : 'Ваш браузер не поддерживает видео.'}
      </video>
    </div>
  `;
  modal.classList.add('active');
  document.body.classList.add('modal-open');

  const videoEl = document.getElementById('activeModalVideo');
  if (videoEl) {
    const hideSpinner = () => {
      const sp = document.getElementById('videoSpinner');
      if (sp) sp.style.display = 'none';
    };
    videoEl.addEventListener('loadeddata', hideSpinner, { once: true });
    videoEl.addEventListener('canplay', hideSpinner, { once: true });
    videoEl.addEventListener('playing', hideSpinner, { once: true });
    videoEl.addEventListener('error', () => {
      hideSpinner();
      const errorBox = document.getElementById('videoErrorFallback');
      if (errorBox) errorBox.style.display = 'flex';
      videoEl.style.display = 'none';
    }, { once: true });
    
    // Attempt smooth play, fallback to user touch on mobile policies
    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        hideSpinner();
      });
    }
  }
};

// Fullscreen API helper for mobile and desktop
window.togglePlayerFullscreen = function() {
  const video = document.getElementById('activeModalVideo');
  if (!video) return;

  if (video.requestFullscreen) {
    video.requestFullscreen().catch(() => {});
  } else if (video.webkitRequestFullscreen) {
    video.webkitRequestFullscreen();
  } else if (video.webkitEnterFullscreen) {
    // Native iOS Safari video player fullscreen
    video.webkitEnterFullscreen();
  } else if (video.msRequestFullscreen) {
    video.msRequestFullscreen();
  }
};

// Video Showreel Modal - Plays user's real R8 video or stream
window.openVideoShowreel = function() {
  window.openVideoPlayer('assets/videos/r8_launch_action.mp4', 'Audi R8 V10 Twin Turbo — боевой лаунч RDRC');
};

window.closeVideoShowreel = function() {
  const modal = document.getElementById('videoModal');
  const container = document.getElementById('videoContainer');
  if (container) container.innerHTML = '';
  if (modal) modal.classList.remove('active');
  document.body.classList.remove('modal-open');
};

// Legal Document Reader (152-ФЗ и Публичная оферта)
window.openLegalDoc = function(type) {
  const modal = document.getElementById('legalModal');
  const title = document.getElementById('legalModalTitle');
  const content = document.getElementById('legalModalContent');
  if (!modal || !title || !content) return;

  const isEn = typeof currentLang !== 'undefined' && currentLang === 'en';

  if (type === 'privacy') {
    title.textContent = isEn
      ? 'Privacy Policy & Personal Data Processing (152-FZ)'
      : 'Политика обработки персональных данных (152-ФЗ)';
    content.innerHTML = isEn ? `
      <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 14px;"><em>Reference English translation. The legally binding version is the Russian edition governed by the laws of the Russian Federation.</em></p>
      <h4>1. Data Operator &amp; General Provisions</h4>
      <p>Personal data is processed by <strong>LLC «GOSHATURBOTECH»</strong> (OGRN 1185053020162, INN 5024187371, 168 Mozhayskoye Hwy, Novoivanovskoye, Moscow Region, Russia) in accordance with Federal Law No. 152-FZ "On Personal Data".</p>
      <h4>2. Purposes of Data Collection</h4>
      <p>Personal data (name, phone number, Telegram handle) is processed solely for consultations on tuning projects, dyno bookings, and technical specification approvals.</p>
      <h4>3. Storage, Security &amp; Consent Withdrawal</h4>
      <p>Data is stored on protected servers within the Russian Federation (242-FZ) and is not shared with third parties except as required by law. Consent may be withdrawn at any time by emailing <a href="mailto:info@goshaturbotech.com" style="color: var(--gtt-orange);">info@goshaturbotech.com</a>.</p>
      <h4>4. Cookies &amp; Embedded Services</h4>
      <p>The website uses technical cookies to store language preferences (RU/EN) and optimize mobile display, as well as the embedded Yandex Maps widget (LLC «YANDEX», Russian Federation) to display atelier directions.</p>
    ` : `
      <h4>1. Оператор персональных данных и общие положения</h4>
      <p>Оператором персональных данных является <strong>ООО «ГОШАТУРБОТЕХ»</strong> (ОГРН 1185053020162, ИНН 5024187371, адрес: Московская обл., г.о. Одинцовский, р.п. Новоивановское, ш. Можайское, д. 168). Настоящая Политика составлена в соответствии с требованиями Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных».</p>
      
      <h4>2. Цели сбора данных</h4>
      <p>Обработка персональных данных (имя, номер телефона, аккаунт в мессенджере Telegram) осуществляется исключительно в целях оперативной консультации по тюнинг-проектам, записи на замер мощности на диностенде и согласования технического задания.</p>
      
      <h4>3. Безопасность, хранение и отзыв согласия</h4>
      <p>Персональные данные пользователей не передаются третьим лицам, за исключением случаев, предусмотренных действующим законодательством РФ. Данные хранятся на защищенных серверах на территории Российской Федерации (в соответствии с 242-ФЗ). Отозвать согласие или направить запрос по ПДн можно на электронную почту: <a href="mailto:info@goshaturbotech.com" style="color: var(--gtt-orange);">info@goshaturbotech.com</a>.</p>

      <h4>4. Использование файлов Cookie и встроенных сервисов</h4>
      <p>Сайт использует технические файлы cookie для сохранения языковых настроек (RU/EN) и оптимизации отображения на мобильных устройствах. В разделе контактов используется встроенный виджет Яндекс.Карт (ООО «ЯНДЕКС», РФ) для построения маршрута.</p>
    `;
  } else if (type === 'offer') {
    title.textContent = isEn
      ? 'Notice & Public Offer Disclaimer (Art. 437 Civil Code RF)'
      : 'Уведомление и публичная оферта (ст. 437 ГК РФ)';
    content.innerHTML = isEn ? `
      <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 14px;"><em>Reference English translation. The legally binding version is the Russian edition.</em></p>
      <h4>1. Informational Status</h4>
      <p>All materials, technical specifications, acceleration times, horsepower figures, and build descriptions published on the GoshaTurboTech website are for informational and demonstration purposes only.</p>
      <h4>2. No Public Offer</h4>
      <p>Published specifications, indicative figures, and modification lists do not constitute a public offer under Article 437(2) of the Civil Code of the Russian Federation.</p>
      <h4>3. Individual Calculation</h4>
      <p>Every motorsport engineering project, Twin Turbo kit build, and ECU calibration is calculated individually under an official contract and atelier technical regulations.</p>
    ` : `
      <h4>1. Информационный статус</h4>
      <p>Все материалы, технические спецификации, показатели разгона, мощности (л.с.) и описания проектов, размещенные на официальном сайте GoshaTurboTech, носят исключительно ознакомительный и демонстрационный характер инженерных достижений.</p>
      
      <h4>2. Отказ от публичной оферты</h4>
      <p>Никакие опубликованные данные, ориентировочные характеристики или перечни доработок ни при каких условиях не являются публичной офертой, определяемой положениями пункта 2 Статьи 437 Гражданского кодекса Российской Федерации.</p>
      
      <h4>3. Индивидуальный расчет</h4>
      <p>Каждый проект спортивного инжиниринга, постройки Twin Turbo китов и калибровки блоков управления рассчитывается в индивидуальном порядке на основе официального договора и технического регламента ателье.</p>
    `;
  } else if (type === 'requisites') {
    title.textContent = isEn ? 'Company Details & Requisites' : 'Реквизиты организации';
    content.innerHTML = `
      <h4>${isEn ? 'LLC «GOSHATURBOTECH»' : 'Общество с ограниченной ответственностью «ГОШАТУРБОТЕХ»'}</h4>
      <table style="width: 100%; border-collapse: collapse; margin-top: 14px; font-size: 13.5px; line-height: 1.8;">
        <tbody>
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
            <td style="color: var(--text-muted); padding: 8px 0; width: 38%;">${isEn ? 'OGRN:' : 'ОГРН:'}</td>
            <td style="color: #fff; font-family: var(--font-mono); font-weight: 600;">1185053020162 (${isEn ? 'reg. 10.08.2018' : 'от 10.08.2018'})</td>
          </tr>
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
            <td style="color: var(--text-muted); padding: 8px 0;">${isEn ? 'INN / KPP:' : 'ИНН / КПП:'}</td>
            <td style="color: #fff; font-family: var(--font-mono); font-weight: 600;">5024187371 / 503201001</td>
          </tr>
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
            <td style="color: var(--text-muted); padding: 8px 0;">${isEn ? 'Legal Address:' : 'Юридический адрес:'}</td>
            <td style="color: #fff;">${isEn ? '168 Mozhayskoye Hwy, Novoivanovskoye, Odintsovo District, Moscow Region, Russia' : 'Московская обл., г.о. Одинцовский, р.п. Новоивановское, ш. Можайское, д. 168'}</td>
          </tr>
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
            <td style="color: var(--text-muted); padding: 8px 0;">${isEn ? 'Bank:' : 'Банк:'}</td>
            <td style="color: #fff;">${isEn ? 'PJSC Sberbank' : 'ПАО «СБЕРБАНК»'}</td>
          </tr>
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
            <td style="color: var(--text-muted); padding: 8px 0;">${isEn ? 'Account:' : 'Расчетный счет:'}</td>
            <td style="color: #fff; font-family: var(--font-mono); font-weight: 600;">40702810340000039770</td>
          </tr>
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
            <td style="color: var(--text-muted); padding: 8px 0;">${isEn ? 'BIK:' : 'БИК:'}</td>
            <td style="color: #fff; font-family: var(--font-mono); font-weight: 600;">044525225</td>
          </tr>
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
            <td style="color: var(--text-muted); padding: 8px 0;">${isEn ? 'Corr. Account:' : 'Корр. счет:'}</td>
            <td style="color: #fff; font-family: var(--font-mono); font-weight: 600;">30101810400000000225</td>
          </tr>
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
            <td style="color: var(--text-muted); padding: 8px 0;">${isEn ? 'General Director:' : 'Генеральный директор:'}</td>
            <td style="color: #fff;">${isEn ? 'Givi Z. Pertskheliya' : 'Перцхелия Гиви Зурабович (Действует на основании Устава)'}</td>
          </tr>
          <tr>
            <td style="color: var(--text-muted); padding: 8px 0;">Email:</td>
            <td style="color: var(--gtt-orange); font-family: var(--font-mono);"><a href="mailto:info@goshaturbotech.com" style="color: inherit; text-decoration: none;">info@goshaturbotech.com</a></td>
          </tr>
        </tbody>
      </table>
    `;
  }

  modal.classList.add('active');
  document.body.classList.add('modal-open');
};

window.closeLegalModal = function() {
  const modal = document.getElementById('legalModal');
  if (modal) modal.classList.remove('active');
  document.body.classList.remove('modal-open');
};

// 3-Mode Gallery Layout Switcher
window.switchGalleryMode = function(mode) {
  // Update buttons
  document.querySelectorAll('.gallery-mode-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`btnMode${mode.charAt(0).toUpperCase() + mode.slice(1)}`);
  if (activeBtn) activeBtn.classList.add('active');

  // Update views
  document.querySelectorAll('.gallery-view-mode').forEach(view => view.classList.remove('active'));
  const activeView = document.getElementById(`galleryMode${mode.charAt(0).toUpperCase() + mode.slice(1)}`);
  if (activeView) activeView.classList.add('active');
};

// Horizontal Track Slider Arrow Controller
window.scrollTrackSlider = function(direction) {
  const container = document.getElementById('trackSliderScroll');
  if (!container) return;
  const scrollAmount = 440 * direction;
  container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
};

// Fullscreen Photo Lightbox Engine
let currentLightboxIndex = 0;
function getActiveGalleryList() {
  const cards = Array.from(document.querySelectorAll('#marqueeTrackMain .marquee-card:not(.is-clone)'));
  return cards.map(c => {
    const img = c.querySelector('img');
    const src = img ? (img.getAttribute('src') || '') : '';
    const caption = c.getAttribute('data-raw-title') || c.querySelector('.marquee-card-title')?.textContent || '';
    return { src, caption };
  });
}

window.openGalleryLightbox = function(src, rawCaption, singlePhoto = false) {
  const modal = document.getElementById('galleryLightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!modal || !img) return;

  modal.classList.toggle('single-photo', singlePhoto);
  const list = singlePhoto ? [] : getActiveGalleryList();
  const norm = s => (s || '').replace(/^(\.?\/|https?:\/\/[^\/]+\/)/, '').trim();
  const idx = list.findIndex(item => norm(item.src) === norm(src));
  if (idx !== -1) {
    currentLightboxIndex = idx;
  }

  const bilingual = getGalleryBilingual(rawCaption || '', '');
  const displayCaption = bilingual.title || rawCaption || 'GoshaTurboTech Motorsport';

  img.src = src;
  img.alt = displayCaption;
  if (cap) cap.textContent = displayCaption;
  modal.classList.add('active');
  document.body.classList.add('modal-open');
};

document.addEventListener('click', (event) => {
  const photo = event.target.closest('.record-photo-img');
  if (!photo || photo.getAttribute('src')?.endsWith('.svg')) return;
  window.openGalleryLightbox(photo.currentSrc || photo.src, photo.alt || '', true);
});

window.navigateLightbox = function(direction) {
  if (document.getElementById('galleryLightbox')?.classList.contains('single-photo')) return;
  const list = getActiveGalleryList();
  if (!list.length) return;
  currentLightboxIndex = (currentLightboxIndex + direction + list.length) % list.length;
  const current = list[currentLightboxIndex];
  if (current) {
    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCaption');
    const bilingual = getGalleryBilingual(current.caption || '', '');
    const displayCaption = bilingual.title || current.caption || 'GoshaTurboTech Motorsport';
    if (img && current.src) {
      img.src = current.src;
      img.alt = displayCaption;
    }
    if (cap) cap.textContent = displayCaption;
  }
};

window.closeGalleryLightbox = function() {
  const modal = document.getElementById('galleryLightbox');
  if (modal) modal.classList.remove('active');
  if (!document.querySelector('.modal-overlay.active, .video-modal-overlay.active')) {
    document.body.classList.remove('modal-open');
  }
};

// Global Lightbox Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('galleryLightbox');
  if (!modal || !modal.classList.contains('active')) return;
  if (e.key === 'Escape') {
    closeGalleryLightbox();
  } else if (e.key === 'ArrowLeft') {
    navigateLightbox(-1);
  } else if (e.key === 'ArrowRight') {
    navigateLightbox(1);
  }
});

// Mobile Drawer Navigation Controller (with iOS Safari background scroll lock)
let _drawerSavedScrollY = 0;
window.toggleMobileNav = function(forceState) {
  const drawer = document.getElementById('mobileDrawer');
  const burger = document.getElementById('mobileBurgerBtn');
  if (!drawer) return;

  const isCurrentlyOpen = drawer.classList.contains('active');
  const shouldOpen = (forceState !== undefined) ? forceState : !isCurrentlyOpen;
  if (shouldOpen === isCurrentlyOpen) return;

  drawer.classList.toggle('active', shouldOpen);
  if (burger) burger.classList.toggle('active', shouldOpen);

  if (shouldOpen) {
    _drawerSavedScrollY = window.scrollY || window.pageYOffset || 0;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${_drawerSavedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
  } else {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    if (_drawerSavedScrollY > 0) {
      window.scrollTo(0, _drawerSavedScrollY);
    }
  }
};

/* ==========================================================================
   FLAGSHIP SPECIAL EFFECTS SUITE (1, 2, 4, 5)
   ========================================================================== */
function initSpecialEffects() {
  initAmbientCursorGlow();
  initRevealOnScroll();
  initTelemetryCounters();
  window.apply3DTiltCards();
}

// 4. Ambient Neon Spotlight Follower
function initAmbientCursorGlow() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let glow = document.querySelector('.ambient-glow-cursor');
  if (!glow) {
    glow = document.createElement('div');
    glow.className = 'ambient-glow-cursor';
    document.body.appendChild(glow);
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    glow.style.opacity = '1';
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });

  // Smooth inertial lerp follow
  function renderGlow() {
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;
    glow.style.left = `${currentX}px`;
    glow.style.top = `${currentY}px`;
    requestAnimationFrame(renderGlow);
  }
  requestAnimationFrame(renderGlow);
}

// 1. 3D Tilt Effect on Cards with Dynamic Specular Glare
window.apply3DTiltCards = function() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = document.querySelectorAll('.team-card, .moto-card, .record-item');

  targets.forEach(card => {
    if (card.dataset.tiltApplied) return;
    card.dataset.tiltApplied = 'true';

    // Inject glare overlay if not present
    let glare = card.querySelector('.tilt-glare');
    if (!glare) {
      glare = document.createElement('div');
      glare.className = 'tilt-glare';
      card.appendChild(glare);
    }

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Subtle, crisp 3.5deg motorsport tilt with 4px precision lift
      const rotateX = ((y - centerY) / centerY) * -3.5;
      const rotateY = ((x - centerX) / centerX) * 3.5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;

      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.12) 0%, rgba(234,91,12,0.06) 35%, transparent 70%)`;
      glare.style.opacity = '1';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      glare.style.opacity = '0';
      card.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.45s ease';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'border-color 0.25s ease, box-shadow 0.25s ease';
    });
  });
};

// 2. High-Tech Telemetry Counter (MoTeC digital gauge effect)
function initTelemetryCounters() {
  const statNumbers = document.querySelectorAll('.founder-stat-item .num');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateNumericValue(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  statNumbers.forEach(el => observer.observe(el));
}

function animateNumericValue(element) {
  const rawText = element.textContent.trim();
  const match = rawText.match(/^([\d\.,]+)(.*)$/);
  if (!match) return;

  const targetNum = parseFloat(match[1].replace(',', '.'));
  const suffix = match[2] || '';
  const isDecimal = match[1].includes('.');
  const duration = 1400; // ms
  const startTime = performance.now();

  function updateCount(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Smooth ease-out quad
    const ease = 1 - (1 - progress) * (1 - progress);
    const current = (targetNum * ease);

    element.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;

    if (progress < 1) {
      requestAnimationFrame(updateCount);
    } else {
      element.textContent = rawText;
    }
  }

  requestAnimationFrame(updateCount);
}

// 5. Cinematic Reveal on Scroll (Fluid Staggered Physics for Cards & Images)
let gttScrollObserver = null;

function refreshRevealObserver() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal-init').forEach(el => el.classList.add('revealed'));
    return;
  }

  if (!gttScrollObserver) {
    gttScrollObserver = new IntersectionObserver((entries) => {
      const intersecting = entries.filter(e => e.isIntersecting);
      if (!intersecting.length) return;

      intersecting.forEach((entry, idx) => {
        const el = entry.target;
        let delay = el.dataset.revealDelay;
        if (delay === undefined || delay === null || delay === '') {
          delay = ((idx % 4) * 0.08).toFixed(2);
        }

        el.style.transitionDelay = `${delay}s`;
        el.classList.add('revealed');
        gttScrollObserver.unobserve(el);

        const durationMs = (parseFloat(delay) + 0.85) * 1000;
        setTimeout(() => {
          if (el.classList.contains('revealed')) {
            el.style.transitionDelay = '';
            el.style.willChange = 'auto';
          }
        }, durationMs);
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });
  }

  const selector = [
    '.section-header',
    '#garageGrid .car-card',
    '.founder-visual',
    '.founder-content',
    '.founder-achievements',
    '.achieve-pill',
    '.records-carousel-stage',
    '.records-showcase-stage',
    '.record-item',
    '#teamGrid .team-card',
    '#motoGrid .moto-card',
    '.moto-showcase-card',
    '#partnersGrid .partner-card',
    '.contact-container'
  ].join(', ');

  const elements = document.querySelectorAll(selector);
  elements.forEach((el, index) => {
    if (!el.classList.contains('revealed')) {
      el.classList.add('reveal-init');
      if (!el.dataset.revealDelay) {
        el.dataset.revealDelay = ((index % 3) * 0.08).toFixed(2);
      }
      gttScrollObserver.observe(el);
    }
  });
}

function initRevealOnScroll() {
  refreshRevealObserver();
}

// 6. Interactive Gallery Filmstrip Slider (Pure Continuous Flow Marquee + Infinite Bounded Ticker)
let galleryRafId = null;
let galleryOffset = 0;
let galleryIsPaused = false;
let galleryIsDragging = false;
let galleryStartX = 0;
let galleryDragStartOffset = 0;
let galleryHalfWidth = 0;
let galleryHasMoved = false;
let galleryResumeTimer = null;
const GALLERY_TICKER_SPEED = 0.85;

function wrapGalleryOffset() {
  if (galleryHalfWidth <= 0) return;
  while (galleryOffset <= -galleryHalfWidth) {
    galleryOffset += galleryHalfWidth;
  }
  while (galleryOffset > 0) {
    galleryOffset -= galleryHalfWidth;
  }
}

let galleryCoastRafId = null;

function initGalleryMarqueeInteractions() {
  const wrapper = document.querySelector('.marquee-stream-wrapper');
  const track = document.getElementById('marqueeTrackMain');
  if (!wrapper || !track) return;

  wrapper.scrollLeft = 0;

  // Clean old clones if re-initializing
  track.querySelectorAll('.marquee-card.is-clone').forEach(el => el.remove());

  const originalCards = Array.from(track.querySelectorAll('.marquee-card:not(.is-clone)'));
  const totalCards = originalCards.length;
  if (!totalCards) return;

  originalCards.forEach(card => {
    const clone = card.cloneNode(true);
    clone.classList.add('is-clone');
    track.appendChild(clone);
  });

  function updateHalfWidth() {
    galleryHalfWidth = track.scrollWidth / 2;
  }
  updateHalfWidth();

  galleryOffset = 0;
  track.style.transform = 'translate3d(0, 0, 0)';

  if (galleryRafId) {
    cancelAnimationFrame(galleryRafId);
    galleryRafId = null;
  }
  if (galleryCoastRafId) {
    cancelAnimationFrame(galleryCoastRafId);
    galleryCoastRafId = null;
  }

  function tick() {
    if (!galleryIsPaused && !galleryIsDragging && galleryHalfWidth > 0) {
      galleryOffset -= GALLERY_TICKER_SPEED;
      wrapGalleryOffset();
      track.style.transform = `translate3d(${galleryOffset}px, 0, 0)`;
    }
    galleryRafId = requestAnimationFrame(tick);
  }
  galleryRafId = requestAnimationFrame(tick);

  track.querySelectorAll('img').forEach(img => {
    if (!img.complete) {
      img.addEventListener('load', updateHalfWidth, { once: true });
    }
  });

  // Prevent duplicate event listeners when renderGalleryTrack re-runs on API sync
  if (wrapper.dataset.marqueeBound === '1') {
    return;
  }
  wrapper.dataset.marqueeBound = '1';

  window.addEventListener('resize', updateHalfWidth, { passive: true });

  function scheduleResume(delay = 1800) {
    clearTimeout(galleryResumeTimer);
    galleryResumeTimer = setTimeout(() => {
      galleryIsPaused = false;
    }, delay);
  }

  wrapper.addEventListener('dragstart', (e) => {
    e.preventDefault();
    return false;
  });

  wrapper.addEventListener('wheel', (e) => {
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);

    if (absX > 0 || (e.shiftKey && absY > 0)) {
      if (e.cancelable) e.preventDefault();
      galleryIsPaused = true;
      const delta = (absX > 0) ? e.deltaX : e.deltaY;
      galleryOffset -= delta * 0.72;
      wrapGalleryOffset();
      track.style.transform = `translate3d(${galleryOffset}px, 0, 0)`;
      scheduleResume(1500);
    }
  }, { passive: false });

  let isPointerDown = false;
  let activePointerId = null;
  let lastPointerX = 0;
  let pointerVelocity = 0;

  wrapper.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (galleryCoastRafId) {
      cancelAnimationFrame(galleryCoastRafId);
      galleryCoastRafId = null;
    }
    isPointerDown = true;
    galleryIsDragging = true;
    galleryHasMoved = false;
    galleryStartX = e.clientX;
    lastPointerX = e.clientX;
    galleryDragStartOffset = galleryOffset;
    pointerVelocity = 0;
    galleryIsPaused = true;
    activePointerId = e.pointerId;
    wrapper.classList.add('is-dragging');
  });

  wrapper.addEventListener('pointermove', (e) => {
    if (!isPointerDown || (activePointerId !== null && e.pointerId !== activePointerId)) return;

    const dx = e.clientX - galleryStartX;
    if (!galleryHasMoved && Math.abs(dx) > 10) {
      galleryHasMoved = true;
      try {
        wrapper.setPointerCapture(e.pointerId);
      } catch (_) {}
    }

    if (galleryHasMoved) {
      if (e.cancelable) e.preventDefault();
      const rawDelta = e.clientX - lastPointerX;
      // Exponential smoothing + gentle touch damping prevents micro-flick overshoots
      pointerVelocity = pointerVelocity * 0.45 + rawDelta * 0.55;
      lastPointerX = e.clientX;
      galleryOffset = galleryDragStartOffset + dx * 0.85;
      wrapGalleryOffset();
      track.style.transform = `translate3d(${galleryOffset}px, 0, 0)`;
    }
  });

  function onPointerEnd(e) {
    if (!isPointerDown) return;
    if (activePointerId !== null && e.pointerId !== activePointerId) return;
    isPointerDown = false;
    galleryIsDragging = false;
    activePointerId = null;
    wrapper.classList.remove('is-dragging');

    try {
      if (wrapper.hasPointerCapture(e.pointerId)) {
        wrapper.releasePointerCapture(e.pointerId);
      }
    } catch (_) {}

    if (galleryHasMoved) {
      const clampedVel = Math.max(-22, Math.min(22, pointerVelocity));
      if (Math.abs(clampedVel) > 1.8) {
        let momentum = clampedVel * 1.55;
        function coast() {
          if (Math.abs(momentum) < 0.35) {
            galleryCoastRafId = null;
            scheduleResume(1500);
            return;
          }
          galleryOffset += momentum;
          momentum *= 0.86;
          wrapGalleryOffset();
          track.style.transform = `translate3d(${galleryOffset}px, 0, 0)`;
          galleryCoastRafId = requestAnimationFrame(coast);
        }
        galleryCoastRafId = requestAnimationFrame(coast);
      } else {
        scheduleResume(1500);
      }
      setTimeout(() => {
        galleryHasMoved = false;
      }, 150);
    } else {
      scheduleResume(1500);
    }
  }

  wrapper.addEventListener('pointerup', onPointerEnd);
  wrapper.addEventListener('pointercancel', onPointerEnd);

  wrapper.addEventListener('click', (e) => {
    if (galleryHasMoved) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    const card = e.target.closest('.marquee-card');
    if (!card) return;

    e.preventDefault();
    e.stopPropagation();

    const img = card.querySelector('img');
    const src = img ? (img.getAttribute('src') || '') : '';
    const rawTitle = card.getAttribute('data-raw-title') || card.querySelector('.marquee-card-title')?.textContent || '';
    if (src) {
      openGalleryLightbox(src, rawTitle);
    }
  });
}

// Global animated scroll helper for Prev / Next arrows (snaps cleanly to centered card)
window.scrollGalleryTrack = function(dir) {
  if (galleryHalfWidth <= 0) return;
  const track = document.getElementById('marqueeTrackMain');
  const wrapper = document.querySelector('.marquee-stream-wrapper');
  const card = track ? track.querySelector('.marquee-card') : null;
  galleryIsPaused = true;

  let amount = dir * 460;
  if (track && wrapper && card) {
    const style = window.getComputedStyle ? window.getComputedStyle(track) : null;
    const gap = style ? (parseFloat(style.gap || style.columnGap || '16') || 16) : 16;
    const step = (card.offsetWidth || 340) + gap;
    const wrapW = wrapper.clientWidth || window.innerWidth || 390;
    const centerPad = Math.max(0, (wrapW - (card.offsetWidth || 340)) / 2);
    const currentIdx = Math.round((centerPad - galleryOffset) / step);
    const targetIdx = currentIdx - dir;
    const targetOffset = centerPad - targetIdx * step;
    amount = targetOffset - galleryOffset;
  }

  const startOffset = galleryOffset;
  const startTime = performance.now();
  const duration = 360;

  function stepAnim(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    galleryOffset = startOffset + (amount * ease);
    wrapGalleryOffset();
    if (track) track.style.transform = `translate3d(${galleryOffset}px, 0, 0)`;
    if (progress < 1) {
      requestAnimationFrame(stepAnim);
    } else {
      clearTimeout(galleryResumeTimer);
      galleryResumeTimer = setTimeout(() => {
        galleryIsPaused = false;
      }, 2200);
    }
  }
  requestAnimationFrame(stepAnim);
};


/* ==========================================================================
   TOUCH GESTURES FOR FOUNDER CAROUSEL
   ========================================================================== */
function initFounderGestures() {
  const wrapper = document.getElementById('founderGalleryWrapper');
  const img = document.getElementById('founderImg');
  if (!wrapper || !img) return;

  // 1. MacBook Trackpad: 2-finger horizontal swipe (wheel deltaX)
  let wheelLock = false;
  wrapper.addEventListener('wheel', (e) => {
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);

    // Dominant horizontal gesture on trackpad
    if (absX > absY) {
      // Prevent macOS Safari from triggering Back/Forward history navigation!
      e.preventDefault();

      if (absX > 18) {
        if (wheelLock || isFounderAnimating) return;
        wheelLock = true;
        setTimeout(() => { wheelLock = false; }, 420);

        if (e.deltaX > 0) {
          // Swiped fingers to the left -> Next photo
          window.switchFounderPhoto(1, 1);
        } else {
          // Swiped fingers to the right -> Previous photo
          window.switchFounderPhoto(-1, -1);
        }
      }
    }
  }, { passive: false });

  // 2. Gesture Engine: iPhone Touch + MacBook Mouse Drag
  let isDragging = false;
  let isHorizontalSwipe = false;
  let startX = 0;
  let startY = 0;
  let currentDiffX = 0;

  function onGestureStart(x, y, target) {
    if (isFounderAnimating) return;
    // Don't drag if clicking buttons, dots or telegram badge
    if (target && target.closest && (
      target.closest('.founder-gallery-btn') || 
      target.closest('.founder-gallery-topbar') || 
      target.closest('.founder-floating-card')
    )) {
      return;
    }
    isDragging = true;
    isHorizontalSwipe = false;
    startX = x;
    startY = y;
    currentDiffX = 0;
    wrapper.classList.add('is-dragging');
  }

  function onGestureMove(x, y) {
    if (!isDragging || isFounderAnimating) return;
    const diffX = x - startX;
    const diffY = y - startY;

    if (!isHorizontalSwipe) {
      // Determine if user intends a horizontal swipe
      if (Math.abs(diffX) > 8 && Math.abs(diffX) > Math.abs(diffY)) {
        isHorizontalSwipe = true;
      } else if (Math.abs(diffY) > 12) {
        // User is scrolling the page vertically — release drag
        onGestureCancel();
        return;
      }
    }

    if (isHorizontalSwipe) {
      currentDiffX = diffX;
      // Damped elastic drag feedback
      const damped = Math.sign(diffX) * Math.min(Math.abs(diffX) * 0.45, 90);
      img.style.transition = 'none';
      img.style.transform = `translateX(${damped}px) scale(0.99)`;
      img.style.opacity = Math.max(0.65, 1 - Math.abs(diffX) / 600);
    }
  }

  function onGestureEnd() {
    if (!isDragging) return;
    isDragging = false;
    wrapper.classList.remove('is-dragging');

    if (isHorizontalSwipe && Math.abs(currentDiffX) > 38 && !isFounderAnimating) {
      const step = currentDiffX < 0 ? 1 : -1;
      window.switchFounderPhoto(step, step);
    } else {
      // Spring back smoothly
      img.style.transition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease, filter 0.3s ease';
      img.style.transform = 'translateX(0) scale(1)';
      img.style.opacity = '1';
      img.style.filter = 'none';
    }

    currentDiffX = 0;
    isHorizontalSwipe = false;
  }

  function onGestureCancel() {
    if (!isDragging) return;
    isDragging = false;
    wrapper.classList.remove('is-dragging');
    img.style.transition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease';
    img.style.transform = 'translateX(0) scale(1)';
    img.style.opacity = '1';
    currentDiffX = 0;
    isHorizontalSwipe = false;
  }

  // Touch handlers (iPhone & iPad)
  wrapper.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches[0]) {
      onGestureStart(e.touches[0].clientX, e.touches[0].clientY, e.target);
    }
  }, { passive: true });

  wrapper.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) {
      onGestureMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  wrapper.addEventListener('touchend', onGestureEnd, { passive: true });
  wrapper.addEventListener('touchcancel', onGestureCancel, { passive: true });

  // Mouse handlers (MacBook trackpad click-and-drag / mouse)
  wrapper.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return; // Left click only
    onGestureStart(e.clientX, e.clientY, e.target);
  });

  window.addEventListener('mousemove', (e) => {
    if (isDragging) {
      onGestureMove(e.clientX, e.clientY);
    }
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      onGestureEnd();
    }
  });
}

/* ==========================================================================
   MOBILE STICKY ACTION BAR CONTROLLER (Auto-hide on modals / bottom)
   ========================================================================== */
function initMobileStickyBar() {
  const bar = document.getElementById('mobileBottomBar');
  if (bar) {
    bar.classList.add('hidden');
    bar.classList.remove('visible');
    bar.style.display = 'none';
  }
  document.body.classList.add('bottom-bar-hidden');
  return;

  let isPreloaderActive = true;
  let lastScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
  let isScrollingDown = false;
  let scrollInactivityTimer = null;

  // Reveal bar only after preloader is completely faded out
  const preloaderEl = document.getElementById('preloader');
  if (preloaderEl) {
    const checkPreloader = setInterval(() => {
      if (preloaderEl.style.display === 'none' || preloaderEl.classList.contains('fade-out')) {
        clearInterval(checkPreloader);
        setTimeout(() => {
          isPreloaderActive = false;
          updateBarVisibility();
        }, 600);
      }
    }, 200);
  } else {
    isPreloaderActive = false;
    updateBarVisibility();
  }

  function updateBarVisibility() {
    if (isPreloaderActive) {
      bar.classList.add('hidden');
      bar.classList.remove('visible');
      document.body.classList.add('bottom-bar-hidden');
      return;
    }

    const currentScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    const diff = currentScrollY - lastScrollY;

    // Detect scroll direction (threshold of 8px to ignore micro-jitters)
    if (diff > 8 && currentScrollY > 120) {
      isScrollingDown = true;
    } else if (diff < -6) {
      isScrollingDown = false;
    }
    lastScrollY = currentScrollY;

    const anyModalActive = document.querySelector('.modal-overlay.active, .video-modal-overlay.active, .gallery-lightbox-modal.active, .mobile-drawer.active');
    const contactEl = document.getElementById('contact');
    const partnersEl = document.getElementById('partners');
    let isPastContact = false;
    const vh = window.innerHeight;
    if (contactEl) {
      isPastContact = (contactEl.offsetTop - currentScrollY) <= vh * 0.85;
    }
    if (partnersEl && !isPastContact) {
      isPastContact = (partnersEl.offsetTop - currentScrollY) <= vh * 0.85;
    }
    const isNearBottom = (vh + currentScrollY) >= (document.documentElement.scrollHeight - 100);
    const isAtTop = currentScrollY < 100;

    // Hide bar when scrolling down, near bottom, in modals, or at top
    if (anyModalActive || isPastContact || isNearBottom || isScrollingDown || isAtTop) {
      bar.classList.add('hidden');
      bar.classList.remove('visible');
      document.body.classList.add('bottom-bar-hidden');
    } else {
      bar.classList.remove('hidden');
      bar.classList.add('visible');
      document.body.classList.remove('bottom-bar-hidden');
    }

    // Re-show bar on mobile when user stops scrolling for 900ms
    clearTimeout(scrollInactivityTimer);
    if (!anyModalActive && !isPastContact && !isNearBottom && !isAtTop) {
      scrollInactivityTimer = setTimeout(() => {
        isScrollingDown = false;
        bar.classList.remove('hidden');
        bar.classList.add('visible');
        document.body.classList.remove('bottom-bar-hidden');
      }, 900);
    }
  }

  let isThrottled = false;
  window.addEventListener('scroll', () => {
    if (isThrottled) return;
    isThrottled = true;
    requestAnimationFrame(() => {
      updateBarVisibility();
      isThrottled = false;
    });
  }, { passive: true });

  // Listen for modal state toggles
  const observer = new MutationObserver(() => {
    updateBarVisibility();
  });

  ['carModal', 'videoModal', 'galleryLightbox', 'mobileDrawer'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      observer.observe(el, { attributes: true, attributeFilter: ['class'] });
    }
  });
}

/* ==========================================================================
   FLOATING BACK TO TOP BUTTON WITH CIRCULAR SCROLL PROGRESS INDICATOR
   ========================================================================== */
function initBackToTopButton() {
  const btn = document.getElementById('backToTopBtn');
  const progressFill = document.getElementById('progressRingFill');
  if (!btn || !progressFill) return;

  const circumference = 2 * Math.PI * 21.5; // r=21.5 -> 135.09px
  progressFill.style.strokeDasharray = `${circumference} ${circumference}`;
  progressFill.style.strokeDashoffset = `${circumference}`;

  function updateScrollProgress() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Toggle visibility: show when user scrolls beyond 320px
    if (scrollTop > 320) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }

    // Update circular progress ring
    if (scrollHeight > 0) {
      const scrollPercent = Math.min(Math.max(scrollTop / scrollHeight, 0), 1);
      const offset = circumference - (scrollPercent * circumference);
      progressFill.style.strokeDashoffset = `${offset}`;
    }
  }

  let isTicking = false;
  window.addEventListener('scroll', () => {
    if (!isTicking) {
      requestAnimationFrame(() => {
        updateScrollProgress();
        isTicking = false;
      });
      isTicking = true;
    }
  }, { passive: true });

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Initial check on load
  updateScrollProgress();
}

/* ==========================================================================
   DYNAMIC TELEMETRY ACCELERATION & ODOMETER COUNTERS
   ========================================================================== */
const HERO_TELEMETRY_KEY = 'gtt_hero_telemetry_custom';
const SITE_CONFIG_KEY = 'gtt_site_config_custom';
let cachedSiteConfig = null;

function applyCustomHeroTelemetry() {
  let custom = null;
  try {
    const raw = localStorage.getItem(HERO_TELEMETRY_KEY);
    if (raw) custom = JSON.parse(raw);
  } catch (e) {}

  if (!custom) return;

  const bar = document.querySelector('.hero-telemetry-bar');
  if (!bar) return;

  const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');

  // Support both new 2-metric {item1, item2} and legacy {val1, lbl1, val2, lbl2, val3, lbl3}
  let items = [];
  if (custom.item1 || custom.item2) {
    items = [custom.item1, custom.item2].filter(Boolean);
  } else if (custom.val2 || custom.val3) {
    const parseLegacy = (valStr, lbl) => {
      const s = String(valStr || '').trim();
      const m = s.match(/^([\d.,+\s]+)\s*(.*)$/);
      return {
        val: m ? m[1].trim() : s,
        unit: m ? m[2].trim() : '',
        label: lbl || ''
      };
    };
    if (custom.val2) items.push(parseLegacy(custom.val2, custom.lbl2));
    if (custom.val3) items.push(parseLegacy(custom.val3, custom.lbl3));
  }

  const itemEls = bar.querySelectorAll('.telemetry-item');
  itemEls.forEach((itemEl, idx) => {
    const data = items[idx];
    if (!data) return;

    const valEl = itemEl.querySelector('.value');
    const lblEl = itemEl.querySelector('.label');

    const rawVal = (data.val || '').trim();
    let decimals = 0;
    if (rawVal.includes('.')) {
      const parts = rawVal.split('.');
      decimals = parts[1].replace(/[^\d]/g, '').length;
    }
    const suffix = rawVal.includes('+') ? '+' : '';
    const cleanNum = parseFloat(rawVal.replace(/[^\d.,]/g, '').replace(/,/g, '')) || 0;
    const unitText = isEn ? (data.unit_en || data.unit || '') : (data.unit || '');
    const labelText = isEn ? (data.label_en || data.label || '') : (data.label || '');

    if (valEl) {
      valEl.innerHTML = `<span class="counter-val" data-target="${cleanNum}" data-decimals="${decimals}" data-suffix="${escapeHtml(suffix)}">${escapeHtml(rawVal)}</span> <span class="unit">${escapeHtml(unitText)}</span>`;
    }

    if (lblEl) {
      lblEl.textContent = labelText;
      lblEl.removeAttribute('data-i18n');
    }
  });
}

function applySiteConfig(overrideCfg) {
  let cfg = overrideCfg || cachedSiteConfig;
  if (!cfg) {
    try {
      const raw = localStorage.getItem(SITE_CONFIG_KEY);
      if (raw) cfg = JSON.parse(raw);
    } catch (e) {}
  }
  if (!cfg || typeof cfg !== 'object') return;
  cachedSiteConfig = cfg;

  const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');

  // 1. Hero & Hangar
  if (cfg.hero && typeof cfg.hero === 'object') {
    const h = cfg.hero;
    const titleEl = document.querySelector('.hero-title');
    if (titleEl) {
      const t = isEn ? h.title_en : h.title_ru;
      if (t) {
        titleEl.innerHTML = t;
        if (typeof prepareHeroTitleWords === 'function') prepareHeroTitleWords();
      }
    }
    const descEl = document.querySelector('.hero-description');
    if (descEl) {
      const d = isEn ? h.desc_en : h.desc_ru;
      if (d) descEl.textContent = d;
    }
    const heroVideo = document.getElementById('heroVideoBg');
    if (heroVideo && h.video_src) {
      const firstSource = heroVideo.querySelector('source');
      const currentSrc = (firstSource ? firstSource.getAttribute('src') : heroVideo.getAttribute('src')) || '';
      if (currentSrc !== h.video_src) {
        if (firstSource) firstSource.setAttribute('src', h.video_src);
        else heroVideo.setAttribute('src', h.video_src);
        try {
          heroVideo.load();
          if (heroVideo.muted) heroVideo.play().catch(() => {});
        } catch (e) {}
      }
    }
    if (heroVideo && h.poster_src) {
      heroVideo.setAttribute('poster', h.poster_src);
    }
    if (h.hangar_bg_mode && typeof setHangarBgMode === 'function') {
      const garageEl = document.getElementById('garage');
      if (garageEl && !garageEl.dataset.userChangedBg) {
        setHangarBgMode(h.hangar_bg_mode);
      }
    }
  }

  // 2. Founder & Team Section
  if (cfg.founder && typeof cfg.founder === 'object') {
    const f = cfg.founder;
    const fTitle = document.querySelector('#founder .founder-title');
    if (fTitle) {
      const val = isEn ? f.name_en : f.name_ru;
      if (val) fTitle.textContent = val;
    }
    const fTagline = document.querySelector('#founder .founder-floating-card .tagline');
    if (fTagline) {
      const val = isEn ? f.tagline_en : f.tagline_ru;
      if (val) fTagline.textContent = val;
    }
    const fHandle = document.querySelector('#founder .founder-floating-card .ig-handle');
    if (fHandle && f.handle) {
      const svg = fHandle.querySelector('svg');
      fHandle.textContent = '';
      if (svg) fHandle.appendChild(svg);
      fHandle.appendChild(document.createTextNode(' ' + f.handle));
    }
    const fBio = document.querySelector('#founder .founder-bio-text');
    if (fBio) {
      const val = isEn ? f.bio_en : f.bio_ru;
      if (val) fBio.textContent = val;
    }
    const statItems = document.querySelectorAll('#founder .founder-stat-item');
    if (statItems.length >= 3) {
      const statsData = [
        { num: f.stat1_num, desc: isEn ? f.stat1_en : f.stat1_ru },
        { num: f.stat2_num, desc: isEn ? f.stat2_en : f.stat2_ru },
        { num: f.stat3_num, desc: isEn ? f.stat3_en : f.stat3_ru }
      ];
      statsData.forEach((sd, i) => {
        if (sd.num) {
          const numEl = statItems[i].querySelector('.num');
          if (numEl) numEl.textContent = sd.num;
        }
        if (sd.desc) {
          const descEl = statItems[i].querySelector('.desc');
          if (descEl) descEl.textContent = sd.desc;
        }
      });
    }
    if (Array.isArray(f.milestones) && f.milestones.length) {
      const pills = document.querySelectorAll('#founder .achieve-pill');
      f.milestones.forEach((m, i) => {
        if (!pills[i] || !m) return;
        const st = pills[i].querySelector('strong');
        const sp = pills[i].querySelector('.achieve-details span');
        if (st && (isEn ? m.title_en : m.title_ru)) st.textContent = isEn ? m.title_en : m.title_ru;
        if (sp && (isEn ? m.desc_en : m.desc_ru)) sp.textContent = isEn ? m.desc_en : m.desc_ru;
      });
    }
    if (Array.isArray(f.photos) && f.photos.length && typeof founderPhotos !== 'undefined') {
      f.photos.forEach((ph, i) => {
        if (!ph || !ph.src) return;
        if (founderPhotos[i]) {
          founderPhotos[i].src = ph.src;
          founderPhotos[i].caption = {
            ru: ph.caption_ru || founderPhotos[i].caption?.ru || '',
            en: ph.caption_en || ph.caption_ru || founderPhotos[i].caption?.en || ''
          };
        }
      });
      if (typeof updateFounderPhoto === 'function') updateFounderPhoto();
    }
  }

  // 3. Contact & Map Section
  if (cfg.contact && typeof cfg.contact === 'object') {
    const c = cfg.contact;
    const hEl = document.querySelector('#contact .gtt-contact-heading');
    if (hEl && (isEn ? c.title_en : c.title_ru)) hEl.textContent = isEn ? c.title_en : c.title_ru;

    const phoneEl = document.querySelector('#contact .gtt-contact-phone');
    if (phoneEl && c.phone) {
      phoneEl.textContent = c.phone;
      phoneEl.setAttribute('href', 'tel:' + c.phone.replace(/[^+\d]/g, ''));
    }
    const emailEl = document.querySelector('#contact .gtt-contact-sublink[href^="mailto:"]');
    if (emailEl && c.email) {
      emailEl.textContent = c.email;
      emailEl.setAttribute('href', 'mailto:' + c.email);
    }
    const addrEl = document.querySelector('#contact [data-i18n="contact_center_addr"]');
    if (addrEl && (isEn ? c.address_en : c.address_ru)) addrEl.textContent = isEn ? c.address_en : c.address_ru;

    const hoursEl = document.querySelector('#contact [data-i18n="contact_spec_hours_val"]');
    if (hoursEl && (isEn ? c.hours_en : c.hours_ru)) hoursEl.textContent = isEn ? c.hours_en : c.hours_ru;

    if (c.telegram_url) {
      document.querySelectorAll('a[href*="t.me/"]').forEach(a => a.setAttribute('href', c.telegram_url));
    }
    if (c.vk_url) {
      document.querySelectorAll('a[href*="vk.ru/"], a[href*="vk.com/"]').forEach(a => a.setAttribute('href', c.vk_url));
    }
    if (c.youtube_url) {
      document.querySelectorAll('a[href*="youtube.com/@"]').forEach(a => a.setAttribute('href', c.youtube_url));
    }

    const mapFrame = document.getElementById('gttYandexMapFrame');
    if (mapFrame && c.map_lat && c.map_lon) {
      const mode = c.map_default_mode || mapFrame.getAttribute('data-current-mode') || 'dark';
      const zoom = c.map_zoom || '16';
      const lParam = (mode === 'sat') ? 'sat' : (mode === 'hybrid' ? 'sat,skl' : 'map');
      const themeParam = (mode === 'dark') ? '&theme=dark' : '';
      const newUrl = `https://yandex.ru/map-widget/v1/?ll=${encodeURIComponent(c.map_lon)}%2C${encodeURIComponent(c.map_lat)}&z=${encodeURIComponent(zoom)}&pt=${encodeURIComponent(c.map_lon)}%2C${encodeURIComponent(c.map_lat)},pm2orgm&l=${lParam}${themeParam}`;
      if (mapFrame.getAttribute('src') !== newUrl) {
        mapFrame.setAttribute('src', newUrl);
        mapFrame.setAttribute('data-current-mode', mode);
      }
    }
  }
}

async function syncSiteConfigFromAPI() {
  try {
    const raw = localStorage.getItem(SITE_CONFIG_KEY);
    if (raw) applySiteConfig(JSON.parse(raw));
  } catch (e) {}

  let resData = null;
  if (!isStaticHost()) {
    try {
      const res = await fetch('/api/settings/site_config');
      if (res.ok) {
        const json = await res.json();
        if (json && json.value) {
          resData = typeof json.value === 'string' ? JSON.parse(json.value) : json.value;
        }
      }
    } catch (e) {}
  }

  if (!resData) {
    try {
      const res = await fetch('data/site_config.json?v=' + Date.now());
      if (res.ok) resData = await res.json();
    } catch (e) {}
  }

  if (resData && typeof resData === 'object') {
    try { localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(resData)); } catch (e) {}
    applySiteConfig(resData);
  }
}

function initTelemetryCounters() {
  applyCustomHeroTelemetry();

  // Background server/static fetch to sync custom hero telemetry
  try {
    const fetchHero = async () => {
      let parsedHero = null;
      if (!isStaticHost()) {
        try {
          const res = await fetch('/api/settings/hero_telemetry');
          if (res.ok) {
            const resData = await res.json();
            if (resData && resData.value) {
              parsedHero = typeof resData.value === 'string' ? JSON.parse(resData.value) : resData.value;
            }
          }
        } catch (e) {}
      }

      if (!parsedHero) {
        try {
          const res = await fetch('data/hero_telemetry.json?v=' + Date.now());
          if (res.ok) parsedHero = await res.json();
        } catch (e) {}
      }

      if (parsedHero && typeof parsedHero === 'object') {
        try { localStorage.setItem(HERO_TELEMETRY_KEY, JSON.stringify(parsedHero)); } catch (e) {}
        applyCustomHeroTelemetry();
      }
    };
    fetchHero();
  } catch (e) {}

  let countersStarted = false;
  const resetCountersToZero = () => {
    document.querySelectorAll('.hero-telemetry-bar .counter-val').forEach(el => {
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      el.textContent = decimals > 0 ? (0).toFixed(decimals) : '0';
    });
  };
  resetCountersToZero();

  const animateCounters = () => {
    if (countersStarted) return;
    countersStarted = true;
    const counterEls = document.querySelectorAll('.hero-telemetry-bar .counter-val');
    if (!counterEls.length) return;

    counterEls.forEach((el, idx) => {
      const targetStr = el.getAttribute('data-target');
      if (!targetStr) return;
      const targetVal = parseFloat(targetStr.replace(/,/g, ''));
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';

      const duration = 2100; // ms
      const startTime = performance.now() + (idx * 220);

      function update(currentTime) {
        if (currentTime < startTime) {
          requestAnimationFrame(update);
          return;
        }

        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Quartic out easing for smooth race-telemetry deceleration
        const easeOut = 1 - Math.pow(1 - progress, 4);
        const currentVal = targetVal * easeOut;

        let displayVal;
        if (decimals > 0) {
          displayVal = currentVal.toFixed(decimals);
        } else {
          displayVal = Math.round(currentVal).toLocaleString('en-US');
        }

        el.textContent = displayVal + (progress === 1 ? suffix : '');

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      }

      requestAnimationFrame(update);
    });
  };

  // Trigger right as telemetry items fade in after preloader finishes
  const preloaderEl = document.getElementById('preloader');
  if (preloaderEl && preloaderEl.style.display !== 'none' && !preloaderEl.classList.contains('fade-out')) {
    const observer = new MutationObserver(() => {
      if (preloaderEl.style.display === 'none' || preloaderEl.classList.contains('fade-out')) {
        observer.disconnect();
        setTimeout(animateCounters, 580);
      }
    });
    observer.observe(preloaderEl, { attributes: true, attributeFilter: ['style', 'class'] });
    setTimeout(animateCounters, 4200);
  } else {
    setTimeout(animateCounters, 580);
  }
}


// GTT Traffic & Visitors Counter Engine (Local & Real-Time)
(function trackGTTTraffic() {
  try {
    const TRAFFIC_KEY = 'gtt_traffic_telemetry';
    const VISITOR_ID_KEY = 'gtt_visitor_uuid';
    const SESSION_KEY = 'gtt_active_session_flag';

    let isNewSession = !sessionStorage.getItem(SESSION_KEY);
    sessionStorage.setItem(SESSION_KEY, 'active');

    let visitorId = localStorage.getItem(VISITOR_ID_KEY);
    let isUnique = false;
    if (!visitorId) {
      visitorId = 'gtt_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
      localStorage.setItem(VISITOR_ID_KEY, visitorId);
      isUnique = true;
    }

    let stats = {
      totalViews: 148,
      uniqueVisitors: 42,
      todayViews: 19,
      lastVisitDate: new Date().toISOString().split('T')[0],
      log: []
    };

    const saved = localStorage.getItem(TRAFFIC_KEY);
    if (saved) {
      try { stats = JSON.parse(saved); } catch (e) {}
    }

    const todayStr = new Date().toISOString().split('T')[0];
    if (stats.lastVisitDate !== todayStr) {
      stats.todayViews = 0;
      stats.lastVisitDate = todayStr;
    }

    stats.totalViews += 1;
    stats.todayViews += 1;
    if (isUnique) {
      stats.uniqueVisitors += 1;
    }

    // Determine device info
    const ua = navigator.userAgent;
    let device = 'Desktop PC';
    if (/iPad|Android(?!.*Mobile)|Tablet/i.test(ua)) device = 'Планшет / iPad';
    else if (/iPhone|Android.*Mobile|Mobile/i.test(ua)) device = 'Смартфон (Mobile)';
    else if (/Macintosh/i.test(ua)) device = 'Apple Mac';
    else if (/Windows/i.test(ua)) device = 'Windows PC';

    // Source referrer
    let source = document.referrer ? (new URL(document.referrer).hostname) : 'Прямой заход';
    if (source.includes('t.me') || source.includes('telegram')) source = 'Telegram (@goshaturbotech)';
    else if (source.includes('yandex')) source = 'Яндекс Поиск';
    else if (source.includes('google')) source = 'Google';

    // Add entry to log (keep last 35)
    if (!stats.log) stats.log = [];
    stats.log.unshift({
      id: 'vis_' + Date.now(),
      time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      date: new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: 'short' }),
      device: device,
      source: source,
      page: window.location.pathname.split('/').pop() || 'Главная',
      isNewSession: isNewSession
    });

    if (stats.log.length > 50) {
      stats.log = stats.log.slice(0, 50);
    }

    localStorage.setItem(TRAFFIC_KEY, JSON.stringify(stats));

    // Async record to SQLite database engine only when live backend exists
    if (!isStaticHost()) {
      fetch('/api/traffic/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          device: device,
          source: source,
          page: window.location.pathname.split('/').pop() || 'index.html',
          isNewSession: isNewSession
        })
      }).catch(() => {});
    }
  } catch (err) {
    console.warn('Traffic tracking skipped', err);
  }
})();

// Cookie Consent Banner Controller (152-ФЗ)
(function initCookieBanner() {
  const COOKIE_CONSENT_KEY = 'gtt_cookie_accepted';
  document.addEventListener('DOMContentLoaded', () => {
    const banner = document.getElementById('gttCookieBanner');
    if (!banner) return;

    if (!localStorage.getItem(COOKIE_CONSENT_KEY)) {
      setTimeout(() => {
        banner.style.display = 'flex';
      }, 1200);
    }
  });

  window.acceptGTTCookies = function() {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'true');
    const banner = document.getElementById('gttCookieBanner');
    if (banner) {
      banner.style.opacity = '0';
      banner.style.transform = 'translate(-50%, 20px)';
      banner.style.transition = 'all 0.3s ease';
      setTimeout(() => {
        banner.style.display = 'none';
      }, 300);
    }
  };
})();

// Garage Section Volumetric Smoke / Fog Animation (GPU-friendly, viewport-aware)
(function initHangarSmokeFx() {
  document.addEventListener('DOMContentLoaded', () => {
    const section = document.getElementById('garage');
    const canvas = document.getElementById('hangarSmokeCanvas');
    if (!section || !canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Build 3 soft multi-lobed organic fog sprites once at startup
    const createSmokeSprite = (rgbInner, rgbOuter) => {
      const size = 256;
      const sprite = document.createElement('canvas');
      sprite.width = size;
      sprite.height = size;
      const sctx = sprite.getContext('2d');
      const lobes = [
        { x: 128, y: 128, r: 108, a: 0.34 },
        { x: 96, y: 112, r: 78, a: 0.24 },
        { x: 158, y: 118, r: 74, a: 0.22 },
        { x: 118, y: 154, r: 82, a: 0.2 },
        { x: 148, y: 150, r: 68, a: 0.18 }
      ];
      lobes.forEach((l) => {
        const g = sctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, l.r);
        g.addColorStop(0, `rgba(${rgbInner}, ${l.a})`);
        g.addColorStop(0.45, `rgba(${rgbOuter}, ${l.a * 0.55})`);
        g.addColorStop(1, `rgba(${rgbOuter}, 0)`);
        sctx.fillStyle = g;
        sctx.beginPath();
        sctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
        sctx.fill();
      });
      return sprite;
    };

    const sprites = [
      createSmokeSprite('232, 132, 54', '145, 72, 24'),
      createSmokeSprite('205, 118, 52', '118, 60, 22'),
      createSmokeSprite('168, 108, 64', '88, 52, 28')
    ];

    let width = 0;
    let height = 0;
    const resize = () => {
      const rect = section.getBoundingClientRect();
      // Half-resolution offscreen buffer looks ultra-soft for fog and keeps Retina GPU usage minimal
      width = Math.max(320, Math.floor(rect.width * 0.5));
      height = Math.max(240, Math.floor(rect.height * 0.5));
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    const makePuff = (seedProgress) => {
      const zoneRoll = Math.random();
      let zone = 'left';
      if (zoneRoll > 0.62) zone = 'right';
      else if (zoneRoll > 0.34) zone = 'floor';

      let startX, startY, vx, vy, baseSize, maxAlpha;
      if (zone === 'left') {
        startX = width * (0.02 + Math.random() * 0.2);
        startY = height * (0.45 + Math.random() * 0.5);
        vx = (6 + Math.random() * 10);
        vy = -(8 + Math.random() * 12);
        baseSize = Math.min(width, height) * (0.42 + Math.random() * 0.28);
        maxAlpha = 0.28 + Math.random() * 0.16;
      } else if (zone === 'right') {
        startX = width * (0.78 + Math.random() * 0.2);
        startY = height * (0.28 + Math.random() * 0.62);
        vx = -(6 + Math.random() * 10);
        vy = -(7 + Math.random() * 11);
        baseSize = Math.min(width, height) * (0.44 + Math.random() * 0.28);
        maxAlpha = 0.28 + Math.random() * 0.16;
      } else {
        startX = width * (0.18 + Math.random() * 0.64);
        startY = height * (0.68 + Math.random() * 0.28);
        vx = (Math.random() - 0.5) * 14;
        vy = -(4 + Math.random() * 7);
        baseSize = Math.min(width, height) * (0.48 + Math.random() * 0.3);
        maxAlpha = 0.16 + Math.random() * 0.12;
      }

      const life = 9 + Math.random() * 7;
      return {
        sprite: sprites[Math.floor(Math.random() * sprites.length)],
        x: startX,
        y: startY,
        vx,
        vy,
        size: baseSize,
        growth: 1 + Math.random() * 0.38,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.14,
        wobbleFreq: 0.4 + Math.random() * 0.6,
        wobbleAmp: 4 + Math.random() * 8,
        maxAlpha,
        life,
        age: seedProgress ? Math.random() * life : 0
      };
    };

    const puffCount = window.innerWidth < 768 ? 14 : 22;
    const puffs = Array.from({ length: puffCount }, () => makePuff(true));

    // Glowing embers for 'embers' background mode
    const makeEmber = (seed) => {
      const life = 4 + Math.random() * 5;
      return {
        x: width * (0.05 + Math.random() * 0.9),
        y: seed ? height * Math.random() : height * (0.85 + Math.random() * 0.2),
        vx: (Math.random() - 0.5) * 18,
        vy: -(18 + Math.random() * 28),
        r: 1.1 + Math.random() * 1.9,
        wobbleFreq: 1.2 + Math.random() * 2.2,
        wobbleAmp: 8 + Math.random() * 14,
        hot: Math.random() > 0.45,
        life,
        age: seed ? Math.random() * life : 0
      };
    };
    const emberCount = window.innerWidth < 768 ? 18 : 34;
    const embers = Array.from({ length: emberCount }, () => makeEmber(true));

    let isVisible = true;
    let rafId = null;
    let lastTime = performance.now();

    const drawFrame = (now) => {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        p.age += dt;
        if (p.age >= p.life) {
          puffs[i] = makePuff(false);
          continue;
        }
        const t = p.age / p.life;
        const alpha = Math.sin(t * Math.PI) * p.maxAlpha;
        if (alpha <= 0.005) continue;

        p.x += (p.vx + Math.sin(p.age * p.wobbleFreq) * p.wobbleAmp) * dt;
        p.y += p.vy * dt;
        p.angle += p.spin * dt;

        const currentSize = p.size * (1 + (p.growth - 1) * t);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.drawImage(p.sprite, -currentSize * 0.5, -currentSize * 0.5, currentSize, currentSize);
        ctx.restore();
      }

      if (section.getAttribute('data-bg-mode') === 'embers') {
        for (let i = 0; i < embers.length; i++) {
          const e = embers[i];
          e.age += dt;
          if (e.age >= e.life || e.y < -10) {
            embers[i] = makeEmber(false);
            continue;
          }
          const t = e.age / e.life;
          const flicker = 0.65 + 0.35 * Math.sin(e.age * 9 + i);
          const alpha = Math.sin(t * Math.PI) * flicker * 0.92;
          if (alpha <= 0.02) continue;

          e.x += (e.vx + Math.sin(e.age * e.wobbleFreq) * e.wobbleAmp) * dt;
          e.y += e.vy * dt;

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = e.hot ? '#ffcf87' : '#ff6f1a';
          ctx.shadowColor = '#ea5b0c';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (rafId !== null || !isVisible || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(drawFrame);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        const vid = document.getElementById('hangarBgVideo');
        if (isVisible) {
          startLoop();
          if (vid && section.getAttribute('data-bg-mode') === 'video') {
            vid.play().catch(() => {});
          }
        } else if (vid && !vid.paused) {
          vid.pause();
        }
      }, { rootMargin: '120px 0px' });
      observer.observe(section);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && isVisible) startLoop();
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 200);
    }, { passive: true });

    startLoop();
  });
})();

window.setHangarBgMode = function(mode) {
  const valid = ['atelier', 'embers', 'video', 'blueprint'];
  const target = valid.includes(mode) ? mode : 'blueprint';
  const section = document.getElementById('garage');
  if (section) {
    section.setAttribute('data-bg-mode', target);
  }
  document.querySelectorAll('#hangarBgSwitcher .hangar-bg-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-mode') === target);
  });
  const vid = document.getElementById('hangarBgVideo');
  if (vid) {
    if (target === 'video') {
      vid.play().catch(() => {});
    } else if (!vid.paused) {
      vid.pause();
    }
  }
  try {
    localStorage.setItem('gtt_garage_bg_mode_v2', target);
  } catch (e) {}
};

document.addEventListener('DOMContentLoaded', () => {
  try {
    const saved = localStorage.getItem('gtt_garage_bg_mode_v2');
    window.setHangarBgMode(saved || 'blueprint');
  } catch (e) {}

  // Adaptive Navbar Light/Dark Theme Detector (Refive Rhythm)
  const navbar = document.querySelector('.navbar');
  const lightSections = Array.from(document.querySelectorAll('.refive-light'));
  if (navbar && lightSections.length) {
    let ticking = false;
    const updateNavbarTheme = () => {
      ticking = false;
      const probeY = Math.min(40, navbar.offsetHeight / 2 || 36);
      const isOverLight = lightSections.some(sec => {
        const rect = sec.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom > probeY;
      });
      navbar.classList.toggle('navbar--light', isOverLight);
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateNavbarTheme);
      }
    }, { passive: true });
    updateNavbarTheme();
  }
});

window.setGttMapMode = function(mode) {
  const wrap = document.getElementById('gttMapWrap');
  const frame = document.getElementById('gttYandexMapFrame');
  if (!wrap || !frame) return;

  document.querySelectorAll('.gtt-map-mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-map-mode') === mode);
  });

  const isDark = mode === 'dark';
  wrap.classList.toggle('is-light-map', !isDark);

  const modeParams = {
    dark: 'map&theme=dark',
    light: 'map&theme=light',
    sat: 'sat',
    hybrid: 'sat,skl'
  };
  const targetQuery = modeParams[mode] || 'map&theme=dark';
  const baseUrl = 'https://yandex.ru/map-widget/v1/?ll=37.38530%2C55.70845&z=16&pt=37.38530%2C55.70845,pm2orgm&l=' + targetQuery;
  if ((frame.getAttribute('data-current-mode') || 'dark') !== mode) {
    frame.setAttribute('data-current-mode', mode);
    frame.src = baseUrl;
  }
};

// ============================================================================
// SIGNATURE SCROLL MOTION SYSTEM (Personal-Site Inspired)
// 1. Top Scroll Progress Hairline
// 2. Hero Scroll Parallax & Smooth Fade
// 3. Letter-by-Letter Scroll Reveal on Section Headlines
// 4. Slow Expo-Out Reveal for Sections, Slides & Cards
// 5. Scroll-Illuminated Achievements & Cursor Spotlight
// ============================================================================
(function initGttScrollMotion() {
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const HEADLINE_SELECTOR = [
    '#garage .refive-headline',
    '#founder .founder-title',
    '#records .refive-headline',
    '#team .section-title',
    '#moto .refive-headline',
    '#gallery .section-title',
    '#partners .section-title',
    '#contact .gtt-contact-heading'
  ].join(', ');

  const REVEAL_SELECTOR = [
    '.hangar-section .section-header',
    '.hangar-section .project-category-tabs',
    '.founder-section .founder-visual',
    '.founder-section .founder-content',
    '.records-section .records-showcase-stage',
    '.records-section .records-board',
    '.moto-section .moto-showcase',
    '.atelier-gallery-section .gallery-stream-wrap',
    '.partners-section .partners-grid',
    '.contact-section .gtt-contact-layout',
    '.official-footer'
  ].join(', ');

  const isCoarseOrMobile =
    (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches) ||
    (window.innerWidth || 0) <= 900;

  let letterTargets = [];

  function splitElementIntoScrollChars(el) {
    if (!el || prefersReducedMotion || isCoarseOrMobile) return [];
    const chars = [];

    function walk(node, parentOut) {
      if (node.nodeType === 3) {
        const text = node.nodeValue || '';
        const tokens = text.split(/(\s+)/);
        tokens.forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) {
            parentOut.appendChild(document.createTextNode(tok));
          } else {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'gtt-scroll-word';
            for (let i = 0; i < tok.length; i++) {
              const chSpan = document.createElement('span');
              chSpan.className = 'gtt-scroll-char';
              chSpan.textContent = tok[i];
              chSpan.style.setProperty('--char-p', '0');
              wordSpan.appendChild(chSpan);
              chars.push(chSpan);
            }
            parentOut.appendChild(wordSpan);
          }
        });
      } else if (node.nodeType === 1) {
        if (node.classList && node.classList.contains('rdrc-sticker-badge')) {
          parentOut.appendChild(node.cloneNode(true));
          return;
        }
        const clone = node.cloneNode(false);
        Array.from(node.childNodes).forEach((child) => walk(child, clone));
        parentOut.appendChild(clone);
      }
    }

    const frag = document.createDocumentFragment();
    Array.from(el.childNodes).forEach((child) => walk(child, frag));
    el.innerHTML = '';
    el.appendChild(frag);
    el.classList.add('gtt-scroll-letters');
    return chars;
  }

  function setupLetterTargets() {
    if (prefersReducedMotion || isCoarseOrMobile) return;
    letterTargets = [];
    document.querySelectorAll(HEADLINE_SELECTOR).forEach((el) => {
      const chars = splitElementIntoScrollChars(el);
      if (chars.length) {
        letterTargets.push({ el, chars, target: 0, current: 0 });
      }
    });
  }

  window.refreshGttScrollLetters = function () {
    setupLetterTargets();
    computeScrollTargets();
    wakeLetterLoop();
  };

  let progressBar = null;
  let heroContent = null;
  let achievePills = [];
  let stableVh = window.innerHeight || 900;
  let lastKnownWidth = window.innerWidth || 0;
  let scrollTickScheduled = false;
  let letterLoopRafId = null;

  function wakeLetterLoop() {
    if (prefersReducedMotion || isCoarseOrMobile || letterLoopRafId !== null) return;
    letterLoopRafId = requestAnimationFrame(animateLetterLoop);
  }

  function computeScrollTargets() {
    scrollTickScheduled = false;
    const vh = stableVh || window.innerHeight || 900;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    if (progressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }

    if (heroContent && !prefersReducedMotion && !isCoarseOrMobile) {
      const heroRatio = Math.min(1, Math.max(0, scrollY / (vh * 0.85)));
      heroContent.style.transform =
        'translate3d(0, ' + (heroRatio * 32).toFixed(1) + 'px, 0)';
      heroContent.style.opacity = Math.max(0, 1 - heroRatio * 1.12).toFixed(3);
    }

    let needsWake = false;
    for (let i = 0; i < letterTargets.length; i++) {
      const item = letterTargets[i];
      const rect = item.el.getBoundingClientRect();
      const raw = (vh * 0.92 - rect.top) / (vh * 0.48);
      const nextTarget = Math.min(1, Math.max(0, raw));
      if (Math.abs(nextTarget - item.target) > 0.001) {
        item.target = nextTarget;
      }
      if (Math.abs(item.target - item.current) > 0.0015) {
        needsWake = true;
      }
    }
    if (needsWake) {
      wakeLetterLoop();
    }

    if (achievePills.length) {
      const centerY = vh * 0.5;
      let bestIdx = -1;
      let bestDist = Infinity;
      for (let i = 0; i < achievePills.length; i++) {
        const r = achievePills[i].getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const dist = Math.abs(r.top + r.height * 0.5 - centerY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      for (let j = 0; j < achievePills.length; j++) {
        achievePills[j].classList.toggle('is-lit', j === bestIdx);
      }
    }
  }

  function scheduleScrollTargets() {
    if (scrollTickScheduled) return;
    scrollTickScheduled = true;
    requestAnimationFrame(computeScrollTargets);
  }

  function animateLetterLoop() {
    letterLoopRafId = null;
    let anyMoving = false;
    for (let i = 0; i < letterTargets.length; i++) {
      const item = letterTargets[i];
      const diff = item.target - item.current;
      let changed = false;
      if (Math.abs(diff) > 0.0015) {
        item.current += diff * 0.12;
        anyMoving = true;
        changed = true;
      } else if (item.current !== item.target) {
        item.current = item.target;
        changed = true;
      }

      if (changed || item.lastApplied === undefined) {
        item.lastApplied = item.current;
        const n = item.chars.length;
        const spread = Math.min(6, Math.max(3, n * 0.22));
        for (let c = 0; c < n; c++) {
          const cp = Math.min(1, Math.max(0, (item.current * (n + spread) - c) / spread));
          item.chars[c].style.setProperty('--char-p', cp.toFixed(3));
        }
      }
    }
    if (!prefersReducedMotion && anyMoving) {
      letterLoopRafId = requestAnimationFrame(animateLetterLoop);
    }
    return anyMoving;
  }

  function setupSectionReveals() {
    const nodes = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
    if (!nodes.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    nodes.forEach((el) => el.classList.add('gtt-reveal'));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach((el) => io.observe(el));
  }

  function setupCursorSpotlight() {
    if (prefersReducedMotion) return;
    const finePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    document.addEventListener(
      'pointermove',
      (e) => {
        const card = e.target && e.target.closest
          ? e.target.closest('.car-card, .team-card, .moto-card, .partner-card')
          : null;
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left).toFixed(1) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top).toFixed(1) + 'px');
      },
      { passive: true }
    );
  }

  function boot() {
    progressBar = document.getElementById('gttScrollProgress');
    heroContent = document.querySelector('#hero .hero-content');
    achievePills = Array.from(document.querySelectorAll('.achieve-pill'));
    stableVh = window.innerHeight || 900;
    lastKnownWidth = window.innerWidth || 0;

    setupSectionReveals();
    setupLetterTargets();
    setupCursorSpotlight();

    window.addEventListener('scroll', scheduleScrollTargets, { passive: true });
    window.addEventListener('resize', () => {
      const w = window.innerWidth || 0;
      // Ignore height-only iOS Safari address bar expand/collapse during scroll
      if (Math.abs(w - lastKnownWidth) >= 2) {
        lastKnownWidth = w;
        stableVh = window.innerHeight || 900;
        scheduleScrollTargets();
      }
    }, { passive: true });
    computeScrollTargets();
    wakeLetterLoop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

// ==========================================================================
// GTT MOTION PACK: Gallery Scroll-Velocity Skew + Garage 3D Card Micro-Tilt
// ==========================================================================
(function initGttMotionPack() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Subtle 3D perspective micro-tilt on desktop #garageGrid .car-card
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest('#garageGrid .car-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--rx', (-py * 4.5).toFixed(2) + 'deg');
      card.style.setProperty('--ry', (px * 5.5).toFixed(2) + 'deg');
    }, { passive: true });

    document.addEventListener('mouseleave', (e) => {
      const card = e.target.closest && e.target.closest('#garageGrid .car-card');
      if (!card) return;
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    }, true);
  }
})();

// ==========================================================================
// GALLERY 3-VARIANT SWITCHER (1. Stream, 2. 3D Coverflow, 3. Staggered Grid)
// ==========================================================================
window.setGalleryMode = function(mode) {
  const gallery = document.getElementById('gallery');
  if (!gallery) return;
  const valid = ['stream', 'coverflow', 'staggered'];
  const nextMode = valid.includes(mode) ? mode : 'stream';
  gallery.setAttribute('data-gallery-mode', nextMode);

  document.querySelectorAll('#galleryModeSwitcher .gallery-mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-mode') === nextMode);
  });

  const wrapper = gallery.querySelector('.marquee-stream-wrapper');
  const track = document.getElementById('marqueeTrackMain');
  if (wrapper && track) {
    wrapper.scrollLeft = 0;
    if (nextMode === 'coverflow') {
      updateCoverflowDepth();
    } else {
      track.querySelectorAll('.marquee-card').forEach(c => {
        c.style.removeProperty('--cf-ry');
        c.style.removeProperty('--cf-scale');
        c.style.removeProperty('--cf-opacity');
      });
    }
  }
};

function updateCoverflowDepth() {
  const gallery = document.getElementById('gallery');
  if (!gallery || gallery.getAttribute('data-gallery-mode') !== 'coverflow') return;
  const wrapper = gallery.querySelector('.marquee-stream-wrapper');
  const cards = gallery.querySelectorAll('#marqueeTrackMain .marquee-card:not(.is-clone)');
  if (!wrapper || !cards.length) return;

  const wRect = wrapper.getBoundingClientRect();
  const centerX = wRect.left + wRect.width / 2;

  cards.forEach(card => {
    const r = card.getBoundingClientRect();
    const cardCenter = r.left + r.width / 2;
    const norm = Math.max(-1.5, Math.min(1.5, (cardCenter - centerX) / (wRect.width * 0.36)));
    const sc = (1.06 - Math.min(0.22, Math.abs(norm) * 0.16)).toFixed(3);
    const op = (1 - Math.min(0.58, Math.abs(norm) * 0.38)).toFixed(2);
    card.style.setProperty('--cf-ry', '0deg');
    card.style.setProperty('--cf-scale', sc);
    card.style.setProperty('--cf-opacity', op);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('#gallery .marquee-stream-wrapper');
  if (wrapper) {
    wrapper.addEventListener('scroll', () => {
      requestAnimationFrame(updateCoverflowDepth);
    }, { passive: true });
    window.addEventListener('resize', () => {
      requestAnimationFrame(updateCoverflowDepth);
    }, { passive: true });
  }
});

// ==========================================================================
// CAR CARDS: SCROLL-TRIGGERED 0-TO-TARGET SPEC COUNTERS (1/4 MILE & SPEED)
// ==========================================================================
let carSpecObserver = null;
function observeCarSpecCounters() {
  const cards = document.querySelectorAll('#garageGrid .car-card');
  if (!cards.length) return;

  if (carSpecObserver) carSpecObserver.disconnect();

  const animateSpecNode = (specValEl) => {
    const firstTextNode = Array.from(specValEl.childNodes).find(
      n => n.nodeType === 3 && /\d/.test(n.textContent)
    );
    if (!firstTextNode) return;
    const raw = firstTextNode.textContent.trim();
    const numMatch = raw.match(/[\d.,]+/);
    if (!numMatch) return;
    const targetNum = parseFloat(numMatch[0].replace(',', '.'));
    if (!isFinite(targetNum) || targetNum <= 0) return;

    const decimals = numMatch[0].includes('.') ? numMatch[0].split('.')[1].length : 0;
    const suffix = raw.slice(numMatch[0].length);
    const startTime = performance.now();
    const duration = 1150;

    firstTextNode.textContent = (0).toFixed(decimals) + suffix;

    function step(now) {
      const p = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = (targetNum * ease).toFixed(decimals);
      firstTextNode.textContent = val + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) return;

  carSpecObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      if (card.dataset.specsCounted === '1') return;
      card.dataset.specsCounted = '1';
      carSpecObserver.unobserve(card);
      card.querySelectorAll('.spec-val').forEach(animateSpecNode);
    });
  }, { threshold: 0.25 });

  cards.forEach(card => {
    if (card.dataset.specsCounted !== '1') {
      carSpecObserver.observe(card);
    }
  });
}




