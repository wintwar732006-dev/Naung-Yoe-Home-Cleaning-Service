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
import Bookings from "./Admin/Bookings.jsx";
import CleanerControl from "./Admin/CleanerControl.jsx";

function PageContainer({ children }) {
  return <div className="px-5">{children}</div>;
}

function UserSite() {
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
      <Adminhead />
      <Bookings />
      <CleanerControl />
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
              <Home />
              <Services />
              <Hours />
              <Order />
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
