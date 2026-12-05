import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import axios from 'axios';
import {errorText} from '../../../../api';

export default function Register({signIn}) {
    const [error, setError] = useState('');

    const [pending, setPending] = useState(false);
    const navigate = useNavigate();

    async function submit(event) {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const login = fields.get('login');
        const name = fields.get('name').trim();
        const password = fields.get('password');

        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('Login must contain 3 to 16 lowercase Latin letters');
        } else if (name.length === 0 || name.length > 32) {
            setError('Name must contain 1 to 32 characters');
        } else if (password.length === 0 || password.length > 60) {
            setError('Password must contain 1 to 60 characters');
        } else {
            setError('');
            setPending(true);
            try {
                const {data} = await axios.post('/api/users', {login, name, password});
                signIn(data.jwt, data.user);
                navigate('/');
            } catch (error) {
                setError(errorText(error));
            } finally {
                setPending(false);
            }
        }
    }

    return (
        <div className="form-box">
            <div className="header">Register</div>
            <form onSubmit={submit}>
                <div className="field">
                    <div className="name"><label htmlFor="login">Login</label></div>
                    <div className="value"><input id="login" name="login" autoFocus/></div>
                </div>
                <div className="field">
                    <div className="name"><label htmlFor="name">Name</label></div>
                    <div className="value"><input id="name" name="name"/></div>
                </div>
                <div className="field">
                    <div className="name"><label htmlFor="password">Password</label></div>
                    <div className="value">
                        <input id="password" name="password" type="password" autoComplete="new-password"/>
                    </div>
                </div>
                {error && <div className="error" role="alert">{error}</div>}
                <div className="button-field"><input type="submit" value="Register" disabled={pending}/></div>
            </form>
        </div>
    );
}
