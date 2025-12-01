var express = require('express');
var router = express.Router();

router.get('/login', function(req, res) {
  res.render('login', { title: 'Iniciar sesión'});
});

router.post('/login', function(req, res) {
  const { username } = req.body;
  if (!username) return res.render('login', { title: 'Iniciar sesión', error: 'Nombre inválido' });

  req.session.user = { username };
  res.redirect('/');
});

/* GET home page. */
router.get('/', function(req, res, next) {
  if (!req.session.user) {
    // Redirige al login si no hay sesión
    return res.redirect('/login');
  }
  res.render('index', { title: 'Express'});
});



module.exports = router;

