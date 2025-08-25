
import React, { useEffect, useState } from 'react';
import Navbar from '../Navbar/Navbar';
import './Createpost.css';
import { useNavigate } from 'react-router-dom';

const Createpost = ({ initialData = {}, onSubmit }) => {
  const [title, settitle] = useState('');
  const [body, setbody] = useState('');
  const [image, setimage] = useState(null);
  const [error, setError] = useState('');


  const navigate = useNavigate();

  useEffect(() => {
    settitle(initialData.title || '');
    setbody(initialData.body || '');
    setimage(initialData.image || null);
  }, [initialData?.id]);



  // titlechange
  const handletitleChange = (e) => {
    settitle(e.target.value);
    setError('');
  };

  //  admin and user
  // const logindata = JSON.parse(localStorage.getItem('loginuser'));
  // const role = logindata ? logindata.adminuser : 'user'; 
  
  // body change
  const handlebodyChange = (e) => {
    setbody(e.target.value);
    setError('');
  };

  //  imagechange
  const handleimageChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setimage(reader.result);
    };
    if (file) {
      reader.readAsDataURL(file);
    }
    setError('');
  };

  //  submit button
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim() || !image) {
      setError('Please fill in all fields  form');
      return;
    }

    const postData = {
      ...initialData,
      title,
      body,
      image,
      id: initialData.id || Date.now()
    };
    console.log("Saving Post:", postData);

    if (onSubmit) {
      onSubmit(postData);
    } else {
     
      let oldPosts = [];
      try {
        const stored = localStorage.getItem('posts');
        oldPosts = Array.isArray(JSON.parse(stored)) ? JSON.parse(stored) : [];
      } catch (e) {
        oldPosts = [];
      }

      if (initialData.id) {
        const updatedPosts = oldPosts.map((post) =>   //  variable = through map pass and post.id and  initialData.id  mathch hase to to edit baki post rese

          post.id === initialData.id ? postData : post
        );
        localStorage.setItem('posts', JSON.stringify(updatedPosts));  // post save 
      } else {
        localStorage.setItem('posts', JSON.stringify([...oldPosts, postData]))  //  oldpost and new post  joint and fir se localstorage save

      }

      // Clear form and navigate
      settitle('');
      setbody('');
      setimage('');
      navigate('/');
    }
  };
  return (
    <>
      {/* <Navbar /> */}
      <h1 style={{ textAlign: 'center', textDecoration: 'underline' }}>Create post</h1>
      <div className='width-container'>
        <form onSubmit={handleSubmit}>
          <div className='createpost'>

            <div className='section'>
              <label>Title</label><br />
              <input className='border-hover-line' type='text' placeholder='Title' value={title} onChange={handletitleChange} />
            </div>

            <div className='section'>
              <label>Body</label><br />
              <textarea className='border-hover-line' placeholder='Body' value={body} onChange={handlebodyChange} />
            </div>

            <div className='section'>
              <input className='border-hover-line' type='file' accept='image/*' onChange={handleimageChange} />
            </div>

            {image && (
              <div style={{ marginTop: '20px', paddingLeft: '40px' }}>
                <img src={image} width='300' height='200' />
              </div>
            )}
            {error && <p style={{ color: 'red', marginTop: '20px', marginLeft: '30px' }}>{error}</p>}


            <div className='section'>
              <button type="submit" className="create-btn">{initialData.id ? 'Update Post' : 'Add Post Block'}</button>
            </div>
                
          </div>
        </form>
      </div>
      
    </>
  );
};

export default Createpost;



