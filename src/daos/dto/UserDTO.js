
//Clase DTO (Data Transfer Object) para usuario
class UserDTO {
    constructor(user) {
        if (!user) return {}; 
        
        // Datos a exponer:
        this.id = user._id || user.id; // _id de Mongoose o id de la sesión
        this.firstName = user.firstName;
        this.lastName = user.lastName;
        this.email = user.email;
        this.role = user.role;
        
        // Datos SENSIBLES omitidos: 
        // user.password, user.__v, user.resetPasswordToken, etc.
    }
}

export default UserDTO;