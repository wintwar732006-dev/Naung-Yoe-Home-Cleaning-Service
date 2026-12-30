function Footer(){
    return(
                 <div className=" mt-25 bg-white border-t border-[#efefef] shadow-sm px-4 py-6">

       <div className="flex justify-between">

               <p className="text-[0.8rem] text-gray-800">
                Naung Yoe Home Cleaning Services - Yangon Only • 3 Hours 20,000 MMK / 4 Hours 25,000 MMK
               </p>

               <p className="font-bold text-[0.8rem] px-4">Phone & Viber: 09755803598</p>

        </div>

        <p className="text-[0.8rem] text-gray-800">
            ©{new Date().getFullYear()} Naung Yoe Home Cleaning Services. All rights reserved.
        </p>
       </div>
    )
}

export default Footer