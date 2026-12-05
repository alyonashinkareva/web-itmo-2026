import React from 'react';
import EnterOrRegister from "./EnterOrRegister/EnterOrRegister";
import Translations from "./Translations/Translations";
import Navigation from "./Navigation/Navigation";

const Header = ({user, signOut}) => {

    return (
        <header>
            <Translations/>
            <EnterOrRegister user={user} signOut={signOut}/>
            <Navigation user={user}/>
        </header>
    );
};

export default Header;