const pdfParse = require("pdf-parse");
const generateInterviewReport = require("../services/ai.service");
const interviewReportModel = require("../models/interviewReport.model")



/**
 * @name genreteInterviewReportController
 * @description generated new interview report on the basis of user self description, resume, jobdiscription
 * @access : private
 */
async function generateInterViewReportController(req, res) {

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const { selfDescription, jobDescription } = req.body

    if(!resumeContent || !selfDescription || !jobDescription){
        return res.status(400).json({messgae:"All fields are required"})
    }

    const interViewReportByAi = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interViewReportByAi
    })

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport
    })

}

/**
 * @name getInterviewReportByIdController
 * @description Controller to get interview report by interviewId
 * @access : private
 */

async function getInterviewReportByIdController(req,res){
    const {interviewId} = req.params;
    
    try {
        const interviewReport = await interviewReportModel.findOne({_id: interviewId, user: req.user.id});

        if(!interviewReport){
            return res.status(401).json({message:"Interview report not found"});
        }

        res.status(200).json({
            message:"Interview report fetched successful",
            interviewReport
        })
    } catch (error) {
        console.log(error);
    }




}

/**
 * @name getAllInterviewReportByIdController
 * @description Controller to get All interview report by interviewId
 * @access : private
 */

async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


    




module.exports = {generateInterViewReportController, getInterviewReportByIdController, getAllInterviewReportsController};