import React, { useContext } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { InterviewContext } from '../../interview/interview.context'
import './userMenu.scss'

const UserMenu = ({ className = '' }) => {

    const { user, handleLogout } = useAuth()
    const { setReport, setReports } = useContext(InterviewContext)
    const navigate = useNavigate()

    const onLogout = async () => {
        if (await handleLogout()) {
            // the next person to sign in must not see these
            setReport(null)
            setReports([])
            navigate('/login', { replace: true })
        }
    }

    return (
        <div className={`user-menu ${className}`}>
            <span className='user-menu__name' title={user?.email}>{user?.username}</span>
            <span className='user-menu__coins' title='You get free coins every day'>{user?.coins} coins</span>
            <button type='button' className='user-menu__logout' onClick={onLogout}>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                Log out
            </button>
        </div>
    )
}

export default UserMenu
