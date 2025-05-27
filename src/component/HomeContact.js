import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { IMAGE } from "../utils/Theme";
import { GetCountry, Getpurpose, postContact } from "../utils/ApiConnection";

import { toast } from "react-toastify";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const HomeContact = ({ data, data1 }) => {
  const [countryList, setcountryList] = useState([]);
  const [PurposeList, setPurposeList] = useState([]);
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [cname, setcname] = useState("");
  const [country, setcountry] = useState("");
  const [purpose, setpurpose] = useState("");
  const [message, setmessage] = useState("");

  const boxRef = useRef(null);

  useEffect(() => {
    getHomeBannerApi();
  }, []);

  const getHomeBannerApi = async () => {
    let responsedata = await GetCountry();
    let response = await Getpurpose();

    if (responsedata) {
      setcountryList(responsedata?.results);
    }

    if (response) {
      setPurposeList(response?.results);
    }
  };

  async function SubmitHandle() {
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;

    if (name == "") {
      toast.error("Name is required");
    } else if (reg.test(email) === false) {
      toast.error("Email should be proper!");
    } else if (country == "") {
      toast.error("Country is required");
    } else if (purpose == "") {
      toast.error("Purpose is required");
    } else if (message == "") {
      toast.error("Message is required");
    } else {
      let obj = {
        name: name,
        email: email,
        company_name: cname,
        country_id: Number(country),
        purpose_type_id: Number(purpose),
        message: message,
      };

      let response = await postContact(obj);
      if (response?.status == 200) {
        toast(response.data?.message);
        setname("");
        setemail("");
        setcname("");
        setcountry("");
        setpurpose("");
        setmessage("");
      }
    }
  }

  let mm = gsap.matchMedia();

  useLayoutEffect(() => {
    mm.add("(min-width: 1199px)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          boxRef.current,
          { scale: 0 }, // Start scale (hidden/shrunk)
          {
            scale: 1, // End scale (full size)
            scrollTrigger: {
              trigger: boxRef.current, // Element triggering the animation
              start: "top 70%", // Start when the top of the element hits the bottom of the viewport
              end: "top 10%", // End when the top of the element reaches the center of the viewport
              scrub: true, // Smooth animation tied to scroll
              // markers:true,
            },
            duration: 1,
            ease: "power2.out",
          }
        );
        ScrollTrigger.refresh();
      });
      return () => ctx.revert();
    });
  }, [data]);

  return (
    <div className="home-contact">
      <div className="container">
        <div className="contact-form" ref={boxRef}>
          <img src={IMAGE.slide_circle} className="radial-one" />
          <h2>
            {data1?.heading_text_1} <br></br>
           <span>{data1?.heading_text_2}</span>
          </h2>
          <h3>Contact US</h3>
          <div className="row contactForm">
            <div className="col-lg-6">
              <div className="form-group mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name *"
                  value={name}
                  onChange={(e) => setname(e.target.value)}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email *"
                  value={email}
                  onChange={(e) => setemail(e.target.value)}
                />
              </div>
            </div>
            <div className="col-lg-12">
              <div className="form-group mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Company Name"
                  value={cname}
                  onChange={(e) => setcname(e.target.value)}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group mb-3">
                <select
                  className="form-control"
                  value={country}
                  onChange={(e) => setcountry(e.target.value)}
                >
                  <option>--Select Country *--</option>
                  {countryList?.map((item, i) => {
                    return (
                      <option key={i} value={item?.id}>
                        {item?.country_name}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group mb-3">
                <select
                  className="form-control"
                  value={purpose}
                  onChange={(e) => setpurpose(e.target.value)}
                >
                  <option>--Select Purpose *--</option>
                  {PurposeList?.map((item, i) => {
                    return (
                      <option key={i} value={item?.id}>
                        {item?.purpose_name}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="form-group mb-3">
                <textarea
                  className="form-control"
                  placeholder="Message *"
                  value={message}
                  onChange={(e) => setmessage(e.target.value)}
                ></textarea>
              </div>
            </div>
            <div className="col-lg-12">
              <button onClick={SubmitHandle}>Submit</button>
            </div>
          </div>
        </div>
      </div>
     
    </div>
  );
};

export default HomeContact;
