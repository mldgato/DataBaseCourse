import json

with open('/tmp/h5p_injection.json', 'r', encoding='utf-8') as f:
    json_data = f.read()

js_code = """
(function(){
    var data = %s;
    var iframe = document.querySelector('.h5p-editor-iframe');
    if(!iframe) return 'No iframe';
    var win = iframe.contentWindow;
    win.localStorage.setItem('h5pClipboard', JSON.stringify(data));
    
    // Attempt to click the Paste and Replace button
    var btns = Array.from(win.document.querySelectorAll('button'));
    var pasteBtn = btns.find(b => b.innerText.includes('Pegar y Reemplazar') || b.innerText.includes('Paste and Replace'));
    if(pasteBtn) {
        pasteBtn.click();
        return 'Paste clicked!';
    }
    return 'Paste button not found. You can click it manually now.';
})()
""" % json_data

with open('/tmp/inject.js', 'w', encoding='utf-8') as f:
    f.write(js_code)
