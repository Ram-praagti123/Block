import React, { useState } from 'react'
import './Login.css'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    adminuser: '',
    mobileno: '',
    otp: ''
  })
  
  const [error, setError] = useState('');


//  Searching 
   const  roles = ["User", "Admin"];
    const filteredRoles = roles.filter((r) =>
    r.toLowerCase().includes(formData.adminuser.toLowerCase())
  );

  //  otp input
  const generateOTP = (length = 4) => {
    let result = '';
    for (let i = 0; i < length; i++) {
      result += Math.floor(Math.random() * 10);
    }
    return result;
  };

  //  otp button
  const handleGenerateOtp = () => {
    const newOtp = generateOTP();
    setFormData(prev => ({
      ...prev,
      otp: newOtp
    }));
    alert(`Your OTP: ${newOtp}`);
    setError('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    //  error message
    if (!formData.username || !formData.adminuser || !formData.mobileno || !formData.otp) {
      setError('Please fill the  fields form');
      return;
    }

    //  Mobile no message
    if (!/^\d{10}$/.test(formData.mobileno)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    // const formData={username,adminuser,mobileno,otp} 
    localStorage.setItem('loginuser', JSON.stringify(formData));
    navigate('/');
  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className='width-contanier'>
          <div className='login'>
            <h2 style={{ padding: '30px' }}>Login Form</h2>
            <div className='filed'>
              <label>User Name : </label> <br></br>
              <input className='hover-line' name="username"
                value={formData.username} type='text' onChange={handleChange}></input>
            </div>
            
            <div className="filed">
              <label>Select : </label><br></br>
              <input className='hover-line' name="adminuser"
              value={formData.adminuser}
              onChange={handleChange} list="rolesList"  />
              <datalist id="rolesList">
                {filteredRoles.map(role => (
                <option key={role} value={role} />
              ))}
              </datalist>
            </div>


            <div className='filed'>
              <label>Mobile No: </label> <br></br>
              <input className='hover-line' type="tel" name="mobileno"
                value={formData.mobileno}
                onChange={handleChange} placeholder="mobile number" />
            </div>

            <div className='filed'>
              <button type="button" className='otp-btn' onClick={handleGenerateOtp}>Generate otp</button><br></br>
              <label>Create Otp</label><br></br>
              <input type="text" className='hover-line' name="otp" value={formData.otp} onChange={handleChange} />
            </div>

            {error && <p style={{ color: 'red', marginTop: '20px', marginLeft: '30px' }}>{error}</p>}

            <div className='filed'>
              <button className='logut-btn'>Login</button>
            </div>

          </div>
        </div>
      </form>
    </>
  )
}


export default Login


