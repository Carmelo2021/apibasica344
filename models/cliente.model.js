const mongoose = require('../config/connectiondb');

const clienteSchema = new mongoose.Schema({

  nombre: { 
    type: String, 
    required: [true,'El nombre es obligatorio'] 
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
        minLength: 10,
        maxLength: 10,

    }
},{versionKey:false});

module.exports = mongoose.model('cliente', clienteSchema);
