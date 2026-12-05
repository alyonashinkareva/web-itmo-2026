import React, {useRef, useState} from 'react';

const Enter = ({users, setUser, setPage}) => {

    const loginInputRef = useRef(null)
    const [error, setError] = useState(null)


    const onEnter = () => {
        const login = loginInputRef.current.value
        if (!login.trim()) {
            setError('Enter a login');
            return;
        }
        const loggedIn = users.find((user) => user.login === login)
        if (!loggedIn){
            setError("Wrong login or password")
        } else {
            setUser(loggedIn)
            setPage('index')
        }
    };

    return (
        <div className="enter form-box">
            <div className="header">Enter</div>
            <div className="body">
                <form method="" action="" onSubmit={event => {
                    event.preventDefault()
                    onEnter()
                }}>
                    <input type="hidden" name="action" value="enter"/>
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
                            <label htmlFor="password">Password</label>
                        </div>
                        <div className="value">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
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