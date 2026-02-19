import mongoose, { Schema } from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,ref:"User",
      required:true,
    },
    employeeId:{
      type:String,
      required:true
      
    },
    dob: {
      type: Date,
    },
       gender: {
      type: String,
    },
     maritalStatus: {
      type: String,
    },
     designation: {
      type: String,
    },
      department: {
      type: Schema.Types.ObjectId,ref:"Department",
      required:true,
    },
        salary: {
      type: String,
    },
   
  },
  { timestamps: true }
);


const employeeModel = mongoose.model("Employee", employeeSchema);
export default employeeModel;
