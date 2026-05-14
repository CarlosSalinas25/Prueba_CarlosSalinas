import {Schema, model} from "mongoose";

const assigmentsSchema = new Schema({
    subjectName:{type:String},
    teacherId:{type:Number},
    isAvailable:{type:Boolean}
},{
    timeStamps:{type:true},
    strict:{type:false}
})

export default model ("Assigments", assigmentsSchema)