//here we write connection code for database
const {Sequelize,DataType} = require('sequelize');

const sequelize = new Sequelize("postgresql://postgres.bgatkvqdjiyxgyoeqtij:Beepin@@2057@aws-1-ap-south-1.pooler.supabase.com:6543/postgres?pgbouncer=true")


sequelize.authenticate()
.then(()=>{
  console.log("Database connected successfully");
})
.catch((err)=>{
  console.log("Error connecting to database" + err);
})

const db ={
  Sequelize,
  sequelize
}
module.exports = db