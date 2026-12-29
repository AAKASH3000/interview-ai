const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware")


const interviewRouter = express.Router();

/**
 * @route : POST /api/interview/
 * @description : generated new interview report on the basis of user self description, resume, jobdiscription
 * @access : private
 */
interviewRouter.post("/",authMiddleware.authUser,interviewController.genreteInterviewReportController);


module.exports = interviewRouter;