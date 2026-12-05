import React from 'react';

const PostArticle = ({post, commentCount, openPost}) => (
    <article>
        <div className="title">
            {openPost
                ? <a href={`#post-${post.id}`} onClick={event => {
                    event.preventDefault();
                    openPost(post.id);
                }}>{post.title}</a>
                : post.title}
        </div>
        <div className="information">Post #{post.id}</div>
        <div className="body"><p>{post.text}</p></div>
        <div className="footer"><div className="right">Comments: {commentCount}</div></div>
    </article>
);

export default PostArticle;
