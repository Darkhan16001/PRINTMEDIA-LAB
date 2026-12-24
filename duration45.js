
(() => {

    function fixDuration() {

        const walker=document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT
        );

        let node;

        while(node=walker.nextNode()) {

            const parent=node.parentElement;

            if(!parent || parent.closest('script,style,textarea')) continue;

            let text=node.nodeValue;

            text=text.replace(/\b40(?=\s*мин)/giu,'45');

            if(
                text.trim()==='40' &&
                /мин/i.test(parent.parentElement?.textContent||'') &&
                (parent.parentElement?.textContent||'').length<70
            ) {
                text=text.replace('40','45');
            }

            if(text!==node.nodeValue)node.nodeValue=text;
        }
    }

    new MutationObserver(fixDuration).observe(document.body,{
        childList:true,
        subtree:true
    });

    fixDuration();

})();

