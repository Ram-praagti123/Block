import React from 'react'
import './Postmodel.css'
import { useNavigate } from 'react-router-dom';

const Postmodel = () => {
  const navigate = useNavigate();

  const handleCreate = (newPost) => {
    const oldPosts = JSON.parse(localStorage.getItem('posts')) || [];  // localstorage me post see and not empty see and and exit  
    const updated = [...oldPosts, newPost];
    localStorage.setItem('posts', JSON.stringify(updated));  // save localstorage upadte

    onSubmit(newPost);
    navigate('/');
  };
  return (

    <>
      <div className='width-container'>
        <Postmodel onSubmit={handleCreate} />
      </div>
    </>
  )
}

export default Postmodel

