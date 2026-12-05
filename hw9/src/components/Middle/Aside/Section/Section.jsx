import React from 'react';

const Section = ({post, setSelectedPost, setPage}) => {
    return (
        <section>
            <div className="header">
                {post.title}
            </div>
            <div className="body">
                {post.text}
            </div>
            <div className="footer">
                <a href="" onClick={(event) => {
                    event.preventDefault()
                    setSelectedPost(post)
                    setPage('post')
                }}>View all</a>
            </div>
        </section>
    );
};

export default Section;