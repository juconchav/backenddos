import express, { json, urlencoded } from "express"
import mongoose from "mongoose"
import userRouter from "./routes/user.routes.js"
import { config } from "./config/env.config.js"

const app = express()
const PORT = (config.PORT)

app.use(json())
app.use(urlencoded( {extended: true} ))

// Conexión a MongoDB
mongoose.connect(config.MONGO_URL)
.then(() => {
    console.log('Conectado a la base de datos de MongoDB');
}).catch(err => {
    console.error('Error al conectar a la base de datos:', err);
});

//routes
app.use('/api/users', userRouter)

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
