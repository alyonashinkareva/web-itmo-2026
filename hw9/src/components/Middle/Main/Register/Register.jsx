import React, {useRef, useState} from 'react'
import FormField from '../FormField/FormField'

const Register = ({users, createUser, setPage}) => {

    const loginInputRef = useRef(null)
    const nameInputRef = useRef(null)
    const [error, setError] = useState(null)
    const clearError = () => setError(null)


    const handleSubmit = (event) => {
        event.preventDefault()

        const login = loginInputRef.current.value
        const name = nameInputRef.current.value.trim()

        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('Login must contain 3 to 16 lowercase Latin letters')
            return
        }

        if (name.length < 1 || name.length > 32) {
            setError('Name must contain 1 to 32 characters')
            return
        }

        if (users.some((user) => user.login === login)) {
            setError('This login is already taken')
            return
        }

        createUser({login, name})
        setPage('enter')
    }

    return (
        <div className="form-box">
            <div className="header">Register</div>
            <div className="body">
                <form onSubmit={handleSubmit}>
                    <FormField
                        id="register-login"
                        name="login"
                        label="Login"
                        inputRef={loginInputRef}
                        onChange={clearError}
                        autoFocus
                    />
                    <FormField
                        id="register-name"
                        name="name"
                        label="Name"
                        inputRef={nameInputRef}
                        onChange={clearError}
                    />
                    {error && <div className="error">{error}</div>}
                    <div className="button-field">
                        <input type="submit" value="Register" />
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Register
