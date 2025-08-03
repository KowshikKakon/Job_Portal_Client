import React from 'react';
import { Link, useLoaderData } from 'react-router';
import JobApply from './../jobApply/JobApply';

const JobDetails = () => {
    const {title,company,_id}= useLoaderData();

    return (
        <div>
            <h2 className='text-6xl'>Job Details Of:{title}</h2>
            <p>Company:{company}</p>
            <Link to={`/jobapply/${_id}`}>
            <button className='btn btn-primary'>Apply Now</button>
            </Link>
        </div>
        
    );
};

export default JobDetails;