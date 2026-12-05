import React, {useCallback, useRef, useState} from 'react';

const Register = ({users, registerUser, setPage}) => {

    const loginInputRef = useRef(null)
    const nameInputRef = useRef(null)
    const [error, setError] = useState(null)

    const onRegister = useCallback(() => {
        const login = loginInputRef.current.value
        const name = nameInputRef.current.value
        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('Login need 3 - 16 size and only latin letters')
            return
        }
        if (users.some((user) => user.login === login)) {
            setError('login is in use')
            return
        }
        if (name.trim().length < 1 || name.trim().length > 32) {
            setError('name need 1 - 32 characters')
            return
        }
        registerUser({login: login, name: name})
        setPage('enter')
    }, [users, registerUser, setPage])

    return (
        <div className="enter form-box">
            <div className="header">Register</div>
            <div className="body">
                <form method="" action="" onSubmit={event => {
                    event.preventDefault()
                    onRegister()
                }}>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="login">Login</label>
                        </div>
                        <div className="value">
                            <input
                                autoFocus
                                id="login"
                                name="login"
                                ref={loginInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="name">Name</label>
                        </div>
                        <div className="value">
                            <input
                                id="name"
                                name="name"
                                ref={nameInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    {error
                        ? <div className={'error'}>{error}</div>
                        : null
                    }
                    <div className="button-field">
                        <input type="submit" value="Register"/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;