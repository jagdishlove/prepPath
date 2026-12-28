import React, { useState } from 'react'
import { Link, Navigate } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import Loader from '../../../components/Loader'
import { usePageMeta } from '../../../components/usePageMeta'
import PageShell from '../../../components/PageShell'
import FormField from '../components/FormField'
import { validateLogin } from '../validation.js'

const Login = () => {

    const { user, loading, handleLogin } = useAuth()
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    usePageMeta('Log in', 'Log in to PrepPath to see your interview preparation plans.')
    const [ errors, setErrors ] = useState({})
    const [ submitting, setSubmitting ] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formErrors = validateLogin({ email, password })
        setErrors(formErrors)
        if (Object.keys(formErrors).length === 0) {
            setSubmitting(true)
            await handleLogin({ email, password })
            setSubmitting(false)
        }
    }

    if (loading) {
        return <Loader />
    }

    // covers both a successful submit and visiting this page while signed in
    if (user) {
        return <Navigate to='/' replace />
    }

    return (
        <PageShell>
        <main className='auth-page'>
            <div className="form-container">
                <header className='auth-header'>
                    <img src='/favicon.svg' alt='PrepPath logo' />
                    <h1>Welcome back</h1>
                    <p>Log in to continue your interview prep</p>
                </header>
                <form onSubmit={handleSubmit} noValidate>
                    <FormField
                        label='Email' name='email' autoFocus type='email' placeholder='Enter email address' autoComplete='email'
                        value={email} error={errors.email}
                        onChange={(e) => { setEmail(e.target.value); setErrors(current => ({ ...current, email: "" })) }} />
                    <FormField
                        label='Password' name='password' type='password' placeholder='Enter password' autoComplete='current-password'
                        value={password} error={errors.password}
                        onChange={(e) => { setPassword(e.target.value); setErrors(current => ({ ...current, password: "" })) }} />
                    <button className='button primary-button auth-submit' disabled={submitting}>
                        {submitting ? 'Logging in...' : 'Log in'}
                    </button>
                </form>
                <p className='auth-switch'>Don't have an account? <Link to="/register">Register</Link> </p>
            </div>
        </main>
        </PageShell>
    )
}

export default Login
