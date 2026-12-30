import Home from '../assets/icons/home.png'; 
import clean from '../assets/icons/clean.png'; 
import kitchen from '../assets/icons/kitchen.png';
import bath from '../assets/icons/bath.png'; 
import bed from '../assets/icons/bed.png'; 
import laundry from '../assets/icons/laundry.png'; 
import { useTranslation } from "react-i18next"; 





function Services(){

    const {t} = useTranslation(); 

    return(
        <div className="mt-5 ">

            <p className="font-mono font-bold space-x-2 text-[#8b1328]">{t("Services.what we clean")}</p>
            <h1 className="text-[2rem] text-[#680606] sm:text-[3rem] font-black ">{t("Services.head")}</h1>
            <p className="text-gray font-sans text-[0.8rem] sm:text-[0.9rem] text-gray-500 font-medium">{t("Services.paragraph")}</p>

            <div className="mt-5 gap-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={Home} alt="home icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">{t("Services.Sweep head")}</h3>
                <p className="font-sans text-[0.8rem] text-gray-500 justify-center">{t("Services.Sweep text")}</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={clean} alt="clean icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">{t("Services.Dust head")}</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">{t("Services.Dust text")}</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={kitchen} alt="kitchen icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">{t("Services.Kitchen head")}</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">{t("Services.Kitchen text")}</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={bath} alt="bathtub icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">{t("Services.Bathroom head")}</h3>
                <p className="font-sans text-[0.8rem] text-gray-500" >{t("Services.Bathroom text")}</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={bed} alt="bed icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">{t("Services.Bedroom head")}</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">{t("Services.Bedroom text")}</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <img className="bg-[#fdf2f4] w-10 p-3 rounded-sm" src={laundry} alt="washing maching icon" />
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">{t("Services.Laundry head")}</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">{t("Services.Laundry text")}</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">{t("Services.Window head")}</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">{t("Services.Window text")}</p>
               </div>

               <div className="shadow-sm rounded-xl p-4 flex flex-col gap-3 bg-white border border-[#efefef] hover:border-gray-400 transition-all">
                <h3 className="font-bold font-sans text-[1rem] text-[#7a1328]">{t("Services.Trash head")}</h3>
                <p className="font-sans text-[0.8rem] text-gray-500">{t("Services.Trash text")}</p>
               </div>

            </div>

        </div>
    )
}

export default Services