import React, {useRef, useState} from 'react';
import Post from "../Post/Post"

const PostPage = ({post, users, user, createComment}) => {
    const textInputRef = useRef(null)
    const [error, setError] = useState(null)

    const handleSubmit = (event) => {
        event.preventDefault()
        const text = textInputRef.current.value
        if (text.trim().length === 0) {
            setError('Text can not be empty')
            return
        }
        createComment(
            post.id, {text: text, userId: user.id}
        )
        textInputRef.current.value = ''
        setError(null)
    }

    return (
        <div>
            <Post post={post}/>
            <h4>Comments</h4>
            {post.comments.map((comment) => {
                const author = users.find(user => user.id === comment.userId)
                return (
                    <article key={comment.id}>
                        <div className="information">Author: {author.name}</div>
                        <div className="body">{comment.text}</div>
                    </article>
                )
            })}

            {user ?
                <div className="form">
                    <div className="header">Write Comment</div>
                    <div className="body">
                        <form method="post" action="" onSubmit={handleSubmit}>
                            <div className="field">
                                <div className="name">
                                    <label htmlFor="text">Text</label>
                                </div>
                                <div className="value">
                            <textarea
                                id="text"
                                name="text"
                                ref={textInputRef}
                                onChange={() => setError(null)}
                            />
                                </div>
                            </div>
                            <div className="button-field">
                                <input type="submit" value="Write"/>
                            </div>
                            {error
                                ? <div className={'error'}>{error}</div>
                                : null
                            }
                        </form>
                    </div>
                </div>
                : null
            }
        </div>
    );
};

export default PostPage;