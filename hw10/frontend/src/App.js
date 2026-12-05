import './App.css';
import React, {useCallback, useEffect, useRef, useState} from "react";
import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import axios from "axios";
import Application from "./Application";
import {authHeaders} from "./api";
import Enter from "./components/Middle/Main/Enter/Enter";
import Index from "./components/Middle/Main/Index/Index";
import Post from "./components/Middle/Main/Post/Post";
import Register from "./components/Middle/Main/Register/Register";
import UsersPage from "./components/Middle/Main/User/UsersPage";
import WritePost from "./components/Middle/Main/WritePost/WritePost";

function App() {
    const [user, setUser] = useState(null);
    const [authChecked, setAuthChecked] = useState(false);
    const [posts, setPosts] = useState(null);
    const [postsError, setPostsError] = useState(false);
    const lastLoad = useRef(0);

    const loadPosts = useCallback(async () => {
        const loadId = ++lastLoad.current;
        try {
            const response = await axios.get('/api/posts');
            if (loadId === lastLoad.current) {
                setPosts(response.data);
                setPostsError(false);
            }
        } catch {
            if (loadId === lastLoad.current) {
                setPostsError(true);
            }
        }
    }, []);

    useEffect(() => {
        loadPosts();
        const timer = setInterval(loadPosts, 5000);
        return () => clearInterval(timer);
    }, [loadPosts]);

    useEffect(() => {
        const jwt = localStorage.getItem('jwt');
        if (!jwt) {
            setAuthChecked(true);
            return;
        }

        axios.get('/api/jwt', {headers: authHeaders()}).then(response => {
            if (localStorage.getItem('jwt') === jwt) {
                setUser(response.data);
            }
        }).catch(error => {
            if (error.response?.status === 401 && localStorage.getItem('jwt') === jwt) {
                localStorage.removeItem('jwt');
            }
        }).finally(() => setAuthChecked(true));
    }, []);

    function signIn(jwt, account) {
        localStorage.setItem('jwt', jwt);
        setUser(account);
        setAuthChecked(true);
    }

    function signOut() {
        localStorage.removeItem('jwt');
        localStorage.removeItem('login');
        setUser(null);
    }

    function postCreated(post) {
        setPosts(current => [post, ...(current || []).filter(item => item.id !== post.id)]);
        loadPosts();
    }

    function protectedPage(page) {
        if (!authChecked) {
            return <p>Loading…</p>;
        }
        return user ? page : <Navigate to="/404" replace/>;
    }

    return (
        <BrowserRouter>
            <Application user={user} signOut={signOut} posts={posts || []}>
                <Routes>
                    <Route path="/" element={<Index posts={posts} failed={postsError}/>}/>
                    <Route path="/enter" element={<Enter signIn={signIn}/>}/>
                    <Route path="/register" element={<Register signIn={signIn}/>}/>
                    <Route path="/users" element={protectedPage(<UsersPage/>)}/>
                    <Route path="/writePost" element={protectedPage(<WritePost onCreated={postCreated}/>)}/>
                    <Route path="/posts/:id" element={<Post posts={posts} failed={postsError}/>}/>
                    <Route path="/404" element={<h1>404 — Page not found</h1>}/>
                    <Route path="*" element={<Navigate to="/404" replace/>}/>
                </Routes>
            </Application>
        </BrowserRouter>
    );
}

export default App;
