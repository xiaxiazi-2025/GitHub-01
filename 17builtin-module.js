const fs = require('fs');
fs.readFile('./15module-1.js','utf-8',(err,data) => {
    if (err) throw err;
    console.log('15module-1.js内容片段：\n',data.slice(0,50) + '...');
})