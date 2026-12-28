import React from 'react'

const FormField = ({ label, name, error, ...inputProps }) => (
    <div className="input-group">
        <label htmlFor={name}>{label}</label>
        <input
            id={name}
            name={name}
            className={error ? 'input--error' : ''}
            aria-invalid={Boolean(error)}
            {...inputProps}
        />
        {error && <span className='input-error'>{error}</span>}
    </div>
)

export default FormField
