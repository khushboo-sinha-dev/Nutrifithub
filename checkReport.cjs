const http = require('http');
const url = 'http://localhost:8081/report/weekly';
const req = http.get(url, (res) => {
  console.log('STATUS', res.statusCode);
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    console.log('BODY', data);
  });
});
req.on('error', (err) => {
  console.error('ERR', err.message);
});
req.setTimeout(5000, () => {
  console.error('TIMEOUT');
  req.abort();
});
