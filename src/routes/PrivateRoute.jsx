import React, { use } from 'react';
import { AuthContext } from '../AuthContext';
import { Navigate, useLocation } from 'react-router';

// backend er design->firebase er kaj->database er kaj->tar por Private route er junction e logic likha(kothai jabe ki jabena tar jonno ai kaj age korte hobe)
// ar por sign in page e location pabo abong ai related kaj hobe...

const PrivateRoute = ({children}) => {
    const {user,loading}=use(AuthContext);
    const location=useLocation();
    console.log("first location",location);
    if(loading){
return (<div>
    <span class="loading loading-spinner loading-md"></span>
</div>)

    }

    if(!user){
return <Navigate to='/signin' state={location.pathname}></Navigate>

    }
    return children;
   
};

export default PrivateRoute;