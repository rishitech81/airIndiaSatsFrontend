import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Banner from "../component/Banner";
import AboutPart from "../component/AboutPart";
import TransportSolution from "../component/TransportSolution";
import PopulerServices from "../component/PopulerServices";
import Awards from "../component/Awards";
import AwardCertificate from "../component/AwardCertificate";
import SuccessStory from "../component/SuccessStory";
import AiInformation from "../component/AiInformation";
import JoinVenture from "../component/JoinVenture";
import OurProgress from "../component/OurProgress";
import NewsEvent from "../component/NewsEvent";
import Testimonial from "../component/Testimonial";
import CarrerOpportunity from "../component/CarrerOpportunity";
import HomeContact from "../component/HomeContact";
import ProgressEvent from "../component/ProgressEvent";
import {
  GetBlogs,
  GetEvent,
  GetLanding,
  GetServices,
  GetStory,
} from "../utils/ApiConnection";
import Services from "../component/Services";
import ServiceOne from "../component/ServiceOne";

import Loader from "../utils/Loader";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/all";
import Footer from "../common/Footer";
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const Index = () => {
  const [HomeData, setHomeData] = useState("");
  const [Servicess, setServicess] = useState([]);
  const [progress, setprogress] = useState("");
  const [EventList, setEventList] = useState([]);
  const [successstory, setsuccessstory] = useState([]);
  const [loading, setloading] = useState(false);
  const smoother = useRef();

  useEffect(() => {
    getHomeBannerApi();
    getApi();
    getprogressApi();
    getSuccessApi();
    window.scrollTo(0, 0);
  }, []);

  const getHomeBannerApi = async () => {
    setloading(true);

    let responsedata = await GetLanding();
    setloading(false);
    if (responsedata) {
      setHomeData(responsedata);
    }
  };
  const getApi = async () => {
    let responsedata = await GetServices();

    if (responsedata) {
      setServicess(responsedata?.results);
    }
  };

  const getprogressApi = async () => {
    let responsedata = await GetStory();
    let response = await GetEvent();
    if (responsedata) {
      setprogress(responsedata);
    }
    if (response) {
      setEventList(response);
    }
  };

  const getSuccessApi = async () => {
    let responsedata = await GetBlogs();

    if (responsedata) {
      setsuccessstory(responsedata?.results);
    }
  };

  useLayoutEffect(() => {
    let smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 2,
      effects: true,
    });

    return () => {
      smoother.kill();
    };
  }, []);

  return (
    <div id="smooth-wrapper">
      {loading && <Loader />}
      <div id="smooth-content">
      <Banner />
      <AboutPart data={HomeData?.sat_offer} />
      <TransportSolution data={HomeData?.transport_solutions} />
      {/* <ServiceOne   /> */}

      <PopulerServices />
      <AwardCertificate data={HomeData?.awards_certificates} />
      <SuccessStory data1={successstory} />
      <AiInformation data={HomeData?.business_info} />
      <JoinVenture data={HomeData?.business_info?.gallery} />

      <ProgressEvent
        progress={progress}
        event={EventList}
        data={HomeData?.career}
      />
      {/* <OurProgress /> */}
      {/* <NewsEvent /> */}
      {/* <Testimonial /> */}
      {/* <CarrerOpportunity data={HomeData?.
career
} /> */}
      <HomeContact data={HomeData?.sat_offer} data1={HomeData?.contact_us} />
      <Footer/>
      </div>

    </div>
  );
};

export default Index;
