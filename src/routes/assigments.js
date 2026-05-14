import express from "express";
import assigmentsController from "../controller/assigmentsController.js";

const router = express.Router();

router.route("/").get(assigmentsController.getAssigments)
router.route("/").post(assigmentsController.insertAssigments)
router.route("/id").put(assigmentsController.updateAssigments)
router.route("/id").delete(assigmentsController.deleteAssigments)

export default router;