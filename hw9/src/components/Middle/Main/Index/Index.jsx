import React from 'react';
import PostArticle from '../PostArticle/PostArticle';

const Index = ({posts, comments, openPost}) => (
    <div>
        {[...posts].sort((a, b) => b.id - a.id).map(post => (
            <PostArticle
                key={post.id}
                post={post}
                commentCount={comments.filter(comment => comment.postId === post.id).length}
                openPost={openPost}
            />
        ))}
    </div>
);

export default Index;
