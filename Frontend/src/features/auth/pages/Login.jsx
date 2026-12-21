import React from 'react';
import "../auth.form.scss";

function Login() {
  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>

            <form >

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
        </div>
    </main>
  )
}

export default Login;