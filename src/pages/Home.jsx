import React, { Suspense } from 'react';
import Banner from '../banner/Banner';
import HotJobs from '../hotJobs/HotJobs';
    const jobsPromise=fetch("http://localhost:3000/jobs").then(res=>res.json())

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Suspense fallback={"loading hot jobs..."}>
            <HotJobs jobsPromise={jobsPromise}></HotJobs>
                
            </Suspense>
        </div>
    );
};

export default Home;