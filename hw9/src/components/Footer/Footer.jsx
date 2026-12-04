import React from 'react';

const Footer = ({usersCnt, postsCnt}) => {
    return (
        <footer>
            <a href="#">Codehorses</a> 2099 by Mike Mirzayanov
            <div>
                users: {usersCnt}, posts: {postsCnt}
            </div>
        </footer>
    );
};

export default Footer;