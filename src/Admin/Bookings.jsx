import React, { useState } from "react"; 

function Booking(){

    const [ all, setAll ] = useState(0); 
    const [ pending, setPending ] = useState(0); 
    const [ confirmed, setConfirmed ] = useState(0); 
    const [ completed, setCompleted ] = useState(0); 

    const statuses = ["All", "Pending", "Confirmed", "Completed", "Cancelled"]; 
    const [selectedStatus, setSelectedStatus] = useState("All"); 

    const sampleDatas = [
        {
            id: "1", 
            status: "Pending", 
            hours: "4 Hours",
            total: 25000, 
            cleaner: "Ma Myint Kyi", 
            date: "2026-12-23", 
            time: "02:00 PM - 06:00 PM", 
            customer: "U Kyaw Zin", 
            phone: "0912345678",
            address: "Room 5B, Time City Residence", 
            township: "Kamayut Township", 
            note:"Ring Bell at reception",
        }, 
         {
            id: "2", 
            status: "Confirmed", 
            hours: "3 Hours",
            total: 20000, 
            cleaner: "Ma Wai Kyi", 
            date: "2026-12-28", 
            time: "02:00 PM - 05:00 PM", 
            customer: "U Min Zin", 
            phone: "0912345678",
            address: "Room 5B, Time City Residence", 
            township: "Hledan Township", 
            note:"This is a Confirmed section.",
        }, 
         {
            id: "3", 
            status: "Completed", 
            hours: "4 Hours",
            total: 25000, 
            cleaner: "Ma Myint Kyi", 
            date: "2026-12-23", 
            time: "02:00 PM - 06:00 PM", 
            customer: "U Kyaw Zin", 
            phone: "0912345678",
            address: "Room 5B, Time City Residence", 
            township: "Kamayut Township", 
            note:"This is a Completed section.",
        }, 
         {
            id: "4", 
            status: "Cancelled", 
            hours: "4 Hours",
            total: 25000, 
            cleaner: "Ma Myint Kyi", 
            date: "2026-12-23", 
            time: "02:00 PM - 06:00 PM", 
            customer: "U Kyaw Zin", 
            phone: "0912345678",
            address: "Room 5B, Time City Residence", 
            township: "Kamayut Township", 
            note:"This is a Cancelled section.",
        }, 
    ]

    const statusStyle = {
        Pending: {
            text: "text-[#b45309]", 
        },
        Confirmed: {
            text: "text-[#047870]",
        },
        Completed: {
            text: "text-[#1d4ed8]",
        },
        Cancelled: {
            text: "text-[#6b7280]"
        }

    }

    const filteredBookings = selectedStatus === "All" ? sampleDatas : sampleDatas.filter((item) => item.status === selectedStatus); 

    return(
        <div>

            <div className="px-4 grid grid-cols-2  md:grid-cols-4 *:bg-white *:border *:rounded-xl *:w-full gap-3 *:p-3">
                <div  className="border-[#efefef] shadow-sm shadow-[#efefef]">
             <p className="font-medium text-[0.9rem] text-[#6b7294]">All</p>
             <h1 className="font-black text-[2rem] text-black">{all}</h1>
            </div>


            <div className="border-[#b45309]/10 shadow-sm shadow-[#b45309]/10">
              <p className="font-medium text-[0.9rem] text-[#b45309]">Pending</p>
              <h1 className="font-black text-[2rem] text-[#b45309]">{pending}</h1>
            </div>


            <div className="border-[#047857]/10 shadow-sm shadow-[#047857]/10">
               <p className="font-medium text-[0.9rem] text-[#047857]">Confirmed</p>
               <h1 className="font-black text-[2rem] text-[#047857]">{confirmed}</h1>
            </div>


            <div className="border-[#1d4eda]/10 shadow-sm shadow-[#1d4eda/10]">
              <p className="font-medium text-[0.9rem] text-[#1d4eda]">Completed</p>
              <h1 className="font-black text-[2rem] text-[#1d4eda]">{completed}</h1>
            </div>

            </div>

            <div className="px-3">
                {statuses.map((status) => {
                    const isActive = selectedStatus === status; 

                    return(
                        <button
                        key={status}
                        type="button"
                        onClick={() => setSelectedStatus(status)}
                        className={` rounded-xl border border-[#000000]/30 text-[0.8rem] transition font-bold px-2 py-1 text-gray-800 mx-2 mt-5 cursor-pointer ${isActive ? "bg-[#7a1328] text-white font-bold" : " bg-white font-black"}`}
                        >{status}</button>
                    )
                })}


            </div>

        <div>
           {filteredBookings.map((data) => {

           
           const currentStyle = statusStyle[data.status] || ""; 
           
           return (
            <div className="px-5 py-4 border border-[#efefef] mt-3 rounded-lg shadow-sm mx-5">
                   <div className="flex gap-2">
                        <p className="font-bold text-[0.8rem] font-mono text-gray-700">{data.id}</p>
                        <h6 className={currentStyle.text}>{data.status}</h6>
                        <h5>{data.hours}•{data.total}</h5>
                   </div>

                   <div>
                       <h1>{data.name}•{data.date}</h1>
                       <h2>{data.time}</h2>

                    </div>

                     <div>
                        <p>{data.customer}</p>
                        <p>{data.phone}---{data.address},{data.township}</p>

                     </div>

                     <p>
                        Note: {data.note}
                     </p>
            </div>
           ); 
        })}
        </div>

        </div>
    )
}

export default Booking