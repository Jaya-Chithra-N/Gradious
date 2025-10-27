// exercise8.js
const XLSX = require('xlsx');

const data = [
     { name: 'Jaya', age: 21, gender: 'Female', city: 'Tuticorin' },
    { name: 'Anand', age: 22, gender: 'Male', city: 'Mumbai' },
    { name: 'Priya', age: 20, gender: 'Female', city: 'Chennai' },
    { name: 'Rahul', age: 23, gender: 'Male', city: 'Delhi' },
    { name: 'Sneha', age: 21, gender: 'Female', city: 'Bangalore' }
];

const worksheet = XLSX.utils.json_to_sheet(data);
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');

XLSX.writeFile(workbook, 'users.xlsx');
console.log('users.xlsx created successfully!');
