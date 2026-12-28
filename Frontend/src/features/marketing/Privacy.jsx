import React from 'react'
import { Link } from 'react-router'
import Footer, { CONTACT_URL } from '../../components/Footer'
import { usePageMeta } from '../../components/usePageMeta'
import './marketing.scss'

const Privacy = () => {

    usePageMeta('Privacy Policy', 'How PrepPath collects, uses and stores your data.')

    return (
        <div className='landing'>
            <header className='landing__nav'>
                <Link to='/' className='landing__brand'><img src='/favicon.svg' alt='' width='32' height='32' />PrepPath</Link>
            </header>
            <main className='landing__main landing__legal'>
                <h1>Privacy Policy</h1>
                <p>Last updated: 28 December 2026. PrepPath is a personal portfolio project, not a commercial service.</p>
                <h2>What is collected</h2>
                <p>Your username, email address and a hashed version of your password. When you create a plan: the job description, your self-description, the text of your uploaded resume and the generated results.</p>
                <h2>How it is used</h2>
                <p>Only to run the app: to sign you in, create your interview plans and resumes, and show them to you again. It is not sold or used for advertising.</p>
                <h2>Who processes it</h2>
                <p>The job description, resume text and self-description are sent to Google Gemini to generate results. Account and plan data is stored in a MongoDB database.</p>
                <h2>Cookies and analytics</h2>
                <p>One essential cookie keeps you signed in. There are no advertising or tracking cookies. If analytics is enabled, it is cookie-free and counts page visits anonymously.</p>
                <h2>Keeping and deleting data</h2>
                <p>Data is kept until it is deleted. You can delete any interview plan from your dashboard. To have your account and remaining data removed, send a request using the contact link below. Please do not post personal details in a public issue.</p>
                <h2>Contact</h2>
                <p>Questions or deletion requests: <a href={CONTACT_URL} target='_blank' rel='noreferrer'>contact me on GitHub</a>.</p>
            </main>
            <Footer />
        </div>
    )
}

export default Privacy
