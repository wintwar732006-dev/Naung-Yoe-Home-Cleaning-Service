import Home from '../assets/icons/home.png'; 
import clean from '../assets/icons/clean.png'; 
import kitchen from '../assets/icons/kitchen.png';
import bath from '../assets/icons/bath.png'; 
import bed from '../assets/icons/bed.png'; 
import laundry from '../assets/icons/laundry.png'; 






function Services(){
    return(
        <div className="mt-5 ">

            <p className="font-mono font-bold space-x-2 text-[#8b1328]">01 / WHAT WE CLEAN</p>
            <h1 className="text-[2rem] text-[#680606] sm:text-[3rem] font-black ">Indoor Home Cleaning by Female Cleaners</h1>
            <p className="text-gray font-sans text-[0.8rem] sm:text-[0.9rem] text-gray-500 font-medium">Practical, thorough housekeeping tasks designed for apartments,
                condos and family exclusively in Yangon.
            </p>

            <div className="mt-5 gap-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={Home} alt="home icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">Sweeping & Mopping</h3>
                <p className="font-sans text-[0.8rem] text-gray-500 justify-center">Thorough sweeping, vacuuming and clean floor mopping across tiles, wood, and living areas.</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={clean} alt="clean icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">Dusting & Wiping Furniture</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">Careful wiping of tables, cabinets, shelves, frames, TV units, and everyday surfaces.</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={kitchen} alt="kitchen icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">Kitchen & Dish Area Cleaning</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">Countertop wiping, stove-top degreasing, sink polishing, and washing everyday dishes.</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={bath} alt="bathtub icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">Bathroom Scrubbing</h3>
                <p className="font-sans text-[0.8rem] text-gray-500" >Sanitizing toikets, basins, faucets, shower floors, and wiping bathroom mirrors.</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={bed} alt="bed icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">Bedroom Tidying & Bed Making</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">Neat bed making, pillow arranging, and clutter-free bedroom surfaces for a calm, clean finish.</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={laundry} alt="washing maching icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">Laundry Folding & Orgainizing</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">Sorting and neatly folding clean laundry plus tidying closets and tabletops.</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">Window & Glass Wiping</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">Streak-free wiping of accessible interior windows, glass partitions, and mirrors.</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">Trash Disposal</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">Emptying household waste bins, replacing liners, and clearing everyday clutter.</p>
               </div>

            </div>

        </div>
    )
}

export default Services