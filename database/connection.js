
//here we write connection code for database
const {Sequelize,DataTypes} = require('sequelize');

const sequelize = new Sequelize(process.env.DATABASE_URL,)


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
db.books = require('./models/bookModel')(sequelize,DataTypes)
db.users = require('./models/userModel')(sequelize,DataTypes)
db.products = require ('./models/productModel')(sequelize,DataTypes)
//migrate code to create table if not exists
sequelize.sync({alter:false}).then(()=>{
  console.log("Dtabase and table created!");
})
module.exports = db