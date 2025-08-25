import React from 'react'
import './Model.css';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';


const Model = ({ setmodel }) => {

  const navigate = useNavigate()
  
  const handlelogout = () => {
    localStorage.removeItem('loginuser')
    navigate('/login');
  }
  return (

    <>
      {createPortal(<><div className='main-container-box'>
        <div className={'model-containers'}>
          <div className='box'>
            <p>Are you sure you want to logout?</p>
            <div className='cancel-logout-btn'>
              <button className='cancel-btn' onClick={() => setmodel(false)}>Cancel</button>
              <button className='logout-btn2' onClick={handlelogout}>LogOut</button>
            </div>
          </div>
        </div>
      </div>

      </>, document.getElementById('modal'))}</>

  )
}

export default Model
