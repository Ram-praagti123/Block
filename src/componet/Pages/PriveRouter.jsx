import React from 'react'
import { Navigate } from 'react-router-dom';

function PriveRouter({children}) {
        const login=JSON.parse(localStorage.getItem('loginuser'));

  return (
    <>
    { !login ?(
      <Navigate to='/login'/>
    ):(
    login && children
    )}

    </>
   
  )
}

export default PriveRouter


