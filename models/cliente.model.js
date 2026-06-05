const mongoose = require('../config/connectiondb');

const clienteSchema = new mongoose.Schema({

  nombre: { 
    type: String, 
    required: [true, 'se te olvidó ingresar el nombre']
    },
  
   email: { 
    type: String, 
    required: [true,'El correo es obligatorio'], 
    unique: [true, 'El correo debe ser unico'] 
    },

    telefono: { 
        type: String,
        default: '000000',
        lowercase: true,
        trim: true,
        minLength: [10, 'ingresaste un telefono muy corto'],
        maxLength: [10, 'ingresaste un telefono muy largo']

    }
},{versionKey:false});

module.exports = mongoose.model('cliente', clienteSchema);
