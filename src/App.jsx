import { Outlet, Route, Routes } from "react-router-dom";

import Navbar from "./Components/navbar.jsx";
import Home from "./Components/Home.jsx";
import Services from "./Components/Services.jsx";
import Hours from "./Components/hours.jsx";
import Order from "./Components/order.jsx";
import Cleaner from "./Components/cleaner.jsx";
import Footer from "./Components/footer.jsx";
import Text from "./Components/test.jsx";
import Adminhead from "./Admin/AdminHead.jsx";

import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom"; 

function PageContainer({ children }) {
  return <div className="px-5">{children}</div>;
}

function UserSite() {

  const { pathname, hash } = useLocation(); 

  useLayoutEffect(() => {
    if(!hash){
      window.scrollTo({top: 0, behavior: "smooth"}); 
      return; 
    }
    const targetId = hash.replace("#", ""); 
    const el = document.getElementById(targetId); 
    if(el){
      el.scrollIntoView({behavior: "smooth"}); 
    }
  }, [pathname, hash]); 

  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <Text />
    </>
  );
}

function AdminSite() {
  return (
    <>
      <Navbar/>
      <Adminhead />
      <Footer/>
      
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<UserSite />}>
        <Route
          index
          element={
            <PageContainer>
              
              <section id="home" className="scroll-mt-20">
                 <Home />
              </section>

               <section id="services" className="scroll-mt-20">
                <Services />
               </section>

              <section id="hours" className="scroll-mt-20">
                <Hours />
              </section>
              
              
              <section id="booking" className="scroll-mt-20">
                <Order/>
              </section>

            </PageContainer>
          }
        />
        <Route
          path="home"
          element={
            <PageContainer>
              <Home />
            </PageContainer>
          }
        />
        <Route
          path="services"
          element={
            <PageContainer>
              <Services />
            </PageContainer>
          }
        />
        <Route
          path="hours"
          element={
            <PageContainer>
              <Hours />
            </PageContainer>
          }
        />
        <Route
          path="order"
          element={
            <PageContainer>
              <Order />
            </PageContainer>
          }
        />
        <Route
          path="cleaner"
          element={
            <PageContainer>
              <Cleaner />
            </PageContainer>
          }
        />
      </Route>
      <Route path="/admin" element={<AdminSite />} />
    </Routes>
  );
}

export default App;
