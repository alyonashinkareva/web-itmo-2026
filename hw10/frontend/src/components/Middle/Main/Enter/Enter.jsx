import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import axios from 'axios';
import {errorText} from '../../../../api';

export default function Enter({signIn}) {
    const [error, setError] = useState('');
    const [pending, setPending] = useState(false);
    const navigate = useNavigate();

    async function submit(event) {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const login = fields.get('login');
        const password = fields.get('password');
        if (!login.trim() || !password) {
            setError('Password and login are required');
            return;
        }

        setError('');
        setPending(true);
        try {
            const {data: jwt} = await axios.post('/api/jwt', {login, password});
            const {data: user} = await axios.get('/api/jwt', {
                headers: {Authorization: 'Bearer ' + jwt}
            });
            signIn(jwt, user);
            navigate('/');
        } catch (error) {
            setError(errorText(error));
        } finally {
            setPending(false);
        }
    }

    return (
        <div className="enter form-box">
            <div className="header">Enter</div>
            <form onSubmit={submit}>
                <div className="field">
                    <div className="name"><label htmlFor="login">Login</label></div>
                    <div className="value"><input id="login" name="login" autoFocus autoComplete="username"/></div>
                </div>
                <div className="field">
                    <div className="name"><label htmlFor="password">Password</label></div>
                    <div className="value">
                        <input id="password" name="password" type="password" autoComplete="current-password"/>
                    </div>
                </div>
                {error && <div className="error" role="alert">{error}</div>}
                <div className="button-field"><input type="submit" value="Enter" disabled={pending}/></div>
            </form>
        </div>
    );
}
