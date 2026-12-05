import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Register from "./components/Middle/Main/Register/Register";
import Users from "./components/Middle/Main/Users/Users";
import PostPage from "./components/Middle/Main/PostPage/PostPage";
function App({users, postsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [posts, setPosts] = useState(postsData)
    const [actualUsers, setUsers] = useState(users)
    const [selectedPostId, setSelectedPostId] = useState(null)

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(...posts.map((post) => post.id)) + 1
            return [...posts, {...post, id: maxId}]
        })
    }, [])

    const createUser = useCallback((user) => {
        setUsers((actualUsers) => {
            const nextId = Math.max(
                0, ...actualUsers.map((user) => user.id)
            ) + 1

            return [...actualUsers, {...user, id: nextId}]
        })
    }, [])

    const openPost = useCallback((postId) => {
        setSelectedPostId(postId)
        setPage('post')
    }, [])

    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index posts={posts} openPost={openPost}/>)
            case 'enter':
                return (<Enter users={actualUsers} setUser={setUser} setPage={setPage}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            case 'register':
                return (<Register users={actualUsers} createUser={createUser} setPage={setPage}/>)
            case 'users':
                return (<Users users={actualUsers}/>)
            case 'post':
                return (
                    <PostPage post={
                        posts.find((post) => post.id === selectedPostId)
                    }
                              users={actualUsers}/>
                )

        }
    }, [actualUsers, createUser, createPost, posts, openPost, selectedPostId])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                page={getPage(page)}
                openPost={openPost}
            />
            <Footer countUser={actualUsers.length} countPost={posts.length}/>
        </div>
    );
}

export default App;
