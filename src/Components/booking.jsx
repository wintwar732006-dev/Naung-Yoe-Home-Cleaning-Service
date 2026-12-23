import { useState } from "react";
import Payment from "../assets/payment.png";
import Send from "../assets/send.png";

function Booking({
  cleaner,
  date,
  timeSlot,
  packageName,
  totalPrice,
}) {
  const [isSignedIn, setIsSignedIn] = useState(false);

  function handleToggleAuth() {
    setIsSignedIn(!isSignedIn);
  }

  const hasCleanerAndSlot = cleaner && timeSlot;

  return (
    <div className="rounded-lg bg-white border-2 py-7 px-5 border-[#8b0015] mt-5 md:max-w-[50%] max-w-[90%] sm:max-w-[70%] mx-auto">
      <div className="flex justify-between">
        <h1 className="font-sans font-bold text-[#8b0015] text-[1.1rem]">
          Booking Details
        </h1>
        <p className="bg-[#fdf2f4] font-bold px-2 py-1 border-[0.1rem] border-[#8b0015] text-[0.6rem] text-[#8b0015] rounded-sm">
          YANGON ONLY
        </p>
      </div>
      <hr className="my-4 text-[#efefef]" />

      <div className="p-4 bg-[#fdf2f4] border-dashed rounded-xl border border-[#971a2d] text-[0.8rem]">
        {isSignedIn ? (
          <p>Auto-filled from your saved account profile.</p>
        ) : (
          <p className="flex flex-col items-start">
            Have an account? Login so your Yangon address &amp; phone auto-fill
            every time.
            <button
              type="button"
              onClick={handleToggleAuth}
              className="mt-4 py-2 px-4 font-extrabold text-white text-[0.7rem] rounded-lg bg-[#8b0015]"
            >
              Login/ Register
            </button>
          </p>
        )}
      </div>

      {/* Selected Cleaner & Time */}
      <div className="p-3 rounded-xl border-[0.08rem] my-5 bg-[#fdf2f4] border-[#8b0015]">
        <h5 className="font-bold space-x-1 text-[0.7rem] text-[#8b0015]">
          SELECTED CLEANER &amp; TIME
        </h5>
        <p className="font-extrabold text-black text-[1.2rem] font-sans">
          {hasCleanerAndSlot
            ? `${cleaner} — ${timeSlot}`
            : cleaner
            ? `${cleaner} (Please select a time slot)`
            : "Please select an available time slot on the left."}
        </p>
      </div>

      <div>
        {/* input section */}
        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            Full Name*
          </label>
          <input
            className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none"
            placeholder="e.g., Ma Thida/ Ko Zaw"
            type="text"
          />
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            Phone/ Viber Number*
          </label>
          <input
            className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none"
            type="tel"
            placeholder="09xxxxxxxxx"
          />
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            Yangon Township
          </label>
          <select className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none">
            <option>Lan Ma Taw</option>
            <option>Latha</option>
            <option>Pan Be Dan</option>
            <option>Kyauk Tada</option>
            <option>Bo Ta Htaung</option>
            <option>Pa Zun Daung</option>
            <option>Bahan</option>
            <option>Kamayut</option>
            <option>San Chaung</option>
            <option>Ahlone</option>
            <option>Kyi Myin Daing</option>
            <option>Hlaing</option>
            <option>Yankin</option>
            <option>Tamwe</option>
            <option>Thingangyun</option>
            <option>Mayangone</option>
            <option>Dagon</option>
            <option>Mingalar Taung Nyunt</option>
            <option>South Okkalapa</option>
            <option>North Okkalapa</option>
            <option>Insein</option>
            <option>Thaketa</option>
            <option>East Dagon</option>
            <option>North Dagon</option>
            <option>South Dagon</option>
            <option>Hlaing Thar Yar</option>
          </select>
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            Detailed Home Address(Yangon)*
          </label>
          <input
            className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none"
            type="text"
            placeholder="Building/No., Floor, Street Name, Quarter....."
          />
        </div>

        <div className="flex gap-2 my-5">
          <input type="checkbox" />
          <p className="text-[0.7rem]">
            Save any address/profile changes back to my account
          </p>
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <label className="font-extrabold text-[#8b0015] text-[0.8rem] font-sans">
            Special Notes(Optionsl)
          </label>
          <input
            className="border-2 border-[#000000]/50 rounded-lg py-2 px-2 placeholder:text-[0.8rem] font-sans focus:border-red-500/50 focus:outline-none"
            type="text"
            placeholder="E.g., Extra focus on kitchen, ring bell at gate, please bring"
          />
        </div>
      </div>

      {/* order summary */}
      <div className="bg-[#faf8f8] border-gray-700 rounded-lg p-4 flex flex-col gap-2 mt-5">
        <h3 className="font-sans text-[0.8rem] text-[#6b7280] font-extrabold">
          ORDER SUMMARY
        </h3>

        <div className="flex justify-between">
          <h6 className="font-sans text-[0.8rem] text-[#6b7280]">Cleaner</h6>
          <p className="font-bold text-[0.8rem]">{cleaner || "Not selected"}</p>
        </div>

        <div className="flex justify-between">
          <h5 className="font-sans text-[0.8rem] text-[#6b7280]">Date</h5>
          <p className="font-bold text-[0.8rem]">{date || "Not selected"}</p>
        </div>

        <div className="flex justify-between">
          <h5 className="font-sans text-[0.8rem] text-[#6b7280]">Time Slot</h5>
          <p className="font-bold text-[0.8rem]">{timeSlot || "Not selected"}</p>
        </div>

        <div className="flex justify-between">
          <h5 className="font-sans text-[0.8rem] text-[#6b7280]">Package</h5>
          <p className="font-bold text-[0.8rem]">
            {packageName || "Not selected"}
          </p>
        </div>

        <hr className="text-gray-500" />

        <div className="flex justify-between">
          <h4 className="font-bold text-gray-800 text-[1rem]">Total Payable</h4>
          <h1 className="font-extrabold text-[#9f1328] text-[1.2rem]">
            {totalPrice
              ? `${Number(totalPrice).toLocaleString()} MMK`
              : "Not calculated"}
          </h1>
        </div>
      </div>

      <div className="mt-5 p-3 gap-2 flex border border-gray-200 rounded-lg bg-[#f9fafb] items-center">
        <img src={Payment} className="size-4" alt="payment icon" />
        <p className="text-[0.8rem]">
          <span className="font-bold">Accepted Payment Methods: </span>Pay after
          service completion via KBZ Pay or Wave Pay.
        </p>
      </div>

      <button
        type="button"
        className="mt-3 flex gap-3 justify-center items-center w-full py-3 bg-[#6b0d20] rounded-lg cursor-pointer hover:bg-[#861229] active:bg-[#54101e]"
      >
        <img className="size-5" src={Send} alt="send icon" />
        <p className="text-[0.9rem] font-bold text-white font-sans ">
          Confirm &amp; Send Booking
        </p>
      </button>
    </div>
  );
}

export default Booking;