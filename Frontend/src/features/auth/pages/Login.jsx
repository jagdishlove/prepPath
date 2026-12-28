import React, { useState } from 'react'
import { Link, Navigate } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import FormField from '../components/FormField'
import { validateLogin } from '../validation.js'

const Login = () => {

    const { user, loading, handleLogin } = useAuth()
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ errors, setErrors ] = useState({})

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formErrors = validateLogin({ email, password })
        setErrors(formErrors)
        if (Object.keys(formErrors).length === 0) {
            await handleLogin({ email, password })
        }
    }

    if (loading) {
        return (<main><h1>Loading.......</h1></main>)
    }

    // covers both a successful submit and visiting this page while signed in
    if (user) {
        return <Navigate to='/' replace />
    }

    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>
                <form onSubmit={handleSubmit} noValidate>
                    <FormField
                        label='Email' name='email' type='email' placeholder='Enter email address' autoComplete='email'
                        value={email} error={errors.email}
                        onChange={(e) => { setEmail(e.target.value); setErrors(current => ({ ...current, email: "" })) }} />
                    <FormField
                        label='Password' name='password' type='password' placeholder='Enter password' autoComplete='current-password'
                        value={password} error={errors.password}
                        onChange={(e) => { setPassword(e.target.value); setErrors(current => ({ ...current, password: "" })) }} />
                    <button className='button primary-button' >Login</button>
                </form>
                <p>Don't have an account? <Link to="/register">Register</Link> </p>
            </div>
        </main>
    )
}

export default Login
