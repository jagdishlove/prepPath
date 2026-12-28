import React, { useContext } from 'react'
import { Link } from 'react-router'
import { AuthContext } from '../features/auth/auth.context'
import './footer.scss'

export const CONTACT_URL = 'https://github.com/jagdishlove'

const Footer = () => {

    // read the context directly so the footer does not trigger another session check
    const { user } = useContext(AuthContext)

    return (
        <footer className='site-footer'>
            <div className='site-footer__top'>
                <div className='site-footer__about'>
                    <Link to='/' className='site-footer__brand'>
                        <img src='/favicon.svg' alt='' width='28' height='28' />
                        PrepPath
                    </Link>
                    <p>AI interview preparation built around the job you want.</p>
                </div>

                <nav aria-label='Product'>
                    <h2>Product</h2>
                    <Link to='/'>Home</Link>
                    {!user && (
                        <>
                            <Link to='/login'>Log in</Link>
                            <Link to='/register'>Create account</Link>
                        </>
                    )}
                </nav>
                <nav aria-label='Legal'>
                    <h2>Legal</h2>
                    <Link to='/privacy'>Privacy Policy</Link>
                    <Link to='/terms'>Terms of Service</Link>
                </nav>
                <nav aria-label='Connect'>
                    <h2>Connect</h2>
                    <a href={CONTACT_URL} target='_blank' rel='noreferrer'>GitHub</a>
                </nav>
            </div>

            <p className='site-footer__copy'>&copy; {new Date().getFullYear()} PrepPath. A portfolio project.</p>
            <p className='site-footer__wordmark' aria-hidden='true'>PrepPath</p>
        </footer>
    )
}

export default Footer
