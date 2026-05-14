import {Schema, model} from "mongoose";

const studentsSchema = new Schema({
    name:{type:String},
    lastName:{type:String},
    email:{type:String},
    password:{type:String},
    birthdate:{type:Date},
    speciality_id:{type:Number},
    carnet:{type:Number},
    phone:{type:Number},
    isVerified:{type:Boolean},
    loginAttemps:{type:Number},
    timeOut:{type:Date}
},{
    timeStamps:{type:true},
    strict:{type:false}
})

export default model ("Students", studentsSchema)