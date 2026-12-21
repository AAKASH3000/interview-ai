import React from 'react';
import "../auth.form.scss";

import { useNavigate, Link } from 'react-router';

function Register() {

  const navigate = useNavigate();

  function handleSubmit(e){
        e.preventDefault();
    }


  return (
    <main>
      <div className="form-container">
          <h1>Register</h1> 
          <form onSubmit={handleSubmit}>
              <div className="input-group">
                 <label htmlFor="username">Username</label>
                 <input type="text" id='username' name='username' placeholder='Enter your Username' />
              </div>
              <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="text" id='email' name='email' placeholder='Enter email address' />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type="text" id='password' name='password' placeholder='Enter password' />
                </div>

                <button className='button primary-button' >submit</button>
          </form>
          
          <p>Alrady have an account? <Link to={"/login"}>Login</Link></p>
      </div>
    </main>
  )
}

export default Register