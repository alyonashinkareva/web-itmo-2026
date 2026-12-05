import React from 'react';

const Footer = ({usersCount, postsCount}) => {
    return (
        <footer>
            <div>Registered users: {usersCount}</div>
            <div>Posts: {postsCount}</div>
            <a href="#">Codehorses</a> 2099 by Mike Mirzayanov
        </footer>
    );
};

export default Footer;