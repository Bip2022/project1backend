require('dotenv').config()
const express = require('express');
const app = express();
require('./database/connection')

const port = 3000

app.get('/books',(req,res)=>{
  //logic to fetch books from database
  users.find()
  res.json({
    message: "Books feteched successfully"
  })
})

app.post('/books',(req,res)=>{
  res.json({
    message:"Book created successfully"
  })
})

app.delete('/books/:id', (req,res)=>{
  res.json({
    message: `Book  deleted successfully`
  })
})

app.patch('/books/:id',(req,res)=>{
  res.json({
    message: `Book updated successfully`
  })
})

app.listen(process.env.PORT,()=>{
  console.log(`Server is running on port ${port}`);
})