import React, { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../features/auth/hooks/useAuth'
import UserMenu from '../features/auth/components/UserMenu'
import './navbar.scss'

const Navbar = ({ links = [] }) => {

    const { user, loading } = useAuth()
    const [ open, setOpen ] = useState(false)
    const close = () => setOpen(false)

    return (
        <header className='navbar' onKeyDown={(e) => { if (e.key === 'Escape') close() }}>
            <nav className='navbar__bar' aria-label='Main'>
                <Link to='/' className='navbar__brand'>
                    <img src='/favicon.svg' alt='' width='30' height='30' />
                    PrepPath
                </Link>

                {user ? <UserMenu /> : !loading && (
                    <>
                        <button
                            type='button'
                            className='navbar__toggle'
                            aria-label='Menu'
                            aria-expanded={open}
                            onClick={() => setOpen(o => !o)}
                        >
                            {open ? '\u2715' : '\u2630'}
                        </button>
                        <div className={`navbar__menu ${open ? 'navbar__menu--open' : ''}`}>
                            {links.map(link => (
                                <a key={link.href} href={link.href} onClick={close}>{link.label}</a>
                            ))}
                            <Link to='/login'>Log in</Link>
                            <Link to='/register' className='navbar__cta'>Get started</Link>
                        </div>
                    </>
                )}
            </nav>
        </header>
    )
}

export default Navbar
