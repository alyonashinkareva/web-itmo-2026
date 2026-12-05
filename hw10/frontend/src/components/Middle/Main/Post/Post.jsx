import React from 'react';
import {Navigate, useParams} from 'react-router-dom';
import Article from '../Article/Article';

export default function Post({posts, failed}) {
    const {id} = useParams();
    if (!posts) {
        return <p>{failed ? 'Could not load posts' : 'Loading…'}</p>;
    }

    const post = posts.find(post => String(post.id) === id);
    return post ? <Article post={post}/> : <Navigate to="/404" replace/>;
}
