import React, { useEffect, useLayoutEffect, useRef } from "react";

import { IMAGE } from "../utils/Theme";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/all";
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const AboutPart = ({ data }) => {
  const boxRef = useRef(null);
  const boxRef1 = useRef(null);
  const showbox1 = useRef(null);
  const showbox2 = useRef(null);
  const showbox3 = useRef(null);
  const text1 = useRef(null);
  const text2 = useRef(null);
  const smoother = useRef();
  let mm = gsap.matchMedia();
  const wrapper = useRef(null);

  useLayoutEffect(() => {
    mm.add("(min-width: 1199px)", () => {
      const ctx = gsap.context(() => {
        setTimeout(() => {
          gsap.to(boxRef.current, {
            y: window.innerHeight / 2 - 80,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: boxRef.current,
              start: "top 70%",
              end: "top 30%",
              scrub: true,

              // markers:true,
              onEnter: () => boxRef.current?.classList.add("active"),

              onLeaveBack: () => boxRef.current?.classList.remove("active"),
            },
          });
        }, 1000);
        ScrollTrigger.refresh();
      });
      return () => ctx.revert();
    });
  }, [data]);

  useLayoutEffect(() => {
    mm.add("(min-width: 1199px)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          boxRef1.current,
          { opacity: 1 }, // Start state: fully transparent and slightly below
          {
            scale: 0.3,
            opacity: 0,
            duration: 3,
            scrollTrigger: {
              trigger: boxRef1.current,
              start: "top 30%", // Triggers when the top of element reaches 80% of viewport height
              end: "top 30%", // Ends when top of element reaches 30% of viewport height
              scrub: true, // Smoothens the animation with scroll

              pin: true,
            },
          }
        );
        ScrollTrigger.refresh();
      });
      return () => ctx.revert();
    });
  }, [data]);

  useLayoutEffect(() => {
    mm.add("(min-width: 1199px)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          showbox1.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 3,
            scrollTrigger: {
              trigger: showbox1.current,
              start: "top 70%",
              end: "top 30%",
              scrub: false,

              //markers:true,
              //pin:true
            },
          }
        );

        gsap.fromTo(
          showbox2.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 3,
            scrollTrigger: {
              trigger: showbox2.current,
              start: "top 70%",
              end: "top 30%",
              scrub: true,

              //markers:true,
              //pin:true
            },
          }
        );

        gsap.fromTo(
          showbox3.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 3,
            scrollTrigger: {
              trigger: showbox3.current,
              start: "top 70%",
              end: "top 30%",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          text1.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 3,
            scrollTrigger: {
              trigger: text1.current,
              start: "top 30%",
              end: "top 30%",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          text2.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 3,
            scrollTrigger: {
              trigger: text2.current,
              start: "top 90%",
              end: "top 30%",
              scrub: true,

              // markers:true
            },
          }
        );
        ScrollTrigger.refresh();
      });
      return () => ctx.revert();
    });
  }, [data]);

  return (
    <div className="about-part" id="about-part" ref={wrapper}>
      <div className="group-mask" ref={boxRef1}>
        <img src={IMAGE.groupmask} alt="box" />
      </div>
      <div className="showbox showbox1" ref={showbox1}>
        <img src={IMAGE.showbox1} alt="box" />
      </div>
      <div className="showbox showbox2" ref={showbox2}>
        <img src={IMAGE.showbox2} alt="box" />
      </div>
      <div className="showbox showbox3" ref={showbox3}>
        <img src={IMAGE.showbox3} alt="box" />
      </div>
      <div ref={boxRef} className="about-circle">
        <img src={IMAGE.wlogo} />
      </div>
      <div className="about-content-top" ref={text1}>
        <h4>{data?.heading_text_1}</h4>
        <h2>{data?.heading_text_2}</h2>
      </div>
      <div className="about-content-bottom" ref={text2}>
        <p>{data?.description}</p>
      </div>
    </div>
  );
};

export default AboutPart;
