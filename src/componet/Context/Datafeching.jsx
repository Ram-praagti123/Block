import React, { createContext, useState } from 'react'
export const usecontext = createContext();


function Datafeching({ children }) {

  const [posts, setposts] = useState(JSON.parse(localStorage.getItem('posts')) ||[])
  return (
    <>
      <usecontext.Provider value={{ posts, setposts }}>{children}</usecontext.Provider>
    </>
  )
}

export default Datafeching
