
(() => {

    if(window.PM_TIMER_45_INSTALLED)return;

    window.PM_TIMER_45_INSTALLED=true;

    const TOTAL=45*60;

    const states=new Map();

    let activeLesson=0;

    const cap=s=>s.charAt(0).toLocaleUpperCase('ru')+s.slice(1);

    function getState(n) {

        if(!states.has(n)) {
            states.set(n,{
                remaining:TOTAL,
                deadline:0
            });
        }

        return states.get(n);
    }

    function remaining(s) {

        return s.deadline
            ? Math.max(0,Math.ceil((s.deadline-Date.now())/1000))
            : s.remaining;
    }

    function pause(s) {

        s.remaining=remaining(s);
        s.deadline=0;
    }

    function findCard() {

        const label=[...document.querySelectorAll(
            'div,span,p,h2,h3,h4,b,strong,label'
        )].find(el=>
            !el.closest('dialog,.pm45-ui') &&
            el.textContent.trim().toLowerCase()==='время занятия'
        );

        if(!label)return null;

        let card=label.parentElement;

        while(card&&card!==document.body) {

            const buttons=[...card.querySelectorAll('button,a')];

            if(
                card.textContent.length<250 &&
                /\d{2}:\d{2}/.test(card.textContent) &&
                buttons.some(b=>/^сброс$/i.test(b.textContent.trim()))
            ) {
                return card;
            }

            card=card.parentElement;
        }

        return null;
    }

    function tick() {

        const timer=document.getElementById('pm45-timer');

        if(!timer)return;

        const n=Number(timer.dataset.lesson);

        const s=getState(n);

        const seconds=remaining(s);

        if(seconds===0) {
            s.remaining=0;
            s.deadline=0;
        }

        const value=
            String(Math.floor(seconds/60)).padStart(2,'0')+
            ':'+
            String(seconds%60).padStart(2,'0');

        const display=timer.querySelector('[data-pm45-clock]');

        if(display.textContent!==value) {
            display.textContent=value;
        }

        timer.querySelector('[data-pm45-start]').textContent=
            s.deadline?cap('пауза'):cap('старт');
    }

    function mount() {

        const match=location.hash.match(/lesson-(\d+)/i);

        const n=match?Number(match[1]):0;

        if(activeLesson!==n) {

            if(activeLesson)pause(getState(activeLesson));

            activeLesson=n;
        }

        if(!n)return;

        const card=findCard();

        if(!card)return;

        const current=card.querySelector('.pm45-ui');

        if(current&&Number(current.dataset.lesson)===n)return;

        current?.remove();

        const oldClock=[...card.querySelectorAll('*')].find(el=>
            !el.closest('.pm45-ui') &&
            /^\d{2}:\d{2}$/.test(el.textContent.trim())
        );

        if(oldClock)oldClock.classList.add('pm45-old');

        card.querySelectorAll('button,a').forEach(button=>{

            if(
                !button.closest('.pm45-ui') &&
                /^(старт|пауза|сброс)$/i.test(button.textContent.trim())
            ) {
                button.classList.add('pm45-old');
            }
        });

        const ui=document.createElement('div');

        ui.id='pm45-timer';
        ui.className='pm45-ui';
        ui.dataset.lesson=n;

        ui.innerHTML=`
            <strong data-pm45-clock>45:00</strong>
            <div class="pm45-buttons">
                <button data-pm45-start>${cap('старт')}</button>
                <button data-pm45-reset>${cap('сброс')}</button>
            </div>
        `;

        card.appendChild(ui);

        ui.querySelector('[data-pm45-start]').onclick=e=>{

            e.stopPropagation();

            const s=getState(n);

            if(s.deadline) {

                pause(s);

            }else{

                if(s.remaining<=0)s.remaining=TOTAL;

                s.deadline=Date.now()+s.remaining*1000;
            }

            tick();
        };

        ui.querySelector('[data-pm45-reset]').onclick=e=>{

            e.stopPropagation();

            states.set(n,{
                remaining:TOTAL,
                deadline:0
            });

            tick();
        };

        tick();
    }

    const style=document.createElement('style');

    style.textContent=`
        .pm45-old {
            display:none !important;
        }

        .pm45-ui {
            width:100%;
            text-align:center;
            padding:8px 0;
        }

        .pm45-ui strong {
            display:block;
            font-size:46px;
            font-weight:900;
            color:#2563eb;
            font-variant-numeric:tabular-nums;
            margin:10px 0 20px;
        }

        .pm45-buttons {
            display:flex;
            gap:8px;
        }

        .pm45-buttons button {
            flex:1;
            padding:15px 10px;
            border-radius:12px;
            background:#e8efff;
            border:1px solid #dbeafe;
            color:#1e40af;
            font-weight:800;
            cursor:pointer;
        }
    `;

    document.head.appendChild(style);

    let pending=false;

    new MutationObserver(()=>{

        if(pending)return;

        pending=true;

        requestAnimationFrame(()=>{
            pending=false;
            mount();
        });

    }).observe(document.body,{
        childList:true,
        subtree:true
    });

    window.addEventListener('hashchange',mount);

    setInterval(tick,250);

    mount();

})();

