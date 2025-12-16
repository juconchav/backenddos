import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Carga las variables de entorno desde el archivo .env
dotenv.config({
    path: path.resolve(__dirname, '../../.env') 
});

// Exporta las variables necesarias
export const config = {
    // Servidor
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV || 'development',
    
    // Base de Datos
    MONGO_URL: process.env.MONGO_URL,
    
    // Seguridad
    JWT_SECRET: process.env.JWT_SECRET,
    COOKIE_SECRET: process.env.COOKIE_SECRET,
    
    // Mailing
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASS: process.env.EMAIL_PASS,
    FRONTEND_URL_RESET: process.env.FRONTEND_URL_RESET
    
    // Admin
    // ADMIN_EMAIL: process.env.ADMIN_EMAIL,
    // ADMIN_PASSWORD: process.env.ADMIN_PASSWORD
};
