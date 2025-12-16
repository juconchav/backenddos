// src/routes/products.router.js
import { Router } from 'express';
import ProductController from '../controllers/ProductController.js';
// Asumiendo que usas Passport
import passport from 'passport'; 
import { authorize } from '../utils/middlewares/authorization.js';

const router = Router();
const productController = new ProductController();

// 1. Solo el administrador puede crear, actualizar y eliminar productos.
router.post(
    '/', 
    passport.authenticate('current', { session: false }), // Primero autentica
    authorize(['admin']),                                // Luego autoriza
    productController.createProduct
);

router.put(
    '/:pid', 
    passport.authenticate('current', { session: false }),
    authorize(['admin']),
    productController.updateProduct
);

router.delete(
    '/:pid', 
    passport.authenticate('current', { session: false }),
    authorize(['admin']),
    productController.deleteProduct
);

// 2. Cualquiera puede ver productos (opcionalmente)
router.get('/', productController.getProducts);

export default router;