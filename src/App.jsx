import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";

function App() {
  let [showContent, setShowContent] = useState(false);
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.to(".vi-mask-group", {
      rotate: 20,
      duration: 2,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });
  useGSAP(() => {
    if (!showContent) return;
    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-1",
      ease: "Expo.easeInOut",
    });
    gsap.to(".sky", {
      scale: 1.4,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });
    gsap.to(".bg", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });
    gsap.to(".character", {
      scale: 1.04,
      x:"-50%",
      bottom:"-25%",
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });
    gsap.to(".text", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });
    const main = document.querySelector(".main");
    main?.addEventListener("mousemove", function (dets) {
      const xMove = (dets.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".imagesdiv .text", {
        x: `${xMove * 0.6}%`,
      });
      gsap.to(".sky", {
        x: xMove * 1.6,
      });
      gsap.to(".bg", {
        x: xMove * 1.1,
      });
    });
  }, [showContent]);
  return (
    <>
      <div className="svg flex items-center justify-center fixed top-0 left-0 z-[2] w-full h-screen overflow-hidden bg-[#000]">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>
      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.7]">
          <div className="landing w-full h-screen bg-black overflow-hidden relative">
            <div className="navbar absolute top-0 left-0 z-[10] w-full px-10 py-10">
              <div className="logo flex gap-5">
                <div className="lines flex flex-col gap-[4px] -mt-[-10px]">
                  <div className="line w-10 h-1 bg-white"></div>
                  <div className="line w-6 h-1 bg-white"></div>
                  <div className="line w-3 h-1 bg-white"></div>
                </div>
                <h3 className=" text-3xl text-white leading-none">Rockstar</h3>
              </div>
            </div>

            <div className="imagesdiv overflow-hidden relative w-full h-screen ">
              <img
                className=" sky w-full h-full object-cover absolute top-0 left-0 scale-[1.8] rotate-[-20deg]"
                src="./sky.png"
                alt=""
              />
              <img
                className="bg w-full h-full object-cover absolute top-0 left-0 scale-[1.5] rotate-[-5deg]"
                src="./bg.png"
                alt=""
              />
              <div className=" text absolute top-10 left-1/2 -translate-x-1/2 text-white flex flex-col gap-2 scale-[1.3] rotate-[-10deg]">
                <h1 className="text-8xl -ml-20 leading-none">grand</h1>
                <h1 className="text-8xl ml-10 leading-none">theft</h1>
                <h1 className="text-8xl -ml-20 leading-none">auto</h1>
              </div>
              <img
                className="character absolute h-full -bottom-[150%]  left-1/2 -translate-x-1/2 scale-[3] rotate-[-20deg]"
                src="./girlbg.png"
                alt=""
              />
            </div>
            <div className="btmbar text-white absolute w-full px-10 py-10 bg-gradient-to-t from-black to-transparent  bottom-0 left-0">
              <div className="flex gap-4 items-center mt-3">
                <i className="ri-arrow-down-line text-xl"></i>
                <h3 className="font-[Helvetica_Now_Display] text-xl">
                  Scroll down
                </h3>
              </div>
              <img
                className=" absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[60px]"
                src="./ps5.png"
                alt=""
              />
            </div>
          </div>
          <div className="w-full h-screen flex items-center justify-center  bg-black">
            <div className="cntnr w-full h-[80%] text-white flex">
              <div className="limg w-1/2 relative h-full">
                <img
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.65]"
                  src="./imag.png"
                  alt=""
                />
              </div>
              <div className="rg py-15 w-[30%]">
                <h1 className="text-6xl">Still Running,</h1>
                <h1 className="text-6xl">Not Hunting</h1>
                <p className="mt-8 text-sm font-[Helvetica_Now_Display]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Voluptate ad facilis dolorem, nesciunt ex maiores porro quia,
                  qui veniam aut consequatur exercitationem! Quia!
                </p>
                <p className="mt-3 text-sm font-[Helvetica_Now_Display]">
                  Lorem ipsum dolor sit amet consectetur adipisicing e Lorem
                  ipsum dolor sit amet consectetur. Earum cupiditate temporibus
                  rem nobis! nt sint dolor?
                </p>
                <p className="mt-3 text-sm font-[Helvetica_Now_Display]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem
                  ipsum dolor sit amet. Lo sit amet consectetur. Earum
                  cupiditate temporibus rem nobis! nt sint dolor?
                </p>
                <button className="bg-[#FFAB00] px-5 py-5 text-2xl text-black mt-3 cursor-pointer">
                  Download Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
