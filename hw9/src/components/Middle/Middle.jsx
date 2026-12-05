import React from 'react';
import Aside from "./Aside/Aside";

export default function Middle({posts, page, openPost}) {
    return (
        <div className="middle">
            <Aside posts={posts} openPost={openPost}/>
            <main>{page}</main>
        </div>
    );
}
