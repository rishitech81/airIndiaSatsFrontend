import React, { useEffect, useState } from "react";
import InnnerBanner from "../component/InnnerBanner";
import { IMAGE } from "../utils/Theme";
import { NavLink } from "react-router-dom";
import {
  GetFaqpagewiseList,
  GetServiceList,
  GetservicesInfo,
  URL,
} from "../utils/ApiConnection";
import Faq from "../component/Faq";
import CommonTop from "../component/CommonTop";
import InnerMid from "../component/InnerMid";
import Loader from "../utils/Loader";
import { _url } from "../utils/Constants";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/all";
import Footer from "../common/Footer";
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const ServiceList = () => {
  const [serviceList, setserviceList] = useState([]);
  const [faqList, setfaqList] = useState([]);
  const [info, setinfo] = useState("");
  const [loading, setloading] = useState(false);

  const { pathname } = useLocation();

  useEffect(() => {
    getApi();
     window.scrollTo(0, 0);
    const smoother = ScrollSmoother.get();

    if (smoother) {
      smoother.scrollTo(0, true);
    }
  }, [pathname]);

  const getApi = async () => {
    setloading(true);
    let responsedata = await GetServiceList();
    let responseFaq = await GetFaqpagewiseList("Services");

    let responseInfo = await GetservicesInfo();
    setloading(false);

    if (responseInfo) {
      setinfo(responseInfo);
    }

    if (responsedata) {
      setserviceList(responsedata?.results);
    }
    if (responseFaq) {
      setfaqList(responseFaq?.results);
    }
  };

  return (
    <div className="innerpage">
      {loading && <Loader />}
      <InnnerBanner image={IMAGE.innerbanner} title="Services" />
      <div className="commonLayout servicePage">
        <div className="container">
          <CommonTop data={info?.about_text} />

          {serviceList?.map((item, i) => {
            return (
              <div className="services-list" key={i}>
                <div className="row">
                  <div className="col-lg-2 col-md-3 col-sm-2 col-12">
                    <div className="services-list-icon">
                      <img src={URL + item?.file_path} />
                    </div>
                  </div>
                  <div className="col-lg-8 col-md-8 col-sm-8 col-10">
                    <div className="services-list-info">
                      <h3>{item?.service_name}</h3>
                      <p>{item?.short_description}</p>
                    </div>
                  </div>
                  <div className="col-lg-2 col-md-1 col-sm-2 col-2">
                    <div className="services-list-info text-end">
                      <NavLink
                        to={`${_url}/service-details/${item?.slug_name}`}
                      >
                        <img src={IMAGE.arrowIcon} />
                      </NavLink>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <InnerMid data={info} />

        <div className="container">
          <Faq leftSide="no" item={faqList} />
        </div>
      </div>

<Footer />

    </div>
  );
};

export default ServiceList;
