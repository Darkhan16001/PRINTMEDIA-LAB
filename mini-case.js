
(() => {

const raw=`
клиент просит заменить фон рекламного макета, но сохранить заголовок и логотип. объясните, как организовать рабочий документ и сохранить возможность дальнейших изменений.|фон, заголовок и логотип размещают на независимых слоях. исходный проект сохраняют в редактируемом формате.
типографии нужен один логотип для визитки и двухметрового баннера. какое изображение следует выбрать и почему?|векторное изображение позволяет изменять масштаб без потери качества геометрических контуров.
фотография имеет размеры 2400 на 1500 пикселей. рассчитайте размер печати при разрешении 300 PPI.|2400 / 300 = 8 дюймов. 1500 / 300 = 5 дюймов. размер составляет 20,32 на 12,7 сантиметра.
афиша содержит пять одинаково крупных заголовков и светлый текст на белом фоне. предложите три улучшения.|создать главный заголовок, уменьшить второстепенный текст и обеспечить достаточный контраст с фоном.
дизайнер удалил часть фотографии ластиком, но заказчик попросил вернуть исходное изображение. какой способ работы был бы более удобным?|использование маски позволяет скрывать области изображения без удаления исходных пикселей.
заказчик просит отправить логотип для сайта и печати. какие форматы вы предложите?|для сайта подойдет SVG или PNG в зависимости от задачи. для печати следует подготовить согласованный векторный PDF или другой требуемый формат.
необходимо изменить форму векторного значка, не создавая его заново. какие элементы контура нужно отредактировать?|опорные точки и управляющие маркеры кривых позволяют изменять геометрию объекта.
из двух перекрывающихся фигур нужно оставить только их общую область. какую операцию следует применить?|операцию пересечения контуров.
яркий неоновый цвет логотипа на мониторе выглядит значительно спокойнее после печати. объясните возможную причину.|часть экранных RGB-цветов находится за пределами цветового охвата конкретного печатного процесса.
изображение имеет размеры 3600 на 2400 пикселей. определите печатный размер при 300 PPI.|3600 / 300 = 12 дюймов. 2400 / 300 = 8 дюймов. размер составляет 30,48 на 20,32 сантиметра.
после сильного увеличения контраста светлые участки фотографии стали полностью белыми. как исправить проблему?|вернуться к исходному изображению или корректирующему слою и уменьшить воздействие на светлые тона. потерянные при необратимой обработке детали могут не восстановиться.
при замене фона портрета появились грубые края вокруг волос. какие инструменты помогут улучшить результат?|уточнение выделения, редактирование маски и аккуратная настройка полупрозрачных краев.
мелкий черный текст состоит из четырех компонентов CMYK. какую проблему это может вызвать при печати?|при несовмещении красок могут появляться цветные края. для мелкого текста часто используют K100 согласно требованиям производства.
оператор получил цветной макет без информации о профиле и разрешении. можно ли сразу выводить печатные формы?|нет. необходимо сначала проверить параметры документа, цветовое пространство, разрешение и требования печати.
макет этикетки содержит CMYK и дополнительную смесевую краску. сколько отдельных красочных компонентов предусмотрено?|пять компонентов, если технология предусматривает отдельную печать смесевой краской.
суммарное покрытие участка составляет C70 M60 Y40 K90. установленный для задания предел равен 240 процентам. определите превышение.|70 + 60 + 40 + 90 = 260 процентов. превышение составляет 20 процентных пунктов. требуется корректная подготовка по согласованному профилю.
один макет необходимо напечатать на газетной и мелованной бумаге. почему нельзя автоматически использовать одинаковые настройки?|материалы различаются впитываемостью, белизной и условиями воспроизведения цвета. параметры подготовки выбирают для каждого процесса.
после преобразования цветной фотографии в черно-белую два важных объекта почти слились. что можно изменить?|отрегулировать вклад исходных цветовых каналов и тональный контраст, чтобы объекты различались по светлоте.
на фотографии присутствует нежелательный желтый оттенок только в светлых областях. стоит ли изменять все цвета одинаково?|нет. предпочтительна выборочная коррекция проблемного тонального диапазона с последующей проверкой результата.
на пробном оттиске появились цветные края мелких букв. какие параметры следует проверить?|состав красок текста, совмещение печатных компонентов и настройки наложения.
дизайнер назначил произвольный ICC-профиль вместо преобразования изображения. в чем заключается ошибка?|назначение профиля изменяет интерпретацию цветовых чисел. преобразование рассчитывает новые значения с учетом целевого пространства.
листовка имеет формат A4 размером 210 на 297 мм. для задания предусмотрены вылеты 3 мм с каждой стороны. рассчитайте общий размер.|210 + 6 = 216 мм. 297 + 6 = 303 мм. общий размер составляет 216 на 303 мм.
цветной рисунок готовится для черной футболки. какую дополнительную технологическую особенность необходимо согласовать?|необходимость белой подложки зависит от технологии печати и материала. ее следует согласовать до подготовки сепараций.
по условиям контрольного задания допустимое различие Delta E составляет не более 3. измеренный результат равен 4,5. можно ли принять образец?|по указанному критерию образец не соответствует требованиям. необходимо выяснить причину и выполнить повторную проверку.
`;

const cases=raw.trim().split(/\r?\n/).map(line=>line.split('|'));

if(cases.length!==24) throw Error('Expected 24 mini cases');

if(typeof window==='undefined') {
    console.log('24 MINI CASES READY');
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

const clocks=new Map();

function clock(n) {

    if(!clocks.has(n)) {
        clocks.set(n,{seconds:300,deadline:0});
    }

    return clocks.get(n);
}

function secondsLeft(c) {

    return c.deadline
        ? Math.max(0,Math.ceil((c.deadline-Date.now())/1000))
        : c.seconds;
}

function updateClock() {

    const section=document.getElementById('pm-extra-case');

    if(!section) return;

    const c=clock(Number(section.dataset.lesson));

    const left=secondsLeft(c);

    if(left===0) {
        c.seconds=0;
        c.deadline=0;
    }

    section.querySelector('[data-mini-clock]').textContent=
        String(Math.floor(left/60)).padStart(2,'0')+
        ':'+
        String(left%60).padStart(2,'0');

    section.querySelector('[data-mini-start]').textContent=
        c.deadline?cap('пауза'):cap('старт');

    section.querySelector('.pm-mini-progress span').style.width=
        left/300*100+'%';
}

function render(n) {

    const [question,answer]=cases[n-1];

    const section=document.createElement('section');

    section.className='pm-mini-case';
    section.id='pm-extra-case';
    section.dataset.lesson=n;

    section.innerHTML=`
        <div class="pm-mini-head">
            <div>
                <span>${cap('дополнительное задание')}</span>
                <h2>💡 ${cap('профессиональный мини-кейс')}</h2>
            </div>
            <b>5 ${cap('минут')}</b>
        </div>

        <div class="pm-mini-plan">
            <div><strong>2 ${cap('мин')}</strong>${cap('анализ задачи')}</div>
            <div><strong>2 ${cap('мин')}</strong>${cap('решение')}</div>
            <div><strong>1 ${cap('мин')}</strong>${cap('проверка')}</div>
        </div>

        <div class="pm-mini-task">
            <h3>${cap('ситуация на производстве')}</h3>
            <p>${esc(cap(question))}</p>
        </div>

        <div class="pm-mini-timer">
            <strong data-mini-clock>05:00</strong>

            <button data-mini-start>
                ${cap('старт')}
            </button>

            <button data-mini-reset>
                ${cap('сброс')}
            </button>
        </div>

        <div class="pm-mini-progress"><span></span></div>

        <h3>${cap('ваше решение')}</h3>

        <textarea
            placeholder="${cap('напишите решение и объясните свой выбор...')}"
            data-mini-text
        ></textarea>

        <button class="pm-mini-answer-button" data-mini-answer>
            ${cap('показать правильное решение')}
        </button>

        <div class="pm-mini-answer" hidden>
            <h3>${cap('разбор решения')}</h3>
            <p>${esc(cap(answer))}</p>
        </div>
    `;

    const input=section.querySelector('[data-mini-text]');

    try {
        input.value=localStorage.getItem('pm-mini-answer-'+n)||'';
    }catch{}

    input.oninput=()=>{
        try {
            localStorage.setItem('pm-mini-answer-'+n,input.value);
        }catch{}
    };

    section.querySelector('[data-mini-start]').onclick=()=>{

        const c=clock(n);

        if(c.deadline) {
            c.seconds=secondsLeft(c);
            c.deadline=0;
        }else{
            if(c.seconds<=0)c.seconds=300;
            c.deadline=Date.now()+c.seconds*1000;
        }

        updateClock();
    };

    section.querySelector('[data-mini-reset]').onclick=()=>{

        clocks.set(n,{seconds:300,deadline:0});

        updateClock();
    };

    section.querySelector('[data-mini-answer]').onclick=()=>{

        const box=section.querySelector('.pm-mini-answer');

        box.hidden=!box.hidden;

        section.querySelector('[data-mini-answer]').textContent=
            box.hidden
                ?cap('показать правильное решение')
                :cap('скрыть решение');
    };

    return section;
}



function openCasePage(n) {

    let dialog=document.getElementById('pm-case-dialog');

    if(dialog&&Number(dialog.dataset.lesson)!==n) {

        if(dialog.open)dialog.close();

        dialog.remove();

        dialog=null;
    }

    if(!dialog) {

        dialog=document.createElement('dialog');

        dialog.id='pm-case-dialog';
        dialog.className='pm-case-dialog';
        dialog.dataset.lesson=n;

        const task=render(n);

        const close=document.createElement('button');

        close.className='pm-case-close';
        close.textContent=cap('??????? ???????');
        close.onclick=()=>dialog.close();

        dialog.append(task,close);

        document.body.appendChild(dialog);

        dialog.addEventListener('close',()=>{

            const c=clock(n);

            if(c.deadline) {
                c.seconds=secondsLeft(c);
                c.deadline=0;
            }

            updateClock();
        });
    }

    if(!dialog.open)dialog.showModal();

    updateClock();
}

function findPractice() {

    const selectors=[
        'button,a,[role="button"],li',
        'div,section'
    ];

    for(const selector of selectors) {

        const found=[...document.querySelectorAll(selector)].find(el=>{

            if(el.closest('dialog,.pm-case-nav,.pm-case-callout')) {
                return false;
            }

            const text=el.textContent.trim().replace(/\s+/g,' ');

            return text.length<90 &&
                /^4\.\s*????????/i.test(text);

        });

        if(found) {
            return found.closest('button,a,[role="button"],li')||found;
        }
    }

    return null;
}

function createButton(id,n) {

    const button=document.createElement('button');

    button.id=id;
    button.type='button';
    button.className='pm-case-nav';

    button.innerHTML=
        '4.1. '+cap('????-????')+
        '<small>5 '+cap('???')+'</small>';

    button.onclick=e=>{
        e.stopPropagation();
        openCasePage(n);
    };

    return button;
}

function update() {

    const m=location.hash.match(/lesson-(\d+)/i);

    const n=m?Number(m[1]):0;

    let side=document.getElementById('pm-case-sidebar');
    let fixed=document.getElementById('pm-case-fallback');

    if(!n||!cases[n-1]) {

        side?.remove();
        fixed?.remove();

        return;
    }

    const practice=findPractice();

    if(practice) {

        if(!side) {

            side=createButton('pm-case-sidebar',n);

            practice.after(side);
        }

        if(side.parentElement!==practice.parentElement) {

            practice.after(side);
        }

        side.onclick=e=>{

            e.stopPropagation();

            openCasePage(n);
        };

    }else{

        side?.remove();

        side=null;
    }

    if(!fixed) {

        fixed=createButton('pm-case-fallback',n);

        document.body.appendChild(fixed);
    }

    fixed.onclick=e=>{

        e.stopPropagation();

        openCasePage(n);
    };

    let visible=false;

    if(side&&side.isConnected) {

        const rect=side.getBoundingClientRect();

        visible=
            rect.width>0 &&
            rect.height>0 &&
            rect.top>=0 &&
            rect.bottom<=window.innerHeight;
    }

    fixed.hidden=visible;

    const badge=[...document.querySelectorAll('div,span,p,strong,small')].find(el=>

        !el.closest('dialog') &&
        el.textContent.trim().length<100 &&
        /^????\s+4\s*\/\s*7/i.test(el.textContent.trim())

    );

    let callout=document.getElementById('pm-visible-case');

    if(!badge) {

        callout?.remove();

        return;
    }

    if(callout&&Number(callout.dataset.lesson)===n)return;

    callout?.remove();

    callout=document.createElement('section');

    callout.id='pm-visible-case';
    callout.className='pm-case-callout';
    callout.dataset.lesson=n;

    const title=document.createElement('h2');

    title.textContent=cap('?????????????? ??????? ? 5 ?????');

    const question=document.createElement('p');

    question.textContent=cap(cases[n-1][0]);

    const button=document.createElement('button');

    button.textContent=cap('????????? ???????');

    button.onclick=()=>openCasePage(n);

    callout.append(title,question,button);

    const guide=document.getElementById('pg-main-guide');

    if(guide)guide.before(callout);
    else badge.after(callout);
}

let pending=false;

function schedule() {

    if(pending)return;

    pending=true;

    requestAnimationFrame(()=>{

        pending=false;

        update();
    });
}

new MutationObserver(schedule).observe(document.body,{
    childList:true,
    subtree:true
});

window.addEventListener('hashchange',schedule);

window.addEventListener('scroll',schedule,true);

setInterval(updateClock,250);

update();

})();

