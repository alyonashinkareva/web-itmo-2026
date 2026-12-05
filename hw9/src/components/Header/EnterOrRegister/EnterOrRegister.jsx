import React from 'react';

const EnterOrRegister = ({user, setUser, setPage}) => {

    return (
        <div className="enter-or-register-box">
            {user
                ?
                <>
                    {user.name} ({user.login}) | 
                    <button type="button" className="link-button" onClick={() => {
                        setUser(null);
                        setPage('index');
                    }}>Logout</button>
                </>
                :
                <>
                    <a href="#enter" onClick={(event) => {
                        setPage('enter')
                        event.preventDefault()
                    }}>Enter</a>
                    <a href="#register" onClick={event => {
                        event.preventDefault();
                        setPage('register');
                    }}>Register</a>
                </>
            }
        </div>
    );
};

export default EnterOrRegister;