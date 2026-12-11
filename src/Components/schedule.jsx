import Calendar from "../assets/icons/calendar.png";

const packages = [
  { id: "3h", label: "3 Hours Service", price: 20000 },
  { id: "4h", label: "4 Hours Service", price: 25000 },
];

function Schedule({
  selectedDate,
  onSelectDate,
  selectedPackage,
  onSelectPackage,
}) {
  return (
    <div className="mt-5">
      <h3 className="font-mono font-bold space-x-2 text-[#8b1328]">
        03 / LIVE SCHEDULE & BOOKING
      </h3>
      <h1 className="text-[2rem] text-[#680606] sm:text-[3rem] font-black">
        Choose Date, Package & Cleaner
      </h1>
      <p className="text-gray font-sans text-[0.8rem] sm:text-[0.9rem] text-gray-500 font-medium">
        Pick your preferred date and service duration first to view live
        available slots for each cleaner.
      </p>

      {/* parent two cards */}
      <div className="w-full mt-5 border border-[#efefef] rounded-xl gap-4 p-4 flex flex-col md:flex-row">
        {/* First: Date */}
        <div className="w-full">
          <h5 className="font-bold tracking-wide text-[0.8rem] text-gray-700">
            PREFERRED DATE
          </h5>
          <div className="gap-3 border border-[#efefef] rounded-xl w-full mt-3 flex items-center p-3">
            <img src={Calendar} alt="calendar icon" className="w-4" />
            <input
              type="date"
              value={selectedDate || ""}
              onChange={(e) => onSelectDate?.(e.target.value)}
              className="w-full outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Second: Service Package */}
        <div className="w-full">
          <h5 className="font-bold tracking-wide text-[0.8rem] text-gray-700">
            SERVICE PACKAGE (SYNCS WITH SLOTS)
          </h5>
          <div className="w-full gap-4 grid grid-cols-2 mt-3">
            {packages.map((pkg) => {
              const isSelected = selectedPackage?.id === pkg.id;

              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => onSelectPackage?.(pkg)}
                  className={`text-start w-full p-3 border rounded-xl transition ${
                    isSelected
                      ? "bg-[#7a1328] text-white border-[#7a1328]"
                      : "border-[#efefef] bg-[#f9fafb] text-gray-900 hover:border-[#7a1328]"
                  }`}
                >
                  <h6 className="text-[0.9rem] font-bold font-sans">
                    {pkg.label}
                  </h6>
                  <p
                    className={`text-[0.9rem] font-thin ${
                      isSelected ? "text-white/90" : "text-gray-700"
                    }`}
                  >
                    {pkg.price.toLocaleString()} MMK
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Schedule;