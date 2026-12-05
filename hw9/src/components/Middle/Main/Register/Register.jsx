import React, {useCallback, useRef, useState} from 'react';

const Register = ({users, createUser, setPage}) => {

    const loginInputRef = useRef(null)
    //const passwordInputRef = useRef(null)
    const nameInputRef = useRef(null)
    const [error, setError] = useState(null)

    const onRegister = useCallback(() => {
        const login = loginInputRef.current.value
        const name = nameInputRef.current.value
        //const password = passwordInputRef.current.value

        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('login must contain 3-16 lower case latin letters')
        }

        if (name.length < 1 || name.length > 32) {
            setError('Name must contain 1-32 characters')
        }

        if (users.some((user) => user.login === login)) {
            setError('Login already exists')
        }

        createUser({login, name})
        setPage('enter')

    }, [users, createUser, setPage])

    return (
        <div className="enter form-box">
            <div className="header">Register</div>

            <div className="body">
                <form onSubmit={event => {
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
                        ? <div className="error">{error}</div>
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