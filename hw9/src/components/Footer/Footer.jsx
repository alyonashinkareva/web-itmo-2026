import React from 'react';

const Footer = ({userCount, postCount}) => {
    return (
        <footer>
            Codehorses 2099 by Mike Mirzayanov
            <div>Users: {userCount} | Posts: {postCount}</div>
        </footer>
    );
};

export default Footer;