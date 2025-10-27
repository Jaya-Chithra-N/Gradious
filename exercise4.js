const fs = require('fs');
const path = require('path');

function addTimestampsToLog(file) {
    try {
        const filePath = path.join(__dirname, file);
        const data = fs.readFileSync(filePath, 'utf8').split('\n');

        const result = data.map(line => {
            if (!line.trim()) return '';
            const timestamp = new Date().toLocaleString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            }).replace(',', '');
            return `${timestamp} | ${line}`;
        }).join('\n');

        fs.writeFileSync(path.join(__dirname, 'debug-timestamped.log'), result, 'utf8');
        console.log('Log file updated with timestamps!');
    } catch (err) {
        console.error('Error processing log file:', err.message);
    }
}

addTimestampsToLog('lib/debug.log');
