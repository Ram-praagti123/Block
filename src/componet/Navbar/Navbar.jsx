import React, { useState } from 'react'
import './Navbar.css'
import Model from '../Model/Model';
import { NavLink } from "react-router-dom";
import { MdAppBlocking } from "react-icons/md";


const Navbar = () => {
    const [model, setmodel] = useState(false)
    
    const openmodel = () => {
        setmodel(true);
    }
    const logindata = JSON.parse(localStorage.getItem('loginuser'));
    const role = logindata ? logindata.adminuser : 'user';

    return (
        <>
            {model && (<Model setmodel={setmodel} />)}
            <div className='navbar'>
                <h1>BLOCK <MdAppBlocking /> </h1>

                <div className='nav'>
                    <ul>
                        <NavLink className="nav-item" to={'/'}>Home</NavLink >
                        <NavLink className="nav-item" to={'/post'} >ExplorePost</NavLink >
                        {role?.toLowerCase() === 'admin' && (
                            <NavLink className="nav-item" to={'/Createpost'} >Createpost</NavLink >
                        )}
                    </ul>
                </div>
                <div className='logout-icon'>
                    <button className='logut-btn' onClick={openmodel}>Logout</button>
                </div>
            </div>
        </>

    )
}

export default Navbar
