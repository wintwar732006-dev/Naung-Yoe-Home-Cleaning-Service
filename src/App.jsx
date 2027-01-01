import Navbar from './Components/navbar.jsx'; 
import Home from './Components/Home.jsx'; 
import Services from './Components/Services.jsx'; 
import Hours from './Components/hours.jsx'; 
import Schedule from './Components/schedule.jsx'; 
import Cleaner from './Components/cleaner.jsx';
import Booking from './Components/booking.jsx'; 
import Footer from './Components/footer.jsx';
function App(){
  return(
    <div className="px-5">
  
  <Navbar/>
  <Home/>
  <Services/>
  <Hours/>
  <Schedule/>
  <Cleaner/>
  <Booking/>
  <Footer/>
    </div>
  )
}

export default App