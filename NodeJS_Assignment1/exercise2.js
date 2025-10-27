// exercise2.js
const fs = require('fs');

function generateRandomWord(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

const words = Array.from({ length: 100 }, () => generateRandomWord()).join('\n');
fs.writeFileSync('random-words.txt', words, 'utf8');

console.log('100 random words written to random-words.txt');
