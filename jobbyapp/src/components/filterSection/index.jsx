import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import './index.css';
const empArr = [
    {
        id: "FULLTIME",
        title: "Full Time"
    },
    {
        id: "PARTTIME",
        title: "Part Time"
    },
    {
        id: "FREELANCE",
        title: " Freelance"
    },
    {
        id: "INTERNSHIP",
        title: "Internship"
    }
]

const salaryArr = [
    {
        id: "1000000",
        title: "10 LPA and Above"

    },
    {
        id: "2000000",
        title: "20 LPA and Above"

    },
    {
        id: "3000000",
        title: "30 LPA and Above"

    },
    {
        id: "4000000",
        title: "40 LPA and Above"

    }
]
const FilterSection = ({onChangeEmpType}) => {
    const [allvalues, setvalues] = useState({
        userProfile: {}
    })
    useEffect(() => {
        const fetchProfile = async () => {
            const api = "https://apis.ccbp.in/profile";
            const token = Cookies.get("myToken");
            const options = {
                method: "Get",
                headers: {
                    Authorization: `Bearer ${token}`
                }

            }
            try {
                const response = await fetch(api, options);
                const data = await response.json();
                if (response.ok) {
                    setvalues({ ...allvalues, userProfile: data.profile_details });
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchProfile();
    }, []);

    const displayProfile = () => (
        <div className='shadow shadow-large p-2 rounded'>

            <img src={allvalues.userProfile.profile_image_url}></img>
            <h4>{allvalues.userProfile.name}</h4>
            <p>{allvalues.userProfile.short_bio}</p>
        </div>
    )

    const displayEmpList = () => {

        const changeEmp=(e)=>{
onChangeEmpType(e.target.checked,e.target.value)
        }
        return (
            <ul className='mt-4'>
                {
                empArr.map(each => (
                    <li style={{ listStyle: "none" }} key={each.id}>
                        <input onChange={changeEmp} className='mr-3' id={each.id} type='checkbox' value={each.id}></input>
                        <label htmlFor={each.id}>{each.title}</label>
                    </li>
                ))}
            </ul>
        )
    }
    const displaySalaryRange = () => {
        return (
            <ul>{
                salaryArr.map(each => (
                    <li style={{ listStyle: "none" }} key={each.id}>
                        <input  name = "sallary"className='mr-3' id={each.id} type='radio' value={each.id}></input>
                        <label htmlFor={each.id}>{each.title}</label>
                    </li>
                ))
            }</ul>
        )
    }
    return (
        <div>
            {displayProfile()}
            <br></br>
            <h3>Employement Type:</h3>
            {displayEmpList()}
            <hr className='bg-primary'></hr>
            <h3>Salary Range:</h3>
            {displaySalaryRange()}
        </div>
    )
}
export default FilterSection;