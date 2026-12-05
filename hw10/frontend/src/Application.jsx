import React from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";

export default function Application({children, user, signOut, posts}) {
    return (
        <div className="App">
            <Header user={user} signOut={signOut}/>
            <Middle posts={posts} page={children}/>
            <Footer/>
        </div>
    );
}
