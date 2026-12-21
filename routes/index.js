var express = require('express');
var router = express.Router();
const { obtenerTarjetas } = require('../data/data');

/* GET / — redirige a la página principal (/tailwind) */
router.get('/', function(req, res, next) {
  res.redirect('/tailwind');
});

/* GET /tailwind — HU1: página con cabecera, tarjetas y pie maquetada con Tailwind */
router.get('/tailwind', function(req, res, next) {
  const tarjetas = obtenerTarjetas();
  res.render('tailwind', { tarjetas });
});

module.exports = router;
