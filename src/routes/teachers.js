import express from "express";
import teachersController from "../controller/teachersController.js";

const router = express.Router();

router.route("/").get(teachersController.getTeachers)
router.route("/").post(teachersController.insertTeachers)
router.route("/id").put(teachersController.updateTeachers)
router.route("/id").delete(teachersController.deleteTeachers)

export default router;