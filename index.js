require('dotenv').config()
const express = require('express');
const clienteController = require('./controllers/cliente.controller')
const mongoose = require('mongoose');
const app = express();
app.set('view engine', 'ejs');


app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.get('/clientes', clienteController.listar)
app.get('/clientes/:correo', clienteController.consultarId)
app.post('/clientes', clienteController.registrar)
app.put('/clientes/:correo', clienteController.actualizar)
app.delete('/clientes/:correo', clienteController.eliminar)

//app.get('/servicios', )
app.get('/listadoclientes', (req,res)=>{
    const listado=clienteController.listar
    res.render('pages/index',
        {clientes:lista}
    )
})

app.listen(process.env.PORT || 9800, ()=>{
    console.log('Aplicación en linea')
});