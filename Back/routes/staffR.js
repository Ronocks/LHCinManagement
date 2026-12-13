//AI Help: very minor, just to verify api links
const express = require('express');
const router = express.Router();

const { getStf, addStf, updStf, delStf } = require('../controllers/staffC');

router.get('/', getStf);
router.post('/', addStf);
router.put('/:id', updStf);
router.delete('/:id', delStf);
module.exports = router;