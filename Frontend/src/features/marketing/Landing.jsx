import React from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Link } from 'react-router'
import Navbar from '../../components/Navbar'
import HeroPreview from './HeroPreview'
import Footer from '../../components/Footer'
import { usePageMeta } from '../../components/usePageMeta'
import { trackPointer } from './effects'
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

// parents reveal their children one after another
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const rise = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 16 } } }
const onScroll = { variants: stagger, initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.2 } }

const Landing = () => {

    const reduceMotion = useReducedMotion()
    const { scrollY, scrollYProgress } = useScroll()
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
    // the preview starts tilted back and straightens as you scroll
    const tilt = useTransform(scrollY, [ 0, 320 ], [ 14, 0 ])
    const scale = useTransform(scrollY, [ 0, 320 ], [ 0.95, 1 ])
    usePageMeta('AI Interview Preparation', 'Turn a job description and your resume into interview questions, skill gaps and a day-by-day preparation plan.')

    return (
        <div className='landing'>
            <motion.div className='landing__progress' style={{ scaleX: progress }} />
            <Navbar links={NAV_LINKS} />

            <main className='landing__main'>
                <motion.section className='landing__hero' variants={stagger} initial='hidden' animate='show'>
                    <motion.h1 variants={rise}>Walk into your interview <span>prepared</span></motion.h1>
                    <motion.p variants={rise}>PrepPath compares your profile with the job and builds your personal preparation plan with AI.</motion.p>
                    <motion.div className='landing__actions' variants={rise}>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                            <Link to='/register' className='cta cta--shine'>Get started</Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                            <Link to='/login' className='cta cta--secondary'>I have an account</Link>
                        </motion.div>
                    </motion.div>
                    <motion.div variants={rise}>
                        <motion.div style={reduceMotion ? undefined : { rotateX: tilt, scale, transformPerspective: 1200 }}>
                            <HeroPreview />
                        </motion.div>
                    </motion.div>
                </motion.section>

                <motion.section id='features' {...onScroll}>
                    <motion.h2 variants={rise}>What you get</motion.h2>
                    <ul className='landing__grid landing__bento'>
                        {FEATURES.map(feature => (
                            <motion.li key={feature.title} variants={rise} onPointerMove={trackPointer}>
                                <h3>{feature.title}</h3><p>{feature.text}</p>
                            </motion.li>
                        ))}
                    </ul>
                </motion.section>

                <motion.section id='how-it-works' {...onScroll}>
                    <motion.h2 variants={rise}>How it works</motion.h2>
                    <ol className='landing__grid'>
                        {STEPS.map((step, i) => (
                            <motion.li key={step} variants={rise}><span className='landing__step'>{i + 1}</span><p>{step}</p></motion.li>
                        ))}
                    </ol>
                </motion.section>
            </main>

            <Footer />

            <div className='landing__sticky'>
                <Link to='/register' className='cta'>Get started</Link>
            </div>
        </div>
    )
}

export default Landing
