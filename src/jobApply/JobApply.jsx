import React, { use } from "react";
import { Link, useParams } from "react-router";
import { AuthContext } from "../AuthContext";
import axios from "axios";
import Swal from 'sweetalert2'
const JobApply = () => {
  const { user } = use(AuthContext);
  console.log(user);
  // ai params er id holo route theke j id pasci seta.....
  const { id: jobId } = useParams();
  console.log("mnmParams:", jobId);
  const handleSubmit = (e) => {
    e.preventDefault();
    const Linkedin = e.target.Linkedin.value;
    const GitHub = e.target.GitHub.value;
    const Resume = e.target.Resume.value;
    console.log(Linkedin, GitHub, Resume);
    const application = {
      jobId,
      application: user.email,
      Linkedin,
      GitHub,
      Resume,
    };
    axios.post("http://localhost:3000/application", application)
      .then(function (response) {
        console.log(response.data);
        if(response.data.insertedId)
        {
Swal.fire({
  title: "Sucessfully applied to the job...",
  icon: "success",
  draggable: true
});

        }
      })
      .catch(function (error) {
        console.log(error);
      });
  };
  return (
    <div className="flex items-center justify-center p-11">
      <form onSubmit={handleSubmit}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend text-center text-2xl">
            Apply Details...<Link to={`/jobs/:jobId `}>Job details</Link>
          </legend>

          <label className="label">LinkDin URL</label>
          <input
            type="url"
            name="Linkedin"
            className="input"
            placeholder="Link din Profile link.."
          />

          <label className="label">Github Link...</label>
          <input
            type="url"
            className="input"
            name="GitHub"
            placeholder="Github Link..."
          />

          <label className="label">Resume Link...</label>
          <input
            type="url"
            name="Resume"
            className="input"
            placeholder="Resume Link..."
          />
          <input type="submit" className="btn" value="Apply Now" />
        </fieldset>
      </form>
    </div>
  );
};

export default JobApply;
