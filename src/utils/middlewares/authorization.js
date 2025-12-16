
/**
 * Middleware para verificar si el usuario tiene un rol permitido.
 * @param {Array<string>} roles - Un array de roles permitidos (ej: ['admin', 'premium']).
 */
export const authorize = (roles) => {
    return (req, res, next) => {
        // 1. Verificar si el usuario está autenticado (Passport/JWT debería haberlo inyectado)
        if (!req.user) {
            // Error de autenticación (ej: token ausente o inválido)
            return res.status(401).json({ status: 'error', message: 'No autenticado.' });
        }

        // 2. Verificar si el rol del usuario está en la lista de roles permitidos
        const userRole = req.user.role; 
        
        if (!roles.includes(userRole)) {
            // Error de autorización (token válido, pero rol incorrecto)
            console.warn(`Intento de acceso denegado. Usuario: ${req.user.email} con rol ${userRole} intentó acceder a ruta para ${roles.join(', ')}.`);
            return res.status(403).json({ status: 'error', message: 'Acceso denegado. No tiene permisos para realizar esta acción.' });
        }

        // 3. Si tiene el rol, continuar al siguiente middleware/controlador
        next();
    };
};