import express from "express";
import specialityController from "../controller/specialityController.js";

const router = express.Router();

router.route("/").get(specialityController.getSpeciality)
router.route("/").post(specialityController.insertSpeciality)
router.route("/id").put(specialityController.updateSpeciality)
router.route("/id").delete(specialityController.updateSpeciality)

export default router;