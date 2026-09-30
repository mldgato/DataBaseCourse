import json

with open('/tmp/h5p_injection_mixed.json', 'r', encoding='utf-8') as f:
    json_data = f.read()

js_code = """
(function(){
    var data = %s;
    var iframe = document.querySelector('.h5p-editor-iframe');
    if(!iframe) return 'No iframe';
    var win = iframe.contentWindow;
    win.localStorage.setItem('h5pClipboard', JSON.stringify(data));
    
    var btns = Array.from(win.document.querySelectorAll('button'));
    var pasteBtn = btns.find(b => b.innerText.includes('Pegar y Reemplazar') || b.innerText.includes('Paste and Replace'));
    if(pasteBtn) {
        pasteBtn.click();
        
        // Wait briefly for confirmation dialog and click it
        setTimeout(() => {
            var confirmBtn = Array.from(win.document.querySelectorAll('button')).find(b => b.innerText.includes('Reemplazar contenido') && !b.innerText.includes('Al hacer esto'));
            if(confirmBtn) confirmBtn.click();
        }, 100);
        
        return 'Paste clicked and confirmed!';
    }
    return 'Paste button not found.';
})()
""" % json_data

with open('/tmp/inject_mixed.js', 'w', encoding='utf-8') as f:
    f.write(js_code)
