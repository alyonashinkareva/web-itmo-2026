import React from 'react';

const EnterOrRegister = ({user, setUser, setPage}) => {

    return (
        <div className="enter-or-register-box">
            {user
                ?
                <>
                    <span>{user.name} ({user.login})</span>
                    <a href="#logout" onClick={(event) => {
                        setUser(null)
                        event.preventDefault()
                    }}>
                        Logout
                    </a>
                </>
                :
                <>
                    <a href="#enter" onClick={(event) => {
                        setPage('enter')
                        event.preventDefault()
                    }}>Enter</a>
                    <a href="#register" onClick={(event) => {
                        event.preventDefault()
                        setPage('register')
                    }}>Register</a>
                </>
            }
        </div>
    );
};

export default EnterOrRegister;
