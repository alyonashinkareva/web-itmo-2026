import React from 'react';

export default function Article({post, author, openPost}) {
    return (
        <article>
            <div className="title">
                {openPost ? (
                    <a href={'#post-' + post.id} onClick={event => {
                        event.preventDefault();
                        openPost(post.id);
                    }}>{post.title}</a>
                ) : post.title}
            </div>
            <div className="information">By {author ? author.name : 'Unknown'}</div>
            <div className="body">{post.text}</div>
            <div className="footer">Comments: {post.comments.length}</div>
        </article>
    );
}
