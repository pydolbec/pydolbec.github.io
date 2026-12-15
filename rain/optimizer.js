// Keep the 3,904-position sweep off the interaction thread.
importScripts('model.js?v=3','weather.js?v=3');
onmessage=({data:p})=>postMessage(Rain.chart(p,Rain.prepare(p)));
