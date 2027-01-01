import Calendar from '../assets/icons/calendar.png';
import { useTranslation } from 'react-i18next';

function Schedule(){
    const { t } = useTranslation();
    return(
        <div className="mt-5">
              <h3 className="font-mono font-bold space-x-2 text-[#8b1328]">{t("Schedule.Head")}</h3>
              <h1 className="text-[2rem] text-[#680606] sm:text-[3rem] font-black ">{t("Schedule.Banner")}</h1>
              <p className="text-gray font-sans text-[0.8rem] sm:text-[0.9rem] text-gray-500 font-medium">{t("Schedule.Para")}</p>

  {/* parent two cards */}            <div className="w-full mt-5 border border-[#efefef] rounded-xl gap-4  p-4 flex">
   {/*First */}             <div className=" w-full">
                    <h5 className="font-bold tracking-wide text-[0.8rem] text-gray-700">{t("Schedule.preferredDate")}</h5>
                <div className="gap-3 border border-[#efefef] rounded-xl w-full mt-3 flex items-center p-3">
                    <img src={Calendar} alt="calendar icon" className="w-4"/>
                    <input type="date"/>
                </div>
    {/*First end */}            </div>

     {/*Second */}           <div className="w-full">
                    <h5 className="font-bold tracking-wide text-[0.8rem] text-gray-700">{t("Schedule.2ndCardHead")}</h5>
                <div className=" w-full gap-4 gird grid-cols-2 mt-3 flex ">
                   <div className="w-[49%]">
                    <button className=" w-full p-3  border border-[#efefef] bg-[#f9fafb] rounded-xl text-start">
                     <h6 className="text-[0.9rem] font-bold font-sans">{t("Hours.3h2")}</h6>
                    <p className="text-[0.9rem] font-thin">{t("Hours.3MMK")}</p>
                   </button>
                   </div>
                <div className="w-[49%]">
                                       <button className="text-start w-full p-3  border border-[#efefef] bg-[#f9fafb] rounded-xl">
                    <h6 className="text-[0.9rem] font-bold font-sans">{t("Hours.4h2")}</h6>
                    <p className="text-[0.9rem] font-thin">{t("Hours.4MMK")}</p>
                   </button>
                </div>
                </div>
     {/*end Second card */}         </div>

        {/*end parent card */}      </div>
        </div>
    )
}

export default Schedule