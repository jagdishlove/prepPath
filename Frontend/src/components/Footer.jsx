import React from 'react'
import { Link } from 'react-router'
import './footer.scss'

export const CONTACT_URL = 'https://github.com/jagdishlove'

const Footer = () => (
    <footer className='site-footer'>
        <Link to='/privacy'>Privacy Policy</Link>
        <Link to='/terms'>Terms of Service</Link>
        <a href={CONTACT_URL} target='_blank' rel='noreferrer'>Contact on GitHub</a>
    </footer>
)

export default Footer
