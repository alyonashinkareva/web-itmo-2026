import './App.css';
import React, {useState} from "react";
import Header from "./components/Header/Header";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Enter from "./components/Middle/Main/Enter/Enter";
import Index from "./components/Middle/Main/Index/Index";
import Post from "./components/Middle/Main/Post/Post";
import Register from "./components/Middle/Main/Register/Register";
import User from "./components/Middle/Main/User/User";
import WritePost from "./components/Middle/Main/WritePost/WritePost";

function App({users: initialUsers, postsData}) {
    const [user, setUser] = useState(null);
    const [users, setUsers] = useState(initialUsers);
    const [posts, setPosts] = useState(postsData);
    const [page, setPage] = useState('index');
    const [postId, setPostId] = useState(null);

    const sortedPosts = [...posts].sort((a, b) => b.id - a.id);

    function register(login, name) {
        if (users.some(account => account.login === login)) {
            return 'This login is already taken';
        }
        setUsers(current => [
            ...current, {id: Math.max(0, ...current.map(account => account.id)) + 1, login, name}
        ]);
        setPage('enter');
        return '';
    }

    function createPost(post) {
        setPosts(current => [
            ...current,
            {...post, id: Math.max(0, ...current.map(item => item.id)) + 1, userId: user.id, comments: []}
        ]);
    }

    function addComment(id, text) {
        setPosts(current => current.map(post => {
            if (post.id !== id) {
                return post;
            }
            return {...post, comments: [...post.comments, {id: post.comments.length + 1, userId: user.id, text}]};
        }));
    }

    function openPost(id) {
        setPostId(id);
        setPage('post');
    }

    let content;
    switch (page) {
        case 'enter':
            content = <Enter users={users} setUser={setUser} setPage={setPage}/>;
            break;
        case 'register':
            content = <Register register={register}/>;
            break;
        case 'users':
            content = <User users={users}/>;
            break;
        case 'writePost':
            content = user && <WritePost createPost={createPost} setPage={setPage}/>;
            break;
        case 'post':
            content = <Post key={postId} post={posts.find(post => post.id === postId)}
                            users={users} user={user} addComment={addComment}/>;
            break;
        default:
            content = <Index posts={sortedPosts} users={users} openPost={openPost}/>;
    }

    return (
        <div className="App">
            <Header user={user} setUser={setUser} setPage={setPage}/>
            <Middle posts={sortedPosts} page={content} openPost={openPost}/>
            <Footer userCount={users.length} postCount={posts.length}/>
        </div>
    );
}

export default App;
