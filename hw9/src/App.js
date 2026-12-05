import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import Register from "./components/Middle/Main/Register/Register";
import Post from "./components/Middle/Main/Post/Post";
import User from "./components/Middle/Main/User/User";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";

function App({users, postsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [posts, setPosts] = useState(postsData)
    const [registeredUsers, setRegisteredUsers] = useState(users);
    const [selectedPost, setSelectedPost] = useState(null)

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(...posts.map((post) => post.id)) + 1
            return [...posts, {...post, id: maxId}]
        })
    }, [])
    const registerUser = useCallback((user) => {
        setRegisteredUsers((users) => {
            const maxId = Math.max(...users.map((user) => user.id)) + 1
            return [...users, {...user, id: maxId}]
        })
    }, [])
    const addComment = useCallback((postId, text) => {
        setPosts((posts) => {
            return posts.map((post) => {
                if (post.id === postId) {
                    const comments = post.comments || []
                    const maxId = Math.max(0, ...comments.map((comment) => comment.id)) + 1
                    return {
                        ...post,
                        comments: [...comments, {
                            id: maxId,
                            text: text,
                            author: user.name
                        }]
                    }
                }
                return post
            })
        })
    }, [user])
    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index posts={posts} setSelectedPost={setSelectedPost} setPage={setPage}/>)
            case 'enter':
                return (<Enter users={registeredUsers} setUser={setUser} setPage={setPage}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            case 'register':
                return (<Register users={registeredUsers} registerUser={registerUser} setPage={setPage}/>)
            case 'users':
                return (<User users={registeredUsers}/>)
            case 'post':
                return (<Post post={posts.find((post) => post.id === selectedPost.id)} fullView={true}  user={user}  addComment={addComment}/>)
        }
    }, [posts, registeredUsers, registerUser, createPost, selectedPost, addComment])
    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                page={getPage(page)}
                setSelectedPost={setSelectedPost}
                setPage={setPage}
            />
            <Footer usersCnt={registeredUsers.length} postsCnt={posts.length}/>
        </div>
    );
}

export default App;
