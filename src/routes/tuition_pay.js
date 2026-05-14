import express from "express";
import tuition_payController from "../controller/tuition_payController.js";

const router = express.Router();

router.route("/").get(tuition_payController.getTuition)
router.route("/").post(tuition_payController.insertTuition)
router.route("/id").put(tuition_payController.updateTuition)
router.route("/id").delete(tuition_payController.deleteTuition)

export default router;