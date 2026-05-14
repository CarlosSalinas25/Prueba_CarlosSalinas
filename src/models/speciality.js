import {Schema, model} from "mongoose";

const specialitySchema = new Schema({
    specialityName:{type:String},
    isAvailable:{type:Boolean}
},{
    timeStamps:{type:true},
    strict:{type:false}
})

export default model ("Speciality", specialitySchema)