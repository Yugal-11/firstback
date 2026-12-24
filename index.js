const express = require('express');
require('dotenv').config()
const app = express()
const port = process.env.PORT ;

app.get('/api', (req, res) => {
  res.send('Hello World!')
})

app.get('/api/yokai', (req, res)=>{
    res.send('yugal me')
})

app.get('/api/about', (req, res) =>{
  res.send('first backend code')
})

app.get('/api/jokes', (req,res)=>{

  const jokes=[
  {
    "id": 1,
    "category": "programming",
    "setup": "Why do programmers prefer dark mode?",
    "punchline": "Because light attracts bugs."
  },
  {
    "id": 2,
    "category": "general",
    "setup": "Why don't scientists trust atoms?",
    "punchline": "Because they make up everything."
  },
  {
    "id": 3,
    "category": "dad-joke",
    "setup": "What do you call a fake noodle?",
    "punchline": "An impasta."
  },
  {
    "id": 4,
    "category": "animals",
    "setup": "What do you call a bear with no teeth?",
    "punchline": "A gummy bear."
  },
  {
    "id": 5,
    "category": "programming",
    "setup": "How many programmers does it take to change a light bulb?",
    "punchline": "None, that's a hardware problem."
  }
]
res.send(jokes);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})