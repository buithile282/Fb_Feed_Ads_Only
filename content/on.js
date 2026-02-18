//console.log('>on.js');
import(chrome.runtime.getURL('content/main.js'))
    .then(({ start }) => start())
    .catch(er => console.error(er));
 
  //  console.log('>>start', await chrome.runtime.getContexts({ contextTypes: [chrome.runtime.ContextType.TAB]}));