//AI Help: very minor, just to verify api links
const express = require('express');
const router = express.Router();

const{
    getCln,
    addCln,
    updCln,
    delCln
    
} = require('../controllers/cleanC');

router.get('/', getCln);
router.post('/', addCln);
router.put('/:id', updCln);
router.delete('/:id', delCln);

module.exports = router;