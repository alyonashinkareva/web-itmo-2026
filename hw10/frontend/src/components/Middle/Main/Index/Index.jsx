import React from 'react';
import Article from '../Article/Article';

export default function Index({posts, failed}) {
    if (!posts) {
        return <p>{failed ? 'Could not load posts' : 'Loading…'}</p>;
    }

    return (
        <>
            {posts.length === 0 && <p>No posts yet</p>}
            {posts.map(post => <Article key={post.id} post={post} linkTitle/>)}
        </>
    );
}
