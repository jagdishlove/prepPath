import React from 'react'
import { useAuth } from '../auth/hooks/useAuth'
import Home from '../interview/pages/Home'
import Landing from './Landing'
import Loader from '../../components/Loader'

// visitors see the landing page, signed in users see their dashboard
const RootRoute = () => {

    const { loading, user } = useAuth()

    if (loading) {
        return <Loader />
    }

    return user ? <Home /> : <Landing />
}

export default RootRoute
