const User = require('../model/User')
const bcrypt = require('bcrypt')


const Login = async (req,res)=>{
    try{

        return res.status(201).json({message:"login success"})
    }catch(error){
        console.log(error)
        return res.status(500).json({message:"internal server error"})
    }
}

const Register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

       
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        
        const hashedPassword = await bcrypt.hash(password, 10);

        
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            message: 'Registration successful',
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};


module.exports = {
    Login,
    Register
}