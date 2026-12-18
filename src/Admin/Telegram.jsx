import TestPing from "../assets/icons/testPing.png";


function TelegramSection(){
    return(
        <div className="m-5">

            <div className="flex flex-col gap-5 p-5 bg-white border border-[#cbc3c3] rounded-lg">   {/* left panel start */}
                
                <div className="flex flex-col gap-5">
                    <h1 className="font-bold text-[1rem] font-sans">Telegram Bot Configuration</h1>
                    <p className="text-[0.8rem] text-gray-600">Connect your Telegram Bot Token (from @BotFather) and Admin Chat/Group ID to receive instant order alerts whenever a customer books.</p>
                </div>

                <div> {/* input field */}
                    <div className="flex flex-col gap-3">
                        <label className="font-bold text-[0.8rem] text-gray-900 font-sans">Bok Token</label>
                        <input className="px-4 py-3 border border-gray-400 rounded-lg w-full placeholder:text-[0.9rem] placeholder:text-gray-400" type="text" placeholder="123456789:ABCDEFGhijklMNOP..."/>
                    </div>

                    <div className="flex flex-col gap-3 mt-5">
                        <label className="font-bold text-[0.8rem] text-gray-900 font-sans">Admin Chat/ Group ID</label>
                        <input className="px-4 py-3 border border-gray-600 rounded-lg w-full placeholder:text-[0.9rem] placeholder:text-gray-400" type="text" placeholder= "-1001234567890"  />
                    </div>

                </div>  {/* input field */}

                <div className="flex gap-3 items-center">  {/* button section start */}

                  <button className="font-bold text-white  rounded-lg px-3 py-2 bg-[#69091c] text-[0.8rem] ">
                    Save Settings
                  </button>

                  <button className="justify-center items-center gap-1 flex font-bold text-white text-[0.8rem] px-3 py-2 rounded-lg  bg-[#69091c]">
                    <img className="size-4 " src={TestPing}/>
                    <p>Send Test Ping</p>
                  </button>

                </div>   {/* button section end */}
            </div> {/* left panel end */}

        </div>
    )
}
export default TelegramSection