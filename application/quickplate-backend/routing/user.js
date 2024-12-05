const signup = require('./user/signup')
const eidtProfile = require('./user/editProfile')
const view = require('./user/')
const router = require('express').Router()

router.post('/signup', signup)
// router.put('/:id', eidtProfile)
// router.get('/:id', view)
// router.get('/', view)

module.exports = router