import React from 'react';
import {Link} from 'react-router-dom';

export default function Article({post, linkTitle}) {
    return (
        <article>
            <div className="title">
                {linkTitle ? <Link to={'/posts/' + post.id}>{post.title}</Link> : post.title}
            </div>
            <div className="information">
                By {post.user.name} ({post.user.login}) ·{' '}
                <time dateTime={post.creationTime}>{new Date(post.creationTime).toLocaleString()}</time>
            </div>
            <div className="body">{post.text}</div>
        </article>
    );
}
