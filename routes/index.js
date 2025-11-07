var express = require('express');
var router = express.Router();           // 👈 primero creamos el router
const axios = require('axios');          // 👈 luego imports extra

/* Home */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Album' });
});

/* Photos */
router.get('/photos', async function (req, res, next) {
  try {
    const URL = 'https://dawm-fiec-espol-default-rtdb.firebaseio.com/photos.json';
    const { data } = await axios.get(URL);

    let fotos = data;
    if (fotos && !Array.isArray(fotos)) fotos = Object.values(fotos);
    fotos = (fotos || []).filter(Boolean);

    res.render('photos', { title: 'Fotos', fotos });
  } catch (err) {
    console.error(err);
    res.render('photos', { title: 'Fotos', fotos: [] });
  }
});

module.exports = router;                 // 👈 exportar al final
