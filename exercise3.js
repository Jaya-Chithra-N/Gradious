// exercise3.js
const fs = require('fs');

function copyFile(fileName, newFile) {
    try {
        fs.copyFileSync(fileName, newFile);
        console.log(`File copied from ${fileName} → ${newFile}`);
    } catch (err) {
        console.error('Error copying file:', err.message);
    }
}

copyFile('random-words.txt', 'random-words-copy.txt');
