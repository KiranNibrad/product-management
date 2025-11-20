import './index.css';
import { FaStar } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";
import { FaBriefcase } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const DisplayAllJobs = ({ jobsItems }) => {
    return (
        <Link to={`/jobs/${jobsItems.id}`}>
        <li className='shadow mb-3 p-3 rounded'>
            <div className='d-flex'>
                <img src={jobsItems.company_logo_url} width="70px"></img>
                <div className='ml-3'>
                    <h3>{jobsItems.title}</h3>
                    <FaStar className='text-warning mr-2' />
                    <span>{jobsItems.rating}</span>
                </div>
            </div>
            <div className='mt-3 d-flex justify-content-between align-items-center'>
                <div>
                <FaLocationDot  className='mr-2'/>
                <span className='mr-4'>{jobsItems.location}</span>
                <FaBriefcase className='mr-2' />
                <span>{jobsItems.employment_type}</span>
            </div>
            <h4>{jobsItems.package_per_annum}</h4>

            </div>
            <hr className='bg-primary'></hr>
            <h4>Description</h4>
            <p>{jobsItems.job_description}</p>
        </li>
        </Link>
    )
}
export default DisplayAllJobs;