const mongoose =  require("mongoose");

/**
 * - job description schema :String
 * - resume text :String
 * - Self description:String
 * 
 * matchScore :Number
 * 
 * - Technical questions : 
 *                [{ 
 *                  questions : "",
 *                  intention : "",
 *                  answer : "",
 *                }]
 * - Behavioral questions : 
 *                [{ 
 *                  questions : "",
 *                  intention : "",
 *                  answer : "",
 *                }]
 * - Skill gaps : 
 *                [{ 
 *                  skill : "",
 *                  severity : {
 *                           typr:String,
 *                            enum:["low, "medium", "high"] 
 *                          }
 *                }]
 * - preparation plan : [{
 *                      day: Number,
 *                      focus: String,
 *                      task:[String]
 *                     }]
 */


const BehavioralQuestionSchema = new mongoose.Schema({
        questions : {
            type:String,
            required: [true, "Technical question is required"]
        },
        intention : {
            type:String,
             required: [true, "Intention is required"]
        },
        answer : {
            type:String,
             required: [true, "Answer is required"]
        },
},{
    _id:false
});

const technicalQuestionSchema = new mongoose.Schema({
        questions : {
            type:String,
            required: [true, "Technical question is required"]
        },
        intention : {
            type:String,
             required: [true, "Intention is required"]
        },
        answer : {
            type:String,
             required: [true, "Answer is required"]
        },
},{
    _id:false
});

const SkillGapsSchema = new mongoose.Schema({
        skill : {
            type:String,
            required: [true, "Skill is required"]
        },
        severity : {
            type:String,
            enum:["low", "medium", "high"],
            required: [true, "Severity is required"]
        }
       
},{
    _id:false
});

const PreparationPlanSchema = new mongoose.Schema({
        day : {
            type:Number,
            required: [true, "Day is required"]
        },
        focus : {
            type:String,
             required: [true, "Frcus is required"]
        },
        task : {
            type:String,
             required: [true, "Task is required"]
        },
},{
    _id:false
});

const interviewReportSchema =  new mongoose.Schema({
    jobDescription:{
        type:String,
        required:[true, "Job description is required"]
    },
    resume:{
        type:String,
    },
    selDescription: {
        type:String
    },
    matchScore: {
        type: String,
        min:0,
        max:100
    },
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestionS: [BehavioralQuestionSchema],
    skillGaps: [SkillGapsSchema],
    preparationPlan: [PreparationPlanSchema]
    
},{
    timestamps:true
});

const interviewReportModel = mongoose.model("InterviewRepoet", interviewReportSchema);

module.exports = interviewReportModel;