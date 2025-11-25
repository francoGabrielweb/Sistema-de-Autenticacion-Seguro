import express from 'express' ;
import cors  from  'cors' ;
import { pool } from './src/config/db.js';


const app = express()

 
app.use(cors())

const  PORT = process.env.PORT || 3000 ;
// Definición de la ruta para obtener todos los usuarios
app.get('/api/users', async (req, res) => {
  try {
    // Consulta SQL segura: Usar '?' como placeholder es la clave para prevenir inyecciones SQL
    // En este caso, no hay variables externas, pero la estructura con await funciona.
    const query = 'SELECT id,email FROM users'; 
    
    // Ejecuta la consulta utilizando el pool de promesas
    // El método 'query' con promesas maneja internamente la seguridad y la conexión
    const [rows, fields] = await pool.query(query);

    // Si todo va bien, devuelve los usuarios en formato JSON
    res.status(200).json({
      success: true,
      data: rows
    });

  } catch (error) {
    // Captura cualquier error que ocurra durante la conexión o la consulta
    console.error('Error al obtener usuarios:', error);

    // Envía una respuesta de error adecuada al cliente
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor al recuperar usuarios.',
      error: error.message // Puedes incluir el mensaje de error para depuración (opcional en producción)
    });
  }
});



app.listen(PORT , ()=> {
  console.log("Servicio Corriendo en el puerto :" + PORT)
})








