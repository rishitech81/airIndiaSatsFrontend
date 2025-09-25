import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { IMAGE } from "../utils/Theme";
import logo from "../assets/images/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { sidebarAction } from "../redux/SidebarSlice";
//import { _url } from "../utils/Constants";
import { GetsiteInfo } from "../utils/ApiConnection";

const Header = () => {
  const [isToggle, setisToggle] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [customMenu, setcustomMenu] = useState([]);

  useEffect(() => {
    getApi();

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true); // Header becomes fixed when scrolled 50px
      } else {
        setIsScrolled(false); // Header resets when at the top of the page
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll); // Cleanup listener
  }, []);

  const getApi = async () => {
    let responsedata = await GetsiteInfo();
    if (responsedata) {
      setcustomMenu(responsedata?.custom_menus);
    }
  };

  const dispatch = useDispatch();
  const sidebarShow = useSelector((state) => state.SidebarSlice.isSidebarshow);
  var width = window.innerWidth < 768;

  var _url = "/"

  return (
    <div className={isScrolled ? "header fixed" : "header"}>
      <div className="logo">
        <NavLink to={`/`}>
          <img src={IMAGE.logo} alt="logo" />
        </NavLink>
      </div>
      <div className={sidebarShow ? "nav-menu fixed" : "nav-menu"}>
        <ul>
          <li>
            <span>
              About Us <img src={IMAGE.navarrow} />
              <ul>
                <li
                  onClick={() => {
                    dispatch(sidebarAction(false));
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth", // Optional for smooth scrolling
                    });
                  }}
                >
                  <NavLink
                    to={`/about-us`}
                    className={({ isActive }) =>
                      isActive ? "active" : undefined
                    }
                  >
                    About Us
                  </NavLink>
                </li>
                <li
                  onClick={() => {
                    dispatch(sidebarAction(false));
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth", // Optional for smooth scrolling
                    });
                  }}
                >
                  <NavLink
                    to={`/why-air-india`}
                    className={({ isActive }) =>
                      isActive ? "active" : undefined
                    }
                  >
                    Why ANCPTL
                  </NavLink>
                </li>
              </ul>
            </span>
          </li>
          <li
            onClick={() => {
              dispatch(sidebarAction(false));

              window.scrollTo({
                top: 0,
                behavior: "smooth", // Optional for smooth scrolling
              });
            }}
          >
            <NavLink
              to={`/services`}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Services
            </NavLink>
          </li>
          <li>
            <span>
              Media <img src={IMAGE.navarrow} />
              <ul>
                <li
                  onClick={() => {
                    dispatch(sidebarAction(false));
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth", // Optional for smooth scrolling
                    });
                  }}
                >
                  <NavLink
                    to={`/awards`}
                    className={({ isActive }) =>
                      isActive ? "active" : undefined
                    }
                  >
                    Awards
                  </NavLink>
                </li>
                <li
                  onClick={() => {
                    dispatch(sidebarAction(false));

                    window.scrollTo({
                      top: 0,
                      behavior: "smooth", // Optional for smooth scrolling
                    });
                  }}
                >
                  <NavLink
                    to={`/news`}
                    className={({ isActive }) =>
                      isActive ? "active" : undefined
                    }
                  >
                    News & Events
                  </NavLink>
                </li>
              </ul>
            </span>
          </li>
          <li
            onClick={() => {
              dispatch(sidebarAction(false));
              window.scrollTo({
                top: 0,
                behavior: "smooth", // Optional for smooth scrolling
              });
            }}
          >
            <NavLink
              to={`/clientele`}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Clientele
            </NavLink>
          </li>
          <li
            onClick={() => {
              dispatch(sidebarAction(false));

              window.scrollTo({
                top: 0,
                behavior: "smooth", // Optional for smooth scrolling
              });
            }}
          >
            <NavLink
              to={`/career`}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Careers
            </NavLink>
          </li>
          <li>
            <span>
              Others <img src={IMAGE.navarrow} />
              <ul>
                <li
                  onClick={() => {
                    dispatch(sidebarAction(false));
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth", // Optional for smooth scrolling
                    });
                  }}
                >
                  <NavLink
                    to={`/tenders`}
                    className={({ isActive }) =>
                      isActive ? "active" : undefined
                    }
                  >
                    Tenders
                  </NavLink>
                </li>
                <li
                  onClick={() => {
                    dispatch(sidebarAction(false));
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth", // Optional for smooth scrolling
                    });
                  }}
                >
                  <NavLink
                    to={`/gallery`}
                    className={({ isActive }) =>
                      isActive ? "active" : undefined
                    }
                  >
                    Gallery
                  </NavLink>
                </li>
                <li
                  onClick={() => {
                    dispatch(sidebarAction(false));
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth", // Optional for smooth scrolling
                    });
                  }}
                >
                  <NavLink
                    to={`/success-story`}
                    className={({ isActive }) =>
                      isActive ? "active" : undefined
                    }
                  >
                    Success Stories
                  </NavLink>
                </li>
                <li onClick={() => dispatch(sidebarAction(false))}>
                  <NavLink
                    to={`/faq`}
                    className={({ isActive }) =>
                      isActive ? "active" : undefined
                    }
                  >
                    FAQ
                  </NavLink>
                </li>
                <li
                  onClick={() => {
                    dispatch(sidebarAction(false));
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth", // Optional for smooth scrolling
                    });
                  }}
                >
                  <NavLink
                    to={`/credentials`}
                    className={({ isActive }) =>
                      isActive ? "active" : undefined
                    }
                  >
                    Credentials
                  </NavLink>
                </li>
                <li
                  onClick={() => {
                    dispatch(sidebarAction(false));
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth", // Optional for smooth scrolling
                    });
                  }}
                >
                  <NavLink
                    to={`/privacy-policy`}
                    className={({ isActive }) =>
                      isActive ? "active" : undefined
                    }
                  >
                    Privacy & Policies
                  </NavLink>
                </li>
                {customMenu?.map((menu, i) => {
                  return (
                    <li
                      onClick={() => {
                        dispatch(sidebarAction(false));
                  
                        window.scrollTo({
                          top: 0,
                          behavior: "smooth", // Optional for smooth scrolling
                        });
                      }}
                    >
                      <NavLink
                        to={`/cms-details/${menu?.page}`}
                        className={({ isActive }) =>
                          isActive ? "active" : undefined
                        }
                      >
                        {menu?.menu_name}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </span>
          </li>
          <li
            onClick={() => {
              dispatch(sidebarAction(false));
              window.scrollTo({
                top: 0,
                behavior: "smooth", // Optional for smooth scrolling
              });
            }}
          >
            <NavLink
              to={`/contact-us`}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Contact
            </NavLink>
          </li>
        </ul>
        <button
          className="closeBttn"
          onClick={() => dispatch(sidebarAction(!sidebarShow))}
        >
          <img src={IMAGE.cancel} />
        </button>
      </div>
      <div className="menu_icon">
        <button
          onClick={() => {
            setisToggle(!isToggle);
            dispatch(sidebarAction(!sidebarShow));
          }}
        >
          <img src={IMAGE.menu} />
        </button>
      </div>
    </div>
  );
};

export default Header;
