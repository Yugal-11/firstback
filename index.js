const express = require('express');
require('dotenv').config()
const app = express()
const port = process.env.PORT ;

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/yokai', (req, res)=>{
    res.send('yugal me')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})