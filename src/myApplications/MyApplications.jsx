import React, { Suspense, use } from "react";
import ApplicationStats from "./ApplicationStats";
import ApplicationList from "./ApplicationList";
import { AuthContext } from './../AuthContext';
import { MyApplicationPromise } from "../assets/api/MyApplicationPromise";

const MyApplications = () => {
  const {user}=use(AuthContext)

  return (
    <div>
      <ApplicationStats></ApplicationStats>
      <Suspense  fallback={'APplication loading...'}>
        <ApplicationList MyApplicationPromise ={MyApplicationPromise(user.email)} >

        </ApplicationList>
      </Suspense>
    </div>
  );
};

export default MyApplications;
