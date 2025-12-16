
import UserDTO from '../daos/dto/UserDTO.js';

class SessionController {
    
    // Este endpoint debe estar protegido por passport.authenticate('current', ...)
    getCurrentUser(req, res) {
        // req.user contiene la información completa del usuario cargada por Passport
        const rawUser = req.user; 

        //Crear una instancia del DTO
        const userPayload = new UserDTO(rawUser);

        //Enviar el DTO limpio al cliente
        res.status(200).json({ status: 'success', payload: userPayload });
    }
    
    // ... otros métodos de sesión (login, register)
    async forgotPassword(req, res) {
        try {
            const { email } = req.body;
            await UserService.sendPasswordResetLink(email);
            // Mensaje genérico por seguridad (para no revelar si el email existe o no)
            res.status(200).json({ status: 'success', message: 'Si el correo existe, se ha enviado un enlace de reseteo.' });
        } catch (error) {
            // Manejo de errores internos (ej: error de mailer)
            res.status(500).json({ status: 'error', message: error.message });
        }
    }

    async handleResetPassword(req, res) {
        try {
            const { token, newPassword } = req.body;
            
            await UserService.resetPassword(token, newPassword);
            
            res.status(200).json({ status: 'success', message: 'Contraseña restablecida exitosamente.' });
        } catch (error) {
            // Maneja errores de token expirado o misma contraseña
            res.status(400).json({ status: 'error', message: error.message });
        }
    }
}

export default new SessionController();