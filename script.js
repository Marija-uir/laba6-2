'use strict';

// Открытие мобильного меню
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.site-nav');
menuToggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Открыть меню');
}));

// Приятные плавные появления без скачков разметки
if ('IntersectionObserver' in window) {
  document.body.classList.add('js-enabled');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Сортировка карточек достижений
const filterButtons = document.querySelectorAll('.filter');
const workCards = document.querySelectorAll('.work-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(other => {
    const active = other === button;
    other.classList.toggle('active', active);
    other.setAttribute('aria-pressed', String(active));
  });
  workCards.forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
}));

// Содержание открывающихся карточек
const works = [
  ["Гран-при интерьерного конкурса", "В 2025 году моя концепция «Тихая гармония» получила Гран-при конкурса интерьерных проектов. Я разработала функциональную планировку квартиры, подобрала отделку, мебель и освещение, подготовила визуализации и представила проект жюри. Главной задачей было создать спокойное пространство, в котором каждый квадратный метр работает на комфорт.", "project-winning-plan.webp", "https://www.pexels.com/photo/gold-trophy-in-close-up-photography-6532362/"],
  ["32 авторских дизайн-проекта", "В портфолио собраны 32 проекта жилых пространств: от компактных студий до загородных домов. В каждом проекте я продумываю планировку, формирую общую концепцию, подбираю материалы и свет. Особенно люблю задачи, где нужно найти нестандартное решение для небольшого помещения.", "design-projects-house-modal.webp", ""],
  ["14 реализованных интерьеров", "Четырнадцать проектов уже воплощены в жизнь. Это квартиры, спальни, кухни-гостиные и отдельные функциональные зоны. Самый приятный этап работы для меня, когда готовый интерьер начинает жить: мебель встаёт на место, включается свет и появляется та атмосфера, ради которой всё задумывалось.", "realized-interior-kitchen.webp", ""],
  ["Интерьер в профильном журнале", "Моя работа попала в подборку интерьерного издания. В материале рассказали о проекте современной квартиры, его цветовой палитре и решениях для удобного хранения. Публикация стала важной возможностью показать свой подход широкой аудитории.", "magazine-feature.webp", "https://www.pexels.com/photo/hands-holding-magazine-5418515/"],
  ["Победа в конкурсе 3D-визуализаций", "В 2026 году моя визуализация спальни победила в профессиональной номинации. Для этого проекта я особенно тщательно работала с естественным освещением, фактурами и реалистичными оттенками материалов, чтобы изображения передавали атмосферу будущего интерьера.", "bedroom-visualization.webp", "https://www.pexels.com/photo/modern-apartment-interior-with-bed-near-glass-door-to-kitchen-6444969/"],
  ["Приглашённый спикер на дизайн-форуме", "На дизайн-форуме я выступила с презентацией о том, как сделать современный интерьер уютным и практичным. Показала примеры планировочных решений, рассказала о работе с освещением и о деталях, которые помогают связать разные зоны квартиры в единое пространство.", "design-forum-photo.webp", ""]
];
const dialog = document.querySelector('.work-dialog');
const dialogClose = dialog.querySelector('.dialog-close');
let opener = null;
document.querySelectorAll('.work-open').forEach(button => button.addEventListener('click', () => {
  opener = button;
  const [title, text, picture] = works[Number(button.dataset.work)];
  dialog.querySelector('#dialog-title').textContent = title;
  dialog.querySelector('.dialog-description').textContent = text;
  dialog.querySelector('.dialog-image img').src = picture;
  dialog.querySelector('.dialog-image img').alt = title;
  dialog.showModal();
  document.body.classList.add('modal-open');
}));
function closeDialog() {
  dialog.close();
}
dialogClose.addEventListener('click', closeDialog);
dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });
dialog.querySelector('.dialog-contact').addEventListener('click', closeDialog);
dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); opener?.focus(); });

// Линия прогресса просмотра страницы
let ticking = false;
function updateProgress() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progress = total > 0 ? window.scrollY / total * 100 : 0;
  document.documentElement.style.setProperty('--progress', progress.toFixed(1) + '%');
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateProgress);
    ticking = true;
  }
}, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

// Рабочая заявка для опубликованного сайта (GitHub Pages).
// После первой попытки FormSubmit отправит на адрес владелицы письмо активации.
// Не выдаём заявку за отправленную, пока сервер не подтвердит успех.
const applicationForm = document.querySelector('#application-form');
const submitButton = applicationForm.querySelector('.submit-application');
const formHint = document.querySelector('#form-hint');
applicationForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!applicationForm.reportValidity()) return;
  const name = document.querySelector('#client-name').value.trim();
  const email = document.querySelector('#client-email').value.trim();
  const space = document.querySelector('#client-space').value;
  const message = document.querySelector('#client-message').value.trim();
  if (!name || !email || !message) return;
  submitButton.disabled = true;
  submitButton.textContent = 'Отправляем...';
  formHint.textContent = 'Отправляем заявку, не закрывайте страницу.';
  const formData = {
    name, email,
    'Помещение': space,
    'Сообщение': message,

    _subject: 'Заявка на дизайн интерьера MARIA.K: ' + space,
    _template: 'table',
    _honey: applicationForm.querySelector('[name="_honey"]').value
  };
  try {
    const response = await fetch(applicationForm.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(formData)
    });
    const result = await response.json();
    if (!response.ok || result.success === false || result.success === 'false') {
      throw new Error('Сервис не подтвердил отправку.');
    }
    formHint.textContent = 'Заявка принята! Маша получит письмо после подтверждения адреса в FormSubmit.';
    applicationForm.reset();
  } catch(error) {
    formHint.textContent = 'Не получилось отправить заявку. Проверьте интернет или напишите Маше напрямую: mariakohan13@gmail.com';
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Отправить';
  }
});


// Проектные концепции: галерея и интерактивные пояснения.
const technologyProjects = [
  {
    "name": "AutoCAD",
    "type": "Планировка и чертежи",
    "title": "Планировка квартиры",
    "desc": "Подготавливаю планы с размерами, расстановкой мебели и расположением перегородок. На чертежах можно заранее проверить ширину проходов, открывание дверей и размещение оборудования, чтобы избежать переделок во время ремонта.",
    "story": "Работу над интерьером начинаю с планировки. В этой квартире кухня, столовая и гостиная объединены в одном помещении, а спальня расположена отдельно. В AutoCAD я могу нанести размеры, сравнить варианты расстановки мебели и проверить расстояния между предметами. После согласования планировки на её основе готовятся чертежи для строителей.",
    "points": [
      [
        57,
        82,
        "Свободный проход",
        "При планировании прихожей проверяю ширину прохода от входной двери к комнатам. На чертеже удобно обозначить направление открывания дверей и убедиться, что они не будут задевать мебель. Особенно важно сохранить свободное место рядом со шкафами."
      ],
      [
        28,
        57,
        "Обеденная зона",
        "Круглый стол хорошо подходит для этой обеденной зоны: вокруг него можно свободно перемещаться, не задевая острые углы. При подготовке чертежа учитываю не только диаметр стола, но и место, необходимое для отодвинутых стульев."
      ],
      [
        29,
        35,
        "Гостиная",
        "Диван и журнальный столик образуют отдельное место для отдыха в общей комнате. На плане проверяю расстояние между ними и положение мебели относительно основных проходов, чтобы можно было удобно пользоваться гостиной, не мешая тем, кто находится на кухне."
      ],
      [
        73,
        31,
        "Спальня",
        "В спальне важно сохранить подход к кровати и место для прикроватных тумб. При выборе мебели проверяю её реальные габариты и оставляю пространство для открывания шкафа, чтобы комнатой было удобно пользоваться каждый день."
      ],
      [
        37,
        81,
        "Кухня",
        "Кухонную мебель располагаю с учётом мест подключения техники и сантехники. На чертеже можно проверить длину столешницы, положение мойки и варочной панели, а также предусмотреть место для хранения посуды и продуктов."
      ]
    ],
    "image": "case-autocad.webp",
    "icon": "brand-autocad.svg"
  },
  {
    "name": "Archicad",
    "type": "Архитектурная модель",
    "title": "Объёмная модель квартиры",
    "desc": "Создаю архитектурную модель квартиры, в которой можно рассмотреть стены, окна, двери и расположение комнат в объёме. Это помогает согласовать планировку и понять, как будут выглядеть помещения ещё до начала отделочных работ.",
    "story": "В Archicad я работаю с архитектурной моделью квартиры, в которой стены, окна, двери и перекрытия имеют собственные размеры и свойства. В отличие от обычного плана, объёмная модель позволяет рассмотреть помещения с разных сторон. Здесь хорошо видно, как общая зона связана со спальней и санузлом. При изменении модели можно обновить связанные с ней чертежи.",
    "points": [
      [
        43,
        39,
        "Гостиная",
        "Диван отделяет место для отдыха от обеденной зоны без дополнительной перегородки. В объёмной модели можно оценить, насколько такое расположение мебели сохраняет пространство открытым, и проверить удобство перехода между кухней и гостиной."
      ],
      [
        77,
        28,
        "Кухня",
        "Кухонные шкафы и техника размещены вдоль стены, благодаря чему центральная часть комнаты остаётся свободной. В модели можно проверить размеры кухонного блока, его высоту и расположение относительно окон и соседних стен."
      ],
      [
        42,
        69,
        "Спальня",
        "Спальня отделена от общей части квартиры перегородками. В Archicad можно уточнить размеры комнаты, положение дверного проёма и размещение кровати, чтобы заранее согласовать планировку и сохранить необходимое место для хранения."
      ],
      [
        78,
        49,
        "Санузел",
        "При проектировании санузла учитываю размеры помещения, открывание двери и расположение сантехники. Архитектурная модель позволяет проверить эти элементы вместе со стенами и проёмами. Возможность подключения оборудования к коммуникациям уточняется отдельно по инженерным данным."
      ],
      [
        51,
        14,
        "Окна",
        "Большие окна дают возможность разместить обеденную группу и место для отдыха ближе к дневному свету. В модели можно оценить размеры и высоту оконных проёмов, а также проверить, не перекрывает ли их высокая мебель."
      ]
    ],
    "image": "case-archicad.webp",
    "icon": "brand-archicad.svg"
  },
  {
    "name": "SketchUp",
    "type": "Эскизное моделирование",
    "title": "Кухня с островом",
    "desc": "Создаю эскизы интерьера в 3D, чтобы сравнить варианты мебели, её размеры и расположение. Вы можете заранее представить будущую комнату, оценить пропорции предметов и выбрать подходящее решение до подготовки окончательного проекта.",
    "story": "В SketchUp удобно быстро менять размеры и расположение мебели, а затем рассматривать результат с разных сторон. В этой кухне высокие шкафы объединены в один блок, а остров служит дополнительной рабочей поверхностью и местом для завтраков. На этапе эскиза можно сравнить несколько размеров острова, расположение стульев и высоту подвесного светильника, прежде чем переходить к заказу мебели.",
    "points": [
      [
        17,
        43,
        "Встроенные шкафы",
        "Высокие шкафы объединяют встроенную технику и места для хранения. В эскизе можно изменить высоту и ширину отдельных модулей, проверить расположение духовки и оценить, сколько свободного места останется на основной столешнице."
      ],
      [
        58,
        65,
        "Кухонный остров",
        "Остров создаёт дополнительное место для приготовления еды. При моделировании проверяю его длину, глубину и расстояние до основной кухни: важно, чтобы дверцы шкафов и техника свободно открывались, а человек мог пройти между ними."
      ],
      [
        66,
        36,
        "Светильник над островом",
        "Линейный светильник повторяет форму острова. В SketchUp можно примерить разные варианты его длины и высоты подвеса, чтобы он не мешал обзору и хорошо сочетался со столешницей. Достаточность освещения проверяется отдельно."
      ],
      [
        60,
        86,
        "Место для завтраков",
        "Барные стулья позволяют использовать остров для завтраков и небольших перекусов. При подборе модели учитываю высоту сиденья, расстояние до столешницы и свободное место для ног. Также проверяю, можно ли отодвинуть стул, не перекрывая проход."
      ],
      [
        82,
        54,
        "Рабочая поверхность",
        "Рядом с мойкой предусматриваю свободный участок столешницы для подготовки продуктов и посуды. В эскизе удобно проверить длину этой поверхности, положение техники и высоту верхних шкафов, чтобы кухней было комфортно пользоваться."
      ]
    ],
    "image": "case-sketchup.webp",
    "icon": "brand-sketchup.svg"
  },
  {
    "name": "3ds Max",
    "type": "Детальное 3D-моделирование",
    "title": "Ванная комната с округлыми формами",
    "desc": "Моделирую мебель, сантехнику и декоративные элементы в 3D. Детальная проработка форм, скруглений и пропорций помогает представить, как предметы будут сочетаться между собой и выглядеть на итоговой визуализации.",
    "story": "В этой ванной комнате основное внимание уделено округлым формам сантехники и мебели. Отдельностоящая ванна, подвесная тумба и арочные зеркала поддерживают общую композицию. В 3ds Max можно проработать геометрию каждого предмета, сгладить изгибы и проверить мелкие детали с разных ракурсов. Это особенно полезно при разработке мебели по индивидуальным размерам.",
    "points": [
      [
        24,
        74,
        "Отдельностоящая ванна",
        "При моделировании чаши ванны прорабатываю форму бортиков, толщину стенок и плавность изгибов. Полигональная сетка помогает контролировать геометрию, а сглаживание позволяет избежать заметных углов на округлой поверхности при визуализации крупным планом."
      ],
      [
        77,
        65,
        "Подвесная тумба",
        "Скруглённые торцы подвесной тумбы повторяют форму ванны. В модели можно проверить её глубину, толщину столешницы и расположение раковин. Свободное пространство под мебелью облегчает уборку и делает массивную тумбу визуально легче."
      ],
      [
        86,
        27,
        "Арочные зеркала",
        "Вытянутые арочные зеркала подчёркивают высоту стены. При моделировании можно подобрать радиус закругления, ширину рамки и расстояние между зеркалами, а также предусмотреть место для контурной подсветки."
      ],
      [
        40,
        40,
        "Душевая перегородка",
        "Прозрачная перегородка отделяет душевую и при этом не закрывает остальную часть ванной. В 3D-модели можно проработать толщину стекла, края и крепления, чтобы детали выглядели убедительно даже при близком рассмотрении."
      ],
      [
        42,
        86,
        "Декоративный столик",
        "Небольшой столик возле ванны удобно использовать для полотенца и средств ухода. Его цилиндрическая форма сочетается с округлой сантехникой. В модели можно подобрать высоту и диаметр столика, чтобы он не занимал лишнего места рядом с ванной."
      ]
    ],
    "image": "case-max-bath.webp",
    "icon": "brand-max.svg"
  },
  {
    "name": "Corona Renderer",
    "type": "Фотореалистичная визуализация",
    "title": "Гостиная с тёплым освещением",
    "desc": "Создаю реалистичные изображения будущего интерьера, чтобы вы могли оценить цвет отделки, фактуры мебели и освещение до ремонта. Визуализация помогает сравнить разные материалы и варианты света перед покупкой.",
    "story": "В этой гостиной сочетаются тёплое дерево, светлая обивка и натуральный камень. Днём интерьер освещается через большое окно, а вечером основную роль играют подвесные светильники и подсветка полок. В Corona Renderer можно отдельно регулировать яркость и цвет света, сравнивать освещение и оценивать, как меняется внешний вид материалов. Это позволяет согласовать атмосферу комнаты до начала ремонта.",
    "points": [
      [
        13,
        38,
        "Дневной свет",
        "Лёгкие шторы смягчают прямой свет из большого окна. На визуализации можно оценить, как он распределяется по комнате, какие участки остаются в тени и насколько хорошо при дневном освещении читаются оттенки мебели и стен."
      ],
      [
        72,
        32,
        "Подсветка полок",
        "Подсветка внутри стеллажа выделяет деревянные поверхности и предметы на полках. Для тёплого вечернего света можно рассмотреть цветовую температуру 2700-3000 К. В Corona LightMix удобно сравнить различные настройки яркости и оттенка этой группы светильников."
      ],
      [
        52,
        15,
        "Подвесные светильники",
        "Кольцевые подвесы дополняют общее освещение над диванной группой. В визуализации можно отдельно настроить их яркость и посмотреть, как меняется внешний вид гостиной при включении разных групп света. Это помогает подобрать комфортное вечернее освещение."
      ],
      [
        44,
        74,
        "Каменная столешница",
        "Боковой свет подчёркивает небольшие неровности и поры на поверхности каменного столика. При настройке материала можно изменить шероховатость и выраженность рельефа, чтобы сравнить более гладкую и матовую отделку ещё до выбора конкретного камня."
      ],
      [
        76,
        68,
        "Текстиль",
        "Светлая обивка дивана сочетается с более тёмными подушками и пледом. Реалистичная визуализация позволяет рассмотреть плетение ткани, складки и мягкие тени. Так проще понять, как выбранные оттенки будут сочетаться с деревом и камнем при разном освещении."
      ]
    ],
    "image": "case-corona.webp",
    "icon": "brand-corona.svg"
  },
  {
    "name": "DIALux evo",
    "type": "Проектирование освещения",
    "title": "Освещение спальни и зоны отдыха",
    "desc": "Подбираю расположение светильников с учётом назначения каждой части помещения. В DIALux evo можно проверить распределение света, сравнить варианты оборудования и рассчитать освещённость для чтения, отдыха и других занятий.",
    "story": "Для спальни и зоны отдыха подбираю несколько групп светильников, чтобы можно было читать, отдыхать и свободно перемещаться по комнате, не включая весь свет сразу. В DIALux evo проверяется распределение света с учётом размеров помещения и характеристик светильников. На цветовой схеме синие участки обозначают меньшую освещённость, зелёные - среднюю, жёлтые и оранжевые - более высокую. В пояснениях указаны целевые значения освещённости для подбора оборудования. Нажмите на цифру, чтобы узнать подробнее.",
    "points": [
      [
        34,
        22,
        "Свет для чтения · 220 лк",
        "У кровати предусматриваю отдельные светильники, которые направляют свет на книгу, а не на всю комнату. Это позволяет читать вечером, не включая потолочное освещение и не мешая другому человеку. Светильник лучше выбирать с регулируемым направлением света, чтобы его можно было настроить под удобное положение при чтении."
      ],
      [
        35,
        66,
        "Зона отдыха · 150 лк",
        "В зоне с диваном предпочтительно мягкое освещение, при котором удобно отдыхать, разговаривать или смотреть телевизор. Общее освещение можно дополнить торшером с рассеянным светом. Раздельное включение светильников позволит менять яркость в зависимости от того, чем вы занимаетесь."
      ],
      [
        72,
        47,
        "Освещение прохода · 120 лк",
        "Потолочные светильники располагаю вдоль прохода, чтобы свет охватывал пространство между мебелью и дверями. При подборе оборудования учитываю расстояние между светильниками и ширину их светового пучка. Это помогает избежать резких перепадов освещённости и тёмных участков на полу."
      ],
      [
        80,
        66,
        "Освещение у зеркала · 300 лк",
        "Мягкий равномерный свет у зеркала помогает избежать резких теней на лице. Для нанесения макияжа, бритья и ухода за собой лучше предусмотреть светильники по обеим сторонам зеркала или широкую фронтальную подсветку. Также учитываю цветопередачу источников света, чтобы оттенки кожи и косметики выглядели естественно."
      ],
      [
        55,
        85,
        "Входная зона · 100 лк",
        "У входа предусматриваю освещение пространства возле двери, чтобы было удобно найти выключатель, пройти в комнату и не задеть мебель. Светильник размещаю так, чтобы дверное полотно не перекрывало свет. Отдельное включение этой группы позволяет пользоваться входной зоной, не освещая всю спальню."
      ]
    ],
    "image": "case-dialux.webp",
    "icon": "brand-dialux.png"
  }
];
const techDialog = document.querySelector('.tech-dialog');
const caseImage = document.querySelector('#case-image');
const caseHotspots = document.querySelector('#case-hotspots');
const caseNotes = document.querySelector('#case-notes');
const caseCopy = techDialog.querySelector('.case-copy');
const casePrev = techDialog.querySelector('.case-prev');
const caseNext = techDialog.querySelector('.case-next');
let activeCase = 0;
let caseOpener = null;
function selectPoint(index, reveal = false) {
  [...caseHotspots.children, ...caseNotes.children].forEach(el => el.setAttribute('aria-pressed', String(Number(el.dataset.point) === index)));
  const row = caseNotes.children[index];
  if (reveal && row && techDialog.open) {
    // Прокручиваем только правую колонку, не окно и не страницу.
    const top = row.getBoundingClientRect().top - caseCopy.getBoundingClientRect().top + caseCopy.scrollTop - 8;
    caseCopy.scrollTo({ top, behavior: 'instant' });
  }
}
function showCase(index, selectedPoint = 0) {
  activeCase = index;
  const data = technologyProjects[index];
  document.querySelector('#case-program').textContent = data.name;
  const icon = document.querySelector('#case-icon');
  icon.hidden = false;
  icon.classList.toggle('dialux-logo', index === 5);
  icon.src = data.icon;
  document.querySelector('#case-type').textContent = data.type;
  document.querySelector('#tech-dialog-title').textContent = data.title;
  document.querySelector('#case-story').textContent = data.story;
  caseImage.src = data.image;
  caseImage.alt = data.title;
  caseHotspots.replaceChildren();
  caseNotes.replaceChildren();
  data.points.forEach(([x,y,title,note],i) => {
    const point = document.createElement('button');
    point.type = 'button'; point.className = 'case-point'; point.dataset.point = i;
    point.style.left = x + '%'; point.style.top = y + '%'; point.innerHTML = `<span class="case-point-dot">${i+1}</span>`;
    point.setAttribute('aria-label', title);
    point.addEventListener('click', () => selectPoint(i, true));
    caseHotspots.append(point);
    const row = document.createElement('button'); row.type = 'button'; row.className = 'case-note'; row.dataset.point = i;
    const num = document.createElement('span'); num.textContent = i+1;
    const body = document.createElement('div'); const heading = document.createElement('strong'); heading.textContent = title;
    const text = document.createElement('small'); text.textContent = note;
    body.append(heading,text); row.append(num,body); row.addEventListener('click', () => selectPoint(i)); caseNotes.append(row);
  });
  selectPoint(selectedPoint); casePrev.disabled = index === 0; caseNext.disabled = index === technologyProjects.length-1;
  caseCopy.scrollTop = 0;
  techDialog.scrollTop = 0;
}
document.querySelectorAll('.tech-open').forEach(button => button.addEventListener('click', () => {
  caseOpener = button;
  const selectedPoint = Number(button.dataset.point || 0);
  showCase(Number(button.dataset.tech), selectedPoint);
  techDialog.showModal();
  document.body.classList.add('modal-open');
  if (button.hasAttribute('data-point')) selectPoint(selectedPoint, true);
}));
casePrev.addEventListener('click', () => { if(activeCase>0) showCase(activeCase-1); });
caseNext.addEventListener('click', () => { if(activeCase<technologyProjects.length-1) showCase(activeCase+1); });
techDialog.querySelector('.case-close').addEventListener('click', () => techDialog.close());
techDialog.addEventListener('click', event => { if(event.target===techDialog) techDialog.close(); });
techDialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); caseOpener?.focus(); });
