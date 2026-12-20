import { useState } from "react";
import { defaultCleanersData } from "../Data/cleanerData.jsx";
import Plus from "../assets/icons/plus.png";
import Cancel from "../assets/icons/cancel.png";
import Edit from "../assets/icons/edit.png";
import Delete from "../assets/icons/delete.png";

function CleanerControl() {
  const [addCleaner, setAddCleaner] = useState(false);
  const [pausedSlots, setPausedSlots] = useState({});
  const [ edit, setEdit ] = useState(null); 

  const [ photo , setPhoto ] = useState(null); 
  const [ preview, setPreview ] = useState(""); 

  function onPick(e){
    const file = e.target.files[0]; 
    if(!file) return; 
    if(preview) URL.revokeObjectURL(preview); 
    setPhoto(file); 
    setPreview(URL.createObjectURL(file)); 
  }

  const toggleSlotActive = (slotKey) => {
    setPausedSlots((prev) => ({
      ...prev,
      [slotKey]: !prev[slotKey],
    }));
  };

  return (
    <div className="mt-10 px-5">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setAddCleaner(!addCleaner)}
          className="bg-red-800 flex gap-1 justify-end items-center w-fit px-3 py-2 rounded-xl mr-0 cursor-pointer hover:bg-red-900 transition"
        >
          <img alt="plus icon" className="size-3" src={Plus} />
          <p className="font-medium text-white font-sans text-[0.8rem]">
            Add New Cleaner
          </p>
        </button>

        {addCleaner && (
          <div className="fixed inset-0 z-50 bg-black/50 flex flex-col justify-center items-center mx-0 w-full">
            <div className="p-5 bg-white rounded-xl w-[90%] md:w-[70%] h-125 overflow-scroll">
              <div className="flex justify-between items-center">
                <h1 className="font-bold text-black text-[1.1rem]">
                  Add New Cleaner
                </h1>
                <img
                  className="size-4 cursor-pointer"
                  src={Cancel}
                  alt="Close modal"
                  onClick={() => setAddCleaner(false)}
                />
              </div>
              <hr className="my-5 border-[#efefef]" />

              <div className="gap-5">
                <div className="mt-5 flex flex-col">
                  <label className="font-bold text-gray-700 text-[0.8rem]">
                    Cleaner Full Name *
                  </label>
                  <input
                    className="border border-[#efefef] p-3 rounded-xl w-full mt-2"
                    type="text"
                    placeholder="e.g., Ma Thandar"
                  />
                </div>

                <div className="mt-5 flex flex-col">
                  <label className="font-bold text-gray-700 text-[0.8rem]">
                    Photo
                  </label>
                  <input
                    className="border border-[#efefef] p-3 rounded-xl w-full mt-2"
                    type="file"
                    accept="image/*" onChange={onPick}
                  />
                            {  preview && <img src={preview} alt="employee photo " width={120} className="block m-10"/>}
                            {photo && <p>{photo.name} - {Math.round(photo.size/2048)}KB</p>}                </div>

                <div className="mt-5 flex flex-col">
                  <label className="font-bold text-gray-700 text-[0.8rem]">
                    Specialty
                  </label>
                  <input
                    className="border border-[#efefef] p-3 rounded-xl w-full mt-2"
                    type="text"
                    placeholder="e.g., Condo & Kitchen"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 m-5">
                <button
                  type="button"
                  onClick={() => setAddCleaner(false)}
                  className="font-bold text-gray-800 text-[0.8rem] p-2 rounded-lg border border-[#d7d7d7] cursor-pointer
                 "
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="bg-red-900 text-white rounded-lg font-bold p-2 text-[0.8rem]"
                >
                  Add Cleaner
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
        {defaultCleanersData.map((data) => {
          return (
            <div
              key={data.id}
              className="px-4 py-4 border border-[#efefef] bg-white rounded-xl"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <img
                    src={data.image}
                    alt={data.name}
                    className="m-4 size-14 rounded-full object-cover"
                  />
                  <p className="font-medium text-[1.1rem] font-sans">
                    {data.name}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button type="button">
                    <img
                      className="size-7 px-1 py-1 rounded-lg"
                      src={Edit}
                      alt="Edit cleaner"
                      onClick={() => setEdit(edit === data.id ? null : data.id)}
                    />
                    {edit === data.id && (
                    <div className="fixed inset-0 z-50 bg-black/50 w-full rounded-lg p-7 flex flex-col ">
                       
                       <div className="bg-white flex flex-col mx-auto p-8 rounded-lg h- overflow-scroll">
                         <div className="flex justify-between items-center">
                          <h1 className="font-medium text-black text-[1rem]">Edit Cleaner Details</h1>
                        <img alt="cancel icon" className="size-4 cursor-pointer" src={Cancel} onClick={() => setEdit(!edit)}/>
                         </div>
                        <hr className="my-5 text-[#efefef]"/>

                        <div className="flex flex-col"> {/*input section start */}


                         <div className="flex flex-col  gap-2 mt-3"> 
                            <label className="text-gray-600 text-[0.9rem] font-medium  font-sans left-0">Cleaner Full Name</label>
                            <input className="px-3 py-2 border border-[#c9c8c8] rounded-lg" type="text" placeholder={data.name}/>
                         </div>

                         <div className="flex flex-col gap-2 mt-3">
                            <label className="text-gray-600 text-[0.9rem] font-medium  font-sans left-0">Photo</label>
                            <input className="px-3 py-2 border border-[#c9c8c8] rounded-lg" type="file" accept="image/*" onChange={onPick}/>
                            {preview && <img src={preview} alt="employee photo " width={120} className="block m-10"/>}
                            {photo && <p>{photo.name} - {Math.round(photo.size/2048)}KB</p>}
                         </div>

                         <div className="flex flex-col gap-2 mt-3">
                            <label className="text-gray-600 text-[0.9rem] font-medium  font-sans left-0">
                                Specialty
                            </label>
                            <input className="px-3 py-2 border border-[#c9c8c8] rounded-lg" type="text" placeholder="something she expert"/>
                         </div>

                        </div>  {/* input section end */}

                         <div className="flex justify-end my-5 gap-3 items-center"> {/*button start */}
                         <button className="font-medium text-[0.8rem] text-gray-700 px-3 py-1 border border-[#000000]/30 rounded-lg" onClick={() => setEdit(!edit)}>
                          Cancel
                        </button>

                        <button className="px-3 py-1 bg-[#5e0e1e] text-[0.8rem] font-bold text-white rounded-lg">
                          Save Changes
                        </button>
                       </div>  {/* button end */}
                        </div> 

                       
                      
                    </div>
                )}
                   
                   
                  </button>
                  <p className="px-2 py-1 text-[0.9rem] font-medium text-green-600 bg-green-200 rounded-full">
                    Available
                  </p>
                </div>
              </div>

              <h5 className="text-[0.9rem] text-gray-500 font-medium">
                TIME SLOTS
              </h5>

              <div>
                {data.slots.map((slot, index) => {
                  const slotKey = `${data.id}-${index}`;
                  const isPaused = !!pausedSlots[slotKey];

                  return (
                    <div
                      className="gap-2 mt-3 px-3 py-2 border border-[#efefef] bg-gray-100 rounded-lg flex justify-between"
                      key={slotKey}
                    >
                      <span className={`${isPaused ? "line-through text-gray-400" : ""}`}>{slot}</span>

                      <div className="mr-3 flex items-center">
                        <span
                          onClick={() => toggleSlotActive(slotKey)}
                          className={`font-medium text-[0.8rem] px-2 mr-3 py-1 w-fit rounded-xl cursor-pointer ${
                            !isPaused
                              ? "text-green-600 bg-green-200"
                              : "bg-red-200 text-red-600"
                          }`}
                        >
                          {!isPaused ? "Active" : "Pause"}
                        </span>

                        <button type="button">
                          <img
                            className="size-4"
                            src={Delete}
                            alt="Delete slot"
                          />
                        </button>
                      </div>
                    </div>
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

export default CleanerControl;