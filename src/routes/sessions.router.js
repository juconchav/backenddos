
import { Router } from 'express';
import SessionController from '../controllers/SessionController.js';
import passport from 'passport';

const router = Router();
const sessionController = new SessionController();

router.get(
    '/current',
    passport.authenticate('current', { session: false }), // Autenticación
    sessionController.getCurrentUser // Usa el controlador con DTO
);

export default router;