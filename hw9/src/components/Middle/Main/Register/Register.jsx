import React, {useState} from 'react';

const Register = ({users, registerUser, setPage}) => {
    const [login, setLogin] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = event => {
        event.preventDefault();
        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('Login must contain 3–16 lowercase Latin letters.');
            return;
        }
        if (users.some(user => user.login === login)) {
            setError('This login is already taken.');
            return;
        }
        if (name.trim().length < 1 || name.trim().length > 32) {
            setError('Name must contain 1–32 characters.');
            return;
        }
        registerUser({login, name: name.trim()});
        setPage('enter');
    };

    return (
        <div className="register form-box">
            <div className="header">Register</div>
            <div className="body">
                <form onSubmit={handleSubmit}>
                    <div className="field">
                        <div className="name"><label htmlFor="register-login">Login</label></div>
                        <div className="value"><input autoFocus id="register-login" name="login"
                            value={login} maxLength={16} onChange={event => {
                                setLogin(event.target.value);
                                setError('');
                            }}/></div>
                    </div>
                    <div className="field">
                        <div className="name"><label htmlFor="register-name">Name</label></div>
                        <div className="value"><input id="register-name" name="name"
                            value={name} maxLength={32} onChange={event => {
                                setName(event.target.value);
                                setError('');
                            }}/></div>
                    </div>
                    {error && <div className="error" role="alert">{error}</div>}
                    <div className="button-field"><input type="submit" value="Register"/></div>
                </form>
            </div>
        </div>
    );
};

export default Register;
