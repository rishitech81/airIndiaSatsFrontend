import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import smoothscroll from "smoothscroll-polyfill";

gsap.registerPlugin(ScrollTrigger);
smoothscroll.polyfill();

const SmoothScrollWrapper = ({ children, location }) => {
  const scrollRef = useRef(null);
  const locoScroll = useRef(null);

  useEffect(() => {
    const scrollEl = scrollRef.current;

    locoScroll.current = new LocomotiveScroll({
      el: scrollEl,
      smooth: true,
      multiplier: 1.0,
      getDirection: true,
      tablet: { smooth: true },
      smartphone: { smooth: true },
    });

    ScrollTrigger.scrollerProxy(scrollEl, {
      scrollTop(value) {
        return arguments.length
          ? locoScroll.current.scrollTo(value, 0, 0)
          : locoScroll.current.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: "transform",
    });

    locoScroll.current.on("scroll", ScrollTrigger.update);

    ScrollTrigger.addEventListener("refresh", () =>
      locoScroll.current.update()
    );
    ScrollTrigger.refresh();

    return () => {
      if (locoScroll.current) locoScroll.current.destroy();
      ScrollTrigger.removeEventListener("refresh", () =>
        locoScroll.current.update()
      );
    };
  }, []);

  useEffect(() => {
    setTimeout(() => {
      locoScroll.current?.update();
      ScrollTrigger.refresh();
    }, 300);
  }, [location]);

  return (
    <div id="smooth-scroll-container" ref={scrollRef} data-scroll-container>
      {children}
    </div>
  );
};

export default SmoothScrollWrapper;
