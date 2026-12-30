import { defaultCleanersData } from '../Data/cleanerData.jsx'
import { useTranslation } from 'react-i18next'

function Cleaner({
  cleaners = defaultCleanersData,
  selectedCleaner,
  selectedTimeSlot,
  onSelectSlot,
}) {

  const { t } = useTranslation();
  return (
    <div className="px-3 py-4 bg-white border border-[#efefef] rounded-xl shadow-sm mt-5">
      <h5 className="font-bold text-[1rem] font-sans">
        {t("Cleaner.cleanerHead")}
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
                   {t(`CleanerData.${cleaner.id}.name`)}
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
                {cleaner.slotKeys.map((slotKey) => {
                  const isSelected =
                    selectedCleaner === t(`CleanerData.${cleaner.id}.name`) &&
                    selectedTimeSlot === slotKey;

                  return (
                    <button
                      key={slotKey}
                      type="button"
                      disabled={isFull}
                      onClick={() => onSelectSlot?.(t(`CleanerData.${cleaner.id}.name`), slotKey)}
                      className={`my-2 px-3 py-2 rounded-lg border border-[#efefef] cursor-pointer transition ${
                        isFull
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : isSelected
                          ? "bg-hover text-white border-main"
                          : "bg-white border-gray-300 text-gray-700 hover:border-main hover:text-main font-medium"
                      }`}
                    >
                      {t(slotKey)}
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