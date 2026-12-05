import React, {useMemo} from 'react';
import Aside from "./Aside/Aside";

const Middle = ({posts, page, setSelectedPost, setPage}) => {

    const aside = useMemo(() => {
        return (<Aside posts={posts} setSelectedPost={setSelectedPost} setPage={setPage}/>)
    }, [posts, setSelectedPost, setPage])

    return (
        <div className="middle">
            {aside}
            <main>
                {page}
            </main>
        </div>
    );
};

export default Middle;