const tuition_payController = {};

import tution_payModel from "../models/tuition_pay.js";

//Obtener
tuition_payController.getTuition = async(req, res) => {
    const tuition = await tution_payModel.find();
    res.json(tuition);
}

//Insertar
tuition_payController.insertTuition = async(req, res) => {
    const {studentId, amount, paymentDate, method, status, referenceNumber} = req.body;
    const tuition = new tution_payModel({studentId, amount, paymentDate, method, status, referenceNumber});
    await tuition.save();
    res.json({message: "Tuition saved"});
}

//Eliminar
tuition_payController.deleteTuition = async(req, res) => {
    await tution_payModel.findByIdAndDelete(req.params.id);
    res.json({message:"Tuition deleted"});
}

//Actualizar
tuition_payController.updateTuition = async(req, res) => {
    const {studentId, amount, paymentDate, method, status, referenceNumber} = req.body;
    await tution_payModel.findByIdAndUpdate(req.params.id, {studentId, amount, paymentDate, method, status, referenceNumber}, {new:true});
    res.json({message:"Tuition updated"});
}

export default tuition_payController;