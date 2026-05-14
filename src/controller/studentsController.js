const studentsController = {};

import studentsModel from "../models/students.js";

//Obtener
studentsController.getStudents = async(req, res) => {
    const students = await studentsModel.find();
    res.json(students);
}

//Insertar
studentsController.insertStudents = async(req, res) => {
    const {name, lastName, email, password, birthdate, speciality_id, carnet, phone, isVerified} = req.body;
    const students = new studentsModel({name, lastName, email, password, birthdate, speciality_id, carnet, phone, isVerified});
    await students.save();
    res.json({message: "Student saved"});
}

//Eliminar
studentsController.deleteStudents = async(req, res) => {
    await studentsModel.findByIdAndDelete(req.params.id);
    res.json({message:"Student deleted"});
}

//Actualizar
studentsController.updateStudents = async(req, res) => {
    const {name, lastName, email, password, birthdate, speciality_id, carnet, phone, isVerified} = req.body;
    await studentsModel.findByIdAndUpdate(req.params.id, {name, lastName, email, password, birthdate, speciality_id, carnet, phone, isVerified}, {new:true});
    res.json({message:"Student updated"});
}

export default studentsController;