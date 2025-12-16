import SessionController from "../controllers/SessionController.js"
import { Router } from "express"
import userModel from "../daos/models/user.models.js"


const router = Router()

// Endpoints

// Get usuarios
router.get('/', async (req, res) => {
    try {
        let users = await userModel.find()
        res.send({ result: "success", payload: users})
    } catch (error) {
        console.log(error)
    }
})

// crear usuarios
router.post('/', async (req, res) => {
    let { first_name, last_name, email } = req.body
    if(!first_name || !last_name || !email){
        res.send({status: "error", error: "Faltan parametros"})
    }
    let result = await userModel.create({first_name, last_name, email})
    res.send({result: "success", payload: result})
})

//actualizar usuarios
router.put('/:uid', async (req, res) => {
    let {uid} = req.params
    let userToReplace = req.body

    if(!userToReplace.first_name || !userToReplace.last_name || !userToReplace.email){
        res.send({status: "error", error: "Parametros no definidos"})
    }
    let result = await userModel.updateOne({_id: uid}, userToReplace)
    res.send({result: "success", payload: result})
})

// eliminar usuarios
router.delete('/:uid', async (req, res) => {
    let {uid} = req.params
    let result = await userModel.deleteOne({_id: uid})
})

router.post('/forgotpassword', SessionController.forgotPassword);
router.post('/resetpassword', SessionController.handleResetPassword);

export default router