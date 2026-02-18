//console.log('>off.js');
import(chrome.runtime.getURL('content/main.js'))
    .then(({ stop }) => stop())
    .catch(er => console.error(er));;