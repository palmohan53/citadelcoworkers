import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faXTwitter, faLinkedinIn, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faLocationDot, faPhone, faEnvelope, faArrowRight } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  const socialLinks = [
    { name: "Facebook", url: "https://www.facebook.com/citadelcoworkers", icon: faFacebookF },
    { name: "X", url: "https://twitter.com/citadelcoworker", icon: faXTwitter },
    { name: "LinkedIn", url: "https://www.linkedin.com/company/96461265/admin/feed/posts/", icon: faLinkedinIn },
    { name: "YouTube", url: "https://www.youtube.com/@CitadelCoworkers", icon: faYoutube },
  ];

  return (
    <>
      <footer className="citadel-footer">
        <div className="container">
          <div className="row citadel-footer-main">
            <div className="col-lg-4 col-md-6 col-12 footer-brand">
              <Link to="/" className="footer-logo">
                <img src="/images/logo-new-white.png" alt="Citadel Coworkers" width="180" height="60" loading="eager" decoding="async" />
              </Link>
              <p className="footer-description">
                Boost your business with our innovative outsourcing services. Elevate growth and productivity in a community designed for forward-thinkers.
              </p>
              <div className="footer-social-section">
                <h4>Follow Us</h4>
                <div className="footer-social-icons">
                  {socialLinks.map((social) => (
                    <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name} className="footer-social-icon">
                      <FontAwesomeIcon icon={social.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-2 col-md-6 col-12 footer-column">
              <div className="footer-heading">Why Citadel Coworkers</div>
              <ul className="footer-link-list">
                <li><Link to="/about-citadel-advantage">Citadel Advantage</Link></li>
                <li><Link to="/how-does-citadel-works">How Does Citadel Works</Link></li>
                <li><Link to="/your-offshore-office-in-india">Your Offshore Office in India</Link></li>
                <li><Link to="/data-security">Data Security at Citadel</Link></li>
                <li><Link to="/working-remotely">Working Remotely</Link></li>
                <li><Link to="/why-ccw">Why Citadel Coworkers</Link></li>
                  <li><Link to="/outsourcingPainPoints">Outsourcing Pain Points</Link></li>
              </ul>
            </div>

            <div className="col-lg-2 col-md-6 col-12 footer-column">
              <div className="footer-heading">Policy</div>
              <ul className="footer-link-list">
                <li><Link to="/refund-policy">Refund Policy</Link></li>
                <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                <li><Link to="/cookie-policy">Cookie Policy</Link></li>
                <li><Link to="/citadel-coworkers-user-agreement">User Agreement</Link></li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-6 col-12 footer-column">
              <div className="footer-heading">Get In Touch</div>
              <div className="footer-contact-item">
                <div className="footer-contact-icon"><FontAwesomeIcon icon={faLocationDot} /></div>
                <div><h5>Location</h5><p>HN – 59 Sector -62 Noida 201309</p></div>
              </div>
              <div className="footer-contact-item">
                <div className="footer-contact-icon"><FontAwesomeIcon icon={faPhone} /></div>
                <div><h5>Phone</h5><a href="tel:+19294707990">+19294707990</a></div>
              </div>
              <div className="footer-contact-item">
                <div className="footer-contact-icon"><FontAwesomeIcon icon={faEnvelope} /></div>
                <div><h5>Mail Us</h5><a href="mailto:sales@citadelcoworkers.com">sales@citadelcoworkers.com</a></div>
              </div>
            </div>
          </div>

       
        </div>

        <div className="citadel-copyright">
          <div className="container">
            <div className="copyright-inner">
              <p>Copyright © 2009-2026. All Rights Reserved | All content on this website belongs to Citadel Coworkers LLP &amp; Virtual Assistant 24x7 LLC USA and is copyright protected.</p>
              <div className="copyright-social">
                {socialLinks.map((social) => (
                  <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                    <FontAwesomeIcon icon={social.icon} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
      
        .citadel-footer{background:#252c37;color:#fff;padding-top:75px;font-family:inherit;padding-bottom:0px;}
        .citadel-footer-main{padding-bottom:55px;row-gap:40px}
        .footer-logo{display:inline-block;margin-bottom:20px}
        .footer-logo img{width:180px;max-width:100%;height:auto;object-fit:contain}
        .footer-description{color:#c4c9d1;font-size:15px;line-height:1.75;max-width:380px;margin:0 0 28px}
        .footer-social-section h4{color:#fff;font-size:23px;font-weight:700;margin:0 0 18px;padding-left:14px;border-left:5px solid #204ecf}
        .footer-social-icons{display:flex;align-items:center;gap:13px;flex-wrap:wrap}
        .footer-social-icon{width:52px;height:52px;display:flex;justify-content:center;align-items:center;color:#fff!important;background:#343d4a;border:1px solid rgba(255,255,255,.16);border-radius:12px;font-size:23px;text-decoration:none!important;transition:all .3s ease}
        .footer-social-icon:hover{background:#204ecf;border-color:#204ecf;color:#18232d!important;transform:translateY(-5px);box-shadow:0 8px 22px rgba(0,204,131,.25)}
        .footer-column{padding-left:25px}
        .footer-heading{color:#fff;font-size:20px;font-weight:600;margin-bottom:30px;padding-bottom:15px;position:relative}
        .footer-heading:after{content:"";position:absolute;left:0;bottom:0;width:65px;height:4px;border-radius:5px;background:#204ecf}
        .footer-link-list{padding:0;margin:0;list-style:none}
        .footer-link-list li{margin-bottom:15px}
        .footer-link-list li a{color:#c4c9d1!important;font-size:15px;text-decoration:none!important;transition:all .3s ease;display:inline-block}
        .footer-link-list li a:hover{color:#204ecf!important;padding-left:5px}
        .footer-contact-item{display:flex;align-items:flex-start;gap:15px;margin-bottom:23px}
        .footer-contact-icon{min-width:48px;height:48px;display:flex;align-items:center;justify-content:center;background:#204ecf1c;border-radius:12px;color:#204ecf;font-size:20px}
        .footer-contact-item h5{color:#fff;font-size:16px;font-weight:600;margin:0 0 5px}
        .footer-contact-item p,.footer-contact-item a{color:#c4c9d1!important;font-size:14px;line-height:1.6;margin:0;text-decoration:none!important;overflow-wrap:anywhere}
        .footer-contact-item a:hover{color:#204ecf!important}
        .footer-cta{display:flex;align-items:center;justify-content:space-between;gap:25px;padding:28px 35px;margin-bottom:45px;border:1px solid rgba(0,204,131,.65);border-radius:14px;background:linear-gradient(100deg,rgba(0,204,131,.12),rgba(255,255,255,.025))}
        .footer-cta-content{display:flex;align-items:center;gap:22px}
        .footer-cta-icon{min-width:65px;width:65px;height:65px;border:1px solid #204ecf;border-radius:14px;display:flex;align-items:center;justify-content:center;color:#204ecf;font-size:25px}
        .footer-cta h3{color:#fff;font-size:25px;font-weight:700;margin:0 0 7px}
        .footer-cta p{color:#c4c9d1;font-size:16px;margin:0}
        .footer-cta-button{display:inline-flex;align-items:center;justify-content:center;gap:14px;background:#204ecf;color:#14252a!important;padding:17px 25px;border-radius:50px;font-size:15px;font-weight:700;text-decoration:none!important;white-space:nowrap;transition:all .3s ease}
        .footer-cta-button:hover{background:#fff;color:#14252a!important;transform:translateY(-3px);box-shadow:0 8px 20px rgba(0,204,131,.2)}
        .citadel-copyright{border-top:1px solid rgba(255,255,255,.12);padding:22px 0;background:rgba(0,0,0,.08)}
        .copyright-inner{display:flex;align-items:center;justify-content:space-between;gap:25px}
        .copyright-inner p{color:#c4c9d1;font-size:13px;line-height:1.7;margin:0;max-width:750px}
        .copyright-social{display:flex;gap:12px}
        .copyright-social a{width:42px;height:42px;border-radius:50%;display:flex;justify-content:center;align-items:center;background:#343d4a;color:#fff!important;font-size:18px;text-decoration:none!important;transition:all .3s ease}
        .copyright-social a:hover{background:#204ecf;color:#18232d!important;transform:translateY(-3px)}
        @media(max-width:991px){.citadel-footer{padding-top:55px}.footer-column{padding-left:15px}.footer-cta{padding:25px}.footer-cta h3{font-size:21px}}
        @media(max-width:767px){.citadel-footer{padding-top:45px}.citadel-footer-main{padding-bottom:30px;row-gap:35px}.footer-column{padding-left:12px}.footer-heading{margin-bottom:22px}.footer-social-icons{gap:12px}.footer-social-icon{width:48px;height:48px}.footer-cta{flex-direction:column;align-items:flex-start;padding:22px;margin-bottom:30px}.footer-cta-content{gap:15px}.footer-cta-icon{min-width:48px;width:48px;height:48px;font-size:19px}.footer-cta h3{font-size:19px}.footer-cta p{font-size:14px}.footer-cta-button{width:100%;padding:15px;white-space:normal}.copyright-inner{flex-direction:column;align-items:flex-start}.copyright-social{margin-top:10px}}
      `}</style>
    </>
  );
};

export default Footer;