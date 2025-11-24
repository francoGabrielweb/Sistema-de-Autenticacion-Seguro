import express from 'express' ;
import cors  from  'cors' ;



const app = express()

 
app.use(cors())

const  PORT = process.env.PORT || 3000 ;


app.listen(PORT , ()=> {
  console.log("Servicio Corriendo en el puerto :" + PORT)
})








