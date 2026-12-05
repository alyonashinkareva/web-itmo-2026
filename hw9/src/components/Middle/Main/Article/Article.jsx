import React from 'react'

const Article = ({post, openPost}) => {
    const commentsCount = post.comments?.length ?? 0

    return (
        <article>
            <div className="title">
                {openPost ? (
                    <a href="#" onClick={(event) => {
                        event.preventDefault()
                        openPost(post.id)
                    }}>
                        {post.title}
                    </a>
                ) : post.title}
            </div>
            <div className="body">{post.text}</div>
            <div className="footer">
                <div className="right">Comments: {commentsCount}</div>
            </div>
        </article>
    )
}

export default Article