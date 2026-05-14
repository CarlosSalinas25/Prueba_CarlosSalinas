const specialityController = {};

import specialityModel from "../models/speciality.js";

//Obtener
specialityController.getSpeciality = async(req, res) => {
    const speciality = await specialityModel.find();
    res.json(speciality);
}

//Insertar
specialityController.insertSpeciality = async(req, res) => {
    const {specialityName, isAvailable} = req.body;
    const speciality = new specialityModel({specialityName, isAvailable});
    await speciality.save();
    res.json({message: "Speciality saved"});
}

//Eliminar
specialityController.deleteSpeciality = async(req, res) => {
    await specialityModel.findByIdAndDelete(req.params.id);
    res.json({message:"Speciality deleted"});
}

//Actualizar
specialityController.updateSpeciality = async(req, res) => {
    const {specialityName, isAvailable} = req.body;
    await specialityModel.findByIdAndUpdate(req.params.id, {specialityName, isAvailable}, {new:true});
    res.json({message:"Speciality updated"});
}

export default specialityController;