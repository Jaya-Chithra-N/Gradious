// exercise5.js
const fs = require('fs');

function convertToJSON(file) {
    const data = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean);
    const result = data.map(line => {
        const [name, age, gender, city] = line.split('|').map(x => x.trim());
        return { name, age: Number(age), gender, city };
    });
    console.log(JSON.stringify(result, null, 2));
}

convertToJSON('lib/people.txt'); // example file with "Name | age | gender | city"
