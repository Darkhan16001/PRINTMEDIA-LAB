(() => {
"use strict";

const cap=s=>s[0].toUpperCase()+s.slice(1);

const tools=[
    {
        id:"photo",
        name:"Photopea",
        course:"Photoshop",
        color:"#1261a8",
        description:"слои, маски, ретушь, цветокоррекция, PSD",
        url:"https://www.photopea.com/#"+encodeURIComponent(
            JSON.stringify({environment:{lang:"ru"}})
        )
    },
    {
        id:"vector",
        name:"SVGEdit",
        course:"CorelDRAW",
        color:"#087f5b",
        description:"векторные фигуры, контуры, текст, SVG",
        url:"https://svgedit.netlify.app/index.html"
    },
    {
        id:"layout",
        name:"DesignCraft",
        course:"InDesign",
        color:"#a61e4d",
        description:"практика верстки страниц, буклетов и PDF; версия alpha",
        url:"https://designcraft.live/editor/"
    }
];

const officialEditors={
        photo:{
            url:"https://photoshop.adobe.com/",
            type:"Web"
        },
        vector:{
            url:"https://web.coreldraw.com/",
            type:"Web"
        },
        layout:{
            url:"https://www.adobe.com/products/indesign.html",
            type:"Desktop"
        }
    };

    function openEditor(id,trigger){

    const t=tools.find(x=>x.id===id);

    if(!t)return;

    let d=document.getElementById("pm-editor-"+id);

    if(!d){

        d=document.createElement("dialog");
        d.id="pm-editor-"+id;
        d.className="pm-editor-dialog";
        d.setAttribute("aria-label",t.name);
        d.style.setProperty("--editor-color",t.color);

        const head=document.createElement("div");
        head.className="pm-editor-head";

        const title=document.createElement("strong");
        title.textContent=t.name+" | "+cap("практика")+" "+t.course;
        head.append(title);

        const desc=document.createElement("span");
        desc.textContent=cap(t.description);
        head.append(desc);

        const frame=document.createElement("iframe");
        frame.title=t.name;
        frame.className="pm-editor-frame";
        frame.allow="clipboard-read; clipboard-write; fullscreen";
        frame.allowFullscreen=true;
        frame.src=t.url;

        const footer=document.createElement("div");
        footer.className="pm-editor-footer";

        const note=document.createElement("span");
        note.textContent=cap("сохраните работу перед обновлением страницы.");

        const external=document.createElement("a");
        external.href=t.url;
        external.target="_blank";
        external.rel="noopener noreferrer";
        external.textContent=cap("открыть в новой вкладке")+" ↗";

        const close=document.createElement("button");
        close.type="button";
        close.className="pm-editor-close";
        close.textContent="✕ "+cap("закрыть");
        close.onclick=()=>d.close();

        footer.append(note,external,close);

        d.append(head,frame,footer);

        document.body.append(d);
    }

    if(!d.open)d.showModal();

    d.addEventListener(
        "close",
        ()=>trigger?.focus(),
        {once:true}
    );
}

function mount(){

    const board=document.querySelector('#header [data-act="board"]');

    if(!board)return;

    let anchor=board;

    for(const t of tools){

        let b=document.querySelector(
            '#header [data-pm-editor="'+t.id+'"]'
        );

        if(!b){

            b=document.createElement("button");
            b.type="button";
            b.dataset.pmEditor=t.id;
            b.className="pm-launch-editor";
            b.style.setProperty("--editor-color",t.color);
            b.textContent=t.name;
            b.title=t.name+" — "+cap("бесплатный учебный редактор");

            b.setAttribute(
                "aria-label",
                t.course+" / "+t.name
            );

            b.onclick=()=>openEditor(t.id,b);

            const tag=document.createElement("small");
            tag.textContent=cap("бесплатно")+" · "+t.course;

            b.append(tag);

            anchor.after(b);
        }

        
        let original=document.querySelector(
            '#header [data-pm-original="'+t.id+'"]'
        );

        if(!original){

            original=document.createElement("a");
            original.dataset.pmOriginal=t.id;
            original.className="pm-official-editor";

            original.style.setProperty(
                "--editor-color",t.color
            );

            original.href=officialEditors[t.id].url;
            original.target="_blank";
            original.rel="noopener noreferrer";
            original.textContent=t.course;

            original.title=cap("официальное приложение")+" "+t.course;

            const label=document.createElement("small");

            label.textContent=cap("оригинал")+" · "+officialEditors[t.id].type;

            original.append(label);

            b.after(original);
        }

        anchor=original;
    
    }
}

const header=document.getElementById("header");

if(header){

    new MutationObserver(mount).observe(header,{
        childList:true,
        subtree:true
    });
}

mount();

})();
