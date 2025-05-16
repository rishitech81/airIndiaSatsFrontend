import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { IMAGE } from "../utils/Theme";
import { GetAwards, URL } from "../utils/ApiConnection";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NavLink } from "react-router-dom";
import { _url, getBrowserInfo } from "../utils/Constants";
gsap.registerPlugin(ScrollTrigger);

const AwardCertificate = ({ data }) => {
  const [awards, setawards] = useState([]);
  const scrollRef = useRef(null);
  const boxRef = useRef(null);
  const boxRef1 = useRef(null);
  const sectionsRef = useRef([]);
  const itemsRef = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    getHomeBannerApi();
  }, []);

  const getHomeBannerApi = async () => {
    let responsedata = await GetAwards();

    if (responsedata) {
      setawards(responsedata?.results);
    }
  };
  let mm = gsap.matchMedia();
  const browser = getBrowserInfo();

  useLayoutEffect(() => {
    mm.add("(min-width: 1199px)", () => {
      console.log("Browser:", browser);

      if (browser === "Chrome") {
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top 70%",
          end: "center 20%",
          toggleClass: "active",
          markers: false,
        });
      }

      // const ctx = gsap.context(() => {
      //  gsap.to(containerRef.current, {
      //           duration: 1.5,
      //           ease: "power3.out",
      //           scrollTrigger: {
      //             trigger: containerRef.current,
      //             start: "top 70%",
      //             end: "top 30%",
      //             scrub: true,
      //             onEnter: () => containerRef.current?.classList.add("active"),
      //             onLeaveBack: () => containerRef.current?.classList.remove("active")
      //           },
      //         });
      // let tl = gsap.timeline({
      //     scrollTrigger: {
      //       trigger:containerRef.current,
      //       pin:true,
      //       start: "top 30%",
      //       end: "top 70%",
      //       scrub: 1,
      //      markers: true,
      //     },
      //     defaults:{duration:1, ease:'none'}
      //   });
      //   tl.from('.fromLeft',{ x:700, duration:5})
      //   tl.to('.fromLeft',{width:'100%', height: '100%', x:0, duration:5})
      //   tl.to({},{duration:5})
      //   tl.from('.fromRight',{ x:-700})
      //   tl.to('.fromRight',{width:'100%', height: '100%', x:0, duration:6})
      //   tl.to({},{duration:6})
      //   gsap.set('.fromLeft', {xPercent:-50, yPercent:-50})
      //   let tl = gsap.timeline({
      //     scrollTrigger: {
      //       trigger: "#sec02",
      //       pin:true,
      //       start: "center center",
      //       end: "+=150%",
      //       scrub: 1,
      //       markers: true,
      //     },
      //     defaults:{duration:1, ease:'none'}
      //   });
      //   tl.from('.fromLeft',{ xPercent:-180})
      //   tl.to('.fromLeft',{width:'100%', height: '100%'}, '+=1')
      //   tl.to({},{duration:1})// an empty tween = a little pause ...
      //   gsap.to(containerRef.current, {
      //     scrollTrigger: {
      //       trigger: containerRef.current,
      //       start: "top 80%",
      //       end: "center center",
      //       scrub: true,
      //       markers: true,
      //       onEnter: () => {
      //         // console.log("Entering: Adding class 'active'");
      //         if (containerRef.current) {
      //           containerRef.current.classList.add("active");
      //         }
      //       },
      //       onLeaveBack: () => {
      //         // console.log("Leaving: Removing class 'active'");
      //         if (containerRef.current) {
      //           containerRef.current.classList.remove("active");
      //         }
      //       },
      //     },
      //     borderRadius: "0%", // Changes the circle to a square
      //     duration: 2,
      //     backgroundColor: "#202020", // Optional: change color
      //   });
      //   ScrollTrigger.refresh();
      // });
      // return () => ctx.revert();
    });
  }, [data]);

  return (
    awards?.length > 0 && (
      <div
        className={
          browser == "Safari"
            ? "awards-certificate active"
            : "awards-certificate"
        }
        ref={containerRef}
      >
        <img src={IMAGE.certificate_bg} className="bg-image" />

        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div class="fromRight">
                {data?.heading_text_1 !== '' && 
                <span>{data?.heading_text_1}</span>
}
                <h2>{data?.heading_text_2}</h2>
                <p>{data?.certificate}</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div class="fromLeft">
                {awards?.map((item, i) => {
                  return (
                    <div className="certificate-list" key={i}>
                      <div className="row">
                        <div className="col-lg-3 col-12">
                          <div className="certificate-thumbnail">
                            <img
                              src={item?.award_images?.[0]?.file_path == null ? IMAGE.default_img :   URL + item?.award_images?.[0]?.file_path}
                            />
                          </div>
                        </div>
                        <div className="col-lg-6 col-10">
                          <div className="certificate-info">
                            <h4>{item?.award_title}</h4>
                          </div>
                        </div>
                        <div className="col-lg-3 col-2 certificate-icon">
                          <NavLink
                            to={`${_url}/award-details/${item?.slug_name}`}
                          >
                            <img src={IMAGE.arrow} />
                          </NavLink>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default AwardCertificate;
