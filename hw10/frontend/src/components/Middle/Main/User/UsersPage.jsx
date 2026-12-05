import React, {useEffect, useState} from 'react';
import {Navigate} from 'react-router-dom';
import axios from 'axios';
import {authHeaders, errorText} from '../../../../api';
import User from './User';

export default function UsersPage() {
    const [users, setUsers] = useState(null);
    const [denied, setDenied] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();
        axios.get('/api/users', {headers: authHeaders(), signal: controller.signal}).then(response => {
            setUsers(response.data);
        }).catch(error => {
            if (!controller.signal.aborted) {
                if (error.response?.status === 401) {
                    setDenied(true);
                } else {
                    setError(errorText(error));
                }
            }
        });
        return () => controller.abort();
    }, []);

    if (denied) {
        return <Navigate to="/404" replace/>;
    }
    if (error) {
        return <p role="alert">{error}</p>;
    }
    return users ? <User users={users}/> : <p>Loading…</p>;
}
