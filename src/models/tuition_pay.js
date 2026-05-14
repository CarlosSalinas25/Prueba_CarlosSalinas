import {Schema, model} from "mongoose";

const tuitionsSchema = new Schema({
    studentId:{type:Number},
    amount:{type:Number},
    paymentDate:{type:Date},
    method:{type:String},
    status:{type:Boolean},
    referenceNumber:{type:Number}
},{
    timeStamps:{type:true},
    strict:{type:false}
})

export default model ("Tuitions", tuitionsSchema)