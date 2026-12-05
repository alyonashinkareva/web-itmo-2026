import React from 'react'

const FormField = ({id, name, label, inputRef, onChange, type = 'text', autoFocus}) => {
    return (
        <div className="field">
            <div className="name">
                <label htmlFor={id}>{label}</label>
            </div>
            <div className="value">
                <input
                    id={id}
                    name={name}
                    type={type}
                    ref={inputRef}
                    onChange={onChange}
                    autoFocus={autoFocus}
                />
            </div>
        </div>
    )
}

export default FormField
