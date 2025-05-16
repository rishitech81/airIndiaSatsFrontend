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
            <Route path={_url} element={<Index />} />
            <Route path={`${_url}/about-us`} element={<AboutUs />} />
            <Route path={`${_url}/services`} element={<ServiceList />} />
            <Route path={`${_url}/faq`} element={<FaqPage />} />
            <Route path={`${_url}/contact-us`} element={<ContactUs />} />
            <Route path={`${_url}/clientele`} element={<Clientel />} />
            <Route path={`${_url}/why-air-india`} element={<WhyAirIndia />} />
            <Route path={`${_url}/career`} element={<Carrer />} />
            <Route path={`${_url}/tenders`} element={<Tenders />} />
            {/* <Route path={`${_url}/curriesService`} element={<CurrierService />} /> */}
            <Route path={`${_url}/gallery`} element={<GalleryPage />} />
            <Route path={`${_url}/awards`} element={<AwardAccreditation />} />
            <Route path={`${_url}/news`} element={<NewsEvents />} />
            <Route path={`${_url}/cms`} element={<Cms />} />
            <Route
              path={`${_url}/privacy-policy`}
              element={<PrivacyPolicy />}
            />
            <Route
              path={`${_url}/terms-condions`}
              element={<TermsCondition />}
            />
            <Route path={`${_url}/success-story`} element={<SuccessStory />} />
            <Route
              path={`${_url}/award-details/:id`}
              element={<AwardDetails />}
            />
            <Route
              path={`${_url}/event-details/:id`}
              element={<EventDetails />}
            />
            <Route
              path={`${_url}/carrer-details/:id`}
              element={<CarrerDetails />}
            />
            <Route
              path={`${_url}/successstory-details/:id`}
              element={<SuccessstoryDetails />}
            />
            <Route
              path={`${_url}/service-details/:id`}
              element={<ServiceDetails />}
            />
            <Route
              path={`${_url}/cms-details/:id`}
              element={<CurrierService />}
            />
             <Route
              path={`${_url}/credentials`}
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
