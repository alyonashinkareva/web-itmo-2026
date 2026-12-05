import React from 'react';
import Post from "../Post/Post";

const PostPage = ({post, users}) => {

    if (!post) {
        return <div>Post not found</div>
    }

    return (
        <div>
            <Post post={post}/>

            <div className="comments">
                <h3>Comments</h3>

                {post.comments.map((comment) => {
                    const author = users.find(
                        (user) => user.id === comment.userId
                    )

                    return (
                        <div className="comment" key={comment.id}>
                            <div className="author">
                                {author ? author.name : 'Unknown user'}
                            </div>

                            <div className="body">
                                {comment.text}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};

export default PostPage;