import React, {useEffect} from "react";
import ContactForm from "../Component/ContactForm";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { faMapLocationDot, faBusinessTime, faHeadset, faWandMagicSparkles, faHourglass, faUsersViewfinder, faLandmark, faBuilding, faGlobe, faArrowRight} from '@fortawesome/free-solid-svg-icons';
import VideoTestimonial  from "../Component/VideoTestimonial";
const officeStyles = `
/* Contact page – "Our Offices" section */
.officeSection {
    --office-accent: #0d6efd;      /* apne brand color se replace karein */
    --office-dark: #0f1d3a;
    --office-muted: #5b6475;
    margin-top: 72px;
    padding: 56px 40px;
    border-radius: 24px;
    background: linear-gradient(180deg, #f5f8ff 0%, #ffffff 100%);
}

.officeHeading {
    text-align: center;
    margin-bottom: 40px;
}

.officeEyebrow {
    display: inline-block;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--office-accent);
    margin-bottom: 8px;
}

.officeHeading h2 {
    font-size: 34px;
    font-weight: 700;
    color: var(--office-dark);
    margin: 0;
}

.officeCard {
    position: relative;
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 28px 26px 24px;
    background: #ffffff;
    border: 1px solid #e6ebf5;
    border-radius: 18px;
    box-shadow: 0 6px 24px rgba(15, 29, 58, 0.06);
    overflow: hidden;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.officeCard::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--office-accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
}

.officeCard:hover {
    transform: translateY(-6px);
    border-color: transparent;
    box-shadow: 0 16px 40px rgba(15, 29, 58, 0.12);
}

.officeCard:hover::before {
    transform: scaleX(1);
}

.officeCardTop {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
}

.officeIcon {
    width: 52px;
    height: 52px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
    font-size: 22px;
    color: var(--office-accent);
    background: rgba(13, 110, 253, 0.1);
    transition: background 0.25s ease, color 0.25s ease;
}

.officeCard:hover .officeIcon {
    background: var(--office-accent);
    color: #ffffff;
}

.officeTag {
    font-size: 12px;
    font-weight: 600;
    padding: 6px 12px;
    border-radius: 999px;
    color: var(--office-dark);
    background: #eef2fa;
}

.officeCard h3 {
    line-height: 1.3;
    font-size: 20px;
    font-weight: 700;
    color: var(--office-dark);
    margin-bottom: 10px;
}

.officeCompany {
    font-weight: 600;
    color: var(--office-dark);
    margin-bottom: 4px;
}

.officeAddress {
    font-size: 15px;
    line-height: 1.7;
    color: var(--office-muted);
    margin-bottom: 20px;
}

.officeLink {
    margin-top: auto;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 600;
    color: var(--office-accent);
    text-decoration: none;
}

.officeLink svg {
    font-size: 12px;
    transition: transform 0.2s ease;
}

.officeLink:hover svg {
    transform: translateX(4px);
}

@media (max-width: 767px) {
    .officeSection {
        margin-top: 48px;
        padding: 40px 18px;
        border-radius: 18px;
    }
    .officeHeading h2 {
        font-size: 26px;
    }
}
`;

const offices = [
    {
        tag: "Registered Office",
        title: "Delhi, India",
        icon: faLandmark,
        lines: ["T-3669, Raja Park,", "Delhi – 110034, India."],
    },
    {
        tag: "Corporate Office",
        title: "Noida, India",
        icon: faBuilding,
        company: "Citadel Coworkers LLP",
        lines: ["6th Floor, Galaxy Blue Sapphire Plaza,", "Plot No. C-03, Greater Noida West Road,", "Sector 4, Greater Noida West,", "Uttar Pradesh – 201309"],
    },
    {
        tag: "US Office",
        title: "Charlotte, USA",
        icon: faGlobe,
        lines: ["1725 Courtney Landing Drive, Apt 1207,", "Charlotte, NC 28217, USA"],
    },
];

const Contact = () => {
    useEffect(() => {
        window.scrollTo(0, 0)
      }, [])
    return(
        <React.Fragment>
            <HelmetProvider>
                <Helmet>
                    <title>Contact Us - Citadel CoWorkers™</title>
                    <meta name="description" content="We&#039;re a leader in IT and virtual assistant solutions tailored to enhance your business operations. Partner with Citadel to elevate your business with cost-effective and exceptional customer service." />
                    <link rel="canonical" href={window.location.href} />
                </Helmet>
            <section className="innerBanner">
                {/* <img src="/images/contact-banner.jpg" alt=""/> */}
                <div className="innerBannerContent">
                    <h1>Contact Us</h1>
                </div>
                <div className="bannerOvelay"></div>
            </section>
            <ContactForm />
            <section className="contactArea">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-7 col-12">
                            <div className="contentContent">
                                <div className="sectionHeading min-width-100 mb-4">
                                    <h2>Why Choose Us</h2>
                                </div>
                                <div className="detWrp">
                                    <div className="detIco"><FontAwesomeIcon icon={faHeadset} /></div>
                                    <div className="detName">
                                        <h4>Personalized Virtual Assistance</h4>
                                        <p>Discover tailored support from experienced virtual assistants. Enhance productivity and focus on your business growth.</p>
                                    </div>
                                </div>
                                <div className="detWrp">
                                    <div className="detIco"><FontAwesomeIcon icon={faWandMagicSparkles} /></div>
                                    <div className="detName">
                                        <h4>Flexible Service Options</h4>
                                        <p>With our adaptable service plans, including month-to-month contracts, you get the help you need without long-term commitments.</p>
                                    </div>
                                </div>
                                <div className="detWrp">
                                    <div className="detIco"><FontAwesomeIcon icon={faUsersViewfinder} /></div>
                                    <div className="detName">
                                        <h4>Diverse Skill Set</h4>
                                        <p>Whether it's administrative tasks, customer support, or digital marketing, our assistants have the expertise you seek.</p>
                                    </div>
                                </div>
                                <div className="detWrp">
                                    <div className="detIco"><FontAwesomeIcon icon={faHourglass} /></div>
                                    <div className="detName">
                                        <h4>Reliable Support Across Time Zones</h4>
                                        <p>Our Indian virtual assistants are available round the clock, ensuring that your business receives uninterrupted assistance.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5 col-12 bg_light_1 contactPageContent">
                            <div className="contectContent">
                                <div className="d-flex gap-4">
                                    <FontAwesomeIcon icon={faMapLocationDot} />
                                    <div className="d-block">
                                        <h3>Registered Office – Delhi</h3>
                                        <p>T-3669, Raja Park,<br/>Delhi – 110034, India.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="contectContent">
                                <div className="d-flex gap-4">
                                    <FontAwesomeIcon icon={faHeadset} />
                                    <div className="d-block">
                                        <h3>Chat with Team</h3>
                                        <p>Call Us 24×7: <a href="tel:+19294707990">+19294707990</a></p>
                                        <p>Write Us <a href="mailto:sales@citadelcoworkers.com">sales@citadelcoworkers.com</a></p>
                                    </div>
                                </div>
                            </div>
                            <div className="contectContent">
                                <div className="d-flex gap-4">
                                    <FontAwesomeIcon icon={faBusinessTime} />
                                    <div className="d-block">
                                        <h3>Get In Touch</h3>
                                        <p>Monday-Friday: 8:00 to 6:00<br/>
                                        Close on Saturday, Sunday</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* <div className="col-lg-4 col-12">
                            <div className="contectContent">
                                <h3>Support</h3>
                                <div className="d-flex gap-3">
                                    <FontAwesomeIcon icon={faHeadset} />
                                    <div className="d-block">
                                        <p>Call Us 24×7: <a href="tel:+1 (646) -583-0053">+1 (646) -583-0053</a></p>
                                        <p>Write Us <a href="mailto:sales@citadelcoworkers.com">sales@citadelcoworkers.com</a></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-12">
                            <div className="contectContent">
                                <h3>Get In Touch</h3>
                                <div className="d-flex gap-3">
                                    <FontAwesomeIcon icon={faBusinessTime} />
                                    <div className="d-block">
                                        <p>Monday-Friday: 8:00 to 6:00<br/>
                                        Close on Saturday, Sunday</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-12">
                            <div className="contectContent">
                                <h3>India</h3>
                                <div className="d-flex gap-3">
                                    <FontAwesomeIcon icon={faMapLocationDot} />
                                    <div className="d-block">
                                        <p>10th Floor, B28, Manaar Tower, <br/>Sector 132, Noida, Uttar Pradesh 201304 🇮🇳</p>
                                    </div>
                                </div>
                            </div>
                        </div> 
                        <div className="col-lg-6 col-12">
                            <div className="contectContent">
                                <h3>USA</h3>
                                <div className="d-flex gap-3">
                                    <FontAwesomeIcon icon={faMapLocationDot} />
                                    <div className="d-block">
                                        <p>USA - 1725 Courtney landing Drive Apt 1207 Charlotte, <br/>NC, 28217 USA 🇺🇸</p>
                                    </div>
                                </div>
                            </div>
                        </div>*/}
                    </div>
<VideoTestimonial></VideoTestimonial>
                    <style>{officeStyles}</style>
                    <div className="officeSection">
                        <div className="officeHeading">
                            <span className="officeEyebrow">Where to find us</span>
                            <h2>Our Offices</h2>
                        </div>
                        <div className="row g-4">
                            {offices.map((office) => (
                                <div className="col-lg-4 col-md-6 col-12" key={office.title}>
                                    <div className="officeCard">
                                        <div className="officeCardTop">
                                            <span className="officeIcon"><FontAwesomeIcon icon={office.icon} /></span>
                                            <span className="officeTag">{office.tag}</span>
                                        </div>
                                        <h3>{office.title}</h3>
                                        {office.company && <p className="officeCompany">{office.company}</p>}
                                        <p className="officeAddress">
                                            {office.lines.map((line, i) => (
                                                <React.Fragment key={i}>{line}{i < office.lines.length - 1 && <br/>}</React.Fragment>
                                            ))}
                                        </p>
                                        <a className="officeLink" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.lines.join(', '))}`} target="_blank" rel="noopener noreferrer">
                                            Get Directions <FontAwesomeIcon icon={faArrowRight} />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            </HelmetProvider>
        </React.Fragment>
    )
};

export default Contact;