import React, { useContext, useState } from 'react'
import { AuthContext } from '../../auth/auth.context'
import "../style/home.scss"
import { useInterview } from '../hooks/useInterview.js'
import { Link, useNavigate } from 'react-router'
import { useSnackbar } from '../../../components/snackbar/snackbar.context.jsx'
import { LIMITS, validateReportForm, validateResume } from '../validation.js'
import { AnimatePresence, motion } from 'motion/react'
import Footer from '../../../components/Footer'
import Loader from '../../../components/Loader'
import { usePageMeta } from '../../../components/usePageMeta'
import ConfirmDialog from '../../../components/ConfirmDialog'
import Navbar from '../../../components/Navbar'

const Home = () => {

    const { loading, generateReport, reports, deleteReport } = useInterview()
    const [ jobDescription, setJobDescription ] = useState("")
    const [ selfDescription, setSelfDescription ] = useState("")
    const [ resumeFile, setResumeFile ] = useState(null)
    const [ errors, setErrors ] = useState({})
    const [ generating, setGenerating ] = useState(false)
    const [ pendingDelete, setPendingDelete ] = useState(null)
    const [ deleting, setDeleting ] = useState(false)
    const showSnackbar = useSnackbar()
    const { user } = useContext(AuthContext)
    usePageMeta('Dashboard', 'Create a new interview preparation plan or open a recent one.')

    const navigate = useNavigate()

    const clearErrors = (...fields) => {
        setErrors(current => {
            const next = { ...current }
            fields.forEach(field => delete next[ field ])
            return next
        })
    }

    const selectResume = (file) => {
        if (!file) return

        const error = validateResume(file)
        if (error) {
            setResumeFile(null)
            setErrors(current => ({ ...current, resume: error }))
            showSnackbar(error)
            return
        }

        setResumeFile(file)
        clearErrors('resume', 'selfDescription')
    }

    const handleGenerateReport = async () => {
        const formErrors = validateReportForm({ jobDescription, selfDescription, resumeFile })
        setErrors(formErrors)

        const messages = Object.values(formErrors)
        if (messages.length > 0) {
            showSnackbar(messages.length === 1 ? messages[ 0 ] : 'Please fix the highlighted fields.')
            return
        }

        setGenerating(true)
        const data = await generateReport({ jobDescription: jobDescription.trim(), selfDescription: selfDescription.trim(), resumeFile })
        setGenerating(false)
        if (data) {
            navigate(`/interview/${data._id}`)
        }
    }

    const confirmDelete = async () => {
        setDeleting(true)
        await deleteReport(pendingDelete._id)
        setDeleting(false)
        setPendingDelete(null)
    }

    if (loading) {
        return <Loader message={generating ? 'Creating your interview plan. This takes about 30 seconds...' : 'Loading your dashboard...'} />
    }

    return (
        <div className='home-page'>

            <Navbar />

            {/* Page Header */}
            <header className='page-header'>
                <h1>Create Your Custom <span className='highlight'>Interview Plan</span></h1>
                <p>Let our AI analyze the job requirements and your unique profile to build a winning strategy.</p>
            </header>

            {/* Main Card */}
            <div className='interview-card'>
                <div className='interview-card__body'>

                    {/* Left Panel - Job Description */}
                    <div className='panel panel--left'>
                        <div className='panel__header'>
                            <span className='panel__icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                            </span>
                            <h2>Target Job Description</h2>
                            <span className='badge badge--required'>Required</span>
                        </div>
                        <textarea
                            value={jobDescription}
                            onChange={(e) => { setJobDescription(e.target.value); clearErrors('jobDescription') }}
                            className={`panel__textarea ${errors.jobDescription ? 'panel__textarea--error' : ''}`}
                            aria-label='Target job description'
                            aria-invalid={Boolean(errors.jobDescription)}
                            placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                            maxLength={LIMITS.jobDescriptionMax}
                        />
                        <div className='field-footer'>
                            <span className='field-error'>{errors.jobDescription}</span>
                            <span className='char-counter'>{jobDescription.length} / {LIMITS.jobDescriptionMax} chars</span>
                        </div>
                    </div>

                    {/* Vertical Divider */}
                    <div className='panel-divider' />

                    {/* Right Panel - Profile */}
                    <div className='panel panel--right'>
                        <div className='panel__header'>
                            <span className='panel__icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </span>
                            <h2>Your Profile</h2>
                        </div>

                        {/* Upload Resume */}
                        <div className='upload-section'>
                            <label className='section-label'>
                                Upload Resume
                                <span className='badge badge--best'>Best Results</span>
                            </label>
                            <label
                                className={`dropzone ${errors.resume ? 'dropzone--error' : ''}`}
                                htmlFor='resume'
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={(e) => { e.preventDefault(); selectResume(e.dataTransfer.files[ 0 ]) }}
                            >
                                <span className='dropzone__icon'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" /></svg>
                                </span>
                                <p className='dropzone__title'>{resumeFile ? resumeFile.name : 'Click to upload or drag & drop'}</p>
                                <p className='dropzone__subtitle'>{resumeFile ? 'Click or drop to replace' : 'PDF only (Max 5MB)'}</p>
                                <input
                                    hidden
                                    type='file'
                                    id='resume'
                                    name='resume'
                                    accept='.pdf'
                                    onChange={(e) => { selectResume(e.target.files[ 0 ]); e.target.value = '' }}
                                />
                            </label>
                            {resumeFile && (
                                <button type='button' className='remove-file' onClick={() => setResumeFile(null)}>Remove file</button>
                            )}
                            {errors.resume && <span className='field-error'>{errors.resume}</span>}
                        </div>

                        {/* OR Divider */}
                        <div className='or-divider'><span>OR</span></div>

                        {/* Quick Self-Description */}
                        <div className='self-description'>
                            <label className='section-label' htmlFor='selfDescription'>Quick Self-Description</label>
                            <textarea
                                value={selfDescription}
                                onChange={(e) => { setSelfDescription(e.target.value); clearErrors('selfDescription') }}
                                maxLength={LIMITS.selfDescriptionMax}
                                aria-invalid={Boolean(errors.selfDescription)}
                                id='selfDescription'
                                name='selfDescription'
                                className={`panel__textarea panel__textarea--short ${errors.selfDescription ? 'panel__textarea--error' : ''}`}
                                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                            />
                            {errors.selfDescription && <span className='field-error'>{errors.selfDescription}</span>}
                        </div>

                        {/* Info Box */}
                        <div className='info-box'>
                            <span className='info-box__icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" stroke="#1a1f27" strokeWidth="2" /><line x1="12" y1="16" x2="12.01" y2="16" stroke="#1a1f27" strokeWidth="2" /></svg>
                            </span>
                            <p>Either a <strong>Resume</strong> or a <strong>Self Description</strong> is required to generate a personalized plan.</p>
                        </div>
                    </div>
                </div>

                {/* Card Footer */}
                <div className='interview-card__footer'>
                    <span className='footer-info'>AI-Powered Strategy Generation &bull; Approx 30s</span>
                    <button
                        onClick={handleGenerateReport}
                        className='generate-btn'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>
                        Generate My Interview Strategy &bull; {user?.coinCosts?.report} coins
                    </button>
                </div>
            </div>

            {/* Recent Reports List */}
            {reports.length > 0 && (
                <section className='recent-reports'>
                    <h2>My Recent Interview Plans</h2>
                    <ul className='reports-list'>
                        <AnimatePresence mode='popLayout'>
                        {reports.map((report, i) => (
                            <motion.li
                                key={report._id}
                                layout
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i, 8) * 0.06 } }}
                                exit={{ opacity: 0, scale: 0.8 }}
                            >
                                <Link to={`/interview/${report._id}`} className='report-item'>
                                    <h3>{report.title || 'Untitled Position'}</h3>
                                    <p className='report-meta'>Generated on {new Date(report.createdAt).toLocaleDateString()}</p>
                                    <p className={`match-score ${report.matchScore >= 80 ? 'score--high' : report.matchScore >= 60 ? 'score--mid' : 'score--low'}`}>Match Score: {report.matchScore}%</p>
                                </Link>
                                <button
                                    type='button'
                                    className='report-delete'
                                    aria-label={`Delete ${report.title || 'Untitled Position'}`}
                                    title='Delete plan'
                                    onClick={() => setPendingDelete(report)}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden='true'><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" /></svg>
                                </button>
                            </motion.li>
                        ))}
                        </AnimatePresence>
                    </ul>
                </section>
            )}

            <AnimatePresence>
                {pendingDelete && (
                    <ConfirmDialog
                        title='Delete this plan?'
                        message={`"${pendingDelete.title || 'Untitled Position'}" will be permanently deleted. This cannot be undone.`}
                        confirmLabel={deleting ? 'Deleting...' : 'Delete'}
                        busy={deleting}
                        onConfirm={confirmDelete}
                        onCancel={() => setPendingDelete(null)}
                    />
                )}
            </AnimatePresence>

            <Footer />
        </div>
    )
}

export default Home