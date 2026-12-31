import { useContext } from "react";
import { InterviewContext } from "../interview.context";

import {generateInterviewReport ,getInterviewReportById, getAllInterviewReports} from "../services/interview.api";

export const useInterview = () =>{
    const context = useContext(InterviewContext);

    if(!context){
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const {loading, setLoading, report, setReport, reports, setReports} = context;


    const genereteReport = async ({ jobDescription, selfDescription, resumeFile }) => {

        setLoading(true);
        let response = null;
        try {
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile });
            setReport(response?.interviewReport ?? null);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }

        return response?.interviewReport ?? null;
    }

    const getReportById = async (interviewId) => {
        setLoading(true);
        let response = null;
        try {
            response = await getInterviewReportById(interviewId);
            setReport(response?.interviewReport ?? null);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
        return response?.interviewReport ?? null;
    }

    const getReports = async () => {
        setLoading(true);
        let response = null;
        try {
            response = await getAllInterviewReports();
            setReports(response?.interviewReports ?? []);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
        return response?.interviewReports ?? [];
    }

    return {loading, report, reports, genereteReport,getReportById, getReports}

}