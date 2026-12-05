import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Register from "./components/Middle/Main/Register/Register";
import User from "./components/Middle/Main/User/User";
import PostPage from "./components/Middle/Main/PostPage/PostPage";

function App({users: usersData, postsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [posts, setPosts] = useState(postsData)
    const [users, setUsers] = useState(usersData)
    const [selectedPostId, setSelectedPostId] = useState(null)

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(...posts.map((post) => post.id)) + 1
            return [...posts, {...post, id: maxId, comments: []}]
        })
    }, [])

    const createUser = useCallback((newUser) => {
        setUsers((users) => {
            const maxId = Math.max(0, ...users.map((user) => user.id)) + 1
            return [...users, {...newUser, id: maxId}]
        })
    }, [])

    const openPost = useCallback((postId) => {
        setSelectedPostId(postId)
        setPage('post')
    }, [])

    const addComment = useCallback((postId, text) => {
        setPosts((posts) => {
            return posts.map((post) => {
                if (post.id !== postId) return post

                const comments = post.comments ?? []
                const maxId = Math.max(0, ...comments.map((comment) => comment.id)) + 1
                const newComment = {
                    id: maxId,
                    userId: user.id,
                    text,
                }
                return {...post, comments: [...comments, newComment]}
            })
        })
    }, [user])

    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index posts={posts} openPost={openPost}/>)
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            case 'register':
                return <Register users={users} createUser={createUser} setPage={setPage}/>
            case 'users':
                return <User users={users}/>
            case 'post': {
                const post = posts.find((post) => post.id === selectedPostId)

                return post
                    ? <PostPage
                        post={post}
                        users={users}
                        canComment={Boolean(user)}
                        addComment={addComment}
                    />
                    : <p>Post not found</p>
            }
        }
    }, [user, users, posts, createUser, createPost, openPost, selectedPostId, addComment])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                page={getPage(page)}
                openPost={openPost}
            />
            <Footer usersCount={users.length} postsCount={posts.length} />
        </div>
    );
}

export default App;
