import React, { use } from "react";
import MyApplications from "./MyApplications";
import JobApplicationRow from "./JobApplicationRow";

const ApplicationList = ({ MyApplicationPromise }) => {
  const applications = use(MyApplicationPromise);
  console.log("app",applications);
  return (
    <div>
      <h3 className="text-3xl">Jobs Applied So far:{applications.length}</h3>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>
                <label>
                  <input type="checkbox" className="checkbox" />
                </label>
              </th>
              <th>Name</th>
              <th>Job</th>
              <th>Favorite Color</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {

                applications.map((application,index)=>
                
                <JobApplicationRow
            
                key={application._id}
                index={index}
                application={application}
                ></JobApplicationRow>)
            }
            
            
          </tbody>
          {/* foot */}
          
        </table>
      </div>
    </div>
  );
};

export default ApplicationList;
