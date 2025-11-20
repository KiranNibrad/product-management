import { Link } from 'react-router-dom';
import Header from '../header';
import './index.css';

const Home=()=>{
   return (
      <>
      <Header/>
      <div className="home-cont">
         <h1>wlcome to our application plese click button to explore more...</h1>
         <br></br>
         <Link to="/jobs" className='btn btn-primary'>Explore</Link>
      </div>
      </>
   )
}

export default Home;