import React, {useState} from 'react';

export default function Register({register}) {
    const [error, setError] = useState('');

    function submit(event) {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const login = fields.get('login');
        const name = fields.get('name').trim();

        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('Login must contain 3 to 16 lowercase Latin letters');
        } else if (name.length === 0 || name.length > 32) {
            setError('Name must contain 1 to 32 characters');
        } else {
            setError(register(login, name));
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
                {error && <div className="error" role="alert">{error}</div>}
                <div className="button-field"><input type="submit" value="Register"/></div>
            </form>
        </div>
    );
}
