import { useTranslation } from 'react-i18next';

function Footer(){
    const { t } = useTranslation();
    return(
        <footer className="mt-25 bg-white border-t border-[#efefef] shadow-sm px-4 py-6">

       <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">

               <p className="text-[0.8rem] text-gray-800">
                {t("Footer.summary")}
               </p>

               <p className="font-bold text-[0.8rem] px-4">{t("Footer.phone")}</p>

        </div>

        <p className="text-[0.8rem] text-gray-800">
            {t("Footer.copyright", { year: new Date().getFullYear() })}
        </p>
       </footer>
    )
}

export default Footer