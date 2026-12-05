import React, {useRef, useState} from 'react';

const Post = ({post, setSelectedPost, setPage, fullView, user, addComment}) => {

    const commentInputRef = useRef(null)
    const [error, setError] = useState(null)
    const onComment = (event) => {
        event.preventDefault()
        const text = commentInputRef.current.value
        if (text.trim().length === 0) {
            setError('Comment can not be empty')
            return
        }
        addComment(post.id, text)
        commentInputRef.current.value = ''
        setError(null)
    }
    return (
        <article>
            <div className="title">
                {fullView
                    ?
                    post.title
                    :
                    <a href="" onClick={(event) => {
                        event.preventDefault()
                        setSelectedPost(post)
                        setPage('post')
                    }}>
                        {post.title}
                    </a>
                }
            </div>
            <div className="information">
                Comments: {(post.comments || []).length}
            </div>
            <div className="body">
                <p>{post.text}</p>
            </div>
            {fullView
                ?
                <>
                    {(post.comments || []).map((comment) =>
                        <div className="comment" key={comment.id}>
                            <div className="comment-text">{comment.text}</div>
                            <div>{comment.author}</div>
                        </div>
                    )}
                    {user
                        ?
                        <div className="form">
                            <div className="header">Write comment</div>
                            <div className="body">
                                <form onSubmit={onComment}>
                                    <div className="field">
                                        <div className="name">
                                            <label htmlFor="comment">Comment</label>
                                        </div>
                                        <div className="value">
                                            <textarea
                                                id="comment"
                                                ref={commentInputRef}
                                                onChange={() => setError(null)}
                                            />
                                        </div>
                                    </div>
                                    {error
                                        ? <div className={'error'}>{error}</div>
                                        : null
                                    }
                                    <div className="button-field">
                                        <input type="submit" value="write"/>
                                    </div>
                                </form>
                            </div>
                        </div>
                        :
                        null
                    }
                </>
                :
                null
            }
        </article>
    );
};

export default Post;