import { useState } from "react";
import Payment from "../assets/payment.png";
import Send from "../assets/send.png";
import { useTranslation } from 'react-i18next'; 
import { supabase } from "../supabaseClient";

function Booking({
  cleaner,
  date,
  timeSlot,
  packageName,
  totalPrice,
}) {

  const { t } = useTranslation();

  const [isSignedIn, setIsSignedIn] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [township, setTownship] = useState("");
  const [detailedAddress, setDetailedAddress] = useState("");
  const [saveToAccount, setSaveToAccount] = useState(false);
  const [notes, setNotes] = useState("");
  const [proofImage, setProofImage] = useState(null);
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleToggleAuth() {
    setIsSignedIn(!isSignedIn);
  }

  const hasCleanerAndSlot = cleaner && timeSlot;

  const handleBookingSubmit = async (e) => {
    e.preventDefault(); 
    setSubmitError(""); 
    if (!fullName.trim() || !phone.trim() || !township || !detailedAddress.trim()) {
      setSubmitError(t("Booking.requiredDetailsError"));
      return;
    }
    setSubmitting(true); 

    const {
      data: {user}, 
    } = await supabase.auth.getUser(); 

    const { error } = await supabase.from("bookings").insert([
      {
        user_id: user?.id ?? null, 
        customer_name: fullName.trim(), 
        phone: phone.trim(), 
        township, 
        address: detailedAddress.trim(), 
        cleaner_name: cleaner ? t(cleaner) : null, 
        service_label: packageName || "3 Hours", 
        price_mmk: totalPrice ?? 20000, 
        booking_date: date || null, 
        time_slot: timeSlot || null, 
        note: notes.trim(), 
        status: "Pending",
      }
    ])

    if(error){
      setSubmitError(error.message); 
      setSubmitting(false); 
      return; 
    }
    if (saveToAccount && user){
      await supabase
      .from("profiles")
      .update({
        full_name: fullName.trim(), 
        phone: phone.trim(), 
        township, 
        address: detailedAddress.trim(), 
      })
      .eq("id", user.id); 
    }
    setSubmitting(false); 
    setFullName("");
    setPhone("");
    setTownship("");
    setDetailedAddress("");
    setSaveToAccount(false);
    setNotes(""); 
    setProofImage(null);
  }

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
            ? `${t(cleaner)} (${t("Booking.pleaseSelectSlot")})`
            : t("Booking.availableSlotHint")}
        </p>
      </div>

      <form id="booking-form" onSubmit={handleBookingSubmit}>
        {/* input section */}
        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            {t("Booking.fullName")}
          </label>
          <input
            className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none"
            placeholder={t("Booking.fNP")}
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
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
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            {t("Booking.yangonTownship")}
          </label>
          <select
            value={township}
            onChange={(e) => setTownship(e.target.value)}
            required
            className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none"
          >
            <option value="">{t("Booking.selectTownship")}</option>
            <option value="Lanmadaw">{t("Booking.LMT")}</option>
            <option value="Latha">{t("Booking.L")}</option>
            <option value="Panbedan">{t("Booking.PBD")}</option>
            <option value="Kyauktada">{t("Booking.KT")}</option>
            <option value="Botahtaung">{t("Booking.BTH")}</option>
            <option value="PazunDaung">{t("Booking.PZD")}</option>
            <option value="Bahan">{t("Booking.B")}</option>
            <option value="Kamayut">{t("Booking.K")}</option>
            <option value="Sanchaung">{t("Booking.SC")}</option>
            <option value="Ahlone">{t("Booking.A")}</option>
            <option value="Kyimyindaing">{t("Booking.KMD")}</option>
            <option value="Hlaing">{t("Booking.H")}</option>
            <option value="Yankin">{t("Booking.Y")}</option>
            <option value="Tamwe">{t("Booking.T")}</option>
            <option value="Thingangyun">{t("Booking.TGY")}</option>
            <option value="Mayangone">{t("Booking.M")}</option>
            <option value="Mingalar Taung Nyunt">{t("Booking.D")}</option>
            <option value="Mayangone">{t("Booking.MTN")}</option>
            <option value="South Okkalapa">{t("Booking.SO")}</option>
            <option value="North Okkalapa">{t("Booking.NO")}</option>
            <option value="Insein">{t("Booking.I")}</option>
            <option value="Thaketa">{t("Booking.TKT")}</option>
            <option value="East Dagon">{t("Booking.ED")}</option>
            <option value="North Dagon">{t("Booking.ND")}</option>
            <option value="South Dagon">{t("Booking.SD")}</option>
            <option value="Hlaingtharyar">{t("Booking.HTY")}</option>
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
            value={detailedAddress}
            onChange={(e) => setDetailedAddress(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            {t("Booking.image")}
          </label>
          <input
            className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 text-[0.8rem] font-sans file:mr-3 file:rounded-md file:border-0 file:bg-[#8b0015] file:px-3 file:py-1 file:text-white"
            type="file"
            accept="image/*"
            onChange={(e) => setProofImage(e.target.files?.[0] || null)}
          />
          {proofImage && (
            <p className="text-[0.75rem] text-gray-600">
              {proofImage.name}
            </p>
          )}
        </div>

        <div className="flex gap-2 my-5">
          <input
            type="checkbox"
            checked={saveToAccount}
            onChange={(e) => setSaveToAccount(e.target.checked)}
          />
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
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
        {submitError && (
          <p className="mt-3 text-[0.8rem] font-bold text-red-700">
            {submitError}
          </p>
        )}
      </form>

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
        type="submit"
        form="booking-form"
        disabled={submitting}
        className="mt-3 flex gap-3 justify-center items-center w-full py-3 bg-button rounded-lg cursor-pointer hover:bg-hover active:bg-active"
      >
        <img className="size-5" src={Send} alt="send icon" />
        <p className="text-[0.9rem] font-bold text-white font-sans ">
          {submitting ? t("Booking.sending") : t("Booking.confirm")}
        </p>
      </button>
    </div>
  );
}

export default Booking;