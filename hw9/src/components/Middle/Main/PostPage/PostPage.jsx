import React, {useState} from 'react';
import PostArticle from '../PostArticle/PostArticle';

const PostPage = ({post, comments, users, user, createComment, setPage}) => {
    const [text, setText] = useState('');
    const [error, setError] = useState('');

    if (!post) return <div>Post not found.</div>;

    const handleSubmit = event => {
        event.preventDefault();
        if (!text.trim()) {
            setError('Comment cannot be empty.');
            return;
        }
        createComment(text.trim());
        setText('');
        setError('');
    };

    return (
        <div>
            <PostArticle post={post} commentCount={comments.length}/>
            <h2>Comments</h2>
            {comments.length === 0 && <p>No comments yet.</p>}
            {comments.map(comment => {
                const author = users.find(item => item.id === comment.userId);
                return (
                    <div className="comment" key={comment.id}>
                        <strong>{author ? `${author.name} (${author.login})` : 'Unknown user'}</strong>
                        <p>{comment.text}</p>
                    </div>
                );
            })}
            {user ? (
                <form className="form comment-form" onSubmit={handleSubmit}>
                    <label htmlFor="comment-text">Write a comment</label>
                    <textarea id="comment-text" value={text} onChange={event => {
                        setText(event.target.value);
                        setError('');
                    }}/>
                    {error && <div className="error" role="alert">{error}</div>}
                    <div className="button-field"><input type="submit" value="Comment"/></div>
                </form>
            ) : <p><a href="#enter" onClick={event => {
                event.preventDefault();
                setPage('enter');
            }}>Sign in</a> to write a comment.</p>}
        </div>
    );
};

export default PostPage;
