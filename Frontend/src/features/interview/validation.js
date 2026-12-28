export const LIMITS = {
    jobDescriptionMin: 50,
    jobDescriptionMax: 5000,
    selfDescriptionMin: 30,
    selfDescriptionMax: 2000,
    resumeBytes: 5 * 1024 * 1024
}

export const validateResume = (file) => {
    if (!file) return ""
    if (!file.name.toLowerCase().endsWith(".pdf")) return "Only PDF resumes are supported."
    if (file.size === 0) return "This file is empty."
    if (file.size > LIMITS.resumeBytes) return "Resume must be 5MB or smaller."
    return ""
}

export const validateReportForm = ({ jobDescription, selfDescription, resumeFile }) => {
    const errors = {}
    const job = jobDescription.trim()
    const self = selfDescription.trim()

    if (!job) {
        errors.jobDescription = "Job description is required."
    } else if (job.length < LIMITS.jobDescriptionMin) {
        errors.jobDescription = `Job description must be at least ${LIMITS.jobDescriptionMin} characters.`
    }

    if (!resumeFile && !self) {
        errors.selfDescription = "Upload a resume or write a self description."
    } else if (!resumeFile && self.length < LIMITS.selfDescriptionMin) {
        errors.selfDescription = `Self description must be at least ${LIMITS.selfDescriptionMin} characters without a resume.`
    }

    return errors
}
