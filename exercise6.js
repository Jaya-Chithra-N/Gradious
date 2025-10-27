// exercise6.js
const fs = require('fs');

const users = [
    { name: 'Jaya', age: 21, gender: 'Female', city: 'Tuticorin' },
    { name: 'Anand', age: 22, gender: 'Male', city: 'Mumbai' },
    { name: 'Priya', age: 20, gender: 'Female', city: 'Chennai' },
    { name: 'Rahul', age: 23, gender: 'Male', city: 'Delhi' },
    { name: 'Sneha', age: 21, gender: 'Female', city: 'Bangalore' }
];

const data = users.map(u => `${u.name} | ${u.age} | ${u.gender} | ${u.city}`).join('\n');
fs.writeFileSync('users-info.txt', data, 'utf8');

console.log('users-info.txt created successfully!');
