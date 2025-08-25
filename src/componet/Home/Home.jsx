import React, { useEffect, useState } from 'react'
import Navbar from '../Navbar/Navbar';
import './Home.css'
import { RiDeleteBin5Fill } from "react-icons/ri";
import { RiImageEditFill } from "react-icons/ri";
import Createpost from '../Create-post/Createpost';
import Postmodel from '../Create-post/Postmodel';
import { IoIosCloseCircleOutline } from "react-icons/io";
import { FaRegHandPointRight } from "react-icons/fa";
import Detailspage from '../Pages/Detailspage';
import { useNavigate } from 'react-router-dom';
import ReactPaginate from 'react-paginate';


const Home = () => {
  const [posts, setPosts] = useState([])
  const [editPost, setEditPost] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [currentPage, setcurrentPage] = useState(0)
  const postsPerPage = 5;


  useEffect(() => {
    const postsString = localStorage.getItem('posts');
    const storedPosts = postsString ? JSON.parse(postsString) : [];
    setPosts(storedPosts);
  }, []);

  // use params
  const navigate = useNavigate();
  const Detailspage = (id) => { navigate(`details/${id}`) }



  //  user and admin icon change
  const logindata = JSON.parse(localStorage.getItem('loginuser'));
  const role = logindata ? logindata.adminuser : 'user';


  // delete data
  const deletedata = (id) => {
    const update = posts.filter(post => post.id !== id);
    setPosts(update);
    localStorage.setItem("posts", JSON.stringify(update));
  }

  //  Edit
  const handleEditClick = (post) => {
    setEditPost(post);
    setShowModal(true);
  };

  //  update
  const handleUpdate = (updatedPost) => {
    const updatedPosts = posts.map(post => post.id === updatedPost.id ? updatedPost : post);
    setPosts(updatedPosts);
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
    setShowModal(false);
    setPosts(updatedPosts);
  };


  // cancel
  const closeModal = () => {
    setShowModal(false);
    navigate('/');
  };
  
  // paginate
  const pageCount = Math.ceil(posts.length / postsPerPage);
  const displaypost = posts.slice(currentPage * postsPerPage, (currentPage + 1) * postsPerPage);
 const handlepageclick = ({ selected }) => {
  console.log("Page Clicked:", selected); 
  setcurrentPage(selected);
};


  return (
    <>
      {/* <Navbar /> */}
      <div className={"post-container"}>
        <h2 >Post </h2>
        <div className='widthcontainer'>
          {posts.length === 0 ? (

            <p style={{ color: 'black', fontSize: '30px' }}>No posts yet.</p>
          ) : (
            displaypost.map((post) => (
              <div key={post.id} className="post-card">
                <h3 className="post-title">{post.title}</h3>
                <p className='post-body'>{post.body}</p>
                {post.image && (
                  <img src={post.image} alt="Post" className='image-post' />
                )}
                {role.toLowerCase() === 'admin' ? (
                  <div className='icons'>
                    <RiImageEditFill onClick={() => handleEditClick(post)} style={{ color: 'blue' }} />
                    <RiDeleteBin5Fill onClick={() => deletedata(post.id)} style={{ color: 'darkgreen' }} />
                    <FaRegHandPointRight onClick={() => Detailspage(post.id)} style={{ color: 'orange' }} />
                  </div>
                ) : (
                  <p></p>
                )}
              </div>
            )))}
        </div>

      </div>
    {pageCount > 1 && (
  <ReactPaginate
    previousLabel={'Previous'}
    nextLabel={'Next'}
    pageCount={pageCount}
    onPageChange={handlepageclick}
    containerClassName={'pagination'}
    pageClassName={'page-item'}
    pageLinkClassName={'page-link'}
    previousClassName={'page-item'}
    previousLinkClassName={'page-link'}
    nextClassName={'page-item'}
    nextLinkClassName={'page-link'}
    activeClassName={'active'}
  />
)}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <IoIosCloseCircleOutline onClick={closeModal} style={{ color: 'white', fontSize: '40px', display: 'flex', backgroundColor: 'red', borderRadius: '20px', marginLeft: '95%' }} />
             <h2>Edit Post</h2>
            <Createpost
              initialData={editPost}
              onSubmit={handleUpdate}
            />
          </div>
        </div>
      )}

    </>
  )
}

export default Home



