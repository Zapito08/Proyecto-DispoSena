import express from 'express';
import * as authController from '../controllers/auth/authController.js';
import { registerUserValidator } from '../middlewares/validator/usuario.validator.js';
import { updateUsuarioValidator } from '../middlewares/validator/usuario.validator.js';
import { validateRequest } from '../middlewares/validateRequest.middleware.js';
import { authenticate } from '../middlewares/auth.js';
import { upload } from '../config/multer.js';
import { forgotPasswordController } from '../controllers/auth/authController.js';
import { resetPasswordController } from '../controllers/auth/authController.js';




const router = express.Router();

router.post('/login', authController.login);
router.post('/register', registerUserValidator, validateRequest, authController.register);
router.post('/forgot-password', forgotPasswordController);
router.get('/me', authenticate, authController.getMe);
router.put('/profile', authenticate, upload.single('foto'), (req, res, next) => { req.params.id = req.user?.id; next(); }, updateUsuarioValidator, validateRequest, authController.updateProfile);
router.post('/change-password', authenticate, authController.changePassword);
router.post('/reset-password', resetPasswordController);

export default router;

