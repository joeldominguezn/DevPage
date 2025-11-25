import { Router } from 'express';
import {body} from 'express-validator';
import { createAccount, getUser, getUserByHandle, login, searchByHandle, updateUser, uploadImage } from './handlers';
import { validateRequest } from './middleware/validation';
import { authenticate } from './middleware/auth';

const router = Router();

//Routes
router.post('/auth/register',
    body('handle').notEmpty().withMessage('El Handle es requerido'),
    body('name').notEmpty().withMessage('El Nombre es requerido'),
    body('email').isEmail().withMessage('El Email es requerido'),
    body('password').isLength({min: 8}).withMessage('La contraseña debe tener al menos 8 caracteres'),
    validateRequest,
    createAccount)

router.post('/auth/login',
    body('email').isEmail().withMessage('El Email es requerido'),
    body('password').notEmpty().withMessage('La contraseña es requerida'),
    validateRequest,
    login)

router.get('/user',
    authenticate,
    getUser
)
router.patch('/update',
    body('handle').notEmpty().withMessage('El Handle es requerido'),
    authenticate,
    updateUser
)
router.post('/user/image',
    authenticate,
    uploadImage
)

router.get('/:handle',
    getUserByHandle
)

router.post('/search',
    body('handle').notEmpty().withMessage('El Handle es requerido'),
    searchByHandle
)

export default router;