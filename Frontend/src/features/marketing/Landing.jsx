import React from 'react'
import { Link } from 'react-router'
import Navbar from '../../components/Navbar'
import HeroPreview from './HeroPreview'
import Footer from '../../components/Footer'
import { usePageMeta } from '../../components/usePageMeta'
import './marketing.scss'

const FEATURES = [
    { title: 'Match score', text: 'See how well your profile fits the role before you apply.' },
    { title: 'Likely questions', text: 'Technical and behavioral questions, with the intention behind each and how to answer.' },
    { title: 'Skill gaps', text: 'Know what is missing, ranked by how much it matters.' },
    { title: 'Day-by-day road map', text: 'A clear plan for what to study each day.' },
    { title: 'Tailored resume', text: 'Download a PDF resume written for that job.' }
]

const STEPS = [ 'Paste the job description', 'Upload your resume or describe yourself', 'Get your preparation plan' ]

const NAV_LINKS = [
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How it works' }
]

const Landing = () => {

    usePageMeta('AI Interview Preparation', 'Turn a job description and your resume into interview questions, skill gaps and a day-by-day preparation plan.')

    return (
        <div className='landing'>
            <Navbar links={NAV_LINKS} />

            <main className='landing__main'>
                <section className='landing__hero'>
                    <h1>Walk into your interview <span>prepared</span></h1>
                    <p>PrepPath compares your profile with the job and builds your personal preparation plan with AI.</p>
                    <div className='landing__actions'>
                        <Link to='/register' className='cta'>Get started</Link>
                        <Link to='/login' className='cta cta--secondary'>I have an account</Link>
                    </div>
                    <HeroPreview />
                </section>

                <section id='features'>
                    <h2>What you get</h2>
                    <ul className='landing__grid'>
                        {FEATURES.map(feature => (
                            <li key={feature.title}><h3>{feature.title}</h3><p>{feature.text}</p></li>
                        ))}
                    </ul>
                </section>

                <section id='how-it-works'>
                    <h2>How it works</h2>
                    <ol className='landing__grid'>
                        {STEPS.map((step, i) => (
                            <li key={step}><span className='landing__step'>{i + 1}</span><p>{step}</p></li>
                        ))}
                    </ol>
                </section>
            </main>

            <Footer />

            <div className='landing__sticky'>
                <Link to='/register' className='cta'>Get started</Link>
            </div>
        </div>
    )
}

export default Landing
