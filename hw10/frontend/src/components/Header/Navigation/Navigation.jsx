import React from 'react';
import {Link} from 'react-router-dom';

export default function Navigation({user}) {
    return (
        <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                {user && <li><Link to="/users">Users</Link></li>}
                {user && <li><Link to="/writePost">Write Post</Link></li>}
                <li><Link to="/">Posts</Link></li>
            </ul>
        </nav>
    );
}
