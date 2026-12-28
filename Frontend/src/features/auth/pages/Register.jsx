import React, { useState } from 'react'
import { Link, Navigate } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import Loader from '../../../components/Loader'
import { usePageMeta } from '../../../components/usePageMeta'
import PageShell from '../../../components/PageShell'
import FormField from '../components/FormField'
import { validateRegister } from '../validation.js'

const Register = () => {

    const { user, loading, handleRegister } = useAuth()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    usePageMeta('Create account', 'Create a PrepPath account and get an AI interview preparation plan.')
    const [ errors, setErrors ] = useState({})
    const [ submitting, setSubmitting ] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formErrors = validateRegister({ username, email, password })
        setErrors(formErrors)
        if (Object.keys(formErrors).length === 0) {
            setSubmitting(true)
            await handleRegister({ username, email, password })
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
                    <h1>Create your account</h1>
                    <p>Start preparing with a plan made for you</p>
                </header>
                <form onSubmit={handleSubmit} noValidate>
                    <FormField
                        label='Username' name='username' autoFocus type='text' placeholder='Enter username' autoComplete='username'
                        value={username} error={errors.username}
                        onChange={(e) => { setUsername(e.target.value); setErrors(current => ({ ...current, username: "" })) }} />
                    <FormField
                        label='Email' name='email' type='email' placeholder='Enter email address' autoComplete='email'
                        value={email} error={errors.email}
                        onChange={(e) => { setEmail(e.target.value); setErrors(current => ({ ...current, email: "" })) }} />
                    <FormField
                        label='Password' name='password' type='password' placeholder='Enter password' autoComplete='new-password'
                        value={password} error={errors.password}
                        onChange={(e) => { setPassword(e.target.value); setErrors(current => ({ ...current, password: "" })) }} />
                    <button className='button primary-button auth-submit' disabled={submitting}>
                        {submitting ? 'Creating account...' : 'Create account'}
                    </button>
                </form>
                <p className='auth-switch'>Already have an account? <Link to="/login">Login</Link> </p>
            </div>
        </main>
        </PageShell>
    )
}

export default Register
