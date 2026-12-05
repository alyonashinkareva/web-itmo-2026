import React from 'react';
import Post from "../Post/Post";
const Index = ({posts, openPost}) => {
    const sortPosts = [...posts].sort((a, b) => b.id - a.id)
    return (
        <div>
            {sortPosts.map((post) => (
                <Post
                    key={post.id}
                    post={post}
                    openPost={openPost}
                />
            ))}
        </div>
    );
};

export default Index;