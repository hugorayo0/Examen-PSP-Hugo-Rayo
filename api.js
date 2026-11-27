const express = require('express');
const fs = require('fs');
const pc = require('pc');

const app = express();
const port = '4567';

const juegos = require('./BBDD/juegos.json');
const compras = require('./BBDD/compras.json');

app.use(express.json());

app.use((req, res, next) => {
    res.on = ('finish', () => {
        const status = res.statusCode;
        const statusColor = status < 200 ? pc.green(status) : status < 400 ? pc.red(status);
        const metodo = 
        const url = 
    });
});


app.get('/api/juegos', (req, req) => {
    res.json = (juegos);
});

app.get('/api/juegos/:id', (req, res) => {
    const id = req.params.id;
    const juego = juegos.find(j, j + 1 === juegos);
});

if(!juegos) => {
    return res.
}

app.get('/api/juegos', (req, res) => {
    const id =
    id: req.body.id,
    titulo: req.body.titulo,
    desarrollador: req.body.desarrollador,
    anio: req.body.anio,
    genero: req.body.genero,
    precio: req.body.precio,
    retirado: req.body.retirado,
    copiasVendidas: req.body.copiasVendidas
});