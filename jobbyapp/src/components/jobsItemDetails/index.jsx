import './index.css';
import { useParams } from 'react-router-dom';
const JobItemDetails=()=>{
    const{id}=useParams();
    return<h1>{id}</h1>
}
export default JobItemDetails;