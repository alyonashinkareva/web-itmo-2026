import React from 'react';
import logo from "../../../assets/img/logo.png";
import en from "../../../assets/img/gb.png";
import ru from "../../../assets/img/ru.png";

const Translations = ({setPage}) => {
    return (
        <>
            <a href="/" onClick={event => {
                event.preventDefault();
                setPage('index');
            }}>
                <img src={logo} alt="Codeforces" title="Codeforces"/>
            </a>
            <div className="languages">
                <img src={en} alt="In English" title="In English"/>
                <img src={ru} alt="In Russian" title="In Russian"/>
            </div>
        </>
    );
};

export default Translations;