const assigmentsController = {};

import assigmentsModel from "../models/assigments.js";

//Obtener
assigmentsController.getAssigments = async(req, res) => {
    const assigments = await assigmentsModel.find();
    res.json(assigments);
}

//Insertar
assigmentsController.insertAssigments = async(req, res) => {
    const {subjectName, teacherId, isAvailable} = req.body;
    const assigments = new assigmentsModel({subjectName, teacherId, isAvailable});
    await assigments.save();
    res.json({message: "Assigment saved"});
}

//Eliminar
assigmentsController.deleteAssigments = async(req, res) => {
    await assigmentsModel.findByIdAndDelete(req.params.id);
    res.json({message:"Assigment deleted"});
}

//Actualizar
assigmentsController.updateAssigments = async(req, res) => {
    const {subjectName, teacherId, isAvailable} = req.body;
    await assigmentsModel.findByIdAndUpdate(req.params.id, {subjectName, teacherId, isAvailable}, {new:true});
    res.json({message:"Assigment updated"});
}

export default assigmentsController;