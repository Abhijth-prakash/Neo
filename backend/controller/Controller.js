const User = require('../model/User')



const Login = async (req,res)=>{
    try{

        return res.status(201).json({message:"login success"})
    }catch(error){
        console.log(error)
        return res.status(500).json({message:"internal server error"})
    }
}


module.exports = {
    Login
}