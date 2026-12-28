import React, { useState } from 'react'
import { useCountUp } from './effects'
import Collapse from '../../components/Collapse'

const SKILLS = [
    { name: 'System design', severity: 'high' },
    { name: 'GraphQL', severity: 'medium' },
    { name: 'CI/CD', severity: 'low' }
]

const QUESTIONS = [
    { question: 'How would you stop a large React list from re-rendering?', answer: 'Measure first, then cover stable keys, memoization and virtualization.' },
    { question: 'Tell me about a time you disagreed with a teammate.', answer: 'Describe the situation, what you did and the result, in that order.' },
    { question: 'How do you keep a REST API secure?', answer: 'Talk about authentication, authorization, input validation and rate limits.' }
]

// static example of an interview plan, so visitors see the result before signing up
const HeroPreview = () => {

    const [ openIndex, setOpenIndex ] = useState(0)
    const score = useCountUp(82)

    return (
        <figure className='preview'>
            <div className='preview__panel'>
                <div className='preview__side'>
                    <div className='preview__score' style={{ '--score': `${score}%` }}>
                        <strong>{score}%</strong>
                        <span>Match</span>
                    </div>
                    <p className='preview__label'>Skill gaps</p>
                    <ul className='preview__skills'>
                        {SKILLS.map(skill => (
                            <li key={skill.name} className={`preview__skill preview__skill--${skill.severity}`}>{skill.name}</li>
                        ))}
                    </ul>
                </div>

                <ul className='preview__questions'>
                    {QUESTIONS.map((item, i) => (
                        <li key={item.question}>
                            <button type='button' aria-expanded={openIndex === i} onClick={() => setOpenIndex(openIndex === i ? -1 : i)}>
                                <span>Q{i + 1}</span>
                                {item.question}
                            </button>
                            <Collapse open={openIndex === i}><p>{item.answer}</p></Collapse>
                        </li>
                    ))}
                </ul>
            </div>
            <figcaption>Example plan for a Senior Frontend Engineer role</figcaption>
        </figure>
    )
}

export default HeroPreview
