
(() => {

const raw = `
poster|освоить инструменты графического редактора|разработайте рекламную карточку для типографии Print Studio.|формат A5, цветной фон, две фигуры, заголовок.|создайте документ формата A5^добавьте фон на отдельный слой^нарисуйте две геометрические фигуры^добавьте заголовок и сохраните проект|готовая карточка с читаемым заголовком и тремя независимыми слоями. сохраните XCF или PSD и экспортируйте PNG.|все элементы надо рисовать на одном слое~раздельные слои позволяют редактировать элементы независимо^ластик нужен для выбора цвета~для выбора цвета используется инструмент выбора цвета или пипетка^JPEG сохраняет все редактируемые слои~для сохранения слоев используется подходящий рабочий формат.|нарисуйте схему интерфейса редактора и подпишите пять инструментов.
logo|освоить построение векторных объектов|создайте векторный логотип вымышленной типографии.|круг, квадрат, две краски, текстовое название.|постройте основные геометрические фигуры^измените их заливку и обводку^объедините элементы в композицию^сохраните редактируемый векторный файл|логотип сохраняет четкие контуры при изменении размера. подготовьте SVG.|вектор состоит только из пикселей~вектор описывается геометрическими параметрами^SVG нельзя масштабировать~векторный SVG масштабируется без потери качества контуров^заливка и обводка всегда одинаковы~заливка и обводка имеют независимые параметры.|опишите построение логотипа с помощью трех фигур.
photo|научиться обрабатывать растровые изображения|подготовьте фотографию товара для каталога.|исходная фотография 1800 на 1200 пикселей.|откройте копию исходной фотографии^проверьте разрешение и кадрирование^исправьте яркость и контрастность^сохраните обработанное изображение|детали товара видны. при 300 PPI размер составляет 6 на 4 дюйма.|растровая картинка не имеет пикселей~растровая картинка состоит из пикселей^увеличение всегда добавляет настоящие детали~увеличение не создает автоматически реальные детали^JPEG полностью сохраняет прозрачность~JPEG не поддерживает обычную прозрачность изображения.|рассчитайте размер печати изображения 2400 на 1800 пикселей при 300 PPI.
type|освоить оформление текста|разработайте типографику афиши колледжа.|заголовок 32 pt, подзаголовок 18 pt, основной текст 11 pt.|создайте текстовые блоки^выберите читаемые гарнитуры^настройте размеры и выравнивание^проверьте контраст и композицию|афиша с четкой визуальной иерархией и читаемым текстом.|все надписи должны быть одного размера~разные размеры формируют визуальную иерархию^интерлиньяж обозначает цвет букв~интерлиньяж определяет расстояние между строками^светлый текст на белом всегда хорошо читается~для читаемости нужен достаточный контраст.|составьте пример оформления трех текстовых блоков.
layers|освоить слои и неразрушающее редактирование|создайте рекламный коллаж из фона, объекта и текста.|три слоя, маска, регулируемая непрозрачность.|создайте три независимых слоя^расположите объект поверх фона^добавьте маску объекта^проверьте видимость каждого слоя|коллаж с редактируемыми слоями и обратимым скрытием элементов.|черная область маски показывает весь слой~черная область маски скрывает его содержимое^маска обязательно уничтожает пиксели~маска позволяет скрывать пиксели без удаления^непрозрачность не влияет на видимость~непрозрачность регулирует видимость слоя.|объясните различия белого, черного и серого цветов маски.
files|научиться выбирать параметры экспорта|подготовьте рекламный макет для сайта и типографии.|веб-версия 1200 пикселей по ширине, печатная версия по требованиям производства.|сохраните редактируемый источник^подготовьте оптимизированное веб-изображение^выберите согласованные параметры печатного файла^проверьте оба экспортированных результата|две разные версии одного макета с подходящими форматами и размерами.|JPEG с низким качеством всегда лучше для печати~качество сжатия выбирается по назначению файла^PNG никогда не поддерживает прозрачность~PNG может поддерживать прозрачность^один формат подходит для любых задач~формат выбирают с учетом назначения.|сравните JPEG, PNG и PDF в таблице.
logo|освоить контуры и масштабирование|создайте набор векторных пиктограмм для навигации.|три пиктограммы: печать, компьютер, файл.|постройте простые замкнутые контуры^настройте одинаковую толщину линий^согласуйте пропорции всех пиктограмм^проверьте их при увеличении|три четкие пиктограммы единого стиля.|при увеличении вектор всегда распадается на крупные пиксели~векторные контуры рассчитываются заново^открытый контур обязательно является окружностью~открытый контур имеет начало и конец^опорные точки нельзя изменить~опорные точки можно редактировать.|нарисуйте три пиктограммы с пояснением их контуров.
logo|научиться создавать сложные векторные формы|постройте эмблему из пересекающихся геометрических фигур.|круг, прямоугольник, треугольник.|создайте исходные фигуры^выполните объединение контуров^вырежьте необходимую область^проверьте узлы итоговой формы|единый векторный объект без лишних элементов.|объединение всегда удаляет весь объект~объединение создает общую форму^вычитание добавляет все перекрывающиеся элементы~вычитание удаляет указанную область^лишние точки всегда облегчают редактирование~лишние точки могут усложнять редактирование.|объясните объединение, вычитание и пересечение фигур.
color|понять управление цветом|подготовьте фирменный цвет логотипа для печати.|экранный RGB-цвет и согласованный печатный профиль.|определите исходное цветовое пространство^выберите профиль реального процесса печати^выполните корректное преобразование^сравните результат с цветопробой|согласованный печатный оттенок с учетом ограничений цветового охвата.|RGB и CMYK всегда дают одинаковый результат~экран и печать имеют разные цветовые возможности^ICC не имеет отношения к цвету~ICC-профиль описывает воспроизведение цвета^яркие экранные цвета всегда точно печатаются~часть цветов может выходить за печатный охват.|объясните различия RGB и CMYK на двух примерах.
photo|научиться рассчитывать печатный размер растра|определите размеры изображения для журнальной печати.|изображение 3000 на 2400 пикселей, 300 PPI.|запишите исходное число пикселей^разделите ширину на 300^разделите высоту на 300^переведите полученные дюймы в сантиметры|10 на 8 дюймов, то есть 25,4 на 20,32 сантиметра.|PPI означает количество страниц~PPI обозначает плотность пикселей на дюйм^3000 разделить на 300 равно 100~3000 разделить на 300 равно 10^увеличение без учета качества всегда полезно~увеличение не гарантирует сохранение качества.|рассчитайте размер изображения 3600 на 2400 пикселей при 300 PPI.
photo|освоить тональную и цветовую коррекцию|улучшите недостаточно яркую фотографию товара.|исходное изображение с темными средними тонами.|изучите гистограмму изображения^отрегулируйте уровни или кривые^проверьте цветовой баланс^сравните исходную и обработанную версии|естественная фотография с различимыми деталями в светах и тенях.|гистограмма показывает название файла~гистограмма показывает распределение тональных значений^резкость следует всегда ставить на максимум~резкость надо регулировать без появления артефактов^потеря деталей является целью коррекции~коррекция должна сохранять значимые детали.|объясните назначение уровней, кривых и гистограммы.
layers|научиться использовать растровые маски|замените фон фотографии без удаления исходного объекта.|исходный объект и новый фон.|поместите изображения на разные слои^выделите основной объект^создайте и уточните маску^проверьте границы и освещение|аккуратный объект на новом фоне с сохраненными исходными пикселями.|маска и ластик выполняют одинаковое необратимое действие~маска обеспечивает обратимое скрытие^черный цвет маски полностью показывает объект~черный цвет маски скрывает объект^края выделения не влияют на результат~качество краев особенно важно при замене фона.|составьте алгоритм замены фона из пяти действий.
color|освоить принципы цветоделения|покажите распределение четырех триадных красок.|четыре компонента C, M, Y и K.|запишите обозначения четырех красок^разделите изображение на цветовые компоненты^изучите вклад каждого канала^проверьте состав черного текста|понятная схема четырех цветовых сепараций и их совместного результата.|CMYK содержит три экранные компоненты~CMYK содержит четыре печатных компонента^K обозначает красную краску~K обозначает черную краску^цветоделение не связано с печатью~цветоделение подготавливает компоненты для печатного процесса.|нарисуйте четыре канала CMYK и подпишите их.
print|понять технологический процесс цветоделения|составьте маршрут подготовки макета к офсетной печати.|цветной макет и требования типографии.|проверьте исходный файл^выполните согласованное цветовое преобразование^проанализируйте цветовые каналы^подготовьте файл для вывода и пробной печати|последовательная технологическая схема от исходного файла до проверенного оттиска.|цветоделение начинается с запуска полного тиража~сначала проверяют и подготавливают исходный файл^цветопроба не нужна~цветопроба помогает проверить ожидаемый результат^профиль можно выбрать случайным образом~профиль соответствует печатному процессу.|запишите последовательность подготовки макета к печати.
print|освоить создание и проверку сепараций|проверьте печатный макет с черным текстом и цветными объектами.|CMYK-каналы и один возможный смесевой цвет.|откройте просмотр сепараций^проверьте каждый канал отдельно^изучите состав черного текста и наложение^выполните предпечатную проверку|макет с корректным составом красок и предусмотренными сепарациями.|смесевые краски всегда состоят из CMYK в файле~смесевая краска может использоваться отдельным печатным компонентом^просмотр каналов бесполезен~просмотр помогает находить ошибки цветоделения^наложение не влияет на результат~параметры наложения влияют на печать.|объясните назначение отдельных печатных сепараций.
color|рассчитать компоненты CMYK и TAC|определите суммарное красочное покрытие темного участка.|C60 M50 Y40 K80.|запишите четыре значения покрытия^сложите значения C и M^добавьте Y и K^сравните сумму с установленным пределом процесса|TAC составляет 230 процентов. допустимость проверяется по требованиям типографии.|TAC равен значению только K~TAC равен сумме четырех компонентов^C60 M50 Y40 K80 дают 130 процентов~сумма этих компонентов составляет 230 процентов^любой материал допускает одинаковое покрытие~допустимое покрытие зависит от процесса и материала.|рассчитайте TAC для C70 M60 Y40 K90.
print|учитывать различные виды печати|сравните подготовку изображения для газетной и мелованной бумаги.|один макет и два разных печатных материала.|уточните технологию производства^определите свойства материалов^подберите соответствующие профили^проверьте результат на цветопробе|два согласованных варианта подготовки изображения для разных условий печати.|все печатные материалы одинаковы~материалы отличаются белизной и впитываемостью^один профиль подходит автоматически для любой печати~профиль выбирают по конкретному процессу^растискивание не влияет на тональность~растискивание влияет на воспроизведение тонов.|сравните офсетную, цифровую и флексографскую печать.
gray|подготовить черно-белое изображение|создайте выразительную черно-белую версию портрета.|цветной портрет с различными оттенками.|проанализируйте исходные цвета^выполните преобразование в градации серого^отрегулируйте тональный контраст^проверьте различимость важных деталей|портрет с сохраненными деталями и плавными тональными переходами.|черно-белая фотография имеет только два возможных тона~градации серого содержат различные уровни светлоты^удаление цвета всегда дает лучший результат~может понадобиться регулировка вклада цветовых каналов^в тенях не нужны детали~значимые детали в тенях необходимо сохранять.|объясните способы улучшения черно-белой фотографии.
photo|освоить коррекцию тонов при цветоделении|исправьте нежелательный оттенок изображения перед печатью.|фотография с недостаточным контрастом.|проверьте цветовой профиль^проанализируйте проблемные тональные области^выполните выборочную цветокоррекцию^сравните результат с цветопробой|откорректированное изображение без потери важных деталей.|насыщенность всегда нужно увеличивать максимально~насыщенность выбирают с учетом печатного охвата^можно игнорировать цветовой профиль~профиль важен для корректного воспроизведения цвета^корректировать все цвета всегда необходимо одинаково~выборочная коррекция позволяет изменять отдельные оттенки.|опишите корректировку фотографии с нежелательным оттенком.
quality|научиться находить ошибки цветоделения|проведите диагностику проблемного печатного макета.|неправильный серый цвет, цветные края текста, темные тени.|определите наблюдаемые дефекты^проверьте профиль и цветовые каналы^проверьте совмещение и наложение^исправьте причины и выполните повторную проверку|отчет с обнаруженными ошибками, причинами и способами исправления.|цветные края всегда являются нормой~цветные края могут указывать на проблемы совмещения^любую проблему решает увеличение яркости~способ исправления зависит от причины дефекта^перепроверять исправленный файл не нужно~после исправления необходим повторный контроль.|запишите три дефекта цветоделения и способы диагностики.
profile|освоить применение ICC-профилей|выберите цветовой профиль для печатного заказа.|исходная фотография RGB и условия печати.|определите исходный профиль^уточните целевой печатный процесс^выполните правильное преобразование^проверьте результат цветопробой|корректно подготовленный файл с согласованным профилем.|назначение и преобразование профиля всегда одно и то же~назначение меняет интерпретацию чисел, преобразование рассчитывает новые значения^ICC-профиль является шрифтом~ICC-профиль характеризует воспроизведение цвета^профиль не зависит от устройства~профиль связан с определенными условиями воспроизведения.|объясните разницу между назначением и преобразованием профиля.
template|научиться создавать предпечатные шаблоны|подготовьте шаблон листовки A5.|148 на 210 мм, условные вылеты 3 мм по требованиям задания.|создайте страницу нужного формата^установите заданные вылеты^разместите важные элементы в безопасной зоне^проверьте параметры итогового PDF|листовка с областью обрезки 148 на 210 мм и общим размером с вылетами 154 на 216 мм.|вылеты располагают только внутри линии реза~вылеты продолжаются за линию реза^важный текст безопасно ставить прямо на край~важный текст следует размещать внутри безопасной зоны^проверка шаблона не нужна~шаблон необходимо проверять перед экспортом.|рассчитайте размер листовки 100 на 150 мм с вылетами 3 мм.
pack|понять особенности печати упаковки и текстиля|разработайте техническое задание для печати этикетки.|цветной дизайн, материал, технический контур и возможная специальная краска.|уточните материал и технологию^согласуйте специальные печатные компоненты^отделите технические контуры^выполните проверку пробного образца|макет этикетки с согласованными цветами и правильно подготовленными технологическими элементами.|на темной ткани белая подложка никогда не используется~в некоторых технологиях белая подложка необходима^контур высечки всегда должен печататься как обычный рисунок~контур высечки подготавливают как отдельный технический элемент^свойства упаковочного материала не имеют значения~материал влияет на технологию и цветопередачу.|сравните подготовку графики для текстиля и упаковки.
quality|освоить контроль качества готового тиража|проверьте пробный печатный образец перед утверждением.|согласованный образец и контрольные цветовые поля.|проведите визуальное сравнение^проверьте четкость и совмещение^оцените цвет по согласованным измерениям^зафиксируйте результат проверки|отчет о соответствии образца утвержденным требованиям или перечень необходимых исправлений.|цвет одинаково выглядит при любом освещении~освещение влияет на визуальное восприятие цвета^спектрофотометр измеряет размер листа~спектрофотометр измеряет цветовые характеристики^тираж следует запускать без проверки дефектов~выявленные несоответствия необходимо исправить до утверждения тиража.|составьте список из пяти параметров контроля качества.
`;

const data=raw.trim().split(/\r?\n/).map(row=>{
    const [kind,goal,brief,input,steps,result,errors,homework]=row.split('|');

    return {
        kind,goal,brief,input,
        steps:steps.split('^'),
        result,
        errors:errors.split('^').map(pair=>pair.split('~')),
        homework
    };
});

if(data.length!==24) throw Error('Expected 24 topics');

if(data.some(x=>x.steps.length!==4||x.errors.length!==3)) {
    throw Error('Invalid topic structure');
}

if(typeof window==='undefined') {
    console.log('24 TOPICS / 96 GAME MODES READY');
    return;
}

const cap=s=>String(s||'').replace(
    /(^|[.!?]\s+)([\p{L}])/gu,
    (_,a,b)=>a+b.toLocaleUpperCase('ru')
);

const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
})[c]);

const txt=s=>esc(cap(s));

const colors=['#2563eb','#ea580c','#7c3aed'];

const gameCache=new Map();

function state(n) {

    if(gameCache.has(n)) return gameCache.get(n);

    let s;

    try {
        s=JSON.parse(localStorage.getItem('pm-game-pro-'+n));
    }catch{}

    if(!s || !Array.isArray(s.teams)) {
        s={
            team:0,
            mode:'blitz',
            teams:Array.from({length:3},()=>({
                score:0,
                blitz:{index:0,answers:{}},
                error:{index:0,answers:{}},
                order:[],
                chainDone:false,
                caseDone:false,
                reveal:false
            }))
        };
    }

    gameCache.set(n,s);

    return s;
}

function save(n,s) {
    try {
        localStorage.setItem('pm-game-pro-'+n,JSON.stringify(s));
    }catch{}
}

function shuffle(list,seed) {

    const arr=[...list];

    for(let i=arr.length-1;i>0;i--) {
        seed=(seed*9301+49297)%233280;
        const j=Math.floor(seed/233280*(i+1));
        [arr[i],arr[j]]=[arr[j],arr[i]];
    }

    return arr;
}

function termPairs(n) {

    const original=window.COURSE?.[n-1]?.terms;

    if(!Array.isArray(original)) return [];

    return original.map(t=>{

        if(Array.isArray(t)) return [t[0],t[1]];

        if(t && typeof t==='object') {
            return [
                t.term||t.name||t.word||t.title,
                t.definition||t.def||t.desc||t.text||t.description
            ];
        }

        return [];

    }).filter(t=>
        typeof t[0]==='string' && typeof t[1]==='string'
    );
}

function questions(n,mode) {

    const item=data[n-1];

    if(mode==='error') {

        return shuffle(item.errors.flatMap(([bad,good])=>[
            {
                q:bad,
                choices:[cap('верно'),cap('ошибка')],
                answer:cap('ошибка'),
                reason:good
            },
            {
                q:good,
                choices:[cap('верно'),cap('ошибка')],
                answer:cap('верно'),
                reason:good
            }
        ]),n*31);
    }

    const terms=termPairs(n);

    let items=terms.slice(0,3).map(([term,def],i)=>({
        q:def,
        choices:shuffle(terms.map(t=>t[0]),n*20+i),
        answer:term,
        reason:def
    })).filter(q=>q.choices.length>=2);

    if(items.length<3) {

        items=item.steps.slice(0,3).map((step,i)=>({
            q:`${cap('какое действие выполняется на шаге')} ${i+1}?`,
            choices:shuffle(item.steps,n*15+i),
            answer:step,
            reason:step
        }));
    }

    items.push(...item.errors.map(([bad,good],i)=>({
        q:cap('выберите правильное утверждение'),
        choices:shuffle([bad,good],n*22+i),
        answer:good,
        reason:good
    })));

    return items;
}

function visual(item,n) {

    const kind=item.kind;

    if(kind==='poster') return `
        <div class="pg-poster">
            <b>PRINT STUDIO</b>
            <div class="pg-poster-art"><i></i><i></i></div>
            <strong>${cap('дизайн и печать')}</strong>
            <small>${cap('образец композиции')}</small>
        </div>
    `;

    if(kind==='logo') return `
        <div class="pg-logo-demo">
            <div class="pg-logo-shape"><i></i><i></i></div>
            <b>PRINT LAB</b>
            <small>${cap('векторный образец')}</small>
        </div>
    `;

    if(kind==='photo'||kind==='gray') return `
        <div class="pg-comparison">
            <div>
                <div class="pg-photo-art pg-photo-before"></div>
                <b>${cap('до')}</b>
            </div>

            <div>
                <div class="pg-photo-art ${kind==='gray'?'pg-gray':''}"></div>
                <b>${cap('после')}</b>
            </div>
        </div>
        <small>${cap('схематический пример коррекции')}</small>
    `;

    if(kind==='type') return `
        <div class="pg-type-demo">
            <b>PRINTMEDIA</b>
            <strong>${cap('дизайн будущего')}</strong>
            <p>${cap('графика, типографика и технологии печати')}</p>
        </div>
    `;

    if(kind==='layers') return `
        <div class="pg-layer-demo">
            <span>${cap('фон')}</span>
            <span>${cap('объект')}</span>
            <span>${cap('текст')}</span>
        </div>
    `;

    if(kind==='color') return `
        <div class="pg-cmyk-demo">
            <span style="background:#06b6d4">C</span>
            <span style="background:#ec4899">M</span>
            <span style="background:#facc15;color:#172554">Y</span>
            <span style="background:#111827">K</span>
        </div>
        ${n===16?'<strong class="pg-big-result">60 + 50 + 40 + 80 = 230%</strong>':''}
    `;

    if(kind==='files') return `
        <div class="pg-process">
            <span>PSD / XCF</span>
            <b>↓</b>
            <div><span>JPEG / PNG</span><span>PDF</span></div>
        </div>
    `;

    if(kind==='template') return `
        <div class="pg-paper-demo">
            <div>${cap('линия реза')}
                <section>${cap('безопасная зона')}</section>
            </div>
        </div>
    `;

    if(kind==='pack') return `
        <div class="pg-pack-demo">
            <b>PRINT LAB</b>
            <i></i>
            <strong>${cap('макет этикетки')}</strong>
        </div>
    `;

    if(kind==='profile') return `
        <div class="pg-process">
            <span>RGB</span>
            <b>↓</b>
            <span>ICC</span>
            <b>↓</b>
            <span>CMYK</span>
        </div>
    `;

    return `
        <div class="pg-process">
            ${item.steps.map((s,i)=>`
                ${i?'<b>↓</b>':''}
                <span>${i+1}. ${txt(s)}</span>
            `).join('')}
        </div>
    `;
}

function practiceHTML(item,n) {

    return `
        <div class="pg-task-banner">
            <span>${cap('производственная задача')}</span>
            <h2>${txt(item.brief)}</h2>
            <p>${txt(item.input)}</p>
        </div>

        <div class="pg-practice-grid">

            <div>
                <h3>${cap('пошаговое выполнение')}</h3>

                <div class="pg-progress">
                    <span></span>
                </div>

                <p data-progress-text></p>

                ${item.steps.map((step,i)=>`
                    <label class="pg-step">
                        <input type="checkbox" data-pg-step="${i}">
                        <b>${i+1}</b>
                        <span>${txt(step)}</span>
                    </label>
                `).join('')}
            </div>

            <div class="pg-sample">
                <h3>${cap('образец результата')}</h3>
                ${visual(item,n)}
                <p>${txt(item.result)}</p>
            </div>

        </div>

        <div class="pg-quality">
            <h3>${cap('проверка качества')}</h3>
            <p>${cap('сравните свою работу с образцом. убедитесь, что все четыре этапа выполнены, а результат соответствует исходному заданию.')}</p>
        </div>

        <button class="pg-action" data-pg-board>
            ${cap('открыть интерактивную доску')}
        </button>
    `;
}

function bindPractice(host,n) {

    const checks=[...host.querySelectorAll('[data-pg-step]')];

    function updateProgress() {

        const values=checks.map(c=>c.checked);

        const count=values.filter(Boolean).length;

        host.querySelector('.pg-progress span').style.width=count*25+'%';

        host.querySelector('[data-progress-text]').textContent=
            cap('выполнено')+': '+count+' / 4';

        checks.forEach(c=>c.closest('label').classList.toggle('pg-done',c.checked));

        try{
            localStorage.setItem('pm-practice-pro-'+n,JSON.stringify(values));
        }catch{}
    }

    try {
        const old=JSON.parse(localStorage.getItem('pm-practice-pro-'+n)||'[]');
        checks.forEach((c,i)=>c.checked=!!old[i]);
    }catch{}

    checks.forEach(c=>c.onchange=updateProgress);

    updateProgress();

    const board=host.querySelector('[data-pg-board]');

    const original=[...document.querySelectorAll('button,a')].find(b=>
        !host.contains(b)&&/интерактивная доска/i.test(b.textContent)
    );

    if(original) board.onclick=()=>original.click();
    else board.hidden=true;
}

const modes=[
    ['blitz','⚡','термин-блиц','#2563eb'],
    ['chain','🔗','технологическая цепочка','#7c3aed'],
    ['error','🔎','найди ошибку','#ea580c'],
    ['case','🏆','кейс типографии','#059669']
];

function renderGame(host,n) {

    const s=state(n);
    const team=s.teams[s.team];
    const item=data[n-1];

    let screen='';

    if(s.mode==='blitz'||s.mode==='error') {

        const list=questions(n,s.mode);
        const progress=team[s.mode];
        const q=list[progress.index];

        if(!q) {

            screen=`
                <div class="pg-finish">
                    <strong>🏆</strong>
                    <h2>${cap('раунд завершен!')}</h2>
                    <p>${cap('выберите другую игру или команду.')}</p>
                </div>
            `;

        }else{

            const rec=progress.answers[progress.index];

            screen=`
                <div class="pg-question-top">
                    <span>${cap('вопрос')} ${progress.index+1} / ${list.length}</span>
                    <b>+10 ${cap('очков')}</b>
                </div>

                <div class="pg-question">
                    ${txt(q.q)}
                </div>

                <div class="pg-answers">
                    ${q.choices.map((choice,i)=>`
                        <button
                            data-pg-answer="${i}"
                            ${rec?'disabled':''}
                            class="${rec && choice===q.answer?'pg-correct':rec && rec.choice===i?'pg-wrong':''}"
                        >
                            <b>${String.fromCharCode(65+i)}</b>
                            ${txt(choice)}
                        </button>
                    `).join('')}
                </div>

                ${rec?`
                    <div class="pg-feedback ${rec.correct?'success':'failure'}">
                        <h3>${rec.correct?cap('правильно! +10 очков'):cap('неверно. разберем ответ.')}</h3>
                        <p>${txt(q.reason)}</p>
                    </div>

                    <button data-pg-next class="pg-action">
                        ${cap('следующий вопрос')} →
                    </button>
                `:''}
            `;
        }

    }else if(s.mode==='chain') {

        const order=team.order||[];

        const available=shuffle(
            item.steps.map((_,i)=>i),
            n*141+s.team*13+8
        );

        screen=`
            <h2>${cap('восстановите технологическую последовательность')}</h2>
            <p>${cap('нажимайте на действия в правильном порядке.')}</p>

            <div class="pg-chain-slots">
                ${item.steps.map((_,i)=>`
                    <div>
                        <b>${i+1}</b>
                        ${order[i]!==undefined?txt(item.steps[order[i]]):cap('выберите действие')}
                    </div>
                `).join('')}
            </div>

            <div class="pg-chain-options">
                ${available.filter(i=>!order.includes(i)).map(i=>`
                    <button data-pg-chain="${i}">${txt(item.steps[i])}</button>
                `).join('')}
            </div>

            ${team.chainDone?`
                <div class="pg-feedback success">
                    ${cap('правильная последовательность! +20 очков')}
                </div>
            `:`
                <div class="pg-game-tools">
                    <button data-pg-undo class="pg-action secondary">
                        ${cap('отменить действие')}
                    </button>

                    <button data-pg-check class="pg-action" ${order.length!==4?'disabled':''}>
                        ${cap('проверить')} · +20
                    </button>
                </div>

                <div data-chain-message></div>
            `}
        `;

    }else{

        screen=`
            <div class="pg-case">
                <span>${cap('задание для команды')}</span>
                <h2>${txt(item.brief)}</h2>
                <p>${txt(item.input)}</p>
                <p>${cap('обсудите решение и объясните преподавателю последовательность работы.')}</p>
            </div>

            <button class="pg-action" data-pg-reveal>
                ${cap('показать образец решения')}
            </button>

            ${team.reveal?`
                <div class="pg-feedback success">
                    <h3>${cap('ожидаемый результат')}</h3>
                    <p>${txt(item.result)}</p>
                    ${item.steps.map((step,i)=>`<p>${i+1}. ${txt(step)}</p>`).join('')}
                </div>

                <button class="pg-action" data-pg-award ${team.caseDone?'disabled':''}>
                    ${team.caseDone?cap('баллы начислены'):cap('преподаватель: начислить +15 очков')}
                </button>
            `:''}
        `;
    }

    host.innerHTML=`
        <div class="pg-game-header">
            <div>
                <span>PRINTMEDIA CHALLENGE</span>
                <h2>${cap('командный турнир')}</h2>
            </div>

            <button data-pg-reset class="pg-reset">
                ${cap('сбросить очки')}
            </button>
        </div>

        <div class="pg-teams">
            ${s.teams.map((t,i)=>`
                <button
                    data-pg-team="${i}"
                    style="--team-color:${colors[i]}"
                    class="${s.team===i?'pg-team-selected':''}"
                >
                    <span>${cap('команда')} ${i+1}</span>
                    <strong>${t.score}</strong>
                    <small>${cap('очков')}</small>
                </button>
            `).join('')}
        </div>

        <p class="pg-team-info">
            ${cap('сейчас играет команда')} ${s.team+1}
        </p>

        <div class="pg-modes">
            ${modes.map(([id,icon,label,color])=>`
                <button
                    data-pg-mode="${id}"
                    style="--mode-color:${color}"
                    class="${s.mode===id?'pg-mode-selected':''}"
                >
                    <span>${icon}</span>
                    ${txt(label)}
                </button>
            `).join('')}
        </div>

        <div class="pg-arena" style="--active-color:${colors[s.team]}">
            ${screen}
        </div>

        <div class="pg-game-rules">
            ${cap('выбирайте команду перед ответом. за правильные ответы очки начисляются автоматически. оценку кейса подтверждает преподаватель.')}
        </div>
    `;

    host.onclick=e=>{

        const btn=e.target.closest('button');

        if(!btn||!host.contains(btn)) return;

        const ds=btn.dataset;

        if(!Object.keys(ds).some(k=>k.startsWith('pg'))) return;

        e.stopPropagation();

        if(ds.pgTeam!==undefined) s.team=Number(ds.pgTeam);

        else if(ds.pgMode) s.mode=ds.pgMode;

        else if(ds.pgAnswer!==undefined) {

            const p=team[s.mode];

            const q=questions(n,s.mode)[p.index];

            if(!q || p.answers[p.index]) return;

            const i=Number(ds.pgAnswer);

            const correct=q.choices[i]===q.answer;

            p.answers[p.index]={choice:i,correct};

            if(correct) team.score+=10;
        }

        else if(ds.pgNext!==undefined) {
            team[s.mode].index++;
        }

        else if(ds.pgChain!==undefined) {

            const i=Number(ds.pgChain);

            if(!team.chainDone && !team.order.includes(i)) {
                team.order.push(i);
            }
        }

        else if(ds.pgUndo!==undefined) {

            if(!team.chainDone) team.order.pop();
        }

        else if(ds.pgCheck!==undefined) {

            if(team.chainDone || team.order.length!==4) return;

            if(team.order.every((v,i)=>v===i)) {
                team.chainDone=true;
                team.score+=20;
            }else{

                const message=host.querySelector('[data-chain-message]');

                message.className='pg-feedback failure';

                message.textContent=cap('порядок неверный. измените последовательность и попробуйте снова.');

                return;
            }
        }

        else if(ds.pgReveal!==undefined) {
            team.reveal=true;
        }

        else if(ds.pgAward!==undefined) {

            if(!team.caseDone && team.reveal) {
                team.caseDone=true;
                team.score+=15;
            }
        }

        else if(ds.pgReset!==undefined) {

            if(!confirm(cap('сбросить результаты всех трех команд?'))) return;

            gameCache.delete(n);

            try {
                localStorage.removeItem('pm-game-pro-'+n);
            }catch{}

            renderGame(host,n);

            return;
        }

        save(n,s);

        renderGame(host,n);
    };
}

function findStage() {

    const nodes=[...document.querySelectorAll('div,span,p,small,strong')];

    for(const el of nodes) {

        if(el.closest('dialog,.pg-guide')) continue;

        const text=el.textContent.trim();

        if(text.length>100) continue;

        const m=text.match(/^этап\s+([1-8])\s*\/\s*8/i);

        if(m) { const n=Number(m[1]); if(n===5) return null; return {number:n>5?n-1:n,badge:el}; }
    }

    return null;
}

function findNav() {

    const back=[...document.querySelectorAll('button,a')].find(b=>
        /^[^\p{L}]*назад\s*$/iu.test(b.textContent.trim())
    );

    if(!back) return null;

    let p=back.parentElement;

    while(p&&p!==document.body) {

        const buttons=[...p.querySelectorAll('button,a')];

        if(buttons.length<=12 && buttons.some(b=>/далее/i.test(b.textContent))) {
            return p;
        }

        p=p.parentElement;
    }

    return null;
}

function update() {

    const match=location.hash.match(/lesson-(\d+)/i);

    const old=document.getElementById('pg-main-guide');

    if(!match) {
        old?.remove();
        return;
    }

    const n=Number(match[1]);
    const item=data[n-1];
    const stage=findStage();

    if(!item||!stage) return;

    const key=n+':'+stage.number;

    if(old?.dataset.key===key) return;

    old?.remove();

    const heading=[...document.querySelectorAll('h2')].find(h=>
        !h.closest('dialog,.pm-deck,.pg-guide') &&
        Boolean(stage.badge.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_FOLLOWING)
    );

    if(!heading) return;

    const following=heading.nextElementSibling;

    const guide=document.createElement('section');

    guide.id='pg-main-guide';
    guide.className='pg-guide';
    guide.dataset.key=key;

    heading.after(guide);

    switch(stage.number) {

        case 1:
            guide.innerHTML=`
                <div class="pg-task-banner">
                    <span>${cap('цель занятия')}</span>
                    <h2>${txt(item.goal)}</h2>
                    <p>${cap('сегодня вы решите реальную профессиональную задачу:')} ${txt(item.brief)}</p>
                </div>
            `;
            break;

        case 2:
            guide.innerHTML=`
                <h3>${cap('что необходимо понять')}</h3>
                <p>${txt(item.goal)}.</p>
                <div class="pg-quality">
                    ${cap('изучите объяснения, разберите примеры и подготовьтесь к практической работе.')}
                </div>
            `;
            break;

        case 3:
            guide.innerHTML=`
                <h3>${cap('задание к видеоматериалу')}</h3>
                <p>${cap('обратите внимание на последовательность действий специалиста. после просмотра объясните, как выполнить следующую задачу:')}</p>
                <strong>${txt(item.brief)}</strong>
            `;
            break;

        case 4:

            guide.innerHTML=practiceHTML(item,n);

            if(
                following &&
                following.querySelectorAll('input[type="checkbox"]').length>=2 &&
                !following.querySelector('canvas,video')
            ) {
                following.classList.add('pg-hide-original');
            }

            bindPractice(guide,n);

            break;

        case 5:

            const nav=findNav();

            if(nav&&nav.parentElement===heading.parentElement) {

                let el=guide.nextElementSibling;

                while(el&&el!==nav) {
                    el.classList.add('pg-hide-original');
                    el=el.nextElementSibling;
                }
            }

            renderGame(guide,n);

            break;

        case 6:
            guide.innerHTML=`
                <h3>${cap('контроль знаний')}</h3>
                <p>${cap('внимательно прочитайте вопрос, выберите ответ и объясните, почему он правильный.')}</p>
            `;
            break;

        case 7:
            guide.innerHTML=`
                <div class="pg-quality">
                    <h3>${cap('результат занятия')}</h3>
                    <p>${txt(item.result)}</p>
                </div>

                <div class="pg-case">
                    <h3>${cap('самостоятельная письменная работа')}</h3>
                    <p>${txt(item.homework)}</p>
                </div>
            `;
            break;
    }
}

let pending=false;

new MutationObserver(()=>{

    if(pending) return;

    pending=true;

    requestAnimationFrame(()=>{
        pending=false;
        update();
    });

}).observe(document.body,{
    childList:true,
    subtree:true
});

window.addEventListener('hashchange',update);

update();

})();

