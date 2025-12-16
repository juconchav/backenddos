// src/services/UserService.js
import jwt from 'jsonwebtoken';
import UserDAO from '../daos/mongo/UserDAO.js'; 
import { sendResetEmail } from '../utils/mailing.js';
import bcrypt from 'bcrypt';
import { JWT_SECRET } from '../config/env.config.js'; // Clave secreta para JWT

const ONE_HOUR = 60 * 60; // 3600 segundos

class UserService {
    // ... otros métodos (getUserByEmail, register, etc.)

    async sendPasswordResetLink(email) {
        const user = await UserDAO.getByEmail(email);
        if (!user) throw new Error('Usuario no encontrado.');

        // Genera token (expira en 1 hora)
        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: ONE_HOUR });
        const expirationDate = new Date(Date.now() + ONE_HOUR * 1000); // 1 hora en milisegundos

        // 2. Guardar el token y expiración en la DB
        await UserDAO.update(user._id, {
            resetPasswordToken: token,
            resetPasswordExpires: expirationDate
        });

        // 3. Enviar el correo
        await sendResetEmail(email, token);
    }
    
    async resetPassword(token, newPassword) {
        // Verificar token y expiración
        let decoded;
        try {
            decoded = jwt.verify(token, JWT_SECRET);
        } catch (error) {
            throw new Error('Token inválido o expirado. Intente de nuevo.');
        }

        const user = await UserDAO.getById(decoded.userId);
        
        // Verificar que el token en el request coincida con el almacenado (seguridad)
        if (!user || user.resetPasswordToken !== token || user.resetPasswordExpires < new Date()) {
             throw new Error('Token inválido o expirado. Intente de nuevo.');
        }

        // Evitar restablecer a la misma contraseña (Criterio clave)
        const isSamePassword = await bcrypt.compare(newPassword, user.password);
        if (isSamePassword) {
            throw new Error('No puedes usar la misma contraseña que tenías anteriormente.');
        }

        // Hashear y actualizar la nueva contraseña
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        
        // Limpiar el token y actualizar la contraseña
        await UserDAO.update(user._id, {
            password: hashedPassword,
            resetPasswordToken: null, // Invalidar token
            resetPasswordExpires: null  // Invalidar expiración
        });
    }
}

export default new UserService();