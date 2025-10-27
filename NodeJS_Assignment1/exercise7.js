// exercise7.js
const XLSX = require('xlsx');

function excelToJSON(file) {
    const workbook = XLSX.readFile(file);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);
    console.log(JSON.stringify(data, null, 2));
}

excelToJSON('lib/marks.xlsx');
