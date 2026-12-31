const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware")
const interviewController =  require("../controller/interview.controller");
const upload = require("../middlewares/file.middleware")

const interviewRouter = express.Router();

/**
 * @route : POST /api/interview/
 * @description : generated new interview report on the basis of user self description, resume, jobdiscription
 * @access : private
 */
interviewRouter.post("/",authMiddleware.authUser, upload.single("resume") ,interviewController.generateInterViewReportController);

/**
 * @route : POST /api/interview/report/:interviewId
 * @description :get interview report by interviewId
 * @access : private
 */

interviewRouter.get("/report/:interviewId",authMiddleware.authUser, interviewController.getInterviewReportByIdController)

/**
 * @route : POST /api/interview/
 * @description :get all interview report by interviewId
 * @access : private
 */

interviewRouter.get("/",authMiddleware.authUser, interviewController.getAllInterviewReportsController)


module.exports = interviewRouter;