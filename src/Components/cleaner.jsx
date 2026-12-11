import Nwayyuyasan from "../assets/nwayyuyasan.png";
import Myintkyi from "../assets/myintkyi.png";
import Yuyukhaing from "../assets/yuyukhaing.png";
import Zarchioo from "../assets/zarchioo.png";

const defaultCleanersData = [
  {
    id: 1,
    name: "Ma Myint Kyi",
    image: Myintkyi,
    isFull: false,
    slots: [
      "9:00 AM - 12:00 PM",
      "01:00 PM - 04:00 PM",
      "8:30 AM - 12:30 PM",
      "1:30 PM - 5:30 PM",
    ],
  },
  {
    id: 2,
    name: "Ma Nway Yu Ya San",
    image: Nwayyuyasan,
    isFull: true,
    slots: [
      "9:00 AM - 12:00 PM",
      "01:00 PM - 04:00 PM",
      "8:30 AM - 12:30 PM",
      "1:30 PM - 5:30 PM",
    ],
  },
  {
    id: 3,
    name: "Ma Yu Yu Khaing",
    image: Yuyukhaing,
    isFull: false,
    slots: [
      "9:00 AM - 12:00 PM",
      "01:00 PM - 04:00 PM",
      "8:30 AM - 12:30 PM",
      "1:30 PM - 5:30 PM",
    ],
  },
  {
    id: 4,
    name: "Ma Zar Chi Oo",
    image: Zarchioo,
    isFull: true,
    slots: [
      "9:00 AM - 12:00 PM",
      "01:00 PM - 04:00 PM",
      "8:30 AM - 12:30 PM",
      "1:30 PM - 5:30 PM",
    ],
  },
];

function Cleaner({
  cleaners = defaultCleanersData,
  selectedCleaner,
  selectedTimeSlot,
  onSelectSlot,
}) {
  return (
    <div className="px-3 py-4 bg-white border border-[#efefef] rounded-xl shadow-sm mt-5">
      <h5 className="font-bold text-[1rem] font-sans">
        Active Cleaners & Live Slots
      </h5>
      <hr className="text-[#efefef] my-5" />

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 lg:grid-cols-4 gap-3 justify-center items-center">
        {cleaners.map((cleaner) => {
          const isFull = Boolean(cleaner.isFull);

          return (
            <div
              key={cleaner.id}
              className="p-4 flex-col justify-center items-center text-center gap-5 mt-4 border border-[#efefef] bg-white rounded-xl shadow-sm"
            >
              <div>
                <div>
                  <img
                    className="size-50 rounded-full my-3 mx-auto border-2 border-[#7a1328]"
                    src={cleaner.image}
                    alt={cleaner.name}
                  />
                  <h4 className="font-bold text-[1.1rem] font-sans text-[#7a1328]">
                    {cleaner.name}
                  </h4>
                </div>

                {isFull ? (
                  <span className="bg-red-300 px-2 py-1 rounded-full text-[0.8rem] text-red-700 font-bold my-3 inline-block">
                    Full
                  </span>
                ) : (
                  <span className="my-3 bg-green-300 px-2 py-1 rounded-full text-[0.8rem] text-green-700 font-bold inline-block">
                    Available
                  </span>
                )}
              </div>

              <div className="flex flex-col text-start">
                {cleaner.slots.map((slot) => {
                  const isSelected =
                    selectedCleaner === cleaner.name &&
                    selectedTimeSlot === slot;

                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isFull}
                      onClick={() => onSelectSlot?.(cleaner.name, slot)}
                      className={`my-2 px-3 py-2 rounded-lg border border-[#efefef] ${
                        isFull
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : isSelected
                          ? "bg-main text-white border-main"
                          : "bg-white border-gray-300 text-gray-700 hover:border-main hover:text-main font-medium"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Cleaner;