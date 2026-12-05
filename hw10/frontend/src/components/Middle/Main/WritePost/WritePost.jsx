import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import axios from 'axios';
import {authHeaders, errorText} from '../../../../api';

export default function WritePost({onCreated}) {
    const [error, setError] = useState('');
    const [pending, setPending] = useState(false);
    const navigate = useNavigate();

    async function submit(event) {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const title = fields.get('title').trim();
        const text = fields.get('text');
        if (!title || !text.trim()) {
            setError('Title and text are required');
            return;
        }

        setError('');
        setPending(true);
        try {
            const response = await axios.post('/api/posts', {title, text}, {headers: authHeaders()});
            onCreated(response.data);
            navigate('/');
        } catch (error) {
            setError(errorText(error));
        } finally {
            setPending(false);
        }
    }

    return (
        <div className="form">
            <div className="header">Write Post</div>
            <form onSubmit={submit}>
                <div className="field">
                    <div className="name"><label htmlFor="title">Title</label></div>
                    <div className="value"><input autoFocus id="title" name="title" maxLength={60}/></div>
                </div>
                <div className="field">
                    <div className="name"><label htmlFor="text">Text</label></div>
                    <div className="value"><textarea id="text" name="text" maxLength={65000}/></div>
                </div>
                {error && <div className="error" role="alert">{error}</div>}
                <div className="button-field"><input type="submit" value="Write" disabled={pending}/></div>
            </form>
        </div>
    );
}
