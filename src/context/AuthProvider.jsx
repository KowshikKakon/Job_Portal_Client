import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";

import React, { useEffect } from "react";
import { auth } from "../firebase.config";
import { useState } from "react";
import { AuthContext } from "../AuthContext";
const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
const provider = new GoogleAuthProvider();


  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };
// state update function gulo function theke return korar proyojon porena....

  const signIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
  const HiSignOut=()=>{
setLoading(true)
 return signOut(auth)

  }

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (CurrentUser) => {
      
        setUser(CurrentUser);
        setLoading(false);
        console.log("User in the auth change",CurrentUser);
      
    })
    return ()=>{
unSubscribe()

    }
  }, []);

  const signInGoogle=()=>{
    setLoading(true);

    return signInWithPopup(auth, provider)
  }

  const authInfo = {
    createUser,
    loading,
    setLoading,
    signIn,
    user,
    setUser,
    HiSignOut,
    signInGoogle
  };
  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
