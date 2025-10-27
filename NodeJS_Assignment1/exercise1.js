// exercise1.js
const fs = require('fs');
const path = require('path');

const libPath = path.join(__dirname, 'lib');

function getFileContent(file) {
    const filePath = path.join(libPath, file);
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return data;
    } catch (err) {
        console.error(`Error reading ${file}:`, err.message);
    }
}

console.log(getFileContent('readme.txt'));
console.log(getFileContent('students.csv'));
console.log(getFileContent('index.html'));
