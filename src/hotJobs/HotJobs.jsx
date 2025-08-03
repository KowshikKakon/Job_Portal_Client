import React, { use } from 'react';
import HotJobCard from './HotJobCard';

const HotJobs = ({jobsPromise}) => {
    const jobs=use(jobsPromise)
    return (
       <div >
        <h1 className='text-4xl text-center py-5 '>
         Hot jobs of the day...

        </h1>

         <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {
                jobs.map(job=><HotJobCard key={job._id} job={job}></HotJobCard>)
            }
        </div>
       </div>
    );
};

export default HotJobs;