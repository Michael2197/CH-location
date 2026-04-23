const fs = require('fs');
const html = fs.readFileSync('scraped.html', 'utf8');

const regex = /.{0,150}About Chair Location.{0,300}/i;
const match = html.match(regex);
if (match) {
  console.log("MATCH:", match[0]);
}

const regex2 = /.{0,150}Why Chair Location.{0,300}/i;
const match2 = html.match(regex2);
if (match2) {
  console.log("MATCH 2:", match2[0]);
}
