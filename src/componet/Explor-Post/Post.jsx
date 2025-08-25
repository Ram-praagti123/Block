import React, { useEffect, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import './Post.css'


function Post() {
  const [search, setsearch] = useState('')

  // post Api
  const [post, setpost] = useState([]);
  async function fetchdata() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts")
    const res = await response.json();
    setpost(res.slice(0, 9));
  }
  useEffect(() => {fetchdata() }, [])

  // serch bar
  const filterdata = post.filter((item) => {
    const title = String(item.title || "");
    return title.toLowerCase().includes(search.toLowerCase());
  });

  // serach handler
  const serachhandler = (e) => {
    setsearch(e.target.value)
  }

  return (
    <>

      {/* <Navbar /> */}
      <div className="post-container">
        <h1 style={{ color: 'black', textAlign: 'center', paddingTop: '20px', textDecoration: 'underline  ' }}>API POSTS</h1>

        <div className='serchbar'>
          <button style={{ fontSize: '35px' }}>🔍
            <input value={search} onChange={serachhandler} type='text' placeholder='Seach'></input>
          </button>
          <div>

            {filterdata.map((post) => (
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                <div style={{ margin: '20px', backgroundColor: 'pink', display: 'flex', flexWrap: 'wrap', padding: '30px' }} key={post.id} >
                  <h2 className='post-title' style={{ color: 'black', fontFamily: 'sans-serif', fontSize: '30px' }}>{post.title}</h2>
                  <p style={{ color: 'black', fontFamily: 'sans-serif', fontSize: '25px' }}>{post.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Post

