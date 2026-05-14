import {Schema, model} from "mongoose";

const teachersSchema = new Schema({
    name:{type:String},
    lastName:{type:String},
    email:{type:String},
    password:{type:String},
    phone:{type:Number},
    hireDate:{type:Date},
    isActive:{type:Boolean},
    isVerified:{type:Boolean},
    loginAttemps:{type:Number},
    timeOut:{type:Date}
},{
    timeStamps:{type:true},
    strict:{type:false}
})

export default model ("Teachers", teachersSchema)