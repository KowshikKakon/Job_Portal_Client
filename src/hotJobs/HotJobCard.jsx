import { div } from "motion/react-client";
import React from "react";
import { CiLocationOn } from "react-icons/ci";
import { Link } from "react-router";
const HotJobCard = ({ job }) => {
  const {
    title,
    location,
    jobType,
    category,
    description,
    company,
    company_logo,
    requirements,
    salaryRange,
    _id
  } = job;
  return (
    <div>
      <div className="card bg-base-100 w-96 h-96 shadow-sm">
        <div className="flex">
          <figure className="w-[140px]">
            <img src={company_logo} alt="Shoes" />
          </figure>
          <div>
            <h3>{company}</h3>
            <p className="flex items-center gap-1">
              <CiLocationOn />
              {location}
            </p>
          </div>
        </div>

        <div className="card-body">
          <h2 className="card-title">
            {title}
            <div className="badge badge-secondary">NEW</div>
          </h2>
          <div>
            Salary Max: {salaryRange.max} {salaryRange.currency}
            <br />
            Salary Min: {salaryRange.min} {salaryRange.currency}
          </div>
          <p>{description}</p>
          <div className="card-actions ">
            {requirements.map((num, index) => (
              <div className="badge badge-outline" key={index}>
                {num}
              </div>
            ))}
            
          </div>
          <div
              className="justify-end card-actions"
            >
              <Link to={`/jobs/${_id}`}>
              <button className="btn btn-primary">See Details</button>
              
              </Link>
            </div>
        </div>
      </div>
    </div>
  );
};

export default HotJobCard;
