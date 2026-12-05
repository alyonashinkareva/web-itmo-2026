import './App.css';
import React, {useState} from 'react';
import Enter from './components/Middle/Main/Enter/Enter';
import Register from './components/Middle/Main/Register/Register';
import WritePost from './components/Middle/Main/WritePost/WritePost';
import Index from './components/Middle/Main/Index/Index';
import Users from './components/Middle/Main/Users/Users';
import PostPage from './components/Middle/Main/PostPage/PostPage';
import Middle from './components/Middle/Middle';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';

function App({users: initialUsers, postsData, commentsData = []}) {
    const [user, setUser] = useState(null);
    const [page, setPage] = useState('index');
    const [users, setUsers] = useState(initialUsers);
    const [posts, setPosts] = useState(postsData);
    const [comments, setComments] = useState(commentsData);
    const [selectedPostId, setSelectedPostId] = useState(null);

    const openPost = (id) => {
        setSelectedPostId(id);
        setPage('post');
    };

    const createPost = (post) => {
        setPosts(current => [
            ...current,
            {...post, id: Math.max(0, ...current.map(item => item.id)) + 1}
        ]);
    };

    const registerUser = (newUser) => {
        setUsers(current => [
            ...current,
            {...newUser, id: Math.max(0, ...current.map(item => item.id)) + 1}
        ]);
    };

    const createComment = (text) => {
        if (!user || selectedPostId === null) return;
        setComments(current => [
            ...current,
            {
                id: Math.max(0, ...current.map(item => item.id)) + 1,
                postId: selectedPostId,
                userId: user.id,
                text
            }
        ]);
    };

    let content;
    switch (page) {
        case 'enter':
            content = <Enter users={users} setUser={setUser} setPage={setPage}/>;
            break;
        case 'register':
            content = <Register users={users} registerUser={registerUser} setPage={setPage}/>;
            break;
        case 'users':
            content = <Users users={users}/>;
            break;
        case 'writePost':
            content = user
                ? <WritePost createPost={createPost} setPage={setPage}/>
                : <Enter users={users} setUser={setUser} setPage={setPage}/>;
            break;
        case 'post':
            content = <PostPage
                post={posts.find(item => item.id === selectedPostId)}
                comments={comments.filter(item => item.postId === selectedPostId)}
                users={users}
                user={user}
                createComment={createComment}
                setPage={setPage}
            />;
            break;
        default:
            content = <Index posts={posts} comments={comments} openPost={openPost}/>;
    }

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle posts={posts} openPost={openPost} page={content}/>
            <Footer usersCount={users.length} postsCount={posts.length}/>
        </div>
    );
}

export default App;
