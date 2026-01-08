const express = require('express');
const app = express();
require('./database/connection')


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

app.listen("4000",()=>{
  console.log("Server is running on port 4000");
})