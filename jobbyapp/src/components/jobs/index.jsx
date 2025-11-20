import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import DisplayAllJobs from '../displayAlljobs';
import FilterSection from '../filterSection';
import Header from '../header';

import './index.css';
const Jobs=()=>{
   const [allvalues,setvalues]=useState({
      jobArr:[],
      userIn:"",
      salary:"",
      emp:[]

   });
   useEffect(()=>{
const fetchjobs= async()=>{
   const{userIn,salary,emp}=allvalues;
   console.log(emp);
const api =`https://apis.ccbp.in/jobs?employment_type=${emp}&minimum_package=${salary}&search=${userIn}`;
const token=Cookies.get("myToken");
const options={
   method:"Get",
   headers:{
      Authorization:`Bearer ${token}`
   }
}
try {
    const response=await fetch(api,options);
    const data=await response.json();
    console.log(data);
    if(response.ok){
      setvalues({...allvalues,jobArr: data.jobs})
    }
} catch (error) {
   console.log(error)
}
}
fetchjobs();
   },[allvalues.userIn,allvalues.emp]);

   const onUpdateUserInput=(e)=>{
if(e.key === "Enter"){
   setvalues({...allvalues,userIn:e.target.value});
}
   }

    const onChangeEmpType=(isChecked,value)=>{
if(isChecked){
setvalues({...allvalues,emp:[...allvalues.emp,value]});
}else{
setvalues({...allvalues,emp:allvalues.emp.filter(each=>each !==value)});
}
   }

   return( 
   <>
   <Header/>

<br></br>
<div className='w-100 d-flex justify-content-center'>
   <input onKeyUp={onUpdateUserInput} type='search'className='form-control border-primary w-50  mr-2' placeholder='Enter your domain'></input>

   </div>

<br></br>

   <div className='container'>
      <div className='row'>
         <div className='col-4 p-3 '>
            <FilterSection onChangeEmpType={onChangeEmpType} />
         </div>
         <ul style={{listStyle:"none"}} className='col-8 p-3'>
            {
               allvalues.jobArr.map(each => <DisplayAllJobs key={each.id} jobsItems={each}/>)
               
            }
         </ul>
      </div>
   </div>
   </>

   )
}
export default Jobs;