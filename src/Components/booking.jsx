import { useState } from "react";
import Payment from "../assets/payment.png";
import Send from "../assets/send.png";
import { useTranslation } from 'react-i18next'; 

function Booking({
  cleaner,
  date,
  timeSlot,
  packageName,
  totalPrice,
}) {

  const { t } = useTranslation();

  const [isSignedIn, setIsSignedIn] = useState(false);

  function handleToggleAuth() {
    setIsSignedIn(!isSignedIn);
  }

  const hasCleanerAndSlot = cleaner && timeSlot;

  return (
    <div className="rounded-lg bg-white border-2 py-7 px-5 border-[#8b0015] mt-5 md:max-w-[50%] max-w-[90%] sm:max-w-[70%] mx-auto">
      <div className="flex justify-between">
        <h1 className="font-sans font-bold text-[#8b0015] text-[1.1rem]">
          {t("Booking.Head")}
        </h1>
        <p className="bg-[#fdf2f4] font-bold px-2 py-1 border-[0.1rem] border-[#8b0015] text-[0.6rem] text-[#8b0015] rounded-sm">
          {t("Booking.ygnOnly")}
        </p>
      </div>
      <hr className="my-4 text-[#efefef]" />

      <div className="p-4 bg-[#fdf2f4] border-dashed rounded-xl border border-[#971a2d] text-[0.8rem]">
        {isSignedIn ? (
          <p>{t("Booking.autoFill")}</p>
        ) : (
          <p className="flex flex-col items-start">
            {t("Booking.haveAccount?")}
            <button
              type="button"
              onClick={handleToggleAuth}
              className="mt-4 py-2 px-4 font-extrabold text-white text-[0.7rem] rounded-lg bg-[#8b0015]"
            >
              {t("Booking.L/R")}
            </button>
          </p>
        )}
      </div>

      {/* Selected Cleaner & Time */}
      <div className="p-3 rounded-xl border-[0.08rem] my-5 bg-[#fdf2f4] border-[#8b0015]">
        <h5 className="font-bold space-x-1 text-[0.7rem] text-[#8b0015]">
          {t("Booking.selectedCandT")}
        </h5>
        <p className="font-extrabold text-black text-[1.2rem] font-sans">
          {hasCleanerAndSlot
            ? `${t(cleaner)} — ${t(timeSlot)}`
            : cleaner
            ? `${t(cleaner)} (Please select a time slot)`
            : "Please select an available time slot on the left."}
        </p>
      </div>

      <div>
        {/* input section */}
        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            {t("Booking.fullName")}
          </label>
          <input
            className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none"
            placeholder={t("Booking.fNP")}
            type="text"
          />
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            {t("Booking.PandVB")}
          </label>
          <input
            className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none"
            type="tel"
            placeholder={t("Booking.PandVBP")}
          />
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            {t("Booking.yangonTownship")}
          </label>
          <select className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none">
            <option>{t("Booking.LMT")}</option>
            <option>{t("Booking.L")}</option>
            <option>{t("Booking.PBD")}</option>
            <option>{t("Booking.KT")}</option>
            <option>{t("Booking.BTH")}</option>
            <option>{t("Booking.PZD")}</option>
            <option>{t("Booking.B")}</option>
            <option>{t("Booking.K")}</option>
            <option>{t("Booking.SC")}</option>
            <option>{t("Booking.A")}</option>
            <option>{t("Booking.KMD")}</option>
            <option>{t("Booking.H")}</option>
            <option>{t("Booking.Y")}</option>
            <option>{t("Booking.T")}</option>
            <option>{t("Booking.TGY")}</option>
            <option>{t("Booking.M")}</option>
            <option>{t("Booking.D")}</option>
            <option>{t("Booking.MTN")}</option>
            <option>{t("Booking.SO")}</option>
            <option>{t("Booking.NO")}</option>
            <option>{t("Booking.I")}</option>
            <option>{t("Booking.TKT")}</option>
            <option>{t("Booking.ED")}</option>
            <option>{t("Booking.ND")}</option>
            <option>{t("Booking.SD")}</option>
            <option>{t("Booking.HTY")}</option>
          </select>
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            {t("Booking.Address")}
          </label>
          <input
            className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none"
            type="text"
            placeholder={t("Booking.AddressP")}
          />
        </div>

        <div className="flex gap-2 my-5">
          <input type="checkbox" />
          <p className="text-[0.7rem]">
            {t("Booking.CheckBox")}
          </p>
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            {t("Booking.noteOptional")}
          </label>
          <input
            className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none"
            type="text"
            placeholder={t("Booking.noteOptionalP")}
          />
        </div>
      </div>

      {/* order summary */}
      <div className="bg-[#faf8f8] border-gray-700 rounded-lg p-4 flex flex-col gap-2 mt-5">
        <h3 className="font-sans text-[0.8rem] text-[#6b7280] font-extrabold">
          {t("Booking.summary")}
        </h3>

        <div className="flex justify-between">
          <h6 className="font-sans text-[0.8rem] text-[#6b7280]">{t("Booking.cleaner")}</h6>
          <p className="font-bold text-[0.8rem]">
            {cleaner ? t(cleaner) : t("Booking.notSelected")}
          </p>
        </div>

        <div className="flex justify-between">
          <h5 className="font-sans text-[0.8rem] text-[#6b7280]">{t("Booking.date")}</h5>
          <p className="font-bold text-[0.8rem]">{date || t("Booking.notSelected")}</p>
        </div>

        <div className="flex justify-between">
          <h5 className="font-sans text-[0.8rem] text-[#6b7280]">{t("Booking.slot")}</h5>
          <p className="font-bold text-[0.8rem]">
            {timeSlot ? t(timeSlot) : t("Booking.notSelected")}
          </p>
        </div>

        <div className="flex justify-between">
          <h5 className="font-sans text-[0.8rem] text-[#6b7280]">{t("Booking.package")}</h5>
          <p className="font-bold text-[0.8rem]">
            {packageName || t("Booking.notSelected")}
          </p>
        </div>

        <hr className="text-gray-500" />

        <div className="flex justify-between">
          <h4 className="font-bold text-gray-800 text-[1rem]">{t("Booking.totalPay")}</h4>
          <h1 className="font-extrabold text-[#9f1328] text-[1.2rem]">
            {totalPrice
              ? `${Number(totalPrice).toLocaleString()} MMK`
              : t("Booking.notCalculated")}
          </h1>
        </div>
      </div>

      <div className="mt-5 p-3 gap-2 flex border border-gray-200 rounded-lg bg-[#f9fafb] items-center">
        <img src={Payment} className="size-4" alt="payment icon" />
        <p className="text-[0.8rem]">
          <span className="font-bold">{t("Booking.paymentTextB")} </span> {t("Booking.paymentText")}
        </p>
      </div>

      <button
        type="button"
        className="mt-3 flex gap-3 justify-center items-center w-full py-3 bg-button rounded-lg cursor-pointer hover:bg-hover active:bg-active"
      >
        <img className="size-5" src={Send} alt="send icon" />
        <p className="text-[0.9rem] font-bold text-white font-sans ">
          {t("Booking.confirm")}
        </p>
      </button>
    </div>
  );
}

export default Booking;