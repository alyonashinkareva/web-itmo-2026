import React from 'react';

const Navigation = ({user, setPage}) => {
    return (
        <nav>
            <ul>
                <li>
                    <a href="#home" onClick={(event) => {
                        event.preventDefault()
                        setPage('index')
                    }}>Home</a>
                </li>
                <li><a href="#users" onClick={(event) => {
                    event.preventDefault()
                    setPage('users')
                }}>Users</a></li>
                {user
                    ?
                    <li>
                        <a href="#write-post" onClick={(event)=>{
                            event.preventDefault()
                            setPage('writePost')
                        }}>
                            Write Post
                        </a>
                    </li>
                    : null
                }
                <li><a href="#posts" onClick={(event) => {
                    event.preventDefault()
                    setPage('index')
                }}>Posts</a></li>
            </ul>
        </nav>
    );
};

export default Navigation;
