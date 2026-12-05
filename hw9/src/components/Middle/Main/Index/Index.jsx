import React from 'react';
import Article from '../Article/Article';

export default function Index({posts, users, openPost}) {
    return (
        <>
            {posts.map(post => (
                <Article key={post.id} post={post} author={users.find(user => user.id === post.userId)}
                         openPost={openPost}/>
            ))}
        </>
    );
}
