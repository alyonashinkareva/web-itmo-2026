import React from 'react';
import {Link, useNavigate} from 'react-router-dom';

export default function EnterOrRegister({user, signOut}) {
    const navigate = useNavigate();

    return (
        <div className="enter-or-register-box">
            {user ? (
                <>
                    {user.name} ({user.login}) |{' '}
                    <button className="link-button" type="button" onClick={() => {
                        signOut();
                        navigate('/');
                    }}>Logout</button>
                </>
            ) : (
                <>
                    <Link to="/enter">Enter</Link> | <Link to="/register">Register</Link>
                </>
            )}
        </div>
    );
}
