import booking from '../assets/icons/booking.png'; 
import notice from '../assets/icons/notice.png'; 
import rightArrow from '../assets/icons/rightarrow.png'; 
import phone from '../assets/icons/phone.png'; 
import handphone from '../assets/icons/handphone.png'; 
import copy from '../assets/icons/copy.png'; 
import Booking from './booking.jsx'; 
function Home(){
    return(
        <div className="mt-10 gap-5  grid grid-cols-1 md:grid-cols-2">
             <div>
               <p className="text-main text-[0.6rem] font-bold bg-[#fdf2f3] px-2  border border-main rounded-full w-fit">YANGON TRUSTED FEMALE CLEANERS</p>
              <h1 className=" text-[2rem] text-[#680606] sm:text-[3rem] font-black ">Spotless Homes in Yangon, Effortlessly Booked</h1>
              <p className="text-gray font-sans text-[0.8rem] sm:text-[0.9rem] text-gray-500 font-medium">Detail-oriented, safe everyday home cleaning by experienced female cleaners.
                Create a free account with your phone number and saved address so 
                booking takes one click. Never rewreite your address again.
              </p>

              <div className="flex gap-3 mt-5 font-medium">
                <button  className="px-3 py-3 bg-button hover:bg-hover active:bg-active cursor-pointer border border-[#7a1328] rounded-lg text-white text-[0.7rem]"><a href='#cleaner'>Book a Cleaner Now <span>&gt;</span></a></button>
                <button className="gap-2 border border-gray-400 shadow-sm text-[0.7rem] flex justify-center items-center px-3 py-2 rounded-lg cursor-pointer bg-white hover:bg-gray-50 active:bg-gray-100"><a href='#booking' className='flex gap-2'><img src={booking} alt="booking icon" className="size-4"/> View My Bookings </a></button>
              </div>


               <div className=" mt-5 border border-[#ead4d9] bg-[#fdf5f7] rounded-lg p-5 flex items-start justify-center">
                <img src={notice} className="size-4  mx-3 mt-2"/>
                <p className="text-[0.8rem] text-gray gap-1"><span className=" mr- 2 font-extrabold text-[0.8rem] ">Cleaning Supplies Notice:</span>Basic cleaning tools and detergents 
                  (broom, mop, dish soap, bathroom cleaner) are provided by the homeowner. 
                  Need our cleaner to bring supplies? Just mention in the Special Notes box</p>
               </div>
              
             </div>

             <div className="mt-5 "> {/* Second section of home page */}

               <div className="flex gap-3 w-full">
                <div className="px-3 py-4 border border-gray-400 hover:border hover:border-red-900 transition-color cursor-pointer rounded-xl w-[49%]">
                <p className="font-bold text-[0.8rem] text-gray-600 word-spacing-3">3 HOURS SERVICE</p>
                <h1 className="font-extrabold  text-[#7a1328] font-sans text-[1.4rem]">20, 000 MMK</h1>
                <p className="flex items-center justify-start gap-2 text-gray-600 font-thin text-[0.8rem]">Standard Refresh <img className="size-3" src={rightArrow}/></p>
               </div>

                <div className=" relative px-3 py-4 border-2 border-[#7a1328] hover:border hover:border-red-900  cursor-pointer rounded-xl w-[49%] bg-[#fef8f9]">
                <p className="font-bold text-[0.7rem] px-3 py-1 text-white bg-[#7a1328] rounded-full absolute -top-3 right-3">MOST POPULAR</p>
                <p className="font-bold text-[0.8rem] text-[#7a1328] word-spacing-3">4 HOURS SERVICE</p>
                <h1 className="font-extrabold  text-[#7a1328] font-sans text-[1.4rem]">25, 000 MMK</h1>
                <p className="flex items-center justify-start gap-2 text-gray-600 font-thin text-[0.8rem]">Full Home Care <img className="size-3" src={rightArrow}/></p>
               </div>
             </div>

             <div className="p-5 bg-[#faf8f8] border border-[#efefef] rounded-xl mt-5 "> {/*start of phone card */}

              <div className="flex justify-between">
                <div className="">
                  <p className="font-bold text-[0.8rem] text-gray-600 word-spacing-3">
                    PHONE & VIBER HOTLINE
                  </p>
                  <h1 className="font-black text-[1.8rem]">09755803598</h1>
                </div>
                <img className="size-9 p-2 bg-white rounded-lg border border-0.8 border-gray-300" src={phone}/>
              </div>

              <p className="mt-3 font-normal text-gray-700 text-[0.8rem] max-w-[80%]">Direct booking support & instant viber order alerts for our
                Yangon team.
              </p>

              <div className="mt-7 flex gap-3">
                <button className="flex gap-2 text-white text-[0.8rem] font-medium px-4 py-2 items-center justify-center rounded-lg bg-button hover:bg-hover active:bg-active cursor-pointer transition"><img className="size-4" src={handphone}/>Viber</button>
                <button className=" font-medium px-4 py-2 border border-gray-200 text-gray-800 flex justify-center items-center gap-2 text-[0.8rem] bg-white hover:bg-gray-50 active:bg-gray-100 cursor-pointer transiton rounded-lg"><img className="size-4" src={copy}/>Copy Number</button>
              </div>


             </div> {/* End of phone card */}

             </div> {/* End of second section */}
        </div>

        
    )
}

export default Home