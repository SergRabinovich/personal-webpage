import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express()
const port = 3100

console.log(import.meta);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})