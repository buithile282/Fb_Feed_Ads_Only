//console.log('>onMain.js');

window.onerror = e => { console.log('ER', e); return true; };

if (!oldXHROpen)
    var oldXHROpen = XMLHttpRequest.prototype.open;

function extOpen(method, url) {

    if (url === '/api/graphql/') {
        let oldOnload = this.onload;

        this.onload = function () {
            if (this.responseText) {  console.log('>url posted',url );
                window.postMessage({ 'txt': this.responseText });
            }
            if (oldOnload)
                return oldOnload.apply(this, arguments);
        };
    }
    return oldXHROpen.apply(this, arguments);
}
XMLHttpRequest.prototype.open = extOpen;

var extWarning = (function () {
    const div = document.createElement('div');
    div.innerHTML = `<div style="
    display: flex;
    top: 0;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    opacity: 0.9;
    justify-content: center;
    align-items: center;
"><div style="
    padding: 2em;
    font-size: 5rem;
    color: crimson;
    font-weight: bold;
    width:15em;
">The extension is incompatible with spyware intercepting HTTP requests. Please disable any installed spyware.</div></div>`;
    return div.firstElementChild;
})();


if (new XMLHttpRequest().open !== extOpen)
    document.body.append(extWarning);

