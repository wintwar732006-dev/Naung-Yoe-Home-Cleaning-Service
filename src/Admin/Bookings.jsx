import { useState } from "react"; 
import { supabase } from "../supabaseClient";

function Bookingss(){

    const statuses = ["All", "Pending", "Confirmed", "Completed", "Cancelled"]; 
    const [selectedStatus, setSelectedStatus] = useState("All"); 
    const [bookings, setBookings ] = useState([]); 
    const [ activeStatus, setActiveStatus ] = useState("All"); 
    const [ loading, setLoading ] = useState(true); 

    const fetchBookings = async () => {
        setLoading(true); 
        const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .order("created_at", {ascending: false}); 

    if(!error) setBookings(data || []); 
    setLoading(false); 
    }; 

    //   useEffect(() => {
    //      fetchBookings(); 
    //      }, []); 

    const counts = {
        All: bookings.length, 
        Pending: bookings.filter((b) => b.status === "Pending").length, 
        Confirmed: bookings.filter((b) => b.status === "Confirmes").length, 
        Completed: bookings.filter((b) => b.status === "Completed").length, 
        Cancelled: bookings.filter((b) => b.status === "Cancelled").length,
    }; 

    const filteredBooking = activeStatus === "All" ? bookings : bookings.filter((b) => b.status === activeStatus);  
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

    const all = sampleDatas.length;
    const pending = sampleDatas.filter((item) => item.status === "Pending").length;
    const confirmed = sampleDatas.filter((item) => item.status === "Confirmed").length;
    const completed = sampleDatas.filter((item) => item.status === "Completed").length;

    const statusStyle = {
        Pending: {
            text: "text-[#b45309], px-4, font-bold, text-[0.8rem], w-[6rem],  border border-[#b45309] rounded-lg bg-[#b45309]/30",
            
        },
        Confirmed: {
            text: "text-[#47870], font-bold, text-[0.9rem] border border-[#47870] rounded-lg bg-[#47870]/30",
        },
        Completed: {
            text: "text-[#1d4ed8], font-bold, text-[0.9rem] border border-[#1d4ed8] rounded-lg bg-[#1d4ed8]/30",
        },
        Cancelled: {
            text: "text-[#6b7280], font-bold, text-[0.9rem] border border-[#6b7280] rounded-lg bg-[#6b7280]/30",
        }

    }

    const filteredBookings = selectedStatus === "All" ? sampleDatas : sampleDatas.filter((item) => item.status === selectedStatus); 

    const handleStatusChange = async (id, nextStatus) => {
        const {error} = await supabase
        .from("bookings")
        .update({ status: nextStatus })
        .eq (" id " , id); 

        if(!error) {
            setBookings((prev) => 
            prev.map((b) => (b.id === id ? {...b, status: nextStatus} : b))
        );
        }
    }; 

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

        {/* <div>
           {filteredBookings.map((data) => {

           
           const currentStyle = statusStyle[data.status] || ""; 
           
           return (
            <div className="px-5 py-4 gap-2 border border-[#efefef] mt-3 rounded-lg shadow-sm mx-5">
                   <div className="flex gap-2">
                        <p className="font-bold text-[0.8rem] font-mono text-gray-700">{data.id}</p>
                        <h6 className={currentStyle.text}>{data.status}</h6>
                        <h5 className="font-bold text-[0.8rem] text-[#8b1328]">{data.hours}•{data.total}</h5>
                   </div>

                   <div className="flex  gap-3">
                       <h1 className="font-bold text-black text-[1.1rem] font-sans">{data.cleaner}</h1>
                       <h2 className="text-[1.1rem] text-gray-500 font-normal">•{data.date}{data.time}</h2>

                    </div>

                     <div className="flex gap-3">
                        <p className="font-medium text-gray-500 text-[0.79rem]">{data.customer}</p>
                        <p className="text-[0.85rem] text-gray-500 font-normal">{data.phone}---{data.address},{data.township}</p>

                     </div>

                     <p className="italic mt-3 font-gray-500 text-[0.8rem] font-bold">
                        Note: {data.note}
                     </p>
            </div>
           ); 
        })}
        </div>  */}

        {filteredBookings.map((b, index) => (
  <div key={b.id} className="rounded-lg border p-4 space-y-1.5 bg-white">
    {/* Top line */}
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span>{index + 1}</span>
      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-medium">
        {b.status}
      </span>
      <span className="font-semibold text-main">
        {b.service_label}•{b.price_mmk}
      </span>
    </div>

    <div className="text-base font-bold">
      {b.cleaner_name || "Unassigned"} • {b.booking_date || "-"} {b.time_slot || ""}
    </div>

    <div className="text-sm text-gray-700">
      {b.customer_name} {b.phone}---{b.address}, {b.township}
    </div>

    {b.note && (
      <p className="text-sm italic text-gray-600">Note: {b.note}</p>
    )}

    <select
    value={b.status}
    onChange={(e) => handleStatusChange(b.id, e.target.value)}
    className="border rounded px-2 py-1 text-sm"
    >
        <option value="Pending"> Pending</option>
        <option value="Confirmed">Confirmed</option>
        <option value="Completed">Completed</option>
        <option value="Cancelled">Cancelled</option>
    </select>
  </div>

  
))}

        </div>
    )
}

export default Bookingss