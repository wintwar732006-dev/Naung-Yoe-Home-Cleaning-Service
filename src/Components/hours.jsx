import True from '../assets/icons/true.png'; 

function Hours(){
    return(
        <div className="mt-10">

            <h3 className="font-mono font-bold space-x-2 text-[#8b1328]">
                02 / HOURLY PACKAGES
            </h3>
            <h1 className="text-[2rem] text-[#680606] sm:text-[3rem] font-black ">
                Simple, Fixed Pricing
            </h1>
            <p className="text-gray font-sans text-[0.8rem] sm:text-[0.9rem] gap-5 text-gray-500 font-medium">Select a package below to automatically sync with the live schedule and booking form.</p>

            <div className="grid gird-cols-1   md:max-w-[70%] md:grid-cols-2 mt-5 gap-5">

                <div className="border-2 border-gray-300 hover:border-gray-400 rounded-lg p-4 flex flex-col font-sans">
                 <h3 className="text-[#6b7280] tracking-wider text-[0.8rem] font-bold ">STANDARD REFRESH</h3>
                 <h2 className="font-bold tracking-wide text-[1.4rem]">3 Hours Service</h2>
                 <h1 className="font-extrabold text-[#7a1328] text-[2rem] mb-4">20, 000 MMK</h1>

          {/* add icon */}       <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon" />1 female home cleaner for 3 full hours</p>
                                 <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon"/>Ideal for apartments & routine weekly tidy</p>
                                 <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon"/>Sweeping mopping, dusting, kitchen & bath</p>

                                 <button className="border border-[#000000]/30 hover:bg-[#efefef]/40 transition-all text-[0.9rem] font-medium mt-10 rounded-lg my-5 py-3">Select 3 Hours (20, 000 MMK)</button>
                </div>

                <div  className="relative border-2 border-gray-300 hover:border-gray-400 rounded-lg p-4 flex flex-col font-sans">
                    <h4 className="absolute -top-3 right-5 text-[0.7rem] font-bold text-white bg-[#7a1328] px-2 rounded-full py-1">MOST POPULAR</h4>
                    <h3 className="text-[#7a1328] tracking-wider text-[0.8rem] font-bold ">FULL HOME CARE</h3>
                    <h2 className="font-bold tracking-wide text-[1.4rem]">4 Hours Service</h2>
                    <h1 className="font-extrabold text-[#7a1328] text-[2rem] mb-4">25, 000 MMK</h1>

                    {/* add icon */} <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon"/>1 female home cleaner for 4 full hours</p>
                                     <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon"/>Ideal for full-home deep tidy & condos</p>
                                     <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon"/>Includes extra time for laundry folding & glass</p>

                                     <button className="border border-[#000000]/30 hover:bg-[#5e0e1e] transition-all text-[0.9rem] text-white font-medium mt-10 rounded-lg my-5 py-3 bg-[#7a1328]">Select 4 Hours (25, 000 MMK)</button>
                </div>


            </div>



        </div>
    )
}

export default Hours