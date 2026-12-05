import React, {useMemo} from 'react';
import Article from '../Article/Article';

const Index = ({posts, openPost}) => {

    const sortedPosts = useMemo(() => {
        if (!posts)
            return []
        return [...posts].sort((a, b) => b.id - a.id)
    }, [posts])

    return (
        <div>
            {sortedPosts.map((post) => (
                <Article key={post.id} post={post} openPost={openPost}/>))}
        </div>
    );
};

export default Index;