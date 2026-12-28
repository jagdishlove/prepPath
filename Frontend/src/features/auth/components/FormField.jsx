import React, { useState } from 'react'

const FormField = ({ label, name, type, error, ...inputProps }) => {

    const [ visible, setVisible ] = useState(false)
    const isPassword = type === 'password'

    return (
        <div className="input-group">
            <label htmlFor={name}>{label}</label>
            <div className='input-control'>
                <input
                    id={name}
                    name={name}
                    type={isPassword && visible ? 'text' : type}
                    className={error ? 'input--error' : ''}
                    aria-invalid={Boolean(error)}
                    {...inputProps}
                />
                {isPassword && (
                    <button
                        type='button'
                        className='password-toggle'
                        aria-label={visible ? 'Hide password' : 'Show password'}
                        onClick={() => setVisible(v => !v)}
                    >
                        {visible ? 'Hide' : 'Show'}
                    </button>
                )}
            </div>
            {error && <span className='input-error'>{error}</span>}
        </div>
    )
}

export default FormField
