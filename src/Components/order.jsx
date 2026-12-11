import { useState } from "react";
import Cleaner from "./cleaner.jsx";
import Schedule from "./schedule.jsx";
import Booking from "./booking.jsx";

function Order() {
  const [selectedCleaner, setSelectedCleaner] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(null);

  const handleSelectSlot = (cleanerName, slot) => {
    setSelectedCleaner(cleanerName);
    setSelectedTimeSlot(slot);
  };

  return (
    <div id="order-page" className="px-4 py-6 space-y-6">
      <div id="schedule-section">
        <Schedule
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          selectedPackage={selectedPackage}
          onSelectPackage={setSelectedPackage}
        />
      </div>

      <div id="cleaner-section">
        <Cleaner
          selectedCleaner={selectedCleaner}
          selectedTimeSlot={selectedTimeSlot}
          onSelectSlot={handleSelectSlot}
        />
      </div>

      <div id="booking-section">
        <Booking
          cleaner={selectedCleaner}
          date={selectedDate}
          timeSlot={selectedTimeSlot}
          packageName={selectedPackage?.label}
          totalPrice={selectedPackage?.price}
        />
      </div>
    </div>
  );
}

export default Order;