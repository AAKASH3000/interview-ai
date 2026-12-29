const generateInterviewReport = require("../services/ai.service");

async function genreteInterviewReportController (req,res){
    const {resume, selfDescription, jobDescription} = req.body;

    if(!resume || !selfDescription || !jobDescription){
        res.status(400).json({messgae:"All fields are required"})
    }

    const response = await generateInterviewReport({resume, selfDescription, jobDescription});

    res.status(200).json({
        messgae:"response sent successfully",
        response 
    })


}



module.exports = {genreteInterviewReportController};