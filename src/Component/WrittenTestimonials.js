
import Slider from "react-slick";

const reviews = [
  {
    name: "Dr. Lauren Mitchell",
    role: "USA",
    avatar:
      "https://virtualassistant24x7.com/wp-content/uploads/2026/08/Dr.-Lauren-Mitchell.jpg",
    imgreview: "/images/star5.webp",
    title:
      "Prospective Patients Kept Choosing Competitors With Fewer, Faster-Answered Reviews",
    smalltext: "Multi-Provider Dental Group",
    experienceDate: "March 17, 2025",
    review:
      "We had more reviews than every competitor nearby but responded to almost none of them. Our dedicated ORM specialist built a response workflow and our conversion rate from Google Business Profile visits improved within the first quarter.",
  },
  {
    name: "Ryan Foster",
    role: "USA",
    avatar:
      "https://virtualassistant24x7.com/wp-content/uploads/2026/08/New-Project-19.webp",
    imgreview: "/images/star5.webp",
    title:
      "A Single Review-Bombing Incident Was Dominating Our Search Results",
    smalltext: "Multi-Location Restaurant Group",
    experienceDate: "March 17, 2025",
    review:
      "A coordinated wave of fake reviews after a staffing dispute buried five years of goodwill in a week. Our specialist flagged the fake reviews for platform removal, launched a genuine review generation push, and our rating recovered within six weeks.",
  },
  {
    name: "Edward Harrison",
    role: "UK",
    avatar:
      "https://virtualassistant24x7.com/wp-content/uploads/2026/08/New-Project-17.webp",
    imgreview: "/images/star5.webp",
    title:
      "Our Founder's Name Was Returning Years-Old Controversy Before Anything Current",
    smalltext: "B2B SaaS Startup",
    experienceDate: "March 17, 2025",
    review:
      "Every investor call started with a Google search of our founder's name, and old, unrelated coverage outranked anything current. CCW's digital PR and suppression work moved our own content and recent press to page one within four months.",
  },
  {
    name: "Daniel Mitchell",
    role: "Australia",
    smalltext: "Professional Services Firm",
    avatar:
      "https://virtualassistant24x7.com/wp-content/uploads/2026/07/s-19.webp",
    imgreview: "/images/star5.webp",
    title: "Perplexity Was Describing Our Firm With Outdated Facts",
    experienceDate: "March 17, 2025",
    review:
      "AI assistants were citing a years-old version of our service line and pricing. CCW's team corrected our entity footprint across the web, refreshed our cornerstone pages with dated, sourced facts, and now monitors how every major platform describes us month to month.",
  },
  {
    name: "Charlotte Bennett",
    role: "UK",
    avatar:
      "https://virtualassistant24x7.com/wp-content/uploads/2026/07/New-Project-14.webp",
    imgreview: "/images/star5.webp",
    title:
      "AI Overviews Was Not Mentioning Us While Answering Questions",
    smalltext: "D2C Skincare Brand",
    experienceDate: "March 17, 2025",
    review:
      "Google's AI Overviews covered our category's biggest questions while citing publishers, not brands. After schema implementation and question-led restructuring of our education hub, our pages began earning Overview citations on our highest-intent queries.",
  },
  {
    name: "Daniel Forsyth",
    role: "Australia",
    avatar:
      "https://virtualassistant24x7.com/wp-content/uploads/2026/04/Matthew-Brooks.webp",
    imgreview: "/images/star5.webp",
    title: "Great Concept But Incomplete Player Experience",
    smalltext: "Indie Game Studio",
    experienceDate: "March 17, 2025",
    review:
      "With no dedicated game designer on the team, the studio faced launch without a GDD, a designed onboarding flow or a cohesive UI system. CCW embedded a game designer and UI designer from pre-production through to ship. They launched on schedule and players specifically called out the polish in their reviews.",
  },
  {
    name: "Ethan Brooks",
    role: "USA",
    avatar:
      "https://virtualassistant24x7.com/wp-content/uploads/2026/07/New-Project-13.webp",
    imgreview: "/images/star5.webp",
    title:
      "ChatGPT Was Recommending Every Competitor Except Us",
    smalltext: "B2B SaaS Platform",
    experienceDate: "March 17, 2025",
    review:
      "Vendor-comparison prompts named three rivals and never us, even though we outranked them on Google. CCW's GEO specialist rebuilt our comparison pages answer-first, fixed our entity data and grew our review footprint and within a quarter we were appearing in the majority of our tracked shortlist prompts.",
  },
  {
    name: "Michael Torres",
    role: "UK",
    avatar:
      "https://virtualassistant24x7.com/wp-content/uploads/2026/06/New-Project-12.webp",
    imgreview: "/images/star5.webp",
    title:
      "The Logo Was Built, But The Animation Strategy Wasn’t",
    smalltext: "Fintech Startup",
    experienceDate: "March 17, 2025",
    review:
      "Our founding team had invested in a strong static identity but had no motion design capability and no brief for how the logo should behave across YouTube, social and pitch decks. CCW designed the animated logo, built the YouTube intro sequence and delivered the full social animation package. Giving the brand the motion language it needed before launch day.",
  },
];

export default function WrittenTestimonials() {
  const reviewSlider = {
    dots: true,
    arrows: false,
    infinite: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="written-testimonials ts-wrap">
      <style>{`
        .written-testimonials {
          padding: 60px 0;
        }

        .written-testimonials .ts-heading {
          text-align: center;
          margin-bottom: 35px;
        }

        .written-testimonials .ts-heading h2 {
          margin: 0 0 12px;
        }

        .written-testimonials .ts-heading p {
          margin: 0;
        }

        .written-testimonials .review-slider .card-ne {
          height: 100%;
          padding: 10px;
          box-sizing: border-box;
        }

        .written-testimonials .review-card {
          background: #fff;
          border: 1px solid #e8e8e8;
          border-radius: 18px;
          padding: 28px;
          transition: transform .35s, box-shadow .35s;
          height: 100%;
          box-sizing: border-box;
        }

        .written-testimonials .review-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 50px rgba(0,0,0,.08);
        }

        .written-testimonials .review-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          border-bottom: 1px solid #eee;
          padding-bottom: 18px;
        }

        .written-testimonials .review-user {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .written-testimonials .review-avatar {
          width: 58px;
          height: 58px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
        }

        .written-testimonials .review-user h4 {
          margin: 0;
          font-size: 18px;
          color: #111;
        }

        .written-testimonials .review-user span {
          display: block;
          margin-top: 4px;
          font-size: 14px;
          color: #777;
        }

        .written-testimonials .stars {
          margin: 18px 0 10px;
        }

        .written-testimonials .stars img {
          width: 120px;
          max-width: 100%;
          height: auto;
        }

        .written-testimonials .review-card h3 {
          font-size: 18px;
          margin: 5px 0 12px;
          color: #111;
          line-height: 1.4;
        }

        .written-testimonials .review-card p {
          white-space: pre-line;
          line-height: 1.8;
          color: #444;
          margin: 0;
          overflow-wrap: anywhere;
        }

        .written-testimonials .review-bottom {
          margin-top: 25px;
          padding-top: 18px;
          border-top: 1px solid #ececec;
        }

        .written-testimonials .review-bottom span {
          display: inline-block;
          font-size: 14px;
          color: #666;
          background: #e7e7e6;
          padding: 7px 10px;
          border-radius: 7px;
        }

        .written-testimonials .review-slider .slick-dots {
          bottom: -35px;
        }

        .written-testimonials .review-slider .slick-list {
          margin: 0 -2px;
        }

        @media (max-width: 767px) {
          .written-testimonials {
            padding: 40px 0 55px;
          }

          .written-testimonials .ts-heading {
            margin-bottom: 25px;
          }

          .written-testimonials .review-card {
            padding: 22px;
          }

          .written-testimonials .review-card h3 {
            font-size: 17px;
          }
        }
      `}</style>

      <div className="container">
        <div className="ts-heading sectionHeading text-center">
          <h2>What Our Clients Say About Us</h2>
          <p>
            Hear from businesses that partnered with Citadel Coworkers.
          </p>
        </div>

        <Slider {...reviewSlider} className="review-slider pp-slider">
          {reviews.map((r, i) => (
            <div key={i} className="card-ne">
              <div className="review-card">
                <div className="review-top">
                  <div className="review-user">
                    <img
                      src={r.avatar.trim()}
                      className="review-avatar"
                      alt={r.name}
                    />
                    <div>
                      <h4>{r.name}</h4>
                      <span>{r.role}</span>
                    </div>
                  </div>
                </div>

                <div className="stars">
                  <img src={r.imgreview} alt="5 stars" />
                </div>

                <h3>{r.title}</h3>
                <p>{r.review}</p>

                <div className="review-bottom">
                  <span>
                    <strong>{r.smalltext}</strong>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
