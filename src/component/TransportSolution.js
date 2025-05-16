import React, { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGE } from "../utils/Theme";
gsap.registerPlugin(ScrollTrigger);

const TransportSolution = ({ data }) => {
  const boxRef = useRef(null);
  const boxRef1 = useRef(null);
  const boxRef2 = useRef(null);
  const truckimageRef = useRef(null);
  const rightInfoRef = useRef(null);
  const locationRef = useRef(null);

  let mm = gsap.matchMedia();
  useLayoutEffect(() => {
    mm.add("(min-width: 1199px)", () => {
      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: boxRef.current,
          start: "center 100%",
          end: "center 20%",
          toggleClass: "active",

          // markers: true,
        });

        gsap.fromTo(
          boxRef2.current,
          { x: -1000 }, // Start position
          {
            x: 0, // End position
            width: "60%",
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: boxRef2.current, // Element to trigger on scroll
              start: "top 80%", // Start animation when box reaches 80% down the viewport
              end: "top 30%", // End animation when box reaches 30% down the viewport
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          boxRef1.current,
          { x: 0 },
          {
            x: "59vw",
            width: "40%",
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: boxRef1.current,
              start: "top 80%",
              end: "top 30%",
              scrub: 1,
            },
          }
        );

        ScrollTrigger.create({
          trigger: truckimageRef.current,
          start: "center 65%",
          end: "center 20%",
          toggleClass: "active",
          markers: false,
        });

        gsap.fromTo(
          rightInfoRef.current,
          { xPercent: 100 },
          {
            xPercent: 0,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: rightInfoRef.current,
              start: "top 30%",
              end: "top 30%",
              scrub: 1,

              //markers: true,
            },
          }
        );

        ScrollTrigger.create({
          trigger: locationRef.current,
          start: "center 50%",
          end: "center 20%",
          toggleClass: "active",

          //  markers: true,
        });
        ScrollTrigger.refresh();
      });
      return () => ctx.revert();
    });
  }, [data]);

  return (
    <div className="transport-solution" id="container">
      <div className="left-box" ref={boxRef2}>
        <h3>{data?.heading_text_1}</h3>

        {data?.list?.map((item, i) => {
          return (
            <div className="solution-list" key={i}>
              <label>0{i + 1}</label>
              <div className="solution-list-info">
                <h4>{item?.name}</h4>
                <p>{item?.short_description} </p>
              </div>
              <a href={item?.detail_link} target="_blank">
                <img src={IMAGE.arrowIcon} />
              </a>
            </div>
          );
        })}

        <img src={IMAGE.map} className="map-image" />
      </div>

      <div ref={boxRef1} className="box1"></div>
      <div ref={boxRef} className="circle">
        <div className="inner-circle"></div>
      </div>
      <img src={IMAGE.truck} className="truck-image" ref={truckimageRef} />

      <div className="right-info" ref={rightInfoRef}>
        <h3>{data?.heading_text_2}</h3>
        <img src={IMAGE.road} className="road-image" />
        <img
          src={IMAGE.location}
          className="location-image"
          ref={locationRef}
        />
      </div>
    </div>
  );
};

export default TransportSolution;
