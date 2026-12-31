import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
});

/**
 * @description Service to generate interview report based on user self description, resume and job description.
 */
export async function generateInterviewReport({ jobDescription, selfDescription, resumeFile }){
    try {
        /**
         * FormData is a built-in JavaScript object that allows you to collect and send form data, including text, images, PDFs, and other files, from the frontend to the backend.
         */
            const formData = new FormData()
            formData.append("jobDescription", jobDescription)
            formData.append("selfDescription", selfDescription)
            if (resumeFile) {
                formData.append("resume", resumeFile)
            }

            const response = await api.post("/api/interview/", formData,{
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })

        return response.data

     } catch (error) {
       console.log(error.response?.data?.message || error.message);
       throw error;
   }
}

/**
 * @description Service to get interview report by interviewId.
 */
export async function getInterviewReportById(interviewId){
    try {
        const response = await api.get(
            `/api/interview/report/${interviewId}`
        );
 
        return response.data;

    } catch (error) {
        console.log(error.response?.data?.message || error.message);
        throw error;
    }
}

/**
 * @description Service to get all interview reports of logged in user.
 */
export async function getAllInterviewReports(){
    try {
        const response = await api.get(
            "/api/interview/"
        );
 
        return response.data;

    } catch (error) {
        console.log(error.response?.data?.message || error.message);
        throw error;
    }
}




