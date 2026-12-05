import React, {useState} from 'react';
import Article from '../Article/Article';

export default function Post({post, users, user, addComment}) {
    const [text, setText] = useState('');
    const [error, setError] = useState('');

    if (!post) {
        return <p>Post not found</p>;
    }

    function submit(event) {
        event.preventDefault();
        if (!text.trim()) {
            setError('Enter comment text');
            return;
        }
        addComment(post.id, text.trim());
        setText('');
        setError('');
    }

    return (
        <>
            <Article post={post} author={users.find(account => account.id === post.userId)}/>
            <h2>Comments</h2>
            {post.comments.length === 0 && <p>No comments yet</p>}
            {post.comments.map(comment => (
                <article key={comment.id}>
                    <div className="information">{users.find(account => account.id === comment.userId)?.name}</div>
                    <div className="body">{comment.text}</div>
                </article>
            ))}
            {user && (
                <form className="form comment-form" onSubmit={submit}>
                    <div className="field">
                        <label htmlFor="comment-text">Comment</label>
                        <div className="value">
                            <textarea id="comment-text" name="text" rows={4} value={text}
                                      onChange={event => setText(event.target.value)}/>
                        </div>
                    </div>
                    {error && <div className="error" role="alert">{error}</div>}
                    <button type="submit">Send</button>
                </form>
            )}
        </>
    );
}
