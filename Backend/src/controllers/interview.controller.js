const pdfParse = require("pdf-parse")
const { isValidObjectId } = require("mongoose")
const { generateInterviewReport, generateResumePdf } = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")
const { COSTS, spendCoins, refundCoins, notEnoughCoins } = require("../services/coins.service")




/**
 * @description validate the text fields and resume of a new interview report request.
 */
function validateReportInput({ jobDescription, selfDescription, hasResume }) {
    const errors = {}

    if (!jobDescription) {
        errors.jobDescription = "Job description is required."
    } else if (jobDescription.length < 50) {
        errors.jobDescription = "Job description must be at least 50 characters."
    } else if (jobDescription.length > 5000) {
        errors.jobDescription = "Job description cannot exceed 5000 characters."
    }

    if (selfDescription.length > 2000) {
        errors.selfDescription = "Self description cannot exceed 2000 characters."
    } else if (!hasResume && !selfDescription) {
        errors.selfDescription = "Upload a resume or write a self description."
    } else if (!hasResume && selfDescription.length < 30) {
        errors.selfDescription = "Self description must be at least 30 characters without a resume."
    }

    return errors
}

// browsers send line breaks in form data as \r\n, which would count as two characters
const cleanText = (value) => typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : ""

/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterViewReportController(req, res) {

    const jobDescription = cleanText(req.body?.jobDescription)
    const selfDescription = cleanText(req.body?.selfDescription)

    const errors = validateReportInput({ jobDescription, selfDescription, hasResume: Boolean(req.file) })

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({ message: Object.values(errors)[ 0 ], errors })
    }

    let resume = ""

    if (req.file) {
        try {
            const parsed = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
            // drop the "-- 1 of 2 --" page markers so a scanned PDF counts as empty
            resume = parsed.text.replace(/-- \d+ of \d+ --/g, "").trim()
        } catch (error) {
            console.log(error)
        }

        if (!resume) {
            const message = "Could not read any text from this PDF. Please upload a different one."
            return res.status(400).json({ message, errors: { resume: message } })
        }
    }

    // charged only after the input is valid
    if (!await spendCoins(req.user.id, COSTS.report)) {
        return res.status(402).json(notEnoughCoins(COSTS.report))
    }

    try {
        const interViewReportByAi = await generateInterviewReport({
            resume,
            selfDescription,
            jobDescription
        })

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume,
            selfDescription,
            jobDescription,
            ...interViewReportByAi
        })

        res.status(201).json({
            message: "Interview report generated successfully.",
            interviewReport
        })
    } catch (error) {
        console.log(error)
        await refundCoins(req.user.id, COSTS.report)
        res.status(502).json({
            message: "Could not generate your interview plan. Please try again."
        })
    }

}

/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {

    const { interviewId } = req.params

    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}


/** 
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    const interviewReport = await interviewReportModel.findOne({ _id: interviewReportId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    if (!await spendCoins(req.user.id, COSTS.resume)) {
        return res.status(402).json(notEnoughCoins(COSTS.resume))
    }

    let pdfBuffer

    try {
        pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })
    } catch (error) {
        console.log(error)
        await refundCoins(req.user.id, COSTS.resume)
        return res.status(502).json({
            message: "Could not create your resume. Please try again."
        })
    }

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}

/**
 * @description Controller to delete one of the logged in user's interview reports.
 */
async function deleteInterviewReportController(req, res) {
    const { interviewId } = req.params

    // matching on the user as well stops anyone deleting another person's report
    const deleted = isValidObjectId(interviewId)
        && await interviewReportModel.findOneAndDelete({ _id: interviewId, user: req.user.id })

    if (!deleted) {
        return res.status(404).json({ message: "Interview report not found." })
    }

    res.status(200).json({ message: "Interview report deleted successfully." })
}

module.exports = { deleteInterviewReportController, generateInterViewReportController, getInterviewReportByIdController, getAllInterviewReportsController, generateResumePdfController }