import { useState, useRef, useEffect } from "react";
import Slider from "react-slick";

// slick CSS
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


export const testimonials = [
  {
    img: "/images/Thubnail (1) (1).webp",
    name: "Shopiea",
    role: "Business Owner",
    video: "/images/Shopiea.mp4",
    country: "",
  },
  {
    img: "/images/da.webp",
    name: "Daniel",
    role: "Business Owner",
    video: "/images/daniel.mp4",
    country: "UK",
  },
  {
    img: "/images/laura.webp",
    name: "Laura",
    role: "Gastroenterology Consultant",
    video: "/images/laura.mp4",
    country: "",
  },
  {
    img: "/images/Michael Lin.webp",
    name: "Michael Lin",
    role: "Legal Advisor",
    video: "/images/mich.mp4",
    country: "UK",
  },
  {
    img: "/images/davidholenm.webp",
    name: "david",
    role: "Kings Homes and Associates",
    video: "/images/davidtest.mp4",
    country: "",
  },
  {
    img: "/images/Olivia Thompson.webp",
    name: "Olivia",
    role: "Business Owner",
    video: "/images/olivatestimonial.mp4",
    country: "UK",
  },
  {
    img: "/images/Kelsey Yates.webp",
    name: "Kelsey",
    role: "Business Owner",
    video: "/images/kaytes.mp4",
    country: "",
  },
  {
    img: "/images/Tracy  and Keira Hao.webp",
    name: "Tracy  and Keira Hao",
    role: "Business Owner",
    video: "/images/Tracy  and Keira Hao.mp4",
    country: "",
  },
];

// 👉 Shuru me kitne cards dikhane hain (baaki "See More" pe khulenge)
const INITIAL_COUNT = 6;

// See More / See Less ke liye thodi CSS (button ka look aapki colorBtn / wideBtn / btn classes se aayega)
const styles = `
.vt-see-more-wrap {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}

.vt-see-more-wrap .btn svg {
  margin-left: 8px;
  vertical-align: middle;
  transition: transform 0.3s ease;
}

.vt-see-more-wrap .btn.is-open svg {
  transform: rotate(180deg);
}

/* Mobile par See More kabhi nahi — wahan slider me saare testimonials hain */
@media (max-width: 767px) {
  .vt-see-more-wrap { display: none !important; }
}

/* naye cards aate waqt halka fade-in */
.vt-fade-in {
  animation: vtFadeUp 0.45s ease both;
}

@keyframes vtFadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
`;

// priorityRegion="UK" sirf UK landing page se aata hai — baaki pages par order same rahega
export default function VideoTestimonial({ priorityRegion }) {
  const [activeVideo, setActiveVideo] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [gridVisible, setGridVisible] = useState(true);

  // UK page par UK wale pehle, baaki usi order me peeche
  const items = priorityRegion
    ? [...testimonials].sort(
        (a, b) =>
          Number(b.country === priorityRegion) - Number(a.country === priorityRegion)
      )
    : testimonials;

  // Desktop grid chhupa hai (mobile/slider view) to See More bhi mat dikhao
  useEffect(() => {
    const check = () => {
      const el = gridRef.current;
      setGridVisible(!!el && window.getComputedStyle(el).display !== "none");
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const hasMore = items.length > INITIAL_COUNT && gridVisible;
  const visibleItems = showAll ? items : items.slice(0, INITIAL_COUNT);

  const toggleShowAll = () => {
    if (showAll) {
      // See Less pe wapas section ke top pe scroll
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setShowAll((prev) => !prev);
  };

  // 🔥 slick settings
  const settings = {
    dots: true,
    infinite: true, // last slide ke baad wapas pehle pe — saare testimonials loop me chalte rahenge
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <>
      <style>{styles}</style>

      <div className="vt-section pp-slider" ref={sectionRef}>
        <div className="sectionHeading text-center">
          <h2>Real Voices, Real Results</h2>
        </div>

        <div className="container">
          <div className="vtt-grid desktop-section" ref={gridRef}>
            {visibleItems.map((item, index) => (
              <div
                key={item.video}
                className={index >= INITIAL_COUNT ? "vt-fade-in" : ""}
                style={
                  index >= INITIAL_COUNT
                    ? { animationDelay: `${(index - INITIAL_COUNT) * 0.08}s` }
                    : undefined
                }
              >
                <div
                  className="vt-card"
                  onClick={() => setActiveVideo(item.video)}
                >
                  <img src={item.img} alt={item.name} />

                  {/* PLAY BUTTON */}
                  <div className="playBtntest"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"></path></svg></div>
                </div>
              </div>
            ))}
          </div>

          {/* SEE MORE / SEE LESS — sirf desktop grid ke saath, mobile par nahi */}
          {hasMore && (
            <div className="desktop-section">
              <div className="vt-see-more-wrap">
                <button
                  type="button"
                  className={`colorBtn wideBtn btn ${showAll ? "is-open" : ""}`}
                  onClick={toggleShowAll}
                >
                  {showAll ? "See Less" : "See More"}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* MOBILE SLIDER — hamesha saare testimonials (See More ka koi asar nahi) */}
          <Slider {...settings} className="for-mobile-only">
            {items.map((item) => (
              <div key={item.video}>
                <div
                  className="vt-card"
                  onClick={() => setActiveVideo(item.video)}
                >
                  <img src={item.img} alt={item.name} />

                  {/* PLAY BUTTON */}
                  <div className="playBtntest"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"></path></svg></div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* POPUP */}
      {activeVideo && (
        <div className="vt-popup" onClick={() => setActiveVideo(null)}>
          <div
            className="vt-popup-content"
            onClick={(e) => e.stopPropagation()}
          >
            <video src={activeVideo} controls autoPlay />
          </div>
        </div>
      )}
    </>
  );
}