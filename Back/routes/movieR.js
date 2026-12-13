//AI Help: very minor, just to verify api links
const express  = require('express');
const router = express.Router();
const {getMov, addMov, updMov, delMov} = require('../controllers/movieC');

router.get('/', getMov);
router.post('/', addMov);
router.put('/:id', updMov);
router.delete('/:id', delMov);

module.exports = router;