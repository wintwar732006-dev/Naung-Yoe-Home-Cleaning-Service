import { useState } from 'react';
import language from '../assets/icons/lang.png';
import logo from '../assets/logo.png';
import Cancel from '../assets/icons/cancel.png'; 
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";



function Navbar() {
  const { t, i18n } = useTranslation();
  const isEng = i18n.language === "en";

  const handleToggleLanguage = () => {
    const nextLang = isEng ? "my" : "en";
    i18n.changeLanguage(nextLang);
    localStorage.setItem("lang", nextLang);
  }

  const [isDropDown, setIsDropDown]         = useState(false);

  const [ isLogin, setIsLogin ]             = useState(false); 
  const [ signIn, setSignIn ]               = useState(true); 
  const [ createAccount, setCreateAccount ] = useState(false); 

  const Townships = [ "Lanmadaw", "Latha", "Panbedan", "Kyauktada", "Botahtaung", "PazunDaung", "Bahan", "Kamayut", "Sanchaung", "Ahlone", "Kyimyindaing", "Hlaing", "Yankin", "Tamwe", "Thingangyun", "Mayangone", "Mingalar Taung Nyunt", "South Okkalapa", "North Okkalapa", "Insein", "Thaketa", "South Dagon", "North Dagon",  ];

  {/* login state */}
  const [ name, setName ]                       = useState(""); 
  const [ number, setNumber ]                   = useState(""); 
  const [ township, setTownship ]               = useState(""); 
  const [ detailedAddress, setDetailedAddress ] = useState(""); 
  const [ email, setEmail ]                     = useState(""); 
  const [ password, setPassword ]               = useState(""); 
  const [ error, setError ]                     = useState({}); 
  const [ done, setDone ]                       = useState(""); 

  function handleSubmit(e){
    e.preventDefault(); 
    const errs = {}; 
    if(name.trim().length < 3) errs.name = "Name should have atleast 3 characters!"; 
    if(number.length < 9) errs.number = "Number should have atleast 9 numbers!"; 
    if(!township) errs.township = "Please choose your living township!"; 
    if(!detailedAddress.includes(number)) errs.detailedAddress = "Please add your house number!";
    if(!email.includes("@")) errs.email = "Please add an acceptable email!" 
    if(password.length < 6) errs.password = "Password should have atleast 6 characters."; 
    setError(errs); 
    if(Object.keys(errs).length === 0){
      setDone("Create account successful" + name + "!"); 
    }
    else{
      setDone(""); 
    }
  }

  const navLinks = [
    {label: "services", to: "/#services", type: "scroll"},
    {label: "hours", to: "/#hours", type: "scroll"},
    {label: "booking", to: "/#booking", type: "scroll"},
    {label: "cleaner", to:"/cleaner", type: "route"},
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-10 py-3 gap-4">
        
        {/* ဘယ်ဘက်: Logo + နာမည် */}
        <div className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="Naung Yoe Logo" className="size-10 sm:size-12 object-contain shrink-0" />
          <div>
            <h1 className="text-[0.8rem] sm:text-[0.95rem] font-bold font-sans text-main leading-tight">
              {t("navbar.name of business")}
            </h1>
            <h3 className="font-bold text-[0.65rem] sm:text-[0.8rem] font-sans text-gray-700">
              {t("navbar.location and phone")}
            </h3>
          </div>
        </div>

        {/* အလယ်: Nav Links (1024px အထက်မှ ပေါ်မယ်) */}
        <div className="hidden lg:flex items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="px-3 py-2 rounded-lg font-medium text-[1rem] hover:text-button text-main cursor-pointer"
            >
              {t(`navbar.${link.label}`)}
            </Link>
          ))}
        </div>

        {/* ညာဘက်: Eng + Login/Register (1024px အထက်မှ ပေါ်မယ်) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            onClick={handleToggleLanguage}
            className="flex items-center justify-center gap-1 border border-main rounded-sm py-1 px-2.5 shadow-sm font-medium text-[0.9rem]"
          >
            <img src={language} alt="language switch icon" className="w-4" />
            <span>{isEng ? "Eng" : "MM"}</span>
          </button>

          <button className="rounded-sm bg-button hover:bg-hover active:bg-active py-1.5 px-3 bg-main text-white font-sans text-[0.9rem] font-medium" onClick={() => {setSignIn(true); 
                                                                                                                                setCreateAccount(false); 
                                                                                                                                setIsLogin(true); 
                                                                                                                                   }}
            type='button'
            >
            {t("navbar.login and register")}
          </button>
        </div>
        <div>
          {isLogin && (
           <div className='bg-[#000000]/30 w-full fixed inset-0 z-999  p-4 mx-auto justify-center items-center'>

           <div className="p-4 bg-white rounded-lg mx-auto max-w-[90%] md:max-w-[60%] lg:max-w-[50%] h-[80%] items-center justify-center overflow-scroll "> {/* bg white */}
               <div className='flex justify-between items-center mt-5'> {/*upper button section  start */}
                 
                 

                  <div className='flex justify-start items-center gap-3'>
                  <button className={`font-bold text-black text-[0.8rem]  px-3 py-2 rounded-lg transition ${signIn ? "bg-[#7a1328] hover:bg-[#7a1328]  font-bold text-white px-3 py-2 rounded-lg text-[0.8rem] transition" : "hover:bg-gray-200 transition"}`} onClick={() => {
                    setSignIn(true); 
                    setCreateAccount(false); 
                  }}>
                   Sign In
                 </button>

                 <button className={`font-bold text-black text-[0.8rem]  px-3 py-2 rounded-lg transition  ${createAccount ? "bg-[#7a1328] hover:none  font-bold text-white px-3 py-2 rounded-lg text-[0.8rem] transition" : "hover:bg-gray-200 transition"}`}  onClick={() => {
                  setCreateAccount(true);
                  setSignIn(false); 
                 }}>
                  Create Account
                 </button>
                 </div>
                 <img className='size-4 cursor-pointer' onClick={() => setIsLogin(false)} src={Cancel}/>
              </div> {/*upper button section  end */}
            
            <hr className='my-5 text-[#bdb8b8] w-full'/>

               <div>
                {signIn && 
                <div className='p-5'>
                  <div className="flex flex-col gap-2  ">
                    <label className='text-gray-900 text-[0.8rem] font-sans font-bold '>Email Address</label>
                    <input type="email" placeholder='dawmya@example.com' className='border border-[#d1cccc] rounded-lg px-3 py-2 placeholder:text-[0.9rem]'/>
                  </div>

                  <div className='flex flex-col gap-2 mt-4'>
                    <label className='text-gray-900 text-[0.8rem] font-sans font-bold ' >Password</label>
                    <input type='password' className='border border-[#d1cccc] rounded-lg px-3 py-2 placeholder:text-[0.9rem]'/>
                  </div>

                  <button className="my-10 w-full flex justify-center items-center font-bold text-white rounded-lg py-2 bg-[#872020] hover:bg-[#5e0e1e] transition">
                    Sign In
                  </button>

                </div>
                }
               </div>

               <div className=''>
                {createAccount && 
                <form className='p-5 m' onSubmit={handleSubmit}>

                 <div className='flex flex-col gap-2'>{/* full name */}
                  <label className='text-gray-900 text-[0.8rem] font-sans font-bold ' >Full Name*</label>
                  <input value={name} required onChange={(e) => setName(e.target.value)} type='text' placeholder='Your Name' className='border border-[#d1cccc] rounded-lg px-3 py-2 placeholder:text-[0.9rem]'/>
                  {error.name && <div className='text-orange-800 font-bold text-[0.8rem] font-mono'>{error.name}</div>}
                  </div> {/* full name */}

                  <div className='grid grid-cols-2 w-fit mt-4  items-center justify-center'> {/* two sections */}
                    
                    <div className='gap-2'>
                      <label className='text-gray-900 text-[0.8rem] font-sans font-bold ' >Phone/Viber Number*</label>
                      <input required value={number} onChange={(e) => setNumber(e.target.value)} type="tel" placeholder='Your Number' className='border border-[#d1cccc] rounded-lg px-3 py-2 placeholder:text-[0.9rem] w-[90%]'/>
                      {error.number && <div className='text-orange-800 font-bold font-mono text-[0.8rem]'>{error.number}</div>}
                    </div>

                    <div className='gap-2'>
                      <label className='text-gray-900 text-[0.8rem] font-sans font-bold ' >Yangon Township*</label>
                        
                        <select value={township} onChange={(e) => setTownship(e.target.value)} required className='border border-[#d1cccc] rounded-lg px-3 py-2 placeholder:text-[0.9rem] w-full'>
                          {Townships.map((township) => <option  key={township} value={township}>{township}</option>)}
                        </select>
                    </div>
                    
                    
                  </div> {/* two sections */}

                  <div className='flex flex-col gap-2 mt-4 '> {/* detailed home address start */}
                     <label className='text-gray-900 text-[0.8rem] font-sans font-bold ' >Detailed Home Address (Yangon)*</label>
                     <input required value={detailedAddress} onChange={(e) => setDetailedAddress(e.target.value)} type="text" placeholder='Your Address' className='border border-[#d1cccc] rounded-lg px-3 py-2 placeholder:text-[0.9rem]'/>
                     {error.detailedAddress && <div className='text-[0.8rem] font-bold font-mono text-orange-800'>{error.detailedAddress}</div>}
                  </div> {/* detailed home address end */}

                  <div className='flex flex-col gap-2 mt-4 '> {/* email address */}
                      <label className='text-gray-900 text-[0.8rem] font-sans font-bold ' >Email Address</label>
                      <input required value={email} onChange={(e) => setEmail(e.target.value)} type="email" className='border border-[#d1cccc] rounded-lg px-3 py-2 placeholder:text-[0.9rem]'/>
                      {error.email && <div className='text-orange-800 font-mono font-bold text-[0.8rem]'>{error.email}</div>}
                  </div> {/* email address */}

                  <div className='flex flex-col gap-2 mt-4 '> {/* password */}
                     <label className='text-gray-900 text-[0.8rem] font-sans font-bold ' >Password</label>
                     <input required value={password} onChange={(e) => setPassword(e.target.value)} type="password" className='border border-[#d1cccc] rounded-lg px-3 py-2 placeholder:text-[0.9rem]'/>
                     {error.password && <div className='font-mono font-bold text-[0.8rem] text-orange-800'>{error.password}</div>}
                  </div> {/* password */}

                  <button type='submit' className="mb-10 mt-5 w-full flex justify-center items-center font-bold text-white rounded-lg py-2 bg-[#872020] hover:bg-[#5e0e1e] transition">
                    Create Free Account
                  </button>
                  {done && <p>{done}</p>}
                </form>
                
                }
               </div>
            
            
           </div> {/* bg white */}
            </div>)}
        </div>


        {/* ညာဘက်: Hamburger ခလုတ် (1024px အောက်မှာပဲ ပေါ်မယ်) */}
        <button
          onClick={() => setIsDropDown(!isDropDown)}
          className="lg:hidden p-2 text-2xl text-main shrink-0"
          aria-label="Toggle Menu"
        >
          {isDropDown ? <span className='cursor-pointer'>&times;</span> : <span className='cursor-pointer'>&#9776;</span>}
        </button>

      </div>

      {/* Mobile Dropdown Menu (1024px အောက်မှာ ☰ နှိပ်မှ ပေါ်မယ်) */}
      {isDropDown && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 py-4 shadow-md flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setIsDropDown(false)}
              className="py-2 font-medium text-[0.9rem] text-main hover:text-button border-b border-gray-100 cursor-pointer"
            >
              {t(`navbar.${link.label}`)}
            </Link>
          ))}

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleToggleLanguage}
              className="flex-1 flex items-center justify-center gap-1.5 border border-main rounded-sm py-2 font-medium text-[0.9rem]"
            >
              <img src={language} alt="language switch icon" className="w-4" />
              <span>{isEng ? "Eng" : "MM"}</span>
            </button>

            <button className="flex-1 rounded-sm py-2 bg-button hover:bg-hover active:bg-active text-white font-sans text-[0.9rem] font-medium" type='button'
            onClick={() => {
              setSignIn(true); 
              setCreateAccount(false); 
              setIsLogin(true); 
              setIsDropDown(false); 
            }}
            >
              {t("navbar.login and register")}
            </button>
          </div>
        </div>

        
      )}
    </nav>
  );
}

export default Navbar;