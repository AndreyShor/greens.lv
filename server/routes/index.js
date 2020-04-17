let express = require('express'),
    router = express.Router();

let main = require('./../controllers/main'),
    composition = require('./../controllers/composition'),
    forWhom = require('./../controllers/forwhom'),
    properties = require('./../controllers/properties'),
    about = require('./../controllers/about'),
    buy = require('./../controllers/buy'),
    success = require('./../controllers/success'),
    cancel = require('./../controllers/cancel'),
    processing = require('../controllers/processing');
    policy = require('./../controllers/policy');

router.get('/', main.index);
router.get('/composition', composition.index);
router.get('/for-whom', forWhom.index);
router.get('/properties', properties.index);
router.get('/about', about.index);
router.get('/policy', policy.index)

router.post('/buy', buy.pay);
router.get('/buy', buy.index);

router.get('/buy/success', success.index);
router.get('/buy/cancel', cancel.index);
router.get('/buy/processing', processing.index);

module.exports = router;