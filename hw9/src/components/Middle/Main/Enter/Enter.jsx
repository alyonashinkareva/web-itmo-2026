import React, {useCallback, useRef, useState} from 'react';
import FormField from '../FormField/FormField';

const Enter = ({users, setUser, setPage}) => {

    const loginInputRef = useRef(null)
    const passwordInputRef = useRef(null)
    const [error, setError] = useState(null)
    const clearError = () => setError(null)


    const onEnter = useCallback(() => {
        const login = loginInputRef.current.value
        const password = passwordInputRef.current.value

        if (login.trim().length === 0 || password.length === 0) {
            setError('Password or login could not be empty')
        }
        const loggedIn = users.find((user) => user.login === login)
        if (!loggedIn){
            setError("Wrong login or password")
        } else {
            setUser(loggedIn)
            setPage('index')
        }
    }, [users, setUser, setPage])

    return (
        <div className="enter form-box">
            <div className="header">Enter</div>
            <div className="body">
                <form method="" action="" onSubmit={event => {
                    event.preventDefault()
                    onEnter()
                }}>
                    <input type="hidden" name="action" value="enter"/>
                    <FormField
                        id="login"
                        name="login"
                        label="Login"
                        inputRef={loginInputRef}
                        onChange={clearError}
                        autoFocus
                    />
                    <FormField
                        id="password"
                        name="password"
                        label="Password"
                        type="password"
                        inputRef={passwordInputRef}
                        onChange={clearError}
                    />
                    {error
                        ? <div className={'error'}>{error}</div>
                        : null
                    }
                    <div className="button-field">
                        <input type="submit" value="Enter"/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Enter;
