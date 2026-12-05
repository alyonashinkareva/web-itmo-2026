import React from 'react';

const Footer = ({countPost, countUser}) => {
    return (
        <footer>
            <a href="#">Codehorses</a> 2099 by Mike Mirzayanov
            <div> Registered users: {countUser} </div>
            <div> Posts: {countPost} </div>
        </footer>
    );
};

export default Footer;