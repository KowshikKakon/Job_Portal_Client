import React, { use } from "react";
import logLotties from '../../src/assets/Login.json';
import Lottie from "lottie-react";
import { AuthContext } from "../AuthContext";
import { useLocation, useNavigate } from "react-router";
import SocialLogIn from "../social/SocialLogIn";

const SignIn = () => {
     const{signIn}=use(AuthContext)
     const location=useLocation();
     console.log("location in sign in...",location  );
     const frome=location.state||'/';
     const Navigate=useNavigate();
    const handleSignIn=(e)=>{
    e.preventDefault();
    
    const email=e.target.email.value;
    const password=e.target.password.value;
    console.log(email,password)
    signIn(email,password)
    .then((result)=>{console.log(result.user)
      return Navigate(frome)
    })
    .catch(error=>console.log(error))
    
    }
    
  return (
    <div>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="text-center lg:text-left">
            <Lottie
              style={{ width: "300px" }}
              animationData={logLotties}
              loop={true}
            />
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <h1 className="text-5xl font-bold">Sign In now!</h1>

              <form onSubmit={handleSignIn}>
                <fieldset className="fieldset">
                  <label className="label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="input"
                    placeholder="Email"
                  />
                  <label className="label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="input"
                    placeholder="Password"
                  />
                  <div>
                    <a className="link link-hover">Forgot password?</a>
                  </div>
                  <button className="btn btn-neutral mt-4" type="submit">
                    Register
                  </button>
                </fieldset>
              </form>
              <SocialLogIn frome={frome}></SocialLogIn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
