import axios from "axios";

const clienteAxios=axios.create({
    //baseURL:"http://localhost:3002"
    baseURL:"https://rest-mongodb-proyecto.onrender.com/"
})

export default clienteAxios