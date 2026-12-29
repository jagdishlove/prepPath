import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf, deleteInterviewReport } from "../services/interview.api"
import { useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context"
import { useNavigate, useParams } from "react-router"
import { AuthContext } from "../../auth/auth.context"
import { getMe } from "../../auth/services/auth.api"
import { useSnackbar } from "../../../components/snackbar/snackbar.context.jsx"
import { getErrorMessage } from "../services/getErrorMessage.js"


export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()
    const navigate = useNavigate()
    const showSnackbar = useSnackbar()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context
    const { setUser } = useContext(AuthContext)

    // the server owns the coin balance, so read it again after anything that can cost coins
    const refreshCoins = async () => {
        try {
            const data = await getMe()
            setUser(data.user)
        } catch (error) {
            console.log(error)
        }
    }

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
            showSnackbar("Your interview plan is ready.", "success")
            return response.interviewReport
        } catch (error) {
            console.log(error)
            showSnackbar(await getErrorMessage(error, "Could not generate your interview plan."))
            return null
        } finally {
            await refreshCoins()
            setLoading(false)
        }
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        try {
            const response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            console.log(error)
            showSnackbar(await getErrorMessage(error, "Could not load this interview plan."))
            navigate("/")
            return null
        } finally {
            setLoading(false)
        }
    }

    const getReports = async () => {
        setLoading(true)
        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports)
            return response.interviewReports
        } catch (error) {
            console.log(error)
            showSnackbar(await getErrorMessage(error, "Could not load your recent plans."))
            return null
        } finally {
            setLoading(false)
        }
    }

    const getResumePdf = async (interviewReportId) => {
        try {
            const response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            link.remove()
            showSnackbar("Resume downloaded.", "success")
        }
        catch (error) {
            console.log(error)
            showSnackbar(await getErrorMessage(error, "Could not download your resume."))
        }
        finally {
            await refreshCoins()
        }
    }

    const deleteReport = async (interviewReportId) => {
        try {
            await deleteInterviewReport(interviewReportId)
            setReports(current => current.filter(item => item._id !== interviewReportId))
            showSnackbar("Interview plan deleted.", "success")
        } catch (error) {
            console.log(error)
            showSnackbar(await getErrorMessage(error, "Could not delete this plan."))
        }
    }

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [ interviewId ])

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf, deleteReport }

}