import { useState } from "react"; 
import Lock from '../assets/icons/lock.png'; 
import Booking from '../assets/icons/booking.png'; 
import Person from '../assets/icons/user.png'; 
import Setting from '../assets/icons/setting.png'; 
import Bookingss from './Bookings.jsx'; 
import CleanerControl  from "./CleanerControl.jsx";
import TelegramSection  from "./Telegram.jsx";
import User from './User.jsx'

function Adminhead(){
    const [ active, setActive ] = useState("Bookings")
    return(
        <div>
            <div className="mx-4 my-5 flex flex-col md:flex-row md:justify-between">
             
             <div>
                <div className="flex gap-1 items-center">
                    <img src={Lock} alt="lock icon" className="size-4"/>
                    <p className="tracking-wide text-[0.8rem] font-bold text-[#b00f0f]"> ADMIN ONLY</p>
                </div>
                <h1 className="font-black text-[1.8rem]">Admin Management Console</h1>
                <p  className="font-normal text-[0.9rem] text-gray-600">Manage live orders, cleaner schedules, and Telegram bot notifications.</p>
             </div>

             <div className="flex gap-4 mt-4 px-3 py-1 border border-[#efefef] shadow-sm rounded-lg h-12 w-fit ">
                <button className={`flex gap-1 items-center px-3.5 py-2 rounded-lg transition ${active === "Bookings" ? "bg-[#7a1328] text-white" : "text-gray-700 hover:bg-gray-100"}`} type="button" onClick={() => setActive("Bookings")}>
                    <img src={Booking} alt="booking icon" className={`size-4 ${active === "Bookings" ? "brightness-0" : ""}`}/>
                    <p className="font-medium text-[0.8rem]">Bookings</p>
                </button>

                <button className={`flex gap-1 items-center px-3.5 py-2 rounded-lg transition ${active === "cleaners" ? "bg-[#7a1328] text-white" : "text-gray-700 hover:bg-gray-100"}`} type="button" onClick={() => setActive("cleaners")}>
                    <img src={Person} alt="person icon" className={`size-4 ${active === "cleaners" ? "brightness-0" : ""}`}/>
                    <p className="font-medium text-[0.8rem]">Cleaners & Slots</p>
                </button>

                <button className={`flex gap-1 items-center px-3.5 py-2 rounded-lg transition ${active === "telegram" ? "bg-[#7a1328] text-white" : "text-gray-700 hover:bg-gray-100"}`} type="button" onClick={() => setActive("telegram")}>
                    <img src={Setting} alt="setting icon" className={`size-4 ${active === "telegram" ? "brightness-0" : ""}`}/>
                    <p className="font-medium text-[0.8rem]">Telegram Bot & Logs</p>
                </button>

                <button className={`flex gap-1 items-center px-3.5 py-2 rounded-lg transition ${active === "user" ? "bg-[#7a1328] text-white" : "text-gray-700 hover:bg-gray-100"}`} type="button" onClick={() => setActive("user")}>
                    <p className="font-medium text-[0.8rem]">Users Data</p>
                </button>

             </div>

        </div>

         <div>
              <div>{active === "Bookings" && <Bookingss/>}</div>
              <div>{active === "cleaners" && <CleanerControl/>}</div>
              <div>{active === "telegram" && <TelegramSection/>}</div>
              <div>{active === "user" && <User/>}</div>


             </div>
        </div>

    )
}

export default Adminhead