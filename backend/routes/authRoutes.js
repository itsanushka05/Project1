const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const { register, login, getUser, updateUser,deleteUser } = require('../controllers/authController');

const { register, login, getUserDetails, deleteUser, uploadProfileImage } =
require('../controllers/authController');

router.post('/register', register);
router.post('/upload-profile-image/:id', upload.single('profileImage'), uploadProfileImage);
router.post('/login', login);
router.get('/user', getUserDetails);
router.delete('/user/:id', deleteUser);
router.post('/upload/:id', upload.single('profileImage'), uploadProfileImage);
router.put('/user/:id', updateUser);

module.exports = router;