/*---------------------------------------------------------------------------------------------
 * SU10 Platform — Department HTML Content
 * Self-contained HTML templates for each department.
 * No external resources — everything is inline CSS + data.
 *--------------------------------------------------------------------------------------------*/

export type DepartmentId = 'pto' | 'tender' | 'estimate' | 'supply' | 'objects' | 'reports' | 'ai-chat';

export const DEPARTMENT_NAMES: Record<DepartmentId, string> = {
	pto:      'Отдел ПТО',
	tender:   'Тендерный отдел',
	estimate: 'Сметный отдел',
	supply:   'Снабжение',
	objects:  'Объекты',
	reports:  'Отчёты',
	'ai-chat': 'AI Ассистент',
};

const BASE_CSS = `
<style>
*{box-sizing:border-box;margin:0;padding:0}
body,html{height:100%;font-family:'Segoe UI',system-ui,sans-serif;background:#F4F6FA;color:#1A2233}
.su10{display:flex;flex-direction:column;height:100%;min-height:100vh}
.su10-hdr{background:#1B3A6B;color:#fff;padding:14px 24px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;gap:16px}
.su10-hdr-left{display:flex;align-items:center;gap:12px}
.su10-hdr-icon{font-size:22px}
.su10-hdr-title{font-size:17px;font-weight:700}
.su10-hdr-sub{font-size:12px;opacity:.7;margin-top:2px}
.su10-btn{background:#E85D04;color:#fff;border:none;border-radius:6px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.su10-btn:hover{background:#c84e03}
.su10-btn-outline{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,0.5);border-radius:6px;padding:6px 14px;font-size:12px;cursor:pointer}
.su10-btn-outline:hover{background:rgba(255,255,255,0.1)}
.su10-toolbar{padding:10px 24px;background:#fff;border-bottom:1px solid #E0E6F0;display:flex;gap:10px;align-items:center;flex-shrink:0;flex-wrap:wrap}
.su10-search{border:1px solid #D0D7E3;border-radius:6px;padding:7px 12px;font-size:13px;outline:none;width:280px;transition:border-color .15s}
.su10-search:focus{border-color:#1B3A6B}
.su10-select{border:1px solid #D0D7E3;border-radius:6px;padding:7px 10px;font-size:13px;outline:none;background:#fff;cursor:pointer}
.su10-content{flex:1;overflow:auto;padding:20px 24px}
.su10-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-bottom:20px}
.su10-stat{background:#fff;border-radius:10px;padding:16px 20px;box-shadow:0 1px 3px rgba(0,0,0,.06);border-left:4px solid #1B3A6B}
.su10-stat-v{font-size:26px;font-weight:800;color:#1B3A6B;line-height:1.1}
.su10-stat-l{font-size:11px;color:#6B7A96;margin-top:4px;text-transform:uppercase;letter-spacing:.03em}
.su10-stat.orange{border-left-color:#E85D04}.su10-stat.green{border-left-color:#2E7D32}.su10-stat.red{border-left-color:#C62828}
.su10-stat.orange .su10-stat-v{color:#E85D04}.su10-stat.green .su10-stat-v{color:#2E7D32}.su10-stat.red .su10-stat-v{color:#C62828}
.su10-table-wrap{background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.06)}
table{width:100%;border-collapse:collapse}
th{background:#1B3A6B;color:#fff;padding:10px 14px;text-align:left;font-size:12px;font-weight:600;white-space:nowrap}
td{padding:10px 14px;font-size:13px;border-bottom:1px solid #F0F3F8;vertical-align:middle}
tr:last-child td{border-bottom:none}
tr:hover td{background:#F7F9FC;cursor:pointer}
.badge{display:inline-block;padding:2px 10px;border-radius:20px;font-size:11px;font-weight:600;white-space:nowrap}
.b-green{background:#E8F5E9;color:#2E7D32}
.b-blue{background:#E3F2FD;color:#1565C0}
.b-orange{background:#FFF3E0;color:#E65100}
.b-red{background:#FFEBEE;color:#C62828}
.b-gray{background:#ECEFF1;color:#546E7A}
.b-purple{background:#F3E5F5;color:#6A1B9A}
.su10-empty{text-align:center;padding:48px;color:#9EA8B8}
.su10-card-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
.su10-card{background:#fff;border-radius:10px;padding:20px;box-shadow:0 1px 3px rgba(0,0,0,.06);border:1.5px solid #E8EDF5;transition:border-color .15s,transform .1s}
.su10-card:hover{border-color:#1B3A6B;transform:translateY(-2px);cursor:pointer}
.su10-card-hdr{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px}
.su10-card-title{font-size:14px;font-weight:700;color:#1A2233}
.su10-card-meta{font-size:12px;color:#6B7A96;margin-bottom:8px}
.su10-progress-wrap{background:#E8EDF5;border-radius:4px;height:6px;overflow:hidden;margin:10px 0 6px}
.su10-progress{background:#1B3A6B;height:100%;border-radius:4px;transition:width .3s}
.su10-progress.done{background:#2E7D32}
.su10-progress.warn{background:#E85D04}
.su10-card-footer{display:flex;justify-content:space-between;font-size:12px;color:#6B7A96;margin-top:8px}
</style>
`;

/* ─── ПТО ──────────────────────────────────────────────────── */
const HTML_PTO = `${BASE_CSS}
<div class="su10">
  <div class="su10-hdr">
    <div class="su10-hdr-left">
      <span class="su10-hdr-icon">📐</span>
      <div>
        <div class="su10-hdr-title">Отдел ПТО</div>
        <div class="su10-hdr-sub">Технические задания, чертежи, согласования</div>
      </div>
    </div>
    <div style="display:flex;gap:8px">
      <button class="su10-btn-outline" data-action="import">Загрузить чертёж</button>
      <button class="su10-btn" data-action="create">+ Создать ТЗ</button>
    </div>
  </div>
  <div class="su10-toolbar">
    <input class="su10-search" placeholder="🔍  Поиск по документу, объекту...">
    <select class="su10-select" data-filter="status"><option value="">Все статусы</option><option>На согласовании</option><option>Согласовано</option><option>На доработке</option><option>Архив</option></select>
    <select class="su10-select" data-filter="type"><option value="">Все типы</option><option>ТЗ</option><option>Чертёж</option><option>ПСД</option><option>ИРД</option></select>
  </div>
  <div class="su10-content">
    <div class="su10-stats">
      <div class="su10-stat"><div class="su10-stat-v">47</div><div class="su10-stat-l">Документов всего</div></div>
      <div class="su10-stat orange"><div class="su10-stat-v">12</div><div class="su10-stat-l">На согласовании</div></div>
      <div class="su10-stat green"><div class="su10-stat-v">28</div><div class="su10-stat-l">Согласовано</div></div>
      <div class="su10-stat red"><div class="su10-stat-v">7</div><div class="su10-stat-l">На доработке</div></div>
    </div>
    <div class="su10-table-wrap">
      <table>
        <thead><tr><th>#</th><th>Наименование</th><th>Объект</th><th>Тип</th><th>Статус</th><th>Ответственный</th><th>Дата</th></tr></thead>
        <tbody>
          <tr><td>001</td><td>ТЗ на монтаж вентиляции корп. Б</td><td>ЖК «Речной»</td><td><span class="badge b-blue">ТЗ</span></td><td><span class="badge b-orange">На согласовании</span></td><td>Иванов А.В.</td><td>08.04.2026</td></tr>
          <tr><td>002</td><td>Чертёж фундамента секция 3</td><td>ТЦ «Центральный»</td><td><span class="badge b-purple">Чертёж</span></td><td><span class="badge b-green">Согласовано</span></td><td>Петрова М.С.</td><td>05.04.2026</td></tr>
          <tr><td>003</td><td>ПСД на прокладку кабельных трасс</td><td>Склад А-7</td><td><span class="badge b-gray">ПСД</span></td><td><span class="badge b-red">На доработке</span></td><td>Сидоров К.Н.</td><td>03.04.2026</td></tr>
          <tr><td>004</td><td>ТЗ на устройство кровли</td><td>ЖК «Речной»</td><td><span class="badge b-blue">ТЗ</span></td><td><span class="badge b-green">Согласовано</span></td><td>Иванов А.В.</td><td>01.04.2026</td></tr>
          <tr><td>005</td><td>Рабочая документация ИТП</td><td>Котельная №3</td><td><span class="badge b-purple">Чертёж</span></td><td><span class="badge b-orange">На согласовании</span></td><td>Козлов Д.О.</td><td>29.03.2026</td></tr>
          <tr><td>006</td><td>ТЗ электроснабжение секции 1-4</td><td>ТЦ «Центральный»</td><td><span class="badge b-blue">ТЗ</span></td><td><span class="badge b-green">Согласовано</span></td><td>Петрова М.С.</td><td>27.03.2026</td></tr>
          <tr><td>007</td><td>Проект водоснабжения корп. В</td><td>ЖК «Речной»</td><td><span class="badge b-gray">ПСД</span></td><td><span class="badge b-red">На доработке</span></td><td>Сидоров К.Н.</td><td>25.03.2026</td></tr>
          <tr><td>008</td><td>ИРД — разрешение на строительство</td><td>Склад А-7</td><td><span class="badge b-blue">ИРД</span></td><td><span class="badge b-green">Согласовано</span></td><td>Иванов А.В.</td><td>20.03.2026</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>`;

/* ─── ТЕНДЕРНЫЙ ─────────────────────────────────────────────── */
const HTML_TENDER = `${BASE_CSS}
<div class="su10">
  <div class="su10-hdr">
    <div class="su10-hdr-left">
      <span class="su10-hdr-icon">📋</span>
      <div>
        <div class="su10-hdr-title">Тендерный отдел</div>
        <div class="su10-hdr-sub">Тендерная документация, протоколы, заявки</div>
      </div>
    </div>
    <div style="display:flex;gap:8px">
      <button class="su10-btn-outline" data-action="export">Экспорт</button>
      <button class="su10-btn" data-action="create">+ Новый тендер</button>
    </div>
  </div>
  <div class="su10-toolbar">
    <input class="su10-search" placeholder="🔍  Поиск по тендеру, заказчику...">
    <select class="su10-select" data-filter="status"><option value="">Все статусы</option><option>Подготовка</option><option>Подача заявки</option><option>Рассмотрение</option><option>Выиграли</option><option>Проиграли</option></select>
  </div>
  <div class="su10-content">
    <div class="su10-stats">
      <div class="su10-stat"><div class="su10-stat-v">23</div><div class="su10-stat-l">Тендеров за год</div></div>
      <div class="su10-stat green"><div class="su10-stat-v">14</div><div class="su10-stat-l">Выиграно</div></div>
      <div class="su10-stat red"><div class="su10-stat-v">6</div><div class="su10-stat-l">Проиграно</div></div>
      <div class="su10-stat orange"><div class="su10-stat-v">₽ 847 млн</div><div class="su10-stat-l">Сумма контрактов</div></div>
    </div>
    <div class="su10-table-wrap">
      <table>
        <thead><tr><th>Номер</th><th>Наименование тендера</th><th>Заказчик</th><th>НМЦ</th><th>Срок подачи</th><th>Статус</th><th>Исполнитель</th></tr></thead>
        <tbody>
          <tr><td>Т-2026-042</td><td>Строительство жилого корпуса 4, 2 очередь</td><td>ДСК «Развитие»</td><td>₽ 124 800 000</td><td>15.04.2026</td><td><span class="badge b-orange">Подача заявки</span></td><td>Белова О.Р.</td></tr>
          <tr><td>Т-2026-038</td><td>Реконструкция теплосети Ленинский р-н</td><td>МУП «Теплосеть»</td><td>₽ 67 300 000</td><td>20.04.2026</td><td><span class="badge b-blue">Подготовка</span></td><td>Кузьмин П.А.</td></tr>
          <tr><td>Т-2026-031</td><td>Отделочные работы ТЦ «Северный»</td><td>ООО «Ритейл Про»</td><td>₽ 43 500 000</td><td>10.04.2026</td><td><span class="badge b-purple">Рассмотрение</span></td><td>Белова О.Р.</td></tr>
          <tr><td>Т-2026-027</td><td>Благоустройство территории жилого комплекса</td><td>АО «СтройИнвест»</td><td>₽ 18 700 000</td><td>01.04.2026</td><td><span class="badge b-green">Выиграли</span></td><td>Кузьмин П.А.</td></tr>
          <tr><td>Т-2026-019</td><td>Монтаж системы вентиляции завода</td><td>ПАО «МашЗавод»</td><td>₽ 29 400 000</td><td>25.03.2026</td><td><span class="badge b-green">Выиграли</span></td><td>Белова О.Р.</td></tr>
          <tr><td>Т-2026-015</td><td>Строительство складского комплекса</td><td>ООО «ЛогиСтор»</td><td>₽ 89 200 000</td><td>15.03.2026</td><td><span class="badge b-red">Проиграли</span></td><td>Кузьмин П.А.</td></tr>
          <tr><td>Т-2025-104</td><td>Капремонт административного здания</td><td>Администрация г. N</td><td>₽ 12 600 000</td><td>20.12.2025</td><td><span class="badge b-green">Выиграли</span></td><td>Белова О.Р.</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>`;

/* ─── СМЕТНЫЙ ───────────────────────────────────────────────── */
const HTML_ESTIMATE = `${BASE_CSS}
<div class="su10">
  <div class="su10-hdr">
    <div class="su10-hdr-left">
      <span class="su10-hdr-icon">💰</span>
      <div>
        <div class="su10-hdr-title">Сметный отдел</div>
        <div class="su10-hdr-sub">Сметы, ресурсные ведомости, лимиты затрат</div>
      </div>
    </div>
    <div style="display:flex;gap:8px">
      <button class="su10-btn-outline" data-action="export">Экспорт в Excel</button>
      <button class="su10-btn" data-action="create">+ Новая смета</button>
    </div>
  </div>
  <div class="su10-toolbar">
    <input class="su10-search" placeholder="🔍  Поиск по объекту, шифру...">
    <select class="su10-select" data-filter="status"><option value="">Все статусы</option><option>Черновик</option><option>На проверке</option><option>Утверждена</option><option>Принята заказчиком</option></select>
    <select class="su10-select" data-filter="type"><option value="">Все виды</option><option>Локальная</option><option>Объектная</option><option>Сводная</option></select>
  </div>
  <div class="su10-content">
    <div class="su10-stats">
      <div class="su10-stat"><div class="su10-stat-v">34</div><div class="su10-stat-l">Смет в работе</div></div>
      <div class="su10-stat orange"><div class="su10-stat-v">8</div><div class="su10-stat-l">На проверке</div></div>
      <div class="su10-stat green"><div class="su10-stat-v">₽ 2.1 млрд</div><div class="su10-stat-l">Общий объём</div></div>
      <div class="su10-stat"><div class="su10-stat-v">19</div><div class="su10-stat-l">Утверждено</div></div>
    </div>
    <div class="su10-table-wrap">
      <table>
        <thead><tr><th>Шифр</th><th>Наименование сметы</th><th>Объект</th><th>Вид</th><th>Сумма (руб.)</th><th>Статус</th><th>Исполнитель</th><th>Дата</th></tr></thead>
        <tbody>
          <tr><td>С-ЖК-001</td><td>Монолитные работы корп. А</td><td>ЖК «Речной»</td><td><span class="badge b-blue">Локальная</span></td><td style="font-weight:700">48 320 000</td><td><span class="badge b-orange">На проверке</span></td><td>Орлов В.М.</td><td>07.04.2026</td></tr>
          <tr><td>С-ЖК-002</td><td>Наружные инженерные сети</td><td>ЖК «Речной»</td><td><span class="badge b-purple">Объектная</span></td><td style="font-weight:700">22 150 000</td><td><span class="badge b-green">Утверждена</span></td><td>Лебедева С.И.</td><td>05.04.2026</td></tr>
          <tr><td>С-ТЦ-007</td><td>Отделочные работы 1-3 этаж</td><td>ТЦ «Центральный»</td><td><span class="badge b-blue">Локальная</span></td><td style="font-weight:700">31 800 000</td><td><span class="badge b-green">Принята заказчиком</span></td><td>Орлов В.М.</td><td>02.04.2026</td></tr>
          <tr><td>С-СК-001</td><td>Общестроительные работы</td><td>Склад А-7</td><td><span class="badge b-blue">Локальная</span></td><td style="font-weight:700">67 400 000</td><td><span class="badge b-gray">Черновик</span></td><td>Лебедева С.И.</td><td>01.04.2026</td></tr>
          <tr><td>С-КТ-003</td><td>Монтаж котельного оборудования</td><td>Котельная №3</td><td><span class="badge b-blue">Локальная</span></td><td style="font-weight:700">14 750 000</td><td><span class="badge b-orange">На проверке</span></td><td>Орлов В.М.</td><td>29.03.2026</td></tr>
          <tr><td>С-ЖК-SVD</td><td>Сводный расчёт по объекту</td><td>ЖК «Речной»</td><td><span class="badge b-gray">Сводная</span></td><td style="font-weight:700">182 400 000</td><td><span class="badge b-green">Утверждена</span></td><td>Орлов В.М.</td><td>25.03.2026</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>`;

/* ─── СНАБЖЕНИЕ ─────────────────────────────────────────────── */
const HTML_SUPPLY = `${BASE_CSS}
<div class="su10">
  <div class="su10-hdr">
    <div class="su10-hdr-left">
      <span class="su10-hdr-icon">📦</span>
      <div>
        <div class="su10-hdr-title">Снабжение</div>
        <div class="su10-hdr-sub">Заявки на материалы, поставщики, склад</div>
      </div>
    </div>
    <div style="display:flex;gap:8px">
      <button class="su10-btn-outline" data-action="suppliers">Поставщики</button>
      <button class="su10-btn" data-action="create">+ Новая заявка</button>
    </div>
  </div>
  <div class="su10-toolbar">
    <input class="su10-search" placeholder="🔍  Поиск по позиции, объекту...">
    <select class="su10-select" data-filter="status"><option value="">Все статусы</option><option>Ожидает</option><option>Заказано</option><option>В пути</option><option>Получено</option><option>Отменено</option></select>
    <select class="su10-select" data-filter="priority"><option value="">Приоритет</option><option>Срочно</option><option>Высокий</option><option>Обычный</option></select>
  </div>
  <div class="su10-content">
    <div class="su10-stats">
      <div class="su10-stat"><div class="su10-stat-v">89</div><div class="su10-stat-l">Заявок за месяц</div></div>
      <div class="su10-stat orange"><div class="su10-stat-v">23</div><div class="su10-stat-l">Ожидают обработки</div></div>
      <div class="su10-stat blue" style="border-left-color:#1565C0"><div class="su10-stat-v" style="color:#1565C0">14</div><div class="su10-stat-l">В пути</div></div>
      <div class="su10-stat green"><div class="su10-stat-v">52</div><div class="su10-stat-l">Получено</div></div>
    </div>
    <div class="su10-table-wrap">
      <table>
        <thead><tr><th>№ Заявки</th><th>Позиция</th><th>Объект</th><th>Кол-во</th><th>Поставщик</th><th>Статус</th><th>Срок</th><th>Приоритет</th></tr></thead>
        <tbody>
          <tr><td>ЗМ-2026-312</td><td>Арматура А500С ø16мм</td><td>ЖК «Речной»</td><td>48 т</td><td>ООО «МеталлТорг»</td><td><span class="badge b-orange">Заказано</span></td><td>12.04.2026</td><td><span class="badge b-red">Срочно</span></td></tr>
          <tr><td>ЗМ-2026-311</td><td>Цемент ПЦ500 Д0, мешки 50кг</td><td>Склад А-7</td><td>240 мш</td><td>АО «ЦементМасс»</td><td><span class="badge b-blue">В пути</span></td><td>10.04.2026</td><td><span class="badge b-orange">Высокий</span></td></tr>
          <tr><td>ЗМ-2026-309</td><td>Кирпич керамический рядовой</td><td>ТЦ «Центральный»</td><td>12 000 шт</td><td>ООО «КерамПлюс»</td><td><span class="badge b-green">Получено</span></td><td>05.04.2026</td><td><span class="badge b-gray">Обычный</span></td></tr>
          <tr><td>ЗМ-2026-307</td><td>Труба ПП 110мм, SDR 17</td><td>ЖК «Речной»</td><td>320 п.м.</td><td>ООО «ПолиПайп»</td><td><span class="badge b-orange">Ожидает</span></td><td>18.04.2026</td><td><span class="badge b-orange">Высокий</span></td></tr>
          <tr><td>ЗМ-2026-304</td><td>Плиты OSB-3, 2500×1250×12мм</td><td>Склад А-7</td><td>180 шт</td><td>ООО «ЛесПром»</td><td><span class="badge b-blue">В пути</span></td><td>09.04.2026</td><td><span class="badge b-gray">Обычный</span></td></tr>
          <tr><td>ЗМ-2026-299</td><td>Кабель ВВГнг(А)-LS 3×2.5</td><td>Котельная №3</td><td>2 400 м</td><td>ООО «ЭлектроТрейд»</td><td><span class="badge b-green">Получено</span></td><td>01.04.2026</td><td><span class="badge b-gray">Обычный</span></td></tr>
          <tr><td>ЗМ-2026-295</td><td>Утеплитель KNAUF 100мм</td><td>ТЦ «Центральный»</td><td>640 м²</td><td>АО «ТеплоСтрой»</td><td><span class="badge b-green">Получено</span></td><td>28.03.2026</td><td><span class="badge b-gray">Обычный</span></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>`;

/* ─── ОБЪЕКТЫ ───────────────────────────────────────────────── */
const HTML_OBJECTS = `${BASE_CSS}
<style>
.prog-pct{font-size:11px;color:#6B7A96;text-align:right}
</style>
<div class="su10">
  <div class="su10-hdr">
    <div class="su10-hdr-left">
      <span class="su10-hdr-icon">🏗️</span>
      <div>
        <div class="su10-hdr-title">Строительные объекты</div>
        <div class="su10-hdr-sub">Все объекты компании, сроки, бюджеты</div>
      </div>
    </div>
    <div style="display:flex;gap:8px">
      <button class="su10-btn-outline" data-action="map">На карте</button>
      <button class="su10-btn" data-action="create">+ Новый объект</button>
    </div>
  </div>
  <div class="su10-toolbar">
    <input class="su10-search" placeholder="🔍  Поиск по объекту, адресу...">
    <select class="su10-select" data-filter="status"><option value="">Все статусы</option><option>Активный</option><option>Приостановлен</option><option>Завершён</option></select>
  </div>
  <div class="su10-content">
    <div class="su10-stats">
      <div class="su10-stat"><div class="su10-stat-v">8</div><div class="su10-stat-l">Активных объектов</div></div>
      <div class="su10-stat green"><div class="su10-stat-v">3</div><div class="su10-stat-l">Завершены в 2026</div></div>
      <div class="su10-stat orange"><div class="su10-stat-v">₽ 4.2 млрд</div><div class="su10-stat-l">Портфель</div></div>
      <div class="su10-stat"><div class="su10-stat-v">247</div><div class="su10-stat-l">Сотрудников занято</div></div>
    </div>
    <div class="su10-card-grid">
      <div class="su10-card" data-obj="rechnoy">
        <div class="su10-card-hdr"><div class="su10-card-title">ЖК «Речной»</div><span class="badge b-green">Активный</span></div>
        <div class="su10-card-meta">📍 ул. Речная, 47 • Генподряд</div>
        <div class="su10-card-meta">Заказчик: АО «СтройИнвест» • Сдача: 31.12.2026</div>
        <div class="prog-pct">62%</div>
        <div class="su10-progress-wrap"><div class="su10-progress" style="width:62%"></div></div>
        <div class="su10-card-footer"><span>Бюджет: ₽ 1 840 млн</span><span>Исполнитель: Иванов А.В.</span></div>
      </div>
      <div class="su10-card" data-obj="tc">
        <div class="su10-card-hdr"><div class="su10-card-title">ТЦ «Центральный»</div><span class="badge b-orange">В работе</span></div>
        <div class="su10-card-meta">📍 пр. Ленина, 12 • Субподряд</div>
        <div class="su10-card-meta">Заказчик: ООО «РитейлПро» • Сдача: 30.06.2026</div>
        <div class="prog-pct">78%</div>
        <div class="su10-progress-wrap"><div class="su10-progress warn" style="width:78%"></div></div>
        <div class="su10-card-footer"><span>Бюджет: ₽ 340 млн</span><span>Исполнитель: Петрова М.С.</span></div>
      </div>
      <div class="su10-card" data-obj="sklad">
        <div class="su10-card-hdr"><div class="su10-card-title">Склад А-7</div><span class="badge b-blue">Начало работ</span></div>
        <div class="su10-card-meta">📍 пос. Западный, уч. 7 • Генподряд</div>
        <div class="su10-card-meta">Заказчик: ООО «ЛогиСтор» • Сдача: 30.09.2026</div>
        <div class="prog-pct">23%</div>
        <div class="su10-progress-wrap"><div class="su10-progress" style="width:23%"></div></div>
        <div class="su10-card-footer"><span>Бюджет: ₽ 890 млн</span><span>Исполнитель: Козлов Д.О.</span></div>
      </div>
      <div class="su10-card" data-obj="koteln">
        <div class="su10-card-hdr"><div class="su10-card-title">Котельная №3</div><span class="badge b-orange">В работе</span></div>
        <div class="su10-card-meta">📍 ул. Промышленная, 5 • Субподряд</div>
        <div class="su10-card-meta">Заказчик: МУП «Теплосеть» • Сдача: 31.08.2026</div>
        <div class="prog-pct">45%</div>
        <div class="su10-progress-wrap"><div class="su10-progress" style="width:45%"></div></div>
        <div class="su10-card-footer"><span>Бюджет: ₽ 127 млн</span><span>Исполнитель: Сидоров К.Н.</span></div>
      </div>
      <div class="su10-card" data-obj="blag">
        <div class="su10-card-hdr"><div class="su10-card-title">Благоустройство ЖК «Южный»</div><span class="badge b-green">Активный</span></div>
        <div class="su10-card-meta">📍 мкр. Южный • Генподряд</div>
        <div class="su10-card-meta">Заказчик: АО «ЮгРейс» • Сдача: 15.10.2026</div>
        <div class="prog-pct">33%</div>
        <div class="su10-progress-wrap"><div class="su10-progress" style="width:33%"></div></div>
        <div class="su10-card-footer"><span>Бюджет: ₽ 48 млн</span><span>Исполнитель: Козлов Д.О.</span></div>
      </div>
      <div class="su10-card" data-obj="admin">
        <div class="su10-card-hdr"><div class="su10-card-title">Капремонт Администрации</div><span class="badge b-green">Завершён</span></div>
        <div class="su10-card-meta">📍 пл. Советская, 1</div>
        <div class="su10-card-meta">Заказчик: Администрация • Сдача: 01.03.2026</div>
        <div class="prog-pct">100%</div>
        <div class="su10-progress-wrap"><div class="su10-progress done" style="width:100%"></div></div>
        <div class="su10-card-footer"><span>Бюджет: ₽ 12.6 млн</span><span>Исполнитель: Белова О.Р.</span></div>
      </div>
    </div>
  </div>
</div>`;

/* ─── ОТЧЁТЫ ────────────────────────────────────────────────── */
const HTML_REPORTS = `${BASE_CSS}
<style>
.rep-section{background:#fff;border-radius:10px;padding:20px 24px;box-shadow:0 1px 3px rgba(0,0,0,.06);margin-bottom:16px}
.rep-section h3{font-size:14px;font-weight:700;color:#1B3A6B;margin-bottom:16px;border-bottom:2px solid #E8EDF5;padding-bottom:8px}
.rep-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.rep-btn{display:flex;align-items:center;gap:10px;background:#F4F6FA;border:1.5px solid #E0E6F0;border-radius:8px;padding:12px 14px;cursor:pointer;transition:border-color .15s,background .15s;text-align:left}
.rep-btn:hover{border-color:#1B3A6B;background:#EBF0FA}
.rep-btn-icon{font-size:20px;flex-shrink:0}
.rep-btn-label{font-size:13px;font-weight:600;color:#1A2233}
.rep-btn-sub{font-size:11px;color:#6B7A96;margin-top:1px}
.pf-row{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #F0F3F8}
.pf-row:last-child{border-bottom:none}
.pf-label{flex:1;font-size:13px;color:#1A2233}
.pf-plan{width:120px;text-align:right;font-size:13px;color:#6B7A96}
.pf-fact{width:120px;text-align:right;font-size:13px;font-weight:700;color:#1A2233}
.pf-delta{width:80px;text-align:right;font-size:12px;font-weight:700}
.pf-plus{color:#2E7D32}.pf-minus{color:#C62828}
</style>
<div class="su10">
  <div class="su10-hdr">
    <div class="su10-hdr-left">
      <span class="su10-hdr-icon">📊</span>
      <div>
        <div class="su10-hdr-title">Аналитика и отчёты</div>
        <div class="su10-hdr-sub">Сводки, план-факт, показатели</div>
      </div>
    </div>
    <div style="display:flex;gap:8px">
      <button class="su10-btn" data-action="refresh">Обновить данные</button>
    </div>
  </div>
  <div class="su10-content">
    <div class="su10-stats">
      <div class="su10-stat"><div class="su10-stat-v">₽ 847 млн</div><div class="su10-stat-l">Выручка 2026</div></div>
      <div class="su10-stat green"><div class="su10-stat-v">61%</div><div class="su10-stat-l">Выполнение плана</div></div>
      <div class="su10-stat orange"><div class="su10-stat-v">8</div><div class="su10-stat-l">Активных объектов</div></div>
      <div class="su10-stat"><div class="su10-stat-v">247</div><div class="su10-stat-l">Человек на объектах</div></div>
    </div>
    <div class="rep-section">
      <h3>📤 Быстрый экспорт</h3>
      <div class="rep-grid">
        <button class="rep-btn" data-action="rep-monthly"><span class="rep-btn-icon">📅</span><div><div class="rep-btn-label">Месячный отчёт</div><div class="rep-btn-sub">Апрель 2026</div></div></button>
        <button class="rep-btn" data-action="rep-cash"><span class="rep-btn-icon">💵</span><div><div class="rep-btn-label">Движение средств</div><div class="rep-btn-sub">XLSX, с разбивкой</div></div></button>
        <button class="rep-btn" data-action="rep-tender"><span class="rep-btn-icon">📋</span><div><div class="rep-btn-label">Сводка по тендерам</div><div class="rep-btn-sub">2026 год</div></div></button>
        <button class="rep-btn" data-action="rep-supply"><span class="rep-btn-icon">📦</span><div><div class="rep-btn-label">Отчёт снабжения</div><div class="rep-btn-sub">Апрель 2026</div></div></button>
        <button class="rep-btn" data-action="rep-progress"><span class="rep-btn-icon">🏗️</span><div><div class="rep-btn-label">Ход строительства</div><div class="rep-btn-sub">По объектам</div></div></button>
        <button class="rep-btn" data-action="rep-kpi"><span class="rep-btn-icon">📈</span><div><div class="rep-btn-label">KPI сотрудников</div><div class="rep-btn-sub">Квартал 1, 2026</div></div></button>
      </div>
    </div>
    <div class="rep-section">
      <h3>📊 План-факт по объектам (апрель 2026, тыс. руб.)</h3>
      <div class="pf-row" style="font-weight:700;color:#6B7A96;font-size:11px">
        <div class="pf-label">ОБЪЕКТ</div>
        <div class="pf-plan">ПЛАН</div>
        <div class="pf-fact">ФАКТ</div>
        <div class="pf-delta">Δ%</div>
      </div>
      <div class="pf-row"><div class="pf-label">ЖК «Речной»</div><div class="pf-plan">84 000</div><div class="pf-fact">79 400</div><div class="pf-delta pf-minus">−5.5%</div></div>
      <div class="pf-row"><div class="pf-label">ТЦ «Центральный»</div><div class="pf-plan">22 000</div><div class="pf-fact">24 800</div><div class="pf-delta pf-plus">+12.7%</div></div>
      <div class="pf-row"><div class="pf-label">Склад А-7</div><div class="pf-plan">41 000</div><div class="pf-fact">38 200</div><div class="pf-delta pf-minus">−6.8%</div></div>
      <div class="pf-row"><div class="pf-label">Котельная №3</div><div class="pf-plan">8 500</div><div class="pf-fact">9 100</div><div class="pf-delta pf-plus">+7.1%</div></div>
      <div class="pf-row"><div class="pf-label">Благоустройство</div><div class="pf-plan">3 200</div><div class="pf-fact">3 100</div><div class="pf-delta pf-minus">−3.1%</div></div>
      <div class="pf-row" style="border-top:2px solid #1B3A6B;margin-top:4px;padding-top:12px;font-weight:700">
        <div class="pf-label" style="color:#1B3A6B">ИТОГО</div>
        <div class="pf-plan" style="color:#1B3A6B">158 700</div>
        <div class="pf-fact" style="color:#1B3A6B">154 600</div>
        <div class="pf-delta pf-minus">−2.6%</div>
      </div>
    </div>
  </div>
</div>`;

/* ─── AI CHAT ───────────────────────────────────────────────── */
export const HTML_AI_CHAT = `${BASE_CSS}
<style>
.chat-root{display:flex;flex-direction:column;height:100vh;background:#1e1e2e;color:#cdd6f4;font-family:'Segoe UI',sans-serif}
.chat-hdr{background:#181825;padding:14px 20px;border-bottom:1px solid #313244;display:flex;align-items:center;gap:10px;flex-shrink:0}
.chat-hdr-icon{font-size:22px}
.chat-hdr-title{font-size:16px;font-weight:700;color:#cdd6f4}
.chat-hdr-sub{font-size:11px;color:#6c7086;margin-top:2px}
.chat-ctx{padding:6px 16px;background:#11111b;border-bottom:1px solid #313244;font-size:11px;color:#6c7086;flex-shrink:0;min-height:28px;display:flex;align-items:center}
.chat-list{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}
.chat-list::-webkit-scrollbar{width:6px}.chat-list::-webkit-scrollbar-track{background:transparent}.chat-list::-webkit-scrollbar-thumb{background:#45475a;border-radius:3px}
.msg-user{background:#45475a;border-radius:12px 12px 4px 12px;padding:10px 14px;font-size:13px;align-self:flex-end;max-width:80%;word-wrap:break-word;line-height:1.5}
.msg-ai{background:#313244;border-radius:12px 12px 12px 4px;padding:10px 14px;font-size:13px;align-self:flex-start;max-width:90%;word-wrap:break-word;line-height:1.6;white-space:pre-wrap}
.msg-ai.loading{color:#6c7086;font-style:italic}
.msg-ai.error{background:#3b1d1d;color:#f38ba8}
.chat-input-area{padding:10px 16px;border-top:1px solid #313244;display:flex;gap:8px;align-items:flex-end;flex-shrink:0}
#su10-chat-input{flex:1;background:#313244;border:1.5px solid #45475a;border-radius:8px;color:#cdd6f4;padding:10px 12px;font-size:13px;font-family:inherit;resize:none;line-height:1.5;outline:none;transition:border-color .15s;min-height:42px;max-height:120px}
#su10-chat-input:focus{border-color:#89b4fa}
#su10-chat-input::placeholder{color:#6c7086}
#su10-send-btn{background:#89b4fa;color:#1e1e2e;border:none;border-radius:8px;padding:10px 16px;font-size:15px;font-weight:700;cursor:pointer;flex-shrink:0;transition:background .15s}
#su10-send-btn:hover{background:#74a8f6}
#su10-send-btn:disabled{background:#45475a;cursor:not-allowed}
.chat-welcome{text-align:center;padding:32px 16px;color:#6c7086}
.chat-welcome-icon{font-size:48px;margin-bottom:12px}
.chat-welcome-title{font-size:16px;font-weight:700;color:#cdd6f4;margin-bottom:8px}
.chat-welcome-sub{font-size:13px;line-height:1.6}
.chat-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;justify-content:center}
.chat-chip{background:#313244;border:1.5px solid #45475a;border-radius:20px;padding:6px 14px;font-size:12px;color:#cdd6f4;cursor:pointer;transition:border-color .15s}
.chat-chip:hover{border-color:#89b4fa;color:#89b4fa}
.key-badge{display:inline-block;background:#313244;border:1px solid #45475a;border-radius:4px;padding:1px 6px;font-size:11px;font-family:monospace;color:#a6e3a1;margin:0 2px}
</style>
<div class="chat-root">
  <div class="chat-hdr">
    <span class="chat-hdr-icon">🤖</span>
    <div>
      <div class="chat-hdr-title">СУ10 AI Ассистент</div>
      <div class="chat-hdr-sub">Powered by Gemini • строительные документы и сметы</div>
    </div>
  </div>
  <div class="chat-ctx" id="su10-ctx-bar">📄 Откройте файл — AI увидит его содержимое как контекст</div>
  <div class="chat-list" id="su10-chat-list">
    <div class="chat-welcome">
      <div class="chat-welcome-icon">🏗️</div>
      <div class="chat-welcome-title">СУ10 AI готов к работе</div>
      <div class="chat-welcome-sub">Задайте вопрос по открытому файлу или строительной тематике.<br>Для переписывания выделенного текста используйте <span class="key-badge">Ctrl+K</span></div>
      <div class="chat-chips">
        <span class="chat-chip" data-prompt="Проверь смету на типичные ошибки">Проверить смету</span>
        <span class="chat-chip" data-prompt="Составь сопроводительное письмо к тендерной заявке">Письмо к тендеру</span>
        <span class="chat-chip" data-prompt="Какие документы нужны для начала строительства?">Пакет документов</span>
        <span class="chat-chip" data-prompt="Объясни этот раздел простыми словами">Объясни раздел</span>
      </div>
    </div>
  </div>
  <div class="chat-input-area">
    <textarea id="su10-chat-input" placeholder="Спросите о смете, тендере, чертеже... (Enter — отправить, Shift+Enter — перенос строки)" rows="1"></textarea>
    <button id="su10-send-btn" title="Отправить (Enter)">➤</button>
  </div>
</div>`;

export function getDepartmentContent(dept: DepartmentId): string {
	switch (dept) {
		case 'pto':      return HTML_PTO;
		case 'tender':   return HTML_TENDER;
		case 'estimate': return HTML_ESTIMATE;
		case 'supply':   return HTML_SUPPLY;
		case 'objects':  return HTML_OBJECTS;
		case 'reports':  return HTML_REPORTS;
		case 'ai-chat':  return HTML_AI_CHAT;
		default:         return `<div style="padding:40px;text-align:center;color:#6B7A96">Модуль "${dept}" в разработке</div>`;
	}
}
