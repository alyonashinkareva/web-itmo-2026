import React from 'react';
import Section from "./Section/Section";
import cl from './Aside.module.css';

export default function Aside({posts, openPost}) {
    return (
        <aside className={cl.sidePosts}>
            {posts.slice(0, 2).map(post => <Section key={post.id} post={post} openPost={openPost}/>)}
        </aside>
    );
}
