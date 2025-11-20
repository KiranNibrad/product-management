import { useState } from 'react';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import './index.css';
import { useEffect } from 'react';
const Login = () => {
const navigate=useNavigate();
    useEffect(()=>{
const token=Cookies.get("myToken");
if(token!==undefined){
    navigate("/");
}
},[]);
const [allvalues,setvalues]=useState({
    username:"",
    password:"",
    errormsg:""
})


const onSubmitUserDetails=async(e)=>{
e.preventDefault();
const api="https://apis.ccbp.in/login";
const userDetails={
username:allvalues.username,
password:allvalues.password
}
const options={
method:"Post",
body:JSON.stringify(userDetails)
}
try {
    const response=await fetch(api,options);
    const data=await response.json();
    console.log(data);
    if(response.ok){
        setvalues({...allvalues,errormsg:""});
        Cookies.set("myToken",data.jwt_token);
         navigate("/");
    }
    else{
        setvalues({...allvalues,errormsg:data.error_msg});
    }
} catch (error) {
    console.log(error);
    
}
    }
    {
        return (
            <div className='login-form'>
                <h1 className="text-primary">Jobify</h1>
                <br></br>
                <form style={{width:"40%"}} className="shadow p-4" onSubmit={onSubmitUserDetails}>
                    <div class="form-group">
                        <label htmlFor="exampleInputEmail1">Username</label>
                        <input onChange={(e)=>{setvalues({...allvalues,username:e.target.value})}} type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                        <small id="emailHelp" className="form-text text-muted">We'll never share your username with anyone else.</small>
                    </div>
                    <div class="form-group">
                        <label htmlFor="exampleInputPassword1">Password</label>
                        <input onChange={(e)=>{setvalues({...allvalues,password:e.target.value})}} type="password" className="form-control" id="exampleInputPassword1" />
                    </div>
                    <button type="submit" className="btn btn-primary">Login</button>
                    <br>
                    </br>
                    <b className="text-danger">{allvalues.errormsg}</b>
                </form>
            </div>
        )
    }
}


export default Login;