import multer, { diskStorage } from 'multer';
import EMPLOYEE from '../models/employee.js';
import USER from '../models/user.js'
import path from 'path';




const storage = multer.diskStorage({
    destination : (req, file, cb)=>{
        cb(null, "public/uploads");
        
    },
    filename: (req,file,cb)=>{
        cb(null, Date.now( )+ path.extname(file.originalname))
    }
})

export const uplaod = multer({ storage : storage })


export const addEmployee = async(req,res)=>{
    try {

        console.log(req.body,'body vannu')

        const { 
            name ,
            email,
            employeeId,
            dob,
            gender,
            maritalStatus,
            designation,
            department,
            salary,
            password,
            role,

        } = req.body

    const userId = req.user;
    console.log(userId,'user id ');
    
       

       const users = await USER.findById(userId);
       if(!users){
        return res.status(400).json({ message:'User not found!'})
       }


        const user = await USER.findOne({ email });
        if(user){
            return res.status(400).json({ message:'User arleady exist as employee'})
        }

        const newUser = await USER.create({ 
            name,
            email,
            password,
            role,
            profileImage: req.file? req.file.filename : ""
        });

        await EMPLOYEE.create({ 
            userId: newUser._id,
            employeeId,
            dob,
            gender,
            designation,
            maritalStatus,
            department,
            salary
        });
        
        return res.status(200).json( { message:"Employee created succsffully",})
    
    } catch (error) {
        console.log(error.message)
    }
}