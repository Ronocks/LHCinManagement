//AI Help: very minor, just to verify api links
const express = require('express');
const router = express.Router();

const { getScr, addScr, updScr, delScr } = require('../controllers/screenC');

router.get('/', getScr);
router.post('/', addScr);
router.put('/:id', updScr);
router.delete('/:id', delScr);

module.exports = router;