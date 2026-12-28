import React, { useState } from 'react'
import { Link, Navigate } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import FormField from '../components/FormField'
import { validateRegister } from '../validation.js'

const Register = () => {

    const { user, loading, handleRegister } = useAuth()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ errors, setErrors ] = useState({})

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formErrors = validateRegister({ username, email, password })
        setErrors(formErrors)
        if (Object.keys(formErrors).length === 0) {
            await handleRegister({ username, email, password })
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
                <h1>Register</h1>
                <form onSubmit={handleSubmit} noValidate>
                    <FormField
                        label='Username' name='username' type='text' placeholder='Enter username' autoComplete='username'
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
                    <button className='button primary-button' >Register</button>
                </form>
                <p>Already have an account? <Link to="/login">Login</Link> </p>
            </div>
        </main>
    )
}

export default Register
