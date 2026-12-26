// Liefert den Browser-Tests die mitgelieferte Schrift statt der von Google. So messen sie überall dieselben Breiten wie im echten Spiel.
const fs=require('fs'),w=__dirname+'/../app/web/';
const css=fs.readFileSync(w+'app.css','utf8').replace(/url\(([^)]+\.woff2)\)/g,(_,f)=>`url(data:font/woff2;base64,${fs.readFileSync(w+f).toString('base64')})`);
module.exports=r=>r.fulfill({contentType:'text/css',body:css});
