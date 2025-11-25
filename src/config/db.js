import mysql from "mysql2/promise"
import dotenv from "dotenv"


dotenv.config() ;


export const pool =  mysql.createPool( {
  
    host : process.env.DBHOST ,
    user : process.env.DBUSER ,
    password : process.env.DBPASSWORD ,
    database : process.env.DBNAME ,
    port : process.env.DBPORT ,

})



