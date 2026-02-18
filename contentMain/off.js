//console.log('>offMain.js');
 
if (oldXHROpen)
    XMLHttpRequest.prototype.open = oldXHROpen;
 
if (extWarning)
    extWarning.remove();