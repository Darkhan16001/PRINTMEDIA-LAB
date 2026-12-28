(() => {
const raw=`
app~CorelDRAW:логотип и этикетка~Photoshop:обработка фотографии~InDesign:верстка буклета|list~1:панель инструментов~7:свойства выбранного инструмента~8:панели команд~9:линейки|list~Pick:выделить объект~Shape:изменить контур~Crop:кадрировать фото|layers~фон:нижний слой~фотография:средний слой~текст:верхний слой|file~CDR:рабочий вектор~PSD:фото со слоями~PDF:печатная копия
vector~вектор:гладкий контур~растр:сетка пикселей|list~узел:точка контура~сегмент:линия между узлами~рычаг:управляет изгибом|shape~заливка:цвет внутри~абрис:линия по краю~толщина:ширина линии|list~Weld:объединение~Trim:вычитание~Intersect:общая область|file~CDR:редактирование~PDF:печать~SVG:веб
pixels~пиксель:одна цветная точка~изображение:сетка точек|flow~2400 px:ширина файла~300 PPI:плотность пикселей~20,32 см:ширина печати|photo~до:темное фото~после:скорректированная светлота|flow~дефект:найти пятно~Healing Brush:восстановить участок~100%:проверить края|file~PSD:рабочая копия~TIFF:по требованиям печати~JPEG:отдельно для веб
type~заголовок:основная мысль~подзаголовок:уточнение~абзац:подробности|type~акцент:самый крупный текст~информация:средний размер~детали:мелкий текст|list~кернинг:между парой букв~трекинг:между буквами группы~интерлиньяж:между строками|read~слабый контраст:трудно читать~четкий контраст:текст различим|flow~шрифт:проверить наличие~PDF:встроить по требованиям~просмотр:сравнить с макетом
layers~фон:основа~предмет:средний слой~надпись:поверх предмета|mask~белый:показать~черный:скрыть~серый:частичная видимость|compare~Opacity:прозрачность слоя~Multiply:затемнение~Screen:осветление|flow~оригинал:сохранить~Curves:слой коррекции~маска:ограничить действие|file~PSD:редактируемые слои~копия:результат для выдачи
flow~исходник:сохранить проект~выходной файл:выбрать назначение~проверка:открыть результат|file~JPEG:фотография~PNG:прозрачность~SVG:вектор|file~CDR:исходный проект~PDF/X:по требованиям типографии~ICC:согласованный профиль|flow~исходные пиксели:проверить размер~Resample:изменить при необходимости~JPEG:избежать лишнего сжатия|flow~размер:проверить~изображения:оценить~шрифты и вылеты:проверить PDF
vector~контур:математическая форма~растр:цветные пиксели|shape~открытый:два конца~замкнутый:единая граница|list~Bezier:построить путь~Shape:изменить узлы~контур:проверить плавность|shape~масштаб:пропорции~поворот:угол~положение:координаты|compare~визитка:малый логотип~вывеска:тот же большой логотип
shape~простая форма:геометрия~композиция:несколько фигур~силуэт:итоговая форма|list~Weld:общий силуэт~Trim:вычитание~Intersect:перекрытие|list~узел:положение~рычаг:кривизна~контур:плавность|clip~контейнер:форма~изображение:содержимое~PowerClip:видимая область|flow~контуры:проверить~CDR:сохранить~PDF:сравнить
compare~монитор:излучает свет~бумага:отражает свет|color~RGB:экранный цвет~CMYK:печатный цвет~spot:отдельная краска|compare~яркий экранный цвет:не всегда печатается~печатный оттенок:согласовать|flow~профиль источника:описание цветов~преобразование:расчет значений~профиль печати:целевой процесс|flow~монитор:калибровка~Soft Proof:симуляция~цветопроба:физическая проверка
pixels~растр:цветные точки~увеличение:видимая сетка|flow~3000 px:ширина~300 PPI:плотность~25,4 см:размер печати|compare~8 бит:256 уровней на канал~16 бит:больше градаций|compare~Resample выкл.:те же пиксели~Resample вкл.:новая сетка|list~Crop:кадрирование~Brush:рисование~Healing Brush:ретушь
chart~тени:слева~полутона:в центре~света:справа|photo~до:слабый контраст~после:скорректированный тон|photo~до:нежелательный оттенок~после:нейтральнее|compare~шум:случайные точки~резкость:четкие края~ореол:чрезмерная резкость|flow~100%:проверить детали~размер печати:оценить~профиль:согласовать
layers~фон:нижний слой~товар:средний слой~тень и текст:верхние элементы|mask~белый:видимый участок~черный:скрытый участок~серый:плавная прозрачность|mask~мягкий край:плавный переход~градиент:разная видимость~фон:проверка|flow~выделение:предмет~Select and Mask:края~маска:скрыть фон|layers~фон:пространство~предмет:масштаб и освещение~текст:оформление
channels~C:голубая~M:пурпурная~Y:желтая~K:черная|channels~C:канал голубой краски~M:канал пурпурной~Y:канал желтой~K:канал черной|compare~CMY:цветные краски~K:нейтральный черный|pixels~растровая точка:элемент печати~тон:плотность точек|flow~сепарации:открыть~краски:проверить отдельно~профиль:согласовать
flow~техзадание:материал и формат~исходник:качество~проверка:готовность|app~Photoshop:фото~CorelDRAW:графика~InDesign:макет|channels~C:голубой канал~M:пурпурный~Y:желтый~K:черный|flow~PDF:проверенный файл~RIP:растрирование~CTP:печатная форма|flow~пробный оттиск:сравнить~замечания:исправить~повторная проба:утвердить
channels~C:голубая форма~M:пурпурная~Y:желтая~K:черная|compare~CMYK:четыре триадные краски~spot:дополнительная отдельная краска|overprint~overprint:краски накладываются~knockout:нижняя область вырезается|list~Output Preview:просмотр~separations:отключать каналы~ink limit:следить за покрытием|flow~PDF/X:согласовать~сепарации:проверить~типография:передать
channels~C:голубая~M:пурпурная~Y:желтая~K:черная|ink~C:60%~M:50%~Y:40%~K:80%|compare~CMY:баланс цветных красок~K:нейтральные участки~ICC:учет процесса|flow~цветные краски:общая составляющая~GCR:частичная замена черным~профиль:расчет|compare~K100:мелкий черный текст~составной черный:крупная плашка
flow~офсет:печатная форма~цифровая:вывод с файла~флексо:гибкая форма|compare~мелованная бумага:гладкая поверхность~немелованная:иная впитываемость~пленка:другой материал|pixels~нормальная точка:заданный тон~увеличенная точка:растискивание|flow~профиль:выбрать под материал~цвета:проверить~TAC:согласовать|flow~типография:параметры~макет:проверка~проба:утверждение
gray~цвет:исходное фото~серый:одноцветный вариант|flow~Channel Mixer:вклад каналов~контраст:различимость~просмотр:сравнение|photo~до:слабый тональный диапазон~после:выразительные полутона|compare~черная краска:одна сепарация~spot:отдельная согласованная краска|flow~проба:напечатать~тон:сравнить~детали:проверить
flow~источник:найти цветовой сдвиг~коррекция:исправить~профиль:учесть печать|photo~до:темные полутона~после:скорректированный тон|mask~объект:выбранная область~маска:ограничение~коррекция:только внутри|photo~до:избыточная насыщенность~после:умеренный цвет|flow~Soft Proof:симуляция~цветопроба:сравнение~PSD:сохранить исходник
flow~исходный профиль:проверить~целевой профиль:согласовать~цвет:сравнить|photo~до:слишком темные тени~после:видимые детали|register~совмещенные краски:четкая буква~несовмещение:цветные края|overprint~overprint:наложение~knockout:выворотка|flow~найти дефект:диагностика~исправить источник:экспорт~Preflight:повторный контроль
flow~RGB:источник~ICC:описание цвета~CMYK:целевой процесс|compare~Assign Profile:значения остаются~Convert to Profile:значения пересчитываются|flow~тестовая шкала:напечатать~спектрофотометр:измерить~программа профилирования:рассчитать|compare~relative:своя стратегия охвата~perceptual:иная стратегия~цветопроба:выбор по задаче|flow~монитор:настройка~Soft Proof:имитация~физическая проба:подтверждение
bleed~вылеты:за линию реза~страница:формат изделия~поля:безопасная зона|bleed~красная линия:вылет~черная линия:рез~фиолетовая линия:поля|type~заголовок:первая рамка~изображение:фотоблок~текст:колонки|flow~образцы цветов:единая палитра~ICC:условия печати~PDF/X:экспорт|flow~Preflight:проверить шрифты~связи:проверить фото~PDF:проверить вылеты
compare~текстиль:ткань~упаковка:форма изделия~техзадание:спецификация|layers~темная ткань:основа~белая подложка:если нужна~цветное изображение:поверх|flow~линия высечки:контур~сгиб:специальная линия~макет:графика|compare~стык:границы красок~перекрытие:компенсация зазора~контроль:по технологии|flow~образец материала:выбрать~пробный оттиск:проверить~стойкость:оценить
flow~исходник:контроль~PDF:предпечатная проверка~оттиск:физическое измерение|compare~образец:эталон~оттиск:проверка~освещение:одинаковые условия|flow~спектрофотометр:измерить цвет~Delta E:рассчитать отличие~допуск:сравнить с заданием|flow~совмещение:проверить~растр:оценить~пятна и полосы:найти|flow~несоответствие:зафиксировать~исправление:согласовать~повторная проба:проверить
`;

const data=raw.trim().split(/\r?\n/).map(line=>line.split('|').map(cell=>{
    const [mode,...parts]=cell.split('~');
    return {
        mode,
        items:parts.map(s=>{
            const i=s.indexOf(':');
            return [s.slice(0,i),s.slice(i+1)]
        })
    };
}));

if(data.length!==24 || data.some(r=>r.length!==5 || r.some(v=>v.items.length<2 || v.items.some(x=>!x[0]||!x[1])))){
    throw Error('Invalid visual data');
}

const cap=s=>s.replace(/^\p{L}/u,x=>x.toLocaleUpperCase('ru'));

const esc=s=>String(s).replace(/[&<>"']/g,x=>({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
})[x]);

const C='https://product.corel.com/help/CorelDRAW/540227992/Main/EN/Documentation/';
const N='https://product.corel.com/help/CorelDRAW/540111148/CorelDRAW-en/';
const T='https://www.coreldraw.com/static/cdgs/images/learn/tutorials/common-shapes-and-text/';
const A='https://helpx-prod.scene7.com/is/image/HelpxProd/';

const cs='https://www.coreldraw.com/en/learn/tutorials/common-shapes-and-text/';
const ps='https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/crop-straighten/crop-photos.html';
const id='https://helpx.adobe.com/ro/indesign/how-to/set-print-bleed.html';
const ac='https://helpx.adobe.com/acrobat/desktop/print-documents/manage-color-and-print-quality/previewing-output-acrobat-pro.html';

const shots={
    '1-2':[C+'images/CorelDRAW-loc-wkspc-app-windowDRAW.jpg',C+'CorelDRAW-CorelDRAW-application-window.html','CorelDRAW: рабочее окно. найдите обозначенные элементы 1, 7, 8 и 9.'],
    '1-3':[A+'Photoshop-workspace-with-the-Crop-tool-active--sho?$pjpeg$&jpegSize=200&wid=1253',ps,'Photoshop: рамка Crop ограничивает область будущей фотографии.'],
    '2-2':[N+'images/CorelDRAW-loc-shaping-curve-comps.png',N+'CorelDRAW-Curve-objects.html','CorelDRAW: узлы, сегменты и управляющие рычаги кривой.'],
    '4-1':[T+'add-text-inside-banner-shape.jpg',cs,'CorelDRAW: текст помещен внутрь векторной фигуры.'],
    '8-1':[T+'arrow-shape-glyph-handle-drag.jpg',cs,'CorelDRAW: управляющий маркер изменяет форму стрелки.'],
    '8-2':['https://product.corel.com/help/Common/CDGS/540227992/Shared/CorelDRAW-shaping-weld-example.png',C+'CorelDRAW-Welding-and-intersecting-objects.html','CorelDRAW: пример объединения векторных объектов.'],
    '15-4':[A+'output-preview?$png$&jpegSize=100&wid=425',ac,'Acrobat Pro: окно проверки красочных сепараций PDF.'],
    '22-2':[A+'set-print-bleed_step1?$pjpeg$&jpegSize=300&wid=1800',id,'InDesign: красная граница вылета, черная граница страницы, фиолетовая линия полей.'],
    '22-5':[A+'set-print-bleed_step6?$pjpeg$&jpegSize=300&wid=1800',id,'InDesign: настройки вылетов и меток при экспорте PDF.']
};

const colors=['#00b9d6','#ec4899','#facc15','#202938'];

function art(mode,j,key,desc){
    if(mode==='app'){
        if(/Photoshop/i.test(key))return '<img class="pv-thumb" src="assets/images/studio.jpg" alt="">';
        if(/InDesign/i.test(key))return '<div class="pv-page"><i></i><i></i><i></i></div>';
        return '<div class="pv-logo"><i></i><b></b></div>';
    }
    if(mode==='file')return '<div class="pv-file">'+esc(key)+'</div>';
    if(mode==='vector'||mode==='pixels')return '<div class="pv-symbol '+(mode==='vector'&&j===0?'pv-smooth':'pv-grid')+'"><i></i></div>';
    if(mode==='shape')return '<div class="pv-shape pv-shape-'+j+'"><i></i></div>';
    if(mode==='layers')return '<div class="pv-layer pv-layer-'+j+'">'+(j===2?'Aa':j===1?'&#9679;':'')+'</div>';
    if(mode==='mask')return '<div class="pv-mask pv-mask-'+j+'"><i></i></div>';
    if(mode==='photo'||mode==='gray')return '<img class="pv-thumb pv-photo-'+mode+' pv-photo-'+j+'" src="assets/images/studio.jpg" alt="">';
    if(mode==='type')return '<div class="pv-letter pv-letter-'+j+'">Aa</div>';
    if(mode==='ink')return '<div class="pv-ink"><i style="width:'+parseInt(desc,10)+'%;background:'+colors[j]+'"></i></div>';
    if(mode==='read'||mode==='register')return '<div class="pv-demo-text pv-'+mode+'-'+j+'">Aa</div>';
    if(mode==='overprint')return '<div class="pv-over pv-over-'+j+'"><i></i><b></b></div>';
    if(mode==='clip')return '<div class="pv-clip pv-clip-'+j+'"><i></i></div>';
    if(mode==='channels')return '<div class="pv-swatch" style="background:'+colors[j]+'">'+esc(key)+'</div>';
    if(mode==='color')return '<div class="pv-color pv-color-'+j+'"></div>';
    if(mode==='bleed')return '<div class="pv-paper pv-paper-'+j+'"><i></i></div>';
    if(mode==='chart')return '<div class="pv-chart pv-chart-'+j+'"><i></i><i></i><i></i><i></i><i></i></div>';
    return '';
}

const hints={
    app:'выбор программы зависит от того, какой результат нужен.',
    flow:'читайте по стрелкам: от исходной задачи к результату.',
    file:'формат файла выбирают по назначению.',
    vector:'сравните гладкую геометрию и сетку пикселей.',
    pixels:'растр состоит из отдельных цветных элементов.',
    layers:'порядок элементов показан от нижнего слоя к верхнему.',
    mask:'условная схема маски, а не интерфейс программы.',
    photo:'учебная имитация обработки одной фотографии.',
    gray:'учебное сравнение цветного и одноцветного изображения.',
    type:'визуальный порядок чтения задается размером и расположением текста.',
    channels:'четыре отдельные краски используются в триадной печати.',
    ink:'учебный расчет суммарного покрытия: 60 + 50 + 40 + 80 = 230%.',
    bleed:'учебная схема границ; фактические размеры уточняют в типографии.',
    chart:'условное расположение тонов от темных к светлым.',
    shape:'условные геометрические примеры.',
    color:'цвета на экране показаны приблизительно; это не цветопроба.'
};

window.PM_VISUAL_HTML=(n,i)=>{
    const v=data[n-1]?.[i];
    if(!v)return '';

    const shot=shots[n+'-'+(i+1)];

    const source=shot?
        '<div class="pv-source">'+
        '<a href="'+esc(shot[1])+'" target="_blank" rel="noopener">'+
        '<img src="'+esc(shot[0])+'" alt="'+esc(shot[2])+'" loading="lazy" onerror="this.closest(\'.pv-source\').hidden=true">'+
        '</a><p>'+esc(cap(shot[2]))+'</p>'+
        '<a href="'+esc(shot[1])+'" target="_blank" rel="noopener">'+cap('официальная иллюстрация')+'</a></div>'
        :'';

    return '<figure class="pv-figure" data-pv="'+n+'-'+(i+1)+'">'+
        '<h3>'+cap('наглядный пример')+'</h3>'+source+
        '<div class="pv-gridcards pv-mode-'+v.mode+'">'+
        v.items.map(([label,desc],j)=>
            '<div class="pv-card">'+
            art(v.mode,j,label,desc)+
            '<strong>'+esc(cap(label))+'</strong>'+
            '<span>'+esc(cap(desc))+'</span></div>'
        ).join('')+'</div>'+
        (hints[v.mode]?'<figcaption>'+esc(cap(hints[v.mode]))+'</figcaption>':'')+
        '</figure>';
};

window.PM_VISUAL_INTERACTIVE=(n,i)=>({
    '2-1':'vector',
    '10-1':'raster',
    '13-2':'color',
    '16-1':'color'
}[n+'-'+(i+1)]||'');

})();
