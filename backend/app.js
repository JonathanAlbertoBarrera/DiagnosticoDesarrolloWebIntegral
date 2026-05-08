require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const plantaRoutes = require('./routes/planta.routes');

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/pvz_db';
const PORT = process.env.PORT || 3000;

app.use('/api/plantas', plantaRoutes);

app.get("/", (req, res) => {
  res.status(200).send("API de plantas funcionando");
});

const startServer = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Conectado a MongoDB');

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`);
    });
  } catch (err) {
    console.error('Error al conectar a MongoDB:', err.message);
    setTimeout(startServer, 5000);
  }
};

startServer();
