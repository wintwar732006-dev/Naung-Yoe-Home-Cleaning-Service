import True from '../assets/icons/true.png'; 
import { useTranslation } from 'react-i18next'; 



function Hours(){

    const { t } = useTranslation(); 

    return(
        <div className="mt-10">

            <h3 className="font-mono font-bold space-x-2 text-[#8b1328]">
               {t("Hours.Head")}
            </h3>
            <h1 className="text-[2rem] text-[#680606] sm:text-[3rem] font-black ">
                {t("Hours.Banner")}
            </h1>
            <p className="text-gray font-sans text-[0.8rem] sm:text-[0.9rem] gap-5 text-gray-500 font-medium">{t("Hours.selectText")}</p>

            <div className="grid gird-cols-1   md:max-w-[70%] md:grid-cols-2 mt-5 gap-5">

                <div className="border-2 border-gray-300 hover:border-gray-400 rounded-lg p-4 flex flex-col font-sans">
                 <h3 className="text-[#6b7280] tracking-wider text-[0.8rem] font-bold ">{t("Hours.3head")}</h3>
                 <h2 className="font-bold tracking-wide text-[1.4rem]">{t("Hours.3h2")}</h2>
                 <h1 className="font-extrabold text-[#7a1328] text-[2rem] mb-4">{t("Hours.3MMK")}</h1>

          {/* add icon */}       <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon" />{t("Hours.3p1")}</p>
                                 <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon"/>{t("Hours.3p2")}</p>
                                 <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon"/>{t("Hours.3p3")}</p>

                                 <button className="border border-[#000000]/30 hover:bg-[#efefef]/40 transition-all text-[0.9rem] font-medium mt-10 rounded-lg my-5 py-3">{t("Hours.3Button")}</button>
                </div>

                <div  className="relative border-2 border-gray-300 hover:border-gray-400 rounded-lg p-4 flex flex-col font-sans">
                    <h4 className="absolute -top-3 right-5 text-[0.7rem] font-bold text-white bg-[#7a1328] px-2 rounded-full py-1">{t("Hours.mostPopular")}</h4>
                    <h3 className="text-[#7a1328] tracking-wider text-[0.8rem] font-bold ">{t("Hours.4head")}</h3>
                    <h2 className="font-bold tracking-wide text-[1.4rem]">{t("Hours.4h2")}</h2>
                    <h1 className="font-extrabold text-[#7a1328] text-[2rem] mb-4">{t("Hours.4MMK")}</h1>

                    {/* add icon */} <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon"/>{t("Hours.4p1")}</p>
                                     <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon"/>{t("Hours.4p2")}</p>
                                     <p className="font-sans text-[0.9rem] text-gray-800 flex"><img className="size-4 mr-3" src={True} alt="true icon"/>{t("Hours.4p3")}</p>

                                     <button className="border border-[#000000]/30 hover:bg-[#5e0e1e] transition-all text-[0.9rem] text-white font-medium mt-10 rounded-lg my-5 py-3 bg-[#7a1328]">{t("Hours.4Button")}</button>
                </div>


            </div>



        </div>
    )
}

export default Hours