import React from 'react';
import Post from "../Post/Post"

const Index = ({posts, openPost}) => {
    const sortedPosts = [...posts].sort((a, b) => b.id - a.id)
    return (
        <div>
            {sortedPosts.map((post) => (
                <Post post={post} openPost={openPost} key={post.id}/>
            ))}
        </div>
    );
};

export default Index;