import { pool } from "../config/db";


export const EncontrarUsuarioPorId = async (id) => {

    const [rows] =  await pool.query("SELECT id , email , role from users where id = ?" , [id]) ;

    return rows[0] ;

}


export const EncontrarUserPorEmail =  async (email) =>  {
     
    const query = "SELECT  * from  users where  email = ?"

    const [rows] = await pool.query(query , [email])
    
    return  rows[0]


}

export  const CrearUsuarioNuevo =  async (email , passwordHash ,  role = "users") => {
     
    const query =  "INSET INTO users (email ,  password ,  role ) VAlues (?,?,?)"
  
    const [result] =  await pool.query(query , [email ,  passwordHash , role])

    return result.insertId
 

}

