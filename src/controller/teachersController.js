const teachersController = {};

import teachersModel from "../models/teachers.js";

//Obtener
teachersController.getTeachers = async(req, res) => {
    const teachers = await teachersModel.find();
    res.json(teachers);
}

//Insertar
teachersController.insertTeachers = async(req, res) => {
    const {name, lastName, email, password, phone, hireDate, isActive, isVerified} = req.body;
    const teachers = new teachersModel({name, lastName, email, password, phone, hireDate, isActive, isVerified});
    await teachers.save();
    res.json({message: "Teacher saved"});
}

//Eliminar
teachersController.deleteTeachers = async(req, res) => {
    await teachersModel.findByIdAndDelete(req.params.id);
    res.json({message:"Student deleted"});
}

//Actualizar
teachersController.updateTeachers = async(req, res) => {
    const {name, lastName, email, password, phone, hireDate, isActive, isVerified} = req.body;
    await teachersModel.findByIdAndUpdate(req.params.id, {name, lastName, email, password, phone, hireDate, isActive, isVerified}, {new:true});
    res.json({message:"Teacher updated"});
}

export default teachersController;