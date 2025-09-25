import { BrowserRouter, Routes, Route, HashRouter } from "react-router-dom";
import Index from "./home/Index";
import Header from "./common/Header";
import Footer from "./common/Footer";
import AboutUs from "./pages/AboutUs";
import ServiceList from "./pages/ServiceList";
import FaqPage from "./pages/FaqPage";
import ContactUs from "./pages/ContactUs";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { GetsiteInfo } from "./utils/ApiConnection";
import Clientel from "./pages/Clientel";
import WhyAirIndia from "./pages/WhyAirIndia";
import Carrer from "./pages/Carrer";
import Tenders from "./pages/Tenders";
import AwardAccreditation from "./pages/AwardAccreditation";
import CurrierService from "./pages/CurrierService";
import GalleryPage from "./pages/GalleryPage";
import NewsEvents from "./pages/NewsEvents";
import Cms from "./pages/Cms";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsCondition from "./pages/TermsCondition";
import SuccessStory from "./pages/SuccessStory";
import AwardDetails from "./pages/AwardDetails";
import EventDetails from "./pages/EventDetails";
import CarrerDetails from "./pages/CarrerDetails";
import SuccessstoryDetails from "./pages/SuccessstoryDetails";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import ServiceDetails from "./pages/ServiceDetails";
import { _url } from "./utils/Constants";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/all";
import Credential from "./pages/Credential";
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

function App() {
  const [info, setinfo] = useState("");

  const smoother = useRef();


  return (
    <div className="App">
      <BrowserRouter>
        <Header />

          <Routes>
            <Route path={"/"} element={<Index />} />
            <Route path={`/about-us`} element={<AboutUs />} />
            <Route path={`/services`} element={<ServiceList />} />
            <Route path={`/faq`} element={<FaqPage />} />
            <Route path={`/contact-us`} element={<ContactUs />} />
            <Route path={`/clientele`} element={<Clientel />} />
            <Route path={`/why-air-india`} element={<WhyAirIndia />} />
            <Route path={`/career`} element={<Carrer />} />
            <Route path={`/tenders`} element={<Tenders />} />
            {/* <Route path={`/curriesService`} element={<CurrierService />} /> */}
            <Route path={`/gallery`} element={<GalleryPage />} />
            <Route path={`/awards`} element={<AwardAccreditation />} />
            <Route path={`/news`} element={<NewsEvents />} />
            <Route path={`/cms`} element={<Cms />} />
            <Route
              path={`/privacy-policy`}
              element={<PrivacyPolicy />}
            />
            <Route
              path={`/terms-condions`}
              element={<TermsCondition />}
            />
            <Route path={`/success-story`} element={<SuccessStory />} />
            <Route
              path={`/award-details/:id`}
              element={<AwardDetails />}
            />
            <Route
              path={`/event-details/:id`}
              element={<EventDetails />}
            />
            <Route
              path={`/carrer-details/:id`}
              element={<CarrerDetails />}
            />
            <Route
              path={`/successstory-details/:id`}
              element={<SuccessstoryDetails />}
            />
            <Route
              path={`/service-details/:id`}
              element={<ServiceDetails />}
            />
            <Route
              path={`/cms-details/:id`}
              element={<CurrierService />}
            />
             <Route
              path={`/credentials`}
              element={<Credential />}
            />
            <Route path="*" element={<Index />} />

            {/* <Route path="" element={<Index />} />
            <Route path={`/contact-us`} element={<ContactUs />} />
            <Route path={`/about-us`} element={<AboutUs />} />
            <Route path={`/services`} element={<ServiceList />} /> */}
          </Routes>

   
       
      </BrowserRouter>
    </div>
  );
}

export default App;
