
import nodemailer from 'nodemailer';
import { EMAIL_USER, EMAIL_PASS } from '../config/env.config.js'; // Carga desde .env

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: EMAIL_USER, 
        pass: EMAIL_PASS, 
    }
});

export const sendResetEmail = async (userEmail, token) => {
    // URL reseteo
    const resetLink = `http://localhost:8080/reset-password?token=${token}`; 
    
    await transporter.sendMail({
        from: `Ecommerce Support <${EMAIL_USER}>`,
        to: userEmail,
        subject: 'Recuperación de Contraseña',
        html: `
            <h1>Restablecer Contraseña</h1>
            <p>Haga clic en el siguiente botón para restablecer su contraseña. Este enlace expirará en una hora.</p>
            <a href="${resetLink}" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-align: center; text-decoration: none; display: inline-block; border-radius: 5px;">
                Restablecer Contraseña
            </a>
            <p>Si usted no solicitó esto, por favor ignore este correo.</p>
        `
    });
};