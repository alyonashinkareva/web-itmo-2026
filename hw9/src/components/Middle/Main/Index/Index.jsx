import React from 'react';

const Index = ({posts}) => {

    const sortedPosts = [...posts].sort((a, b) => b.id - a.id)

    return (
        <div>
            {sortedPosts.map((post) =>
                <article key={post.id}>
                    <div className="title">{post.title}</div>
                    <div className="information">
                        Comments: {(post.comments || []).length}
                    </div>
                    <div className="body">
                        <p>{post.text}</p>
                    </div>
                </article>
            )}
        </div>
    );
};

export default Index;