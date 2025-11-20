import { Link, Navigate, useNavigate } from 'react-router-dom';
import'./index.css';
import { useEffect } from 'react';
const Header=()=>{
    const navigate=useNavigate();
const handlelogout=()=>{
document.cookie="myToken=;path=/;";
window.location.href="/login";
navigate("/login");
};
    return(
        <nav>
            <Link to="/">
                <img src="logo.png" width="70px"></img>
            </Link>
            <ul className="my-items">
                <li className='mr-3'>
                    < Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/jobs">Jobs</Link>
                </li>
            </ul>
            <button  onClick={handlelogout}className='btn btn-primary'>Logout</button>
        </nav>
    )
}
export default Header;