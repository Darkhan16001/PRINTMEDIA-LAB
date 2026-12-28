(() => {
"use strict";

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const T = window.C;
const course = window.COURSE;

const E = s => String(s).replace(/[&<>"']/g, x => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
}[x]));

const shuffle = a => [...a].sort(() => Math.random() - .5);

const media = {
    studio: [
        "studio.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Pexels-photo-studio-245032.jpg/1280px-Pexels-photo-studio-245032.jpg",
        "рабочее место дизайнера",
        "Tranmautritam / CC0",
        "https://commons.wikimedia.org/wiki/File:Pexels-photo-studio-245032.jpg"
    ],
    gimp: [
        "gimp.png",
        "https://upload.wikimedia.org/wikipedia/commons/5/57/GIMP-3.png",
        "интерфейс GIMP",
        "GIMP developers / GPLv3+",
        "https://commons.wikimedia.org/wiki/File:GIMP-3.png"
    ],
    printing: [
        "printing.jpg",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Offset_printing_press_2.jpg/1280px-Offset_printing_press_2.jpg",
        "офсетная печатная машина",
        "Aatu Dorochenko / CC BY-SA 4.0",
        "https://commons.wikimedia.org/wiki/File:Offset_printing_press_2.jpg"
    ],
    levels: [
        "levels.png",
        "https://upload.wikimedia.org/wikipedia/commons/9/9d/GIMP-levels-tool.png",
        "коррекция уровней",
        "Carol Spears / CC BY-SA 3.0",
        "https://commons.wikimedia.org/wiki/File:GIMP-levels-tool.png"
    ],
    inkscape: [
        "inkscape.webp",
        "https://upload.wikimedia.org/wikipedia/commons/9/92/Inkscape_1.4_screenshot.webp",
        "векторный редактор Inkscape",
        "Inkscape contributors, VulcanSphere / CC BY-SA 3.0",
        "https://commons.wikimedia.org/wiki/File:Inkscape_1.4_screenshot.webp"
    ],
    bitmap: [
        "bitmap.png",
        "https://upload.wikimedia.org/wikipedia/commons/9/91/Bitmap_vs_vector.png",
        "растр и вектор",
        "Fbj / CC BY-SA 3.0",
        "https://commons.wikimedia.org/wiki/File:Bitmap_vs_vector.png"
    ],
    cmyk: [
        "cmyk.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/f9/CMYK_channels_skala.jpg",
        "цветовые сепарации CMYK",
        "Sozi, TiHa / Public domain",
        "https://commons.wikimedia.org/wiki/File:CMYK_channels_skala.jpg"
    ],
    spectro: [
        "spectro.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/6c/SpectroDens_AblaufFarbmessung.jpeg",
        "спектроденситометр",
        "Smokeonthewater / CC0",
        "https://commons.wikimedia.org/wiki/File:SpectroDens_AblaufFarbmessung.jpeg"
    ]
};

let lesson = 0;
let step = 0;
let seconds = 2700;
let running = false;
let anchor = 0;
let base = 2700;
let team = 0;
let points = [0,0,0];
let filter = "all";
let blitzEnd = 0;

const teams = ["синие","пурпурные","зелёные"].map(T);
const states = {};
const names = ["разминка","теория","видеоурок","практика","профессиональный мини-кейс","командная игра","тест","итоги"].map(T);
const times = [3,12,5,8,5,5,5,2];
const colors = ["#2563eb","#9333ea","#059669"];

let completed = [];

try {
    completed = JSON.parse(localStorage.getItem("pm-completed") || "[]");
} catch {}

function current() {
    return course[lesson-1];
}

function state() {
    return states[lesson] || (states[lesson] = {
        selected: null,
        matched: [],
        rewarded: [],
        answers: {},
        checked: false,
        quizReward: false,
        order: shuffle([0,1,2])
    });
}

function toast(message) {
    $("#toast").textContent = T(message);
    $("#toast").classList.add("show");
    clearTimeout(window.pmToast);
    window.pmToast = setTimeout(() => {
        $("#toast").classList.remove("show");
    },2500);
}

function photo(key) {
    const p = media[key];

    return `
        <figure class="photo-card">
            <img src="assets/images/${p[0]}"
                 data-fallback="${p[1]}"
                 alt="${T(p[2])}"
                 onerror="photoError(this)">
            <figcaption>
                ${T(p[2])}
                <small>
                    <a href="${p[4]}" target="_blank" rel="noopener">
                        ${p[3]}
                    </a>
                </small>
            </figcaption>
        </figure>
    `;
}

window.photoError = img => {
    if (img.dataset.fallback) {
        const url = img.dataset.fallback;
        img.dataset.fallback = "";
        img.src = url;
    } else {
        img.hidden = true;
    }
};

function header() {
    $("#header").innerHTML = `
        <a class="brand" href="#">PRINTMEDIA <b>LAB</b></a>
        <div class="header-buttons">
            <button data-act="teams">🏆 ${T("команды")}</button>
            <button data-act="board">✎ ${T("доска")}</button>
            <button class="primary" data-act="full">
                ⛶ ${T("полный экран")}
            </button>
        </div>
    `;

    $("#footer").innerHTML = `
        <span>${T("колледж")} ${T("принтмедиа")} ${T("технологий")} · 2026</span>
        <b>BY DARKHAN</b>
    `;
}

function home() {
    lesson = 0;
    running = false;
    filter = "all";

    $("#app").innerHTML = `
        <div class="container">
            <section class="hero">
                <div>
                    <span class="blue">${T("цифровой образовательный ресурс")}</span>
                    <h1>
                        ${T("воспроизведение изобразительной информации в полиграфии")}
                    </h1>
                    <p>
                        ${T("интерактивное учебное пособие для операторов допечатных процессов.")}
                    </p>
                    <p>
                        ${T("авторы")}: ${T("тажкенова")} ${T("г")}. ${T("а")}.,
                        ${T("рахимова")} ${T("г")}. ${T("м")}.
                    </p>
                    <div class="stats">
                        <div><b>24</b>${T("темы")}</div>
                        <div><b>45</b>${T("минут")}</div>
                        <div><b>24</b>${T("видео")}</div>
                        <div><b>2–3</b>${T("курс")}</div>
                    </div>
                    <button class="primary" data-act="start-course">
                        ${T("начать обучение")} →
                    </button>
                </div>
                ${photo("studio")}
            </section>

            <div class="section-head">
                <h2>${T("все темы")}</h2>
                <input id="search" placeholder="${T("поиск темы...")}">
            </div>

            <div class="filters">
                <button data-filter="all" class="primary">${T("все")}</button>
                <button data-filter="1">${T("редакторы")}</button>
                <button data-filter="2">${T("графика")}</button>
                <button data-filter="3">${T("полиграфия")}</button>
            </div>

            <div class="panel">
                ${T("пройдено")}: <b>${completed.length} / 24</b>
                <div class="progress">
                    <div style="width:${completed.length/24*100}%"></div>
                </div>
            </div>

            <div class="topic-grid" id="topics"></div>
        </div>
    `;

    drawTopics("");
    $("#search").oninput = e => drawTopics(e.target.value);
}

function drawTopics(search) {
    $("#topics").innerHTML = course.filter(l => {
        const group = l.n <= 6 ? 1 : l.n <= 12 ? 2 : 3;

        return (filter === "all" || Number(filter) === group) &&
            (l.n + " " + l.title).toLowerCase().includes(search.toLowerCase());
    }).map(l => {
        const c = colors[l.n <= 6 ? 0 : l.n <= 12 ? 1 : 2];

        return `
            <a class="topic" href="#lesson-${l.n}" style="--topic:${c}">
                <div class="topic-top">
                    <b>${String(l.n).padStart(2,"0")}</b>
                    <span>45 ${T("мин")}</span>
                </div>
                <h3>${E(l.title)}</h3>
                <div class="small">
                    ${completed.includes(l.n) ? "✓ "+T("изучено") : "🎬 "+T("видео")+" · 🎮 "+T("игра")}
                </div>
                <strong>${T("открыть занятие")} →</strong>
            </a>
        `;
    }).join("");
}

function openLesson(n) {
    lesson = n;
    step = 0;
    seconds = 2700;
    running = false;

    $("#app").innerHTML = `
        <div class="lesson-layout">
            <aside class="sidebar">
                <button data-act="home">← ${T("все темы")}</button>

                <div class="timer">
                    <span>${T("время занятия")}</span>
                    <div id="clock">45:00</div>
                    <div class="timer-actions">
                        <button id="startTimer" data-act="timer">${T("старт")}</button>
                        <button data-act="reset-timer">${T("сброс")}</button>
                    </div>
                </div>

                <div id="steps"></div>

                <div class="panel zoom-control">
                    ${T("масштаб")}: <span id="zoomValue">100%</span>
                    <input id="zoom" type="range" min="75" max="175" step="5" value="100">
                </div>

                <button data-act="board">✎ ${T("интерактивная доска")}</button>
                <button data-act="teams">🏆 ${T("командный турнир")}</button>

                <div id="scoreMini"></div>
            </aside>

            <section class="content">
                <span class="blue">${T("тема")} ${n} / 24</span>
                <h1>${E(current().title)}</h1>
                <div id="stage"></div>
                <div id="navigation"></div>
            </section>
        </div>
    `;

    $("#zoom").oninput = e => {
        $("#zoomValue").textContent = e.target.value + "%";
        $("#stage").style.zoom = e.target.value/100;
    };

    renderStage();
    scores();
}

function renderStage() {
    const l = current();
    const st = state();

    $("#steps").innerHTML = names.map((name,i) => `
        <button data-step="${i}" class="${step===i?"active":""}">
            ${i+1}. ${name}
            <small>${times[i]} ${T("мин")}</small>
        </button>
    `).join("");

    let html = `
        <div class="stage-label">
            ${T("этап")} ${step+1} / 8 · ${names[step]} · ${times[step]} ${T("мин")}
        </div>
    `;

    if (step === 0) {
        html += `
            <h2>⚡ ${T("начинаем занятие")}</h2>
            <div class="callout">${E(l.theory)}</div>
            <div class="photo-grid">
                ${l.images.map(photo).join("")}
            </div>
            <div class="panel">
                <h3>${T("вопрос для разминки")}</h3>
                <p>${E(l.question)}</p>
                <button data-act="reveal" class="primary">${T("показать ответ")}</button>
                <p id="warmAnswer" hidden class="green">${E(l.answers[0])}</p>
            </div>
        `;
    }

    if (step === 1) {
        html += `
            <h2>📚 ${T("теоретический материал")}</h2>
            <div class="panel"><p>${E(l.theory)}</p></div>
            ${window.PM_THEORY_HTML(lesson)}

            <div class="term-grid">
                ${l.terms.map((t,i)=>`
                    <div class="term" style="--term:${colors[i]}">
                        <h3>${E(t[0])}</h3>
                        <p>${E(t[1])}</p>
                    </div>
                `).join("")}
            </div>

            <div class="photo-grid">${l.images.map(photo).join("")}</div>
            <div class="callout">
                ${T("объясните каждое понятие своими словами и приведите пример из профессиональной практики.")}
            </div>
        `;
    }

    if (step === 2) {
        html += `
            <h2>🎬 ${T("видеоурок")}</h2>
            <div class="panel">
                <p>${l.lang==="ru"?T("русский язык"):T("английский язык. при наличии включите русские субтитры.")}</p>
                <div class="video" id="videoPlayer">
                    <button class="play" data-act="video">▶</button>
                    <p>${T("запустить видео")}</p>
                </div>
                <a class="link-button" target="_blank" rel="noopener"
                   href="https://www.youtube.com/watch?v=${l.video}">
                    ${T("открыть на YouTube")} ↗
                </a>
                <p class="small">
                    ${T("посмотрите фрагмент по теме в течение пяти минут.")}
                </p>
            </div>
            <div class="callout">
                ${T("запишите три важных наблюдения после просмотра.")}
            </div>
        `;
    }

    if (step === 3) {
        html += `
            <h2>🧪 ${T("практическая лаборатория")}</h2>
            <div class="callout">${T("рабочие программы")}: ${E(l.program)}. ${T("выполните задание в соответствующем редакторе; интерактивный тренажер ниже помогает понять принцип работы.")}</div>
            <div class="panel">
                ${l.tasks.map(x=>`
                    <label class="task">
                        <input type="checkbox"> ${E(x)}
                    </label>
                `).join("")}
            </div>
            <div id="simulation" class="panel"></div>
            <div class="panel">
                <h3>${T("рабочие заметки")}</h3>
                <textarea placeholder="${T("запишите результаты...")}" id="notes"></textarea>
            </div>
        `;
    }

    if (step === 4) {
        html += `<div id="pm-case-mount"></div>`;
    }

    if (step === 5) {
        html += `
            <h2>🏆 ${T("командная битва")}</h2>
            <div class="callout">
                ${T("выберите термин и найдите правильное определение. за верную пару — 10 баллов.")}
            </div>
            <div id="match"></div>
            <div class="panel">
                <h3>⚡ ${T("блиц-вопрос")}: <span id="blitzClock">30</span></h3>
                <p id="blitzQuestion">${T("нажмите кнопку для начала")}</p>
                <button data-act="blitz" class="primary">🎲 ${T("случайный вопрос")}</button>
                <button data-act="bonus">+5 ${T("баллов")}</button>
            </div>
        `;
    }

    if (step === 6) {
        html += `
            <h2>✅ ${T("проверка знаний")}</h2>
            <div id="quiz"></div>
        `;
    }

    if (step === 7) {
        html += `
            <h2>🎉 ${T("итоги занятия")}</h2>
            <div class="panel">
                <h3>${T("что мы изучили")}</h3>
                <p>${E(l.theory)}</p>
                <h3>${T("самостоятельная работа")}</h3>
                <ol>
                    ${l.tasks.map(x=>`<li>${E(x)}</li>`).join("")}
                </ol>
            </div>
            <div class="panel">
                <h3>${T("итог командного турнира")}</h3>
                ${teams.map((t,i)=>`<p style="color:${colors[i]}">${t}: ${points[i]}</p>`).join("")}
            </div>
        `;
    }

    $("#stage").innerHTML = html;
    if (step === 4) {
        $("#pm-case-mount").appendChild(
            window.PM_RENDER_CASE(lesson)
        );
    }

    if (step===3) {
        simulation();
        $("#notes").value = st.notes || "";
        $("#notes").oninput = e => st.notes=e.target.value;
    }

    if (step === 5) renderMatch();
    if (step === 6) renderQuiz();

    $("#navigation").innerHTML = `
        <button data-act="prev" ${step===0?"disabled":""}>← ${T("назад")}</button>
        <button data-act="board">✎ ${T("доска")}</button>
        <button class="primary" data-act="${step === 7?"finish":"next"}">
            ${step === 7?T("завершить занятие")+" ✓":T("далее")+" →"}
        </button>
    `;
}

function scores() {
    const mini = $("#scoreMini");

    if (mini) {
        mini.innerHTML = teams.map((t,i)=>`
            <button data-team="${i}" class="team-mini ${team===i?"chosen":""}"
                    style="color:${colors[i]}">
                ${t}: ${points[i]}
            </button>
        `).join("");
    }

    if ($("#teamList")) {
        $("#teamList").innerHTML = teams.map((t,i)=>`
            <div class="team-card" style="border-color:${colors[i]}">
                <h3 style="color:${colors[i]}">${t}</h3>
                <b>${points[i]}</b>
                <div>
                    <button data-team="${i}">${team===i?"✓":T("выбрать")}</button>
                    <button data-add="5" data-to="${i}">+5</button>
                    <button data-add="10" data-to="${i}">+10</button>
                    <button data-add="-5" data-to="${i}">−5</button>
                </div>
            </div>
        `).join("");
    }
}

function award(v, to=team) {
    points[to] = Math.max(0,points[to]+v);
    scores();
}

function renderMatch() {
    const l = current();
    const st = state();

    $("#match").innerHTML = `
        <div class="match-grid">
            <div>
                ${l.terms.map((t,i)=>`
                    <button class="match ${st.matched.includes(i)?"correct":st.selected===i?"selected":""}"
                            data-term="${i}" ${st.matched.includes(i)?"disabled":""}>
                        ${E(t[0])}
                    </button>
                `).join("")}
            </div>
            <div>
                ${st.order.map(i=>`
                    <button class="match ${st.matched.includes(i)?"correct":""}"
                            data-def="${i}" ${st.matched.includes(i)?"disabled":""}>
                        ${E(l.terms[i][1])}
                    </button>
                `).join("")}
            </div>
        </div>
        <h3 class="green">${st.matched.length} / 3 ${T("правильных пар")}</h3>
        ${st.matched.length===3?"<h2>🎉 "+T("отлично!")+"</h2>":""}
        <button data-act="reset-game">${T("играть снова")}</button>
    `;
}

function quizItems() {
    const l = current();
    const st = state();

    if (!st.quiz) {
        st.quiz = shuffle([
            ...l.terms.map(t=>({
                q:T("что означает")+" «"+t[0]+"»?",
                right:t[1],
                options:shuffle(l.terms.map(z=>z[1]))
            })),
            {
                q:l.question,
                right:l.answers[0],
                options:shuffle(l.answers)
            }
        ]);
    }

    return st.quiz;
}

function renderQuiz() {
    const st = state();
    const items = quizItems();

    $("#quiz").innerHTML = items.map((q,i)=>`
        <div class="question">
            <h3>${i+1}. ${E(q.q)}</h3>
            ${q.options.map((a,j)=>`
                <label class="quiz-option ${st.checked?(a===q.right?"correct":st.answers[i]===j?"wrong":""):""}">
                    <input type="radio" name="q${i}" data-q="${i}" value="${j}"
                           ${st.answers[i]===j?"checked":""} ${st.checked?"disabled":""}>
                    ${E(a)}
                </label>
            `).join("")}
        </div>
    `).join("") + (st.checked
        ? `<div class="callout">${T("результат")}: ${st.result} / ${items.length}</div>
           <button data-act="retry">${T("повторить тест")}</button>`
        : `<button data-act="check-quiz" class="primary">${T("проверить ответы")}</button>`);
}

function simulation() {
    const l = current();
    const box = $("#simulation");

    const range = (id,label,min,max,value) =>
        `<label>${T(label)} <strong id="${id}v">${value}</strong>
            <input type="range" id="${id}" min="${min}" max="${max}" value="${value}">
        </label>`;

    function listen(ids,fn) {
        ids.forEach(id=>{
            $("#"+id).oninput=()=>{
                if ($("#"+id+"v")) $("#"+id+"v").textContent=$("#"+id).value;
                fn();
            };
        });
        fn();
    }

    if (l.sim==="cmyk") {
        box.innerHTML=`
            <h3>🎨 CMYK LAB</h3>
            <div class="sim-controls">
                ${range("cyan","Cyan",0,100,40)}
                ${range("magenta","Magenta",0,100,60)}
                ${range("yellow","Yellow",0,100,10)}
                ${range("black","Black",0,100,15)}
            </div>
            <div id="inkSample"></div>
            <h2>TAC: <span id="tac"></span></h2>
            <p class="small">${T("учебное приближение, не профессиональная ICC-цветопроба.")}</p>
        `;

        listen(["cyan","magenta","yellow","black"],()=>{
            const a=["cyan","magenta","yellow","black"].map(id=>+$("#"+id).value);
            const rgb=a.slice(0,3).map(v=>Math.round(255*(1-v/100)*(1-a[3]/100)));

            $("#inkSample").style.background=`rgb(${rgb.join(",")})`;
            $("#inkSample").textContent="CMYK "+a.join(" / ");
            $("#tac").textContent=a.reduce((x,y)=>x+y,0)+"%";
        });

    } else if (l.sim==="photo") {
        box.innerHTML=`
            <h3>🖼 PHOTO LAB</h3>
            <div class="sim-controls">
                ${range("brightness","яркость",50,160,100)}
                ${range("contrast","контраст",50,160,100)}
                ${range("saturation","насыщенность",0,200,100)}
            </div>
            <label><input type="checkbox" id="gray"> ${T("чёрно-белый режим")}</label>
            <div class="photo-grid">
                ${photo("studio")}
                <figure class="photo-card">
                    <img id="edited" src="assets/images/studio.jpg"
                         data-fallback="${media.studio[1]}" onerror="photoError(this)">
                    <figcaption>${T("результат коррекции")}</figcaption>
                </figure>
            </div>
        `;

        const update=()=>{
            $("#edited").style.filter=
                "brightness("+$("#brightness").value+"%) "+
                "contrast("+$("#contrast").value+"%) "+
                "saturate("+$("#saturation").value+"%) "+
                "grayscale("+($("#gray").checked?100:0)+"%)";
        };

        listen(["brightness","contrast","saturation"],update);
        $("#gray").onchange=update;

    } else if (l.sim==="vector") {
        box.innerHTML=`
            <h3>◇ VECTOR LAB</h3>
            <div class="sim-controls">
                ${range("magnify","масштаб",30,100,65)}
                <label>${T("цвет")} <input type="color" id="vectorColor" value="#2563eb"></label>
                <select id="shape">
                    <option value="circle">${T("круг")}</option>
                    <option value="rect">${T("квадрат")}</option>
                    <option value="triangle">${T("треугольник")}</option>
                </select>
            </div>
            <div class="photo-grid">
                <div><canvas id="vectorCanvas" width="500" height="320"></canvas><b>${T("вектор")}</b></div>
                <div><canvas id="rasterCanvas" width="500" height="320"></canvas><b>${T("растр")}</b></div>
            </div>
        `;

        function draw(ctx,w,h) {
            ctx.clearRect(0,0,w,h);
            const r=Math.min(w,h)*Number($("#magnify").value)/240;
            const x=w/2,y=h/2;
            ctx.fillStyle=$("#vectorColor").value;
            ctx.beginPath();

            if ($("#shape").value==="circle") ctx.arc(x,y,r,0,Math.PI*2);
            else if ($("#shape").value==="rect") ctx.rect(x-r,y-r,r*2,r*2);
            else {
                ctx.moveTo(x,y-r);
                ctx.lineTo(x-r,y+r);
                ctx.lineTo(x+r,y+r);
                ctx.closePath();
            }

            ctx.fill();
        }

        function update() {
            const v=$("#vectorCanvas"), r=$("#rasterCanvas");
            draw(v.getContext("2d"),v.width,v.height);
            const small=document.createElement("canvas");
            small.width=small.height=28;
            draw(small.getContext("2d"),28,28);
            const ctx=r.getContext("2d");
            ctx.clearRect(0,0,r.width,r.height);
            ctx.imageSmoothingEnabled=false;
            ctx.drawImage(small,90,0,320,320);
        }

        listen(["magnify"],update);
        $("#vectorColor").oninput=update;
        $("#shape").onchange=update;

    } else if (l.sim==="layers") {
        box.innerHTML=`
            <h3>LAYERS LAB</h3>
            <div class="layer-demo">
                <div id="layerBg"></div>
                <div id="layerObject"></div>
                <div id="layerText">PRINTMEDIA</div>
            </div>
            <div class="sim-controls">
                ${range("opacity","непрозрачность",0,100,100)}
                ${range("maskSize","маска",0,100,100)}
                <label><input type="checkbox" id="showBg" checked> ${T("фон")}</label>
                <label><input type="checkbox" id="showText" checked> ${T("текст")}</label>
            </div>
        `;

        const update=()=>{
            $("#layerObject").style.opacity=$("#opacity").value/100;
            $("#layerObject").style.clipPath=`inset(0 ${100-$("#maskSize").value}% 0 0)`;
            $("#layerBg").hidden=!$("#showBg").checked;
            $("#layerText").hidden=!$("#showText").checked;
        };

        listen(["opacity","maskSize"],update);
        $("#showBg").onchange=update;
        $("#showText").onchange=update;

    } else if (l.sim==="type") {
        box.innerHTML=`
            <h3>TYPOGRAPHY LAB</h3>
            <input id="typeText" value="PRINTMEDIA LAB">
            <div class="sim-controls">
                ${range("typeSize","размер",18,65,35)}
                ${range("tracking","интервал",0,12,2)}
            </div>
            <div id="textPreview">PRINTMEDIA LAB</div>
        `;

        function update() {
            $("#textPreview").textContent=$("#typeText").value;
            $("#textPreview").style.fontSize=$("#typeSize").value+"px";
            $("#textPreview").style.letterSpacing=$("#tracking").value+"px";
        }

        listen(["typeSize","tracking"],update);
        $("#typeText").oninput=update;

    } else if (l.sim==="export") {
        box.innerHTML=`
            <h3>EXPORT LAB</h3>
            <div class="sim-controls">
                <label>${T("ширина в пикселях")} <input type="number" id="pixels" value="3000" min="1"></label>
                <label>PPI <input type="number" id="ppi" value="300" min="1"></label>
            </div>
            <h2>${T("размер печати")}: <span id="printSize"></span></h2>
        `;

        function update() {
            const p=Number($("#pixels").value), q=Number($("#ppi").value);
            $("#printSize").textContent=p>0&&q>0?(p/q*2.54).toFixed(1)+" cm":"—";
        }

        $("#pixels").oninput=update;
        $("#ppi").oninput=update;
        update();

    } else if (l.sim==="check") {
        box.innerHTML=`
            <h3>PREPRESS CHECK</h3>
            ${["проверить исходный файл","проверить цветовой профиль","проверить изображения","проверить параметры вывода","проверить качество результата"].map(t=>`
                <label class="task"><input type="checkbox" class="checkItem">${T(t)}</label>
            `).join("")}
            <div class="progress"><div id="checkProgress" style="width:0%"></div></div>
        `;

        box.onchange=()=>{
            $("#checkProgress").style.width=$$(".checkItem:checked").length*20+"%";
        };

    } else {
        box.innerHTML=`
            <h3>✎ DESIGN LAB</h3>
            <p>${T("создайте собственный макет на интерактивной доске.")}</p>
            <button class="primary" data-act="board">${T("открыть доску")}</button>
        `;
    }
}

function createDialogs() {
    document.body.insertAdjacentHTML("beforeend",`
        <dialog id="teamsDialog">
            <div class="dialog-head">
                <h2>🏆 ${T("командный турнир")}</h2>
                <button data-act="close-teams">✕</button>
            </div>
            <div id="teamList" class="teams-grid"></div>
            <button data-act="reset-points">${T("сбросить баллы")}</button>
        </dialog>

        <dialog id="boardDialog">
            <div class="dialog-head">
                <h2>✎ ${T("интерактивная доска")}</h2>
                <button data-act="close-board">✕</button>
            </div>
            <div class="board-tools">
                <select id="boardTool">
                    <option value="pen">${T("карандаш")}</option>
                    <option value="eraser">${T("ластик")}</option>
                    <option value="line">${T("линия")}</option>
                    <option value="rect">${T("прямоугольник")}</option>
                    <option value="circle">${T("эллипс")}</option>
                    <option value="text">${T("текст")}</option>
                </select>
                <input type="color" id="boardColor" value="#2563eb">
                ${["#2563eb","#dc2626","#059669","#9333ea","#f59e0b","#111827"].map(c=>`
                    <button class="color-dot" style="background:${c}" data-color="${c}"></button>
                `).join("")}
                <input type="range" id="boardSize" min="2" max="45" value="8">
                <input id="boardText" placeholder="${T("введите текст")}">
                <select id="boardBg">
                    <option value="#ffffff">${T("белый фон")}</option>
                    <option value="#fff5d9">${T("кремовый фон")}</option>
                    <option value="#101827">${T("тёмный фон")}</option>
                </select>
                <button data-act="undo">↶</button>
                <button data-act="redo">↷</button>
                <button data-act="clear-board">${T("очистить")}</button>
                <button class="primary" data-act="save-board">PNG ↓</button>
            </div>

            <canvas width="1600" height="900" id="boardCanvas"></canvas>
        </dialog>
    `);
}

createDialogs();

const canvas=$("#boardCanvas");
const ctx=canvas.getContext("2d");
const undoStack=[],redoStack=[];
let drawing=false,start=null,last=null,snapshot=null;

function remember() {
    undoStack.push(ctx.getImageData(0,0,canvas.width,canvas.height));
    if (undoStack.length>12) undoStack.shift();
    redoStack.length=0;
}

function point(e) {
    const r=canvas.getBoundingClientRect();

    return {
        x:(e.clientX-r.left)*canvas.width/r.width,
        y:(e.clientY-r.top)*canvas.height/r.height
    };
}

function pen() {
    const tool=$("#boardTool").value;

    ctx.lineWidth=Number($("#boardSize").value);
    ctx.lineCap="round";
    ctx.lineJoin="round";
    ctx.strokeStyle=ctx.fillStyle=$("#boardColor").value;
    ctx.globalCompositeOperation=tool==="eraser"?"destination-out":"source-over";
}

canvas.onpointerdown=e=>{
    if (drawing) return;

    canvas.setPointerCapture(e.pointerId);
    remember();
    snapshot=undoStack[undoStack.length-1];
    start=last=point(e);
    pen();

    if ($("#boardTool").value==="text") {
        ctx.font=(Number($("#boardSize").value)*4+20)+"px Arial";
        ctx.fillText($("#boardText").value||"PRINTMEDIA",start.x,start.y);
        return;
    }

    drawing=true;

    if (["pen","eraser"].includes($("#boardTool").value)) {
        ctx.beginPath();
        ctx.arc(start.x,start.y,ctx.lineWidth/2,0,Math.PI*2);
        ctx.fill();
    }
};

canvas.onpointermove=e=>{
    if (!drawing) return;

    const p=point(e),tool=$("#boardTool").value;
    pen();

    if (tool==="pen"||tool==="eraser") {
        ctx.beginPath();
        ctx.moveTo(last.x,last.y);
        ctx.lineTo(p.x,p.y);
        ctx.stroke();
    } else {
        ctx.putImageData(snapshot,0,0);
        ctx.beginPath();

        if (tool==="line") {
            ctx.moveTo(start.x,start.y);
            ctx.lineTo(p.x,p.y);
        }

        if (tool==="rect") ctx.rect(start.x,start.y,p.x-start.x,p.y-start.y);

        if (tool==="circle") ctx.ellipse(
            (start.x+p.x)/2,
            (start.y+p.y)/2,
            Math.abs(p.x-start.x)/2,
            Math.abs(p.y-start.y)/2,
            0,0,Math.PI*2
        );

        ctx.stroke();
    }

    last=p;
};

canvas.onpointerup=canvas.onpointercancel=()=>{
    drawing=false;
    ctx.globalCompositeOperation="source-over";
};

$("#boardBg").onchange=e=>canvas.style.background=e.target.value;

function saveBoard() {
    const out=document.createElement("canvas");
    out.width=canvas.width;
    out.height=canvas.height;

    const c=out.getContext("2d");
    c.fillStyle=$("#boardBg").value;
    c.fillRect(0,0,out.width,out.height);
    c.drawImage(canvas,0,0);

    const a=document.createElement("a");
    a.download="PRINTMEDIA-BOARD.png";
    a.href=out.toDataURL("image/png");
    a.click();
}

document.addEventListener("change",e=>{
    if (e.target.dataset.q!==undefined) {
        state().answers[Number(e.target.dataset.q)]=Number(e.target.value);
    }
});

document.addEventListener("click",e=>{
    const b=e.target.closest("button");
    if (!b||b.disabled) return;

    const d=b.dataset;

    if (d.filter!==undefined) {
        filter=d.filter;
        drawTopics($("#search").value);
        $$(".filters button").forEach(x=>x.classList.toggle("primary",x===b));
        return;
    }

    if (d.step!==undefined) {
        step=Number(d.step);
        renderStage();
        return;
    }

    if (d.team!==undefined) {
        team=Number(d.team);
        scores();
        return;
    }

    if (d.add!==undefined) {
        award(Number(d.add),Number(d.to));
        return;
    }

    if (d.color!==undefined) {
        $("#boardColor").value=d.color;
        return;
    }

    if (d.term!==undefined) {
        state().selected=Number(d.term);
        renderMatch();
        return;
    }

    if (d.def!==undefined) {
        const st=state(),i=Number(d.def);

        if (st.selected===i) {
            st.matched.push(i);
            st.selected=null;

            if (!st.rewarded.includes(i)) {
                st.rewarded.push(i);
                award(10);
            }

            toast("правильно! +10");
        } else {
            toast("попробуйте другую пару");
        }

        renderMatch();
        return;
    }

    switch(d.act) {
        case "home":
            location.hash="";
            break;

        case "start-course":
            location.hash="#lesson-"+(course.find(l=>!completed.includes(l.n))?.n||1);
            break;

        case "full":
            if (document.fullscreenElement) document.exitFullscreen?.();
            else document.documentElement.requestFullscreen?.();
            break;

        case "timer":
            if (running) running=false;
            else if (seconds>0) {
                base=seconds;
                anchor=Date.now();
                running=true;
            }
            $("#startTimer").textContent=T(running?"пауза":"старт");
            break;

        case "reset-timer":
            seconds=2700;
            running=false;
            $("#clock").textContent="45:00";
            $("#startTimer").textContent=T("старт");
            break;

        case "prev":
            if (step>0) {step--;renderStage()}
            break;

        case "next":
            if (step<7) {step++;renderStage()}
            break;

        case "reveal":
            $("#warmAnswer").hidden=false;
            break;

        case "video":
            $("#videoPlayer").innerHTML=`
                <iframe referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/${current().video}?autoplay=1&rel=0"
                    allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                   
                    allowfullscreen></iframe>
            `;
            break;

        case "teams":
            scores();
            $("#teamsDialog").showModal();
            break;

        case "close-teams":
            $("#teamsDialog").close();
            break;

        case "reset-points":
            if (confirm(T("сбросить все баллы?"))) {
                points=[0,0,0];
                scores();
            }
            break;

        case "board":
            $("#boardDialog").showModal();
            break;

        case "close-board":
            $("#boardDialog").close();
            break;

        case "clear-board":
            if (confirm(T("очистить доску?"))) {
                remember();
                ctx.clearRect(0,0,canvas.width,canvas.height);
            }
            break;

        case "undo":
            if (undoStack.length) {
                redoStack.push(ctx.getImageData(0,0,canvas.width,canvas.height));
                ctx.putImageData(undoStack.pop(),0,0);
            }
            break;

        case "redo":
            if (redoStack.length) {
                undoStack.push(ctx.getImageData(0,0,canvas.width,canvas.height));
                ctx.putImageData(redoStack.pop(),0,0);
            }
            break;

        case "save-board":
            saveBoard();
            break;

        case "reset-game":
            state().matched=[];
            state().selected=null;
            state().order=shuffle([0,1,2]);
            renderMatch();
            break;

        case "blitz": {
            blitzEnd=Date.now()+30000;
            $("#blitzQuestion").textContent=shuffle(quizItems())[0].q;
            break;
        }

        case "bonus":
            award(5);
            toast("+5 "+teams[team]);
            break;

        case "check-quiz": {
            const st=state(),q=quizItems();

            if (Object.keys(st.answers).length<q.length) {
                toast("ответьте на все вопросы");
                break;
            }

            st.result=q.filter((x,i)=>x.options[st.answers[i]]===x.right).length;
            st.checked=true;

            if (!st.quizReward) {
                st.quizReward=true;
                award(st.result*10);
            }

            renderQuiz();
            break;
        }

        case "retry":
            state().answers={};
            state().checked=false;
            renderQuiz();
            break;

        case "finish":
            if (!completed.includes(lesson)) completed.push(lesson);

            try {
                localStorage.setItem("pm-completed",JSON.stringify(completed));
            } catch {}

            toast("занятие завершено!");
            location.hash="";
            break;
    }
});

setInterval(()=>{
    if (running) {
        seconds=Math.max(0,base-Math.floor((Date.now()-anchor)/1000));

        if ($("#clock")) {
            $("#clock").textContent=
                String(Math.floor(seconds/60)).padStart(2,"0")+":"+
                String(seconds%60).padStart(2,"0");
        }

        if (!seconds) {
            running=false;
            toast("время занятия истекло!");
        }
    }

    if ($("#blitzClock")&&blitzEnd) {
        $("#blitzClock").textContent=Math.max(0,Math.ceil((blitzEnd-Date.now())/1000));
    }
},250);

function route() {
    const m=location.hash.match(/^#lesson-(\d+)$/);
    const n=m?Number(m[1]):0;

    if (n>=1&&n<=24) openLesson(n);
    else home();

    window.scrollTo(0,0);
}

header();
window.addEventListener("hashchange",route);
route();

})();

(() => {
    if (window.pmBoardFooterInstalled) return;
    window.pmBoardFooterInstalled = true;

    function fixBoard() {
        document.querySelectorAll('canvas').forEach(canvas => {
            if (canvas.classList.contains('pm-board-canvas')) return;

            let panel = canvas.parentElement;

            while (panel && panel !== document.body) {
                const range = panel.querySelector('input[type="range"]');
                const close = [...panel.querySelectorAll('button')].find(btn =>
                    /^[xX\u00d7\u2715\u2716\u274c]$/.test(btn.textContent.trim())
                );

                if (range && close) {
                    let toolbar = range.parentElement;

                    while (
                        toolbar &&
                        toolbar !== panel &&
                        (!toolbar.querySelector('select') ||
                        toolbar.querySelectorAll('button').length < 2)
                    ) {
                        toolbar = toolbar.parentElement;
                    }

                    if (!toolbar || toolbar === panel || toolbar.contains(canvas)) return;

                    let area = canvas;

                    while (area.parentElement !== panel) {
                        area = area.parentElement;
                    }

                    panel.classList.add('pm-board-panel');
                    toolbar.classList.add('pm-board-toolbar');
                    canvas.classList.add('pm-board-canvas');
                    area.classList.add('pm-board-area');

                    close.classList.add('pm-board-close');
                    close.textContent = '\u2715 \u0417\u0430\u043a\u0440\u044b\u0442\u044c';

                    toolbar.appendChild(close);
                    panel.appendChild(toolbar);

                    return;
                }

                panel = panel.parentElement;
            }
        });
    }

    new MutationObserver(fixBoard).observe(document.body, {
        childList: true,
        subtree: true
    });

    fixBoard();
})();


(() => {
    function renameBoardButtons() {
        document.querySelectorAll('button').forEach(btn => {
            if (/^[^\p{L}]*\u0434\u043e\u0441\u043a\u0430\s*$/iu.test(btn.textContent.trim())) {
                btn.textContent = '\u270e \u0418\u043d\u0442\u0435\u0440\u0430\u043a\u0442\u0438\u0432\u043d\u0430\u044f \u0434\u043e\u0441\u043a\u0430';
            }
        });
    }

    new MutationObserver(renameBoardButtons).observe(document.body, {
        childList: true,
        subtree: true
    });

    renameBoardButtons();
})();




