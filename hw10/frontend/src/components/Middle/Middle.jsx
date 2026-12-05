import React from 'react';
import Aside from "./Aside/Aside";

export default function Middle({posts, page}) {
    return (
        <div className="middle">
            <Aside posts={posts}/>
            <main>{page}</main>
        </div>
    );
}
