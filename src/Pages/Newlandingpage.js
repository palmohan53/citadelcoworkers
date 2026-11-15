
import React, { useState, useEffect, useRef,lazy } from "react";
import axios from "axios";
import API_HOST from "../config/APIHost";
import API_ENDPOINTS from "../config/APIEndPoints";
import Slider from "react-slick";
import WrittenTestimonials from "../Component/WrittenTestimonials";
import VideoTestimonial from "../Component/VideoTestimonial";
import { Helmet } from "react-helmet-async";
const ContactFormDM = lazy(() => import("../Component/ContactFormDMlandingpage"));

const TestimonialsTabs = lazy(() =>
  import("../Component/Testimonialstabs")
);
 const steps = [
    {
      number: "01.",
      title: "DISCOVERY",
      description:
        "We audit your current marketing across SEO, paid, content and social and yes, what AI already says about you to find out where you're actually losing customers.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "Marketing team collaborating during a discovery session",
      cta: "Book Your Free Discovery Call",
      href: "#contact",
    },
    {
      number: "02.",
      title: "STRATEGIZE",
      description:
        "We build one coordinated plan across every channel that matters for your business, not a patchwork of disconnected tactics.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "Team planning marketing strategy around a desk",
      cta: "Build My Marketing Strategy",
      href: "#contact",
    },
    {
      number: "03.",
      title: "CREATE & LAUNCH",
      description:
        "Our in-house team produces the video, content, graphics, and campaigns to bring the plan to life, nothing outsourced, nothing delayed.",
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "Creative team working together on campaign execution",
      cta: "Launch Your Campaigns",
      href: "#contact",
    },
    {
      number: "04.",
      title: "REPORT & OPTIMIZE",
      description:
        "You get one monthly report across every channel including where you now show up in AI answers and we keep adjusting from there.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "Marketing performance analytics dashboard",
      cta: "See How We Measure Growth",
      href: "#contact",
    },
  ];
  const data = [

    {
    title: "Social Media Posts",
   icon: (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="5" y="5" width="14" height="14" rx="2"/>
    <path d="M9 9h6"/>
    <path d="M9 13h6"/>
    <path d="M9 17h3"/>
  </svg>
),
    portfolio: [
       {
        image: "/images/Portfolio/SocialPost/Cosmo clay dishes.webp",
        title: "Virtual",
        category: "Appetizing food photography for recipes",
        desc: "Shot recipe photography for a BBQ sauce brand",
         color:"#c2ffe2",
      },
        {
        image: "/images/Portfolio/SocialPost/Melanie Wenzel (1).webp",
        title: "Citadel",
        category: "Social Media",
        desc: "Captured calming lifestyle shots for a wellness retreat's promotion",
         color:"#9f1fd1",
      }

      ,
        {
        image: "/images/Portfolio/SocialPost/spacevogues Furniture 2 (2).webp",
        title: "Citadel",
        category: "Social Media",
        desc: "Captured luxury interior photography for an interior design firm",
         color:"#1f99d1",
      }
       ,
         {
        image: "/images/Portfolio/SocialPost/kosmos clay OPffer.webp",
        title: "Citadel",
        category: "Social Media",
        desc: "Ran seasonal discount promotions for a BBQ sauce brand",
         color:"#c976a6",
      },
        {
        image: "/images/Portfolio/SocialPost/CCW Festive.webp",
        title: "Festive greetings across major global holidays",
        category: "CCW Festive",
        desc: "Created festive greeting posts for a workforce solutions brand",
          color:" #d6a1c9",
      },
      ,
      {
        image: "/images/Portfolio/SocialPost/adinath (4) (1).webp",
        title: "adinath",
        category: "Social Media",
        desc: "Mixed technical tips with light memes for a busbar manufacturer",
        color:"#dce2ff",
      },
    
      {
        image: "/images/Portfolio/SocialPost/CCW1 (1).webp",
        title: "CCW1 (1)",
        category: "CCW1 (1)",
        desc: "Designed LinkedIn carousels to build credibility for a staffing agency",
         color:"#ceb2b2",
      },
     

        {
        image: "/images/Portfolio/SocialPost/Dummy den.webp",
        title: "Dummy den",
        category: "Dental service promotions for families",
        desc: "Built promotional posts for a dental clinic's family services",
         color:"#99acff",
      },
         {
        image: "/images/Portfolio/SocialPost/Dummy.webp",
        title: "nsurance service ads for protection",
        category: "Social Media",
        desc: "Put together ad creatives for an insurance provider's protection plans",
         color:"#1f40d1",
      },
         {
        image: "/images/Portfolio/SocialPost/dummyback.webp",
        title: "Citadel",
        category: "Social Media",
        desc: "Crafted awareness posts on common conditions for a health & wellness brand",
         color:"#87be8e",
      }
      ,
         {
        image: "/images/Portfolio/SocialPost/kamla rocks (1).webp",
        title: "Citadel",
        category: "Social Media",
        desc: "Styled product photography for a jewelry brand's lifestyle campaign",
         color:"#449cbe",
      }
     
      ,
         {
        image: "/images/Portfolio/SocialPost/kosmos clay.webp",
        title: "Citadel",
        category: "Social Media",
        desc: "Developed recipe posts featuring products for a BBQ sauce brand",
         color:"#1f40d1",
      },
       
         {
        image: "/images/Portfolio/SocialPost/NG-.webp",
        title: "Citadel",
        category: "Social Media",
        desc: "Delivered patient awareness posts for a vascular health clinic",
         color:"#1fd1d1",
      }
      
      
    
       ,
         {
        image: "/images/Portfolio/SocialPost/spacevogues Furniture (1).webp",
        title: "Citadel",
        category: "Social Media",
        desc: "Highlighted kitchen designs and trends for a furniture brand",
         color:"#1fd196",
      }
      ,
       
         {
        image: "/images/Portfolio/SocialPost/VASEo (1).webp",
        title: "Citadel",
        category: "Social Media",
        desc: "Rolled out bold self-promotional ads for a digital marketing agency",
         color:"#1f7bd1",
      }
    ]
  },
  {
    title: "Reels & Videos",
icon: (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="5" width="20" height="14" rx="3"/>
    <polygon points="10 9 16 12 10 15 10 9"/>
  </svg>
),
    portfolio: [
                {
  type: "video",
  video: "/images/Portfolio/Videomarkting/dobe (3).mp4",
  thumbnail: "/images/Portfolio/Videomarkting/laptop.webp",
  title: "Waliza",
  desc: "Filmed a talking-head video explaining services for a workforce solutions brand",
  color: "#4f8df5"
},
                  {

  type: "video",
  video: "/images/Portfolio/Videomarkting/dobe-new.mp4",
  thumbnail: "/images/Portfolio/Videomarkting/dobe-new.webp",
  title: "Kosmovideo1",
  desc: "Produced a software tutorial video for a creative tools platform",
  color: "#4f8df5"
},
       {
  type: "video",
  video: "/images/Portfolio/Videomarkting/50hour.mp4",
  thumbnail: "/images/Portfolio/Videomarkting/50hour.webp",
  title: "Videomarkting",
  desc: "Made a relatable reel on admin struggles for an SEO service provider",
  color: "#4f8df5"
},                       {
  type: "video",
  video: "/images/Portfolio/Videomarkting/coral.mp4",
  thumbnail: "/images/Portfolio/Videomarkting/corel.webp",
  title: "Kosmovideo1",
  desc: "Created a tech walkthrough video for a productivity tools brand",
  color: "#4f8df5"
},
      {
  type: "video",
  video: "/images/Portfolio/Videomarkting/poonamvideo.mp4",
  thumbnail: "/images/Portfolio/Videomarkting/poonam.webp",
  title: "Videomarkting",
  desc: "Produced an explainer video for a workforce solutions brand's offerings",
  color: "#4f8df5"
},               {
  type: "video",
  video: "/images/Portfolio/Videomarkting/Kosmovideo1.mp4",
  thumbnail: "/images/Portfolio/Videomarkting/Kosmovideo1.webp",
  title: "Kosmovideo1",
  desc: "Filmed a fun recipe video for a BBQ sauce brand",
  color: "#4f8df5"
},
       {
  type: "video",
  video: "/images/Portfolio/Videomarkting/tab.mp4",
  thumbnail: "/images/Portfolio/Videomarkting/tab.webp",
  title: "ccw",
  desc: "Created a calming retreat video for a wellness retreat",
  color: "#4f8df5"
},
                  {
  type: "video",
  video: "/images/Portfolio/Videomarkting/spacevoug.mp4",
  thumbnail: "/images/Portfolio/Videomarkting/spacevoug.webp",
  title: "SpaceVoug",
  desc: "Showcased sleek appliances inside a modern kitchen for a home appliance brand",
  color: "#4f8df5"
},
   
           {
  type: "video",
  video: "/images/Portfolio/Videomarkting/kosmovideobrown.mp4",
  thumbnail: "/images/Portfolio/Videomarkting/kosmo1.webp",
  title: "kosmovideo",
  desc: "Put together a behind-the-scenes reel for a BBQ sauce brand",
  color: "#4f8df5"
},


   {
  type: "video",
  video: "/images/Portfolio/Videomarkting/kosmooffer.mp4",
  thumbnail: "/images/Portfolio/Videomarkting/kosmooffer.webp",
  title: "Videomarkting",
  desc: "Filmed a discount promo video for a BBQ sauce brand's retail partner",
  color: "#4f8df5"
},
          {
  type: "video",
  video: "/images/Portfolio/Videomarkting/space1.mp4",
  thumbnail: "/images/Portfolio/Videomarkting/space1.webp",
  title: "Videomarkting",
  desc: "Captured an interior walkthrough video for a hospitality business",
  color: "#4f8df5"
},

     {
  type: "video",
 video: "/images/Portfolio/Videomarkting/youtube-c (2).mp4",
  thumbnail: "/images/Portfolio/Videomarkting/youtube-.webp",
  title: "Email Marketing Campaign",
  desc: "Captured a fun fitness reel for a yoga studio",
  color: "#4f8df5"
},
  {
  type: "video",
  video: "/images/Portfolio/Videomarkting/virtual (2).mp4",
  thumbnail: "/images/Portfolio/Videomarkting/virtual (1).webp",
  title: "Videomarkting",
  desc: "Made a short video questioning manual SEO for an SEO service provider",
  color: "#4f8df5"
},
  


  
   {
  type: "video",
  video: "/images/Portfolio/Videomarkting/ccw (2).mp4",
  thumbnail: "/images/Portfolio/Videomarkting/ccw.webp",
  title: "Videomarkting",
  desc: "Created a quick-tip reel on social tools for a marketing agency",
  color: "#4f8df5"
},
 
     {
  type: "video",
  video: "/images/Portfolio/Videomarkting/yogaapp.mp4",
  thumbnail: "/images/Portfolio/Videomarkting/yogaapp.webp",
  title: "Videomarkting",
  desc: "Filmed a guided yoga video for a yoga app",
  color: "#4f8df5"
},   
     {
  type: "video",
  video: "/images/Portfolio/Videomarkting/residally (2).mp4",
  thumbnail: "/images/Portfolio/Videomarkting/residally.webp",
  title: "Videomarkting",
  desc: "Produced a relatable video on homesharing for a home-sharing platform",
  color: "#018d30"
},   
    ]
  },
  {

    
    title: "Content & Marketing",icon: (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 11v2"/>
    <path d="M6 10v4"/>
    <path d="M9 8l10-3v14l-10-3z"/>
    <path d="M6 14l2 5"/>
  </svg>
),
    portfolio: [
         {
         image: "/images/Portfolio/ContentMarketing/Ng servies.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Built educational health condition pages for a vascular health clinic"
      },
          {
        image: "/images/Portfolio/ContentMarketing/Ng homne.webp",
        title: "Ng homne",
        category: "homne",
        desc: "Designed a homepage blending media features for a vascular health clinic"
      },
        {
        image: "/images/Portfolio/ContentMarketing/blog seo (1).webp",
        title: "Carousel Designd",
        category: "bLOG CALEENDER CCW",
        desc: "Organized a blog calendar with ready SEO metadata for a workforce solutions brand",
         color:"#1f40d1",
      },
        {
        image: "/images/Portfolio/ContentMarketing/Interlinking.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Strengthened internal linking across blog content for a workforce solutions brand",
         color:"#1f40d1",
      },
       {
        image: "/images/Portfolio/ContentMarketing/Flashhiring (6).webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Wrote product pages explaining the platform for an AI hiring startup",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/Ng blog page (3).webp",
        title: "Landing Page Copy",
        category: "Content Marketing",
        desc: "Put together a medical blog with detailed patient articles for a vascular health clinic"
      },
        {
        image: "/images/Portfolio/ContentMarketing/adinath blog (2).webp",
        title: "Carousel Designd",
        category: "extra",
        desc: "Simplified a technical blog post for a busbar manufacturer",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/flashring.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked a full-year festival calendar with live status for an AI hiring startup"
      },
       {
        image: "/images/Portfolio/ContentMarketing/case (2).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Outlined a 12-month case study on outsourced billing"
      },
     {
        image: "/images/Portfolio/ContentMarketing/posting.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Managed a monthly content calendar for a staffing agency's social posts"
      },
       {
        image: "/images/Portfolio/ContentMarketing/KAMLA ROCKS BLOG (1) (1).webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Ran a personal-toned wellness blog with lead capture for a wellness brand",
         color:"#1f40d1",
      },
       {
        image: "/images/Portfolio/ContentMarketing/info.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Built an AI vs traditional hiring comparison graphic for an AI hiring platform",
         color:"#1f40d1",
      },
        {
        image: "/images/Portfolio/ContentMarketing/caseadi.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Created an SEO growth case study for a busbar manufacturer ",
         color:"#1f40d1",
      },
       {
        image: "/images/Portfolio/ContentMarketing/infogr.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Rolled out social media ad creatives for an SEO service provider",
         color:"#bf4feb",
      },
      {
        image: "/images/Portfolio/ContentMarketing/MIDSTART HOME(1).webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Built a trust-focused website for a real estate company",
         color:"#1f40d1",
      },
        {
        image: "/images/Portfolio/ContentMarketing/adcopies.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Designed a set of paid ad creatives for an SEO service provider",
         color:"#1f40d1",
      },
         {
        image: "/images/Portfolio/ContentMarketing/adinath (5).webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Ran a set of social media ad creatives for a busbar manufacturer",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/tRIGEN (3).webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Simplified service explanations on a website for a logistics company",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/adinath content calender.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Planned a color-coded weekly blog calendar for a busbar manufacturer",
         color:"#1f40d1",
      },
     
      {
        image: "/images/Portfolio/ContentMarketing/VAseo services(1).webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Highlighted the team on an SEO service provider's homepage",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/Kosmo blog.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Paired recipe content with product tie-ins for a BBQ sauce brand",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/Kosmos Q – E-commerce Product.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Built product bundle pages to drive conversions for a BBQ sauce brand",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/Kosmo home page (3).webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Crafted a founder-focused brand story page for a BBQ sauce brand",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/Cita del blog.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Shaped blog content like case studies for a staffing agency",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/kamla rocks blogs (1).webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Wrote warm, relatable blog content for a wellness brand",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/c (4) (1).webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Organized a full-year content calendar by category for a workforce solutions brand",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/adinath home.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Designed a homepage showcasing the full product range for a busbar manufacturer",
         color:"#1f40d1",
      },
      {
        image: "/images/Portfolio/ContentMarketing/Va seo home.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Outlined service packages clearly on an SEO provider's homepage",
         color:"#1f40d1",
      },
      
     
  
   
      
    ]
  },

  
    {
    title: "Email Marketing",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/email-blast-1.png",icon: (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 2L11 13"/>
    <path d="M22 2L15 22l-4-9-9-4 20-7z"/>
  </svg>
),
   portfolio: [
   
   
        {
       image: "/images/Portfolio/EmailMarketing/Email automation brunt orange.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Designed a welcome email series for an HR & benefits company",
         color:"#1f40d1",
      },
      {
       image: "/images/Portfolio/EmailMarketing/Offer citael.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Wrote a hiring-savings promo email for a workforce solutions agency",
         color:"#1f40d1",
      },
       {
       image: "/images/Portfolio/EmailMarketing/Citadel markting.webp",
        title: "Carousel Designd",
        category: "Social Media",
        desc: "Crafted a personalized outreach email for a workforce solutions agency",
         color:"#1f40d1",
      },
      {
     image: "/images/Portfolio/EmailMarketing/Custmore segment.webp",
        title: "Landing Page Copy",
        category: "Content Marketing",
        desc: "Segmented customer data for targeted emails for a staffing agency"
      },
      {
        image: "/images/Portfolio/EmailMarketing/Email copy.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Built email templates for recruitment campaigns for an AI hiring platform"
      }
      ,
      {
     image: "/images/Portfolio/EmailMarketing/Campaign Reports.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked email campaign performance on a dashboard for an AI hiring platform"
      },   {
    image: "/images/Portfolio/EmailMarketing/Adinath  Thak you (3).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Designed a clean payment confirmation email for a busbar manufacturer"
      }, {
      image: "/images/Portfolio/EmailMarketing/Audience Segmentation (2).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Explained audience segmentation visually for an SEO service provider"
      }
      , {
      image: "/images/Portfolio/EmailMarketing/Email automation for citadel.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Mapped an automated lead-nurturing email journey for a staffing agency"
      }
      , {
      image: "/images/Portfolio/EmailMarketing/black friday (1) (1).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Created a bold discount email for an SEO service provider"
      }
      , {
      image: "/images/Portfolio/EmailMarketing/adinath product lanuch.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Announced a product launch email for a busbar manufacturer"
      }
       , {
      image: "/images/Portfolio/EmailMarketing/dummy_ (1) (1).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Designed a stylish promotional email template for a jewelry brand"
      }
       , {
      image: "/images/Portfolio/EmailMarketing/VASeooffer.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Teased an exclusive pre-sale email for an SEO service provider"
      }
       , {
      image: "/images/Portfolio/EmailMarketing/Ng rest pass.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Designed a simple password reset email for a vascular health clinic"
      }
       , {
      image: "/images/Portfolio/EmailMarketing/Trigen (1).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Built a smooth verification email for a logistics company"
      }
       , {
      image: "/images/Portfolio/EmailMarketing/Dummy booking.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Detailed a booking confirmation email for a travel booking platform"
      }
       , {
      image: "/images/Portfolio/EmailMarketing/Ng ves.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Wrote a welcome email for new users for a vascular health clinic"
      }
        , {
      image: "/images/Portfolio/EmailMarketing/Flashring m.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Designed a clean account verification email for an AI hiring platform             "
      }
    ]
  },

  {
    title: "Impact",
    icon: (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="9"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="12" cy="12" r="1"/>
  </svg>
),
    portfolio: [
       {
      image: "/images/Portfolio/Imapct/Impact 11 (1).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Reported YouTube channel growth for a vascular health clinic"
      },
      {
      image: "/images/Portfolio/Imapct/Impact (10 ).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked search impression growth for an SEO service provider "
      },  
       {
      image: "/images/Portfolio/Imapct/Impact 5.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked AI and organic search traffic "
      },
{
      image: "/images/Portfolio/Imapct/Impact1.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked full domain SEO growth for an SEO service provider"
      },
       {
      image: "/images/Portfolio/Imapct/Follower Activity (1).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Mapped follower activity patterns by time of day"
      },
      {
      image: "/images/Portfolio/Imapct/Follower Activity (2).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Reported LinkedIn page analytics for a workforce solution brand"
      },
           {
      image: "/images/Portfolio/Imapct/Impact1 (1).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked Reel performance and reach for a BBQ sauce brand "
      },      
         {
      image: "/images/Portfolio/Imapct/Impact1 (2).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Reported YouTube channel growth for an SEO service provider"
      },  
         {
      image: "/images/Portfolio/Imapct/Impact1 (3).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked Instagram reach and engagement for a BBQ sauce brand"
      },  
         {
      image: "/images/Portfolio/Imapct/Impact1 (5).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Measured video engagement metrics for a busbar manufacturer"
      },    
        {
      image: "/images/Portfolio/Imapct/Impact1 (6).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Highlighted industry-wide email marketing revenue growth trends"
      },   
        {
      image: "/images/Portfolio/Imapct/Impact1 (7).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked follower growth and daily fluctuations over a month"
      },     
        {
      image: "/images/Portfolio/Imapct/Impact1 (4).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked Instagram reach and engagement for a busbar manufacturer"
      },       
        {
      image: "/images/Portfolio/Imapct/Impact1 (8).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Reported account views and content performance for a staffing agency"
      },    
        {
      image: "/images/Portfolio/Imapct/Impact1 (9).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Measured video engagement metrics for a BBQ sauce brand"
      },   
         
          
         {
      image: "/images/Portfolio/Imapct/Impact 11 (2).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Reported YouTube channel growth for a workforce solution brand "
      },  
         {
      image: "/images/Portfolio/Imapct/Impact 11 (3).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Reported search console performance for an SEO service provider"
      },  
         
     
         {
      image: "/images/Portfolio/Imapct/Impact 11 (5).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Backlink profile growth for a busbar manufacturer "
      },  
         {
      image: "/images/Portfolio/Imapct/Impact 2.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked domain authority growth for a busbar manufacturer"
      },
         {
      image: "/images/Portfolio/Imapct/impact.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "AI search visibility for a busbar manufacturer"
      },
         {
      image: "/images/Portfolio/Imapct/Impact 3.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Reported organic keyword growth for a busbar manufacturer"
      },
         {
      image: "/images/Portfolio/Imapct/Impact 3 (1).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Mapped keyword ranking positions for a busbar manufacturer"
      },
         {
      image: "/images/Portfolio/Imapct/Impact 21.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked AI search traffic across regions"
      },
          {
      image: "/images/Portfolio/Imapct/Lead Generation Analytics (2).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Mapped lead generation traffic by channel "
      },
          
         {
      image: "/images/Portfolio/Imapct/SEO Performance Overview (1).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Reported organic search performance across top pages"
      },
         {
      image: "/images/Portfolio/Imapct/Organic Keyword Insights (1).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked top organic keywords for a workforce solutions brand"
      },
         {
      image: "/images/Portfolio/Imapct/Organic Traffic Growth1 (2) (1).webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Reported backlink profile growth for a workforce solutions brand"
      },
         {
      image: "/images/Portfolio/Imapct/impact6.webp",
        title: "Case Study Design",
        category: "Content Marketing",
        desc: "Tracked multi-channel traffic trends"
      },
    ]
  }
    
];
const capabilities = [
  {
    id: "01",
    title: "Generative Engine Optimization",
    image: "/images/GEO (5).webp",
	des:"Get named in ChatGPT, Gemini and AI Overviews not just Google.",
    color: "#ffc2c2",
  },
  {
    id: "02",
    title: "Search Engine Optimization",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/seo.png",
    image: "/images/SEO ser.webp",
	des:"Rank where your customers are still searching the old-fashioned way.",
  color: "#dce3fe",
  },
  {
    id: "03",
    title: "Social Media Marketing",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/social-media.png",
    image: "/images/Sm.webp",
des:"Build a following that becomes one of your best sales channels.",
  color: "#c2ddff",
  },
  {
    id: "04",
    title: "Content Marketing",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/content.png",
    image: "/images/CC (2).webp",
  des:"Blogs, guides, and pages written to convert not just fill space.",
  color: "#dde4ff",
  },
  {
    id: "05",
    title: "PPC Advertising",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/ads-marketing.png",
    image: "/images/PPCad.webp",
    color: "#FFECC8",
	des:"Paid campaigns across Google and Meta built to pay for themselves.",
  },
   {
    id: "06",
    title: "Conversion Rate Optimization",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/conversion.png",
    image: "/images/CRo (2).webp",
    color: "#CFF8EF",
	des:"Turn more of the traffic you already have into actual leads.",
  },
   {
    id: "07",
    title: "Lead Generation",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/conversion.png",
    image: "/images/lead.webp",
    color: "#fee6c1",
	des:"Full-funnel campaigns built to fill your pipeline, not just your inbox.",
  },
   {
    id: "08",
    title: "Email Marketing",
    image: "/images/Email (3).webp",
    color: "#dce3fe",
	des:"Nurture sequences that turn cold leads into booked calls.",
  },
   {
    id: "09",
    title: "Video Marketing",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/video-marketing.png",
    image: "/images/youtube.webp",
    color: "#b59f80",
	des:"Scroll-stopping video, shot, edited and produced in-house.",
  },
   {
    id: "10",
    title: "Influencer Marketing",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/influencer-1.png",
    image: "/images/infk.webp",
    color: "#e9d0f6",
	des:"Partnerships that put your brand in front of ready-to-buy audiences.",
  },
   {
    id: "11",
    title: "Web Development",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/coding.png",
    image: "/images/dev.webp",
    color: "#CFF8EF",
	des:"Fast, reliable builds made to scale with you, not just launch and get forgotten.",
  },
  {
    id: "12",
    title: "Web Design",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/web-design.png",
    image: "/images/web-deisgn.webp",
    color: "#dce3fe",
	des:"Websites designed to convert visitors, not just win design awards.",
  },
  {
    id: "13",
    title: "Graphic Design",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/pen-tool-1.png",
    image: "/images/graphic.webp",
    color: "#fee6c1",
	des:"Visuals built to make your brand memorable, not just pretty.",
  },
  {
    id: "14",
    title: "Online Reputation Management",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/corporate-reputation-1.png",
    image: "/images/online.webp",
    color: "#e9d0f6",
	des:"Reviews and mentions managed to build trust before a bad one costs you the sale.",
  },
  {
    id: "15",
    title: "Outbound Marketing",
    icon: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/network.png",
    image: "/images/outbond-1.webp",
    color: "#ffc2c2",
	des:"Personalized outreach that books calls, not just fills someone's spam folder.",
  },
];
const candidates = [
    {
    id: 1,
    name: "Kumari Santosh",
    role: "Senior Copywriter",
    service: "Copywriter",
    workType: "Dedicated Team",
    rate: "$7/hr",
    experience: "4yr",
    image: "https://www.citadelcoworkers.com/images/Santoshlong.webp",
    color: "#d6b7a8",
  },
  {
    id: 2,
    name: "Keshav Kumar",
    role: "Remarketing & Audience Strategist",
    service: "SEO",
    workType: "Full-Time",
    rate: "$10/hr",
    experience: "2yr",
    image: "https://virtualassistant24x7.com/wp-content/uploads/2026/01/Keshav-Kumar-1.webp",
    color: "#b9b6a2",
  },
  {
    id: 3,
    name: "Ishita Rao",
    role: "Senior GEO Strategist",
    service: "GEO",
    workType: "Dedicated Team",
    rate: "$15/hr",
    experience: "7yr",
    image: "https://virtualassistant24x7.com/wp-content/uploads/2026/07/TEAM-11.webp",
    color: "#9560ff",
  },
  {
    id: 4,
    name: "Nisha Gupta",
    role: "Virtual Financial Controller ",
    service: "GEO",
    workType: "Part-Time",
    rate: "$12/hr",
    experience: "3yr",
    image: "https://virtualassistant24x7.com/wp-content/uploads/2026/07/d-18.webp",
    color: "#a9b3c7",
  },
  {
    id: 4,
    name: "Kabir Malhotra",
    role: "Digital PR & AI Citations Specialist",
    service: "Google Ads",
    workType: "Project-Based",
    rate: "$12/hr",
    experience: "4yr",
    image: "https://virtualassistant24x7.com/wp-content/uploads/2026/07/Kabir-Malhotra.webp",
    color: "#73a8d8",
  },
  {
    id: 6,
    name: "Aarav Mehta",
    role: "Character Animation",
    service: "Content Marketing",
    workType: "Full-Time",
    rate: "$18/hr",
    experience: "5yr",
    image: "	https://virtualassistant24x7.com/wp-content/uploads/2026/08/Aarav-Mehta-1.webp",
    color: "#e7b2a2",
  },
  {
    id: 7,
    name: "Diksha Sharma",
    role: "Senior Web Designer",
    service: "Web Design",
    workType: "Part-Time",
    rate: "$8/hr",
    experience: "3yr",
    image: "https://www.citadelcoworkers.com/images/diksha%20(1).webp",
    color: "#9ab7aa",
  },
  {
    id: 8,
    name: "Arjun Yadav",
    role: "SEO Content Specialist",
    service: "SEO",
    workType: "Dedicated Team",
    rate: "$13/hr",
    experience: "4yr",
    image: "https://virtualassistant24x7.com/wp-content/uploads/2026/08/Arjun-Yadav.webp",
    color: "#d6b7a8",
  },
  
  
];

const services = [
  "SEO",
  "GEO",
  "SMM",
  "Google Ads",
  "Content Marketing",
  "Web Design",
];

const workTypes = [
  "Full-Time",
  "Part-Time",
  "Dedicated Team",
  "Project-Based",
];

export default function Newlandingpage() {
    const [hoveredIndex, setHoveredIndex] = useState(null);
      const slider = useRef(null);
      const [active, setActive] = useState(0);
      const [preview, setPreview] = useState(null);
      const [previewIndex, setPreviewIndex] = useState(null);
    const activeImages = data[active].images;
    const activePortfolio = data[active]?.portfolio || [];
        const settings = {
        arrows: false,
        infinite: true,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
    
      };
    
  const [visibleProfileStart, setVisibleProfileStart] = useState(0);
  const [team, setTeam] = useState([]);
  const [showHiringForm, setShowHiringForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const visibleCandidates = candidates.slice(visibleProfileStart, visibleProfileStart + 2);

  const toggleTeam = (person) => {
    setTeam((current) => {
      const exists = current.some((item) => item.id === person.id);

      if (exists) {
        return current.filter((item) => item.id !== person.id);
      }

      if (current.length >= 3) return current;

      return [...current, person];
    });
  };

  const openHiringForm = () => {
    setSubmitted(false);
    setShowHiringForm(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError("");

    const selectedCandidates = team
      .map(
        (person, index) =>
          `${index + 1}. ${person.name} — ${person.role} — ${person.service} — ${person.workType} — ${person.rate} — Experience: ${person.experience}`
      )
      .join("\\n");

    const description = [
      "Hiring request submitted from the digital marketing talent landing page.",
      "",
      "SELECTED CANDIDATES:",
      selectedCandidates || "No candidates selected.",
      "",
      `Selected candidate count: ${team.length}`,
    ].join("\\n");

    // Use the same contact endpoint and field names as the existing ContactForm.
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone_number: formData.phone.trim(),
      website: "",
      company_name: "",
      description,
    };

    try {
      await axios.post(
        `${API_HOST}${API_ENDPOINTS.contactUs}`,
        payload
      );
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "" });
    } catch (error) {
      console.error("Hiring request submission failed:", error);
      setSubmitError(
        error?.response?.data?.message ||
          "We couldn't send your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
        <Helmet>
      <title>Hire Digital Marketing Experts for the AI Era | Citadel</title>

      <meta
        name="description"
        content="Hire skilled digital marketing experts for SEO, GEO, PPC, social media and content marketing. Build an AI-ready team with Citadel Coworkers."
      />
    </Helmet>
      <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        .talent-page,
        .talent-page *,
        .hiring-modal-overlay,
        .hiring-modal-overlay * {
          box-sizing: border-box;
        }
.talent-page,
.talent-page *,
.hiring-modal-overlay,
.hiring-modal-overlay * {
  font-family: 'Poppins', sans-serif;
}

        .landing-logo-row .landing-header-inner {
          display: flex; align-items: center; justify-content: space-between; gap: 24px;
        }
        .landing-header-contact {
          display: flex; align-items: center; justify-content: flex-end;
          flex-wrap: wrap; gap: 8px 18px; color: #4b4653; font-size: 12px;
        }
        .landing-header-contact a { color: inherit; text-decoration: none; font-weight: 600; }
        .landing-header-contact a:hover { color: #7a2d92; }
        .landing-header-contact span { color: #77717f; }
        .hero-credibility {
          display: block;
          margin-top: 22px;
          width: 100%;
          max-width: 506px;
          text-align: left;
        }
        .hero-reviews-image {
          display: block !important;
          width: 100%;
          max-width: 506px;
          height: auto;
          min-height: 1px;
          margin: 0;
          object-fit: contain;
          object-position: left center;
        }
        .marketing-service-simple-visual {
          width: 65px;
          height: 65px;
          margin: 0 0 18px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 0 0 65px;
          overflow: hidden;
          border-radius: 14px;
          background: linear-gradient(105deg, #0864df, #0bbacb);
          border: 1px solid rgba(255, 255, 255, 0.28);
          box-shadow: 0 6px 16px rgba(8, 100, 223, 0.18);
        }
        .marketing-service-simple-visual img {
            display: block;
            width: 34px;
            height: 34px;
            object-fit: contain;
            object-position: center;
          }
        .customer-story-logo {
          display: flex; align-items: center; justify-content: center; width: 50%;
          border-radius: 14px;  color: #2d193b; font-size: 14px; font-weight: 700;
        }
        .customer-story-logo span { display: block; }
        @media (max-width: 767px) {
          .landing-logo-row .landing-header-inner { align-items: center }
          .landing-header-contact {
            max-width: 58%; flex-direction: column; align-items: flex-end; gap: 5px;
            font-size: 10px; text-align: right;
          }
          .hero-credibility-items { gap: 6px; }
          .hero-review-brand { padding: 7px 8px; font-size: 11px; }
          .marketing-service-simple-visual { height: 92px; padding: 16px; }
          .marketing-service-simple-visual span { font-size: 27px; }
          .marketing-service-simple-visual i { width: 42px; height: 42px; border-width: 6px; }
        }

        .talent-page {
          width: 100%;
          color: #191920;
          font-family: Poppins, sans-serif;
          overflow: clip;
        }

        /* CONTACT BAR */

        .landing-contact-bar {
          min-height: 34px;
          padding: 7px 4%;
          background: #171717;
          display: flex;
          align-items: center;
          gap: 22px;
          flex-wrap: wrap;
        }

        .landing-contact-bar a {
          color: #fff;
          text-decoration: none;
          font-size: 12px;
          line-height: 1.5;
          white-space: nowrap;
        }

        .landing-contact-bar a:hover {
          color: #d8ff36;
        }

        .landing-divider {
          width: 1px;
          height: 18px;
          background: #777;
          flex-shrink: 0;
        }
.App.newlandingpage .mainHeader {
    display: none;
}
        /* LOGO HEADER */

        .landing-logo-row {
          width: 100%;
          padding: 18px 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f0f1f3;
        }

     
        .landing-logo-link {
          display: inline-flex;
          align-items: center;
        }

        .landing-logo {
          display: block;
          width: 140px;
          max-width: 100%;
          height: auto;
          object-fit: contain;
        }

        /* TALENT SECTION */

        .talent-section {
          width: 100%;
          background: #f0f1f3;
          padding: 84px 24px;
        }

        .talent-layout {
          width: 100%;

          margin: 0 auto;
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          gap: 65px;
          align-items: center;
        }

        .talent-copy h1 {
          font-size: clamp(38px, 3.4vw, 52px);
          line-height: 1.04;
          letter-spacing: -2.6px;
          font-weight: 600;
          margin: 0 0 20px;
          color: #191920;
        }

        .talent-copy > p {
          font-size: 14px;
          line-height: 1.8;
          max-width: 390px;
          color: #373741;
          margin: 0 0 28px;
        }

        .talent-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 15px 26px;
          border-radius: 50px;
          color: #fff;
          text-decoration: none;
          font-size: 18px;
          background: linear-gradient(105deg, #0864df, #0bbacb);
          box-shadow: 0 8px 20px #087bd344;
          transition: transform .25s;
        }
section.ts-wrap {
    background: #f0f1f3;
}
        .talent-cta:hover {
          transform: translateY(-3px);
        }

        .talent-trust {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 30px;
          font-size: 11px;
          line-height: 1.6;
          color: #373741;
        }

        .trust-avatars {
          display: flex;
          padding-left: 5px;
        }

        .trust-avatars img {
          width: 27px;
          height: 27px;
          border: 2px solid #f0f1f3;
          border-radius: 50%;
          object-fit: cover;
          margin-left: -6px;
        }

        /* TALENT PANEL */

        .talent-panel {
          min-width: 0;
          background: #fff;
          border-radius: 25px;
          padding: 25px 24px 24px;
          box-shadow: 0 8px 30px #00000005;
        }

        .talent-eyebrow {
             display: block;
    color: #000;
    font-size: 13px;
    letter-spacing: 1.5px;
    margin: 0 0 14px;
    font-weight: bold;
        }

        .talent-filters {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          margin-bottom: 14px;
        }

        .talent-filters select {
          width: 100%;
          min-width: 0;
          height: 38px;
          border: 1px solid #e0e1e8;
          border-radius: 22px;
          padding: 0 12px;
          color: #30303a;
          background: #fafafa;
          font-family: inherit;
          font-size: 11px;
          outline: none;
          cursor: pointer;
        }

        .talent-cards {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          align-items: stretch;
        }

        .profile-pagination {
          display: flex;
          justify-content: center;
          margin-top: 14px;
        }

        .profile-pagination .see-profiles {
          width: auto;
          min-width: 190px;
          height: auto;
          min-height: 44px;
        }

        .talent-profile {
          position: relative;
          display: block;
          width: 100%;
          height: 320px;
          min-width: 0;
          overflow: hidden;
          padding: 0;
          border: 2px solid #e1e2e7;
          border-radius: 14px;
          background: #eee;
          text-align: left;
          cursor: pointer;
          box-shadow: 0 6px 12px #00000010;
          transition: transform .25s, border-color .25s;
        }

        .talent-profile:nth-child(3n + 2) {
          border-color: #e4d6ff;
        }

        .talent-profile:hover {
          transform: translateY(-4px);
        }

        .talent-profile.selected {
          border: 2px solid #0b8cce;
          box-shadow: 0 0 0 2px #0b8cce20;
        }

        .profile-photo {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
        }
/* TRUST & TALENT SECTION */
.talent-trust-section,
.talent-trust-section * {
  box-sizing: border-box;
}

.talent-trust-section {
  width: 100%;
  padding: 60px 24px;
  background: #f0f1f2;
  font-family: "Poppins", sans-serif;
}

.talent-trust-container {
  width: 100%;
  max-width: 1460px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(300px, 448px) minmax(0, 1fr);
  align-items: center;
  gap: clamp(28px, 3vw, 56px);
}

/* Rating cards */
.trust-rating-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 13px;
}

.trust-rating-card {
  min-height: 196px;
  padding: 26px 14px 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #fff;
  border-radius: 24px;
  text-align: center;
}

.google-wordmark {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Arial, sans-serif;
  font-size: 34px;
  font-weight: 500;
  letter-spacing: -1.8px;
  line-height: 1;
}

.google-blue {
  color: #4285f4;
}

.google-red {
  color: #ea4335;
}

.google-yellow {
  color: #fbbc05;
}

.google-green {
  color: #34a853;
}

.clutch-wordmark {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #20343c;
  font-family: Arial, sans-serif;
  font-size: 31px;
  font-weight: 700;
  letter-spacing: -1.5px;
  line-height: 1;
}

.clutch-mark {
  font-weight: 400;
  margin-right: 2px;
}

.trust-stars {
  margin-top: 15px;
  color: #ff9500;
  font-family: Arial, sans-serif;
  font-size: 25px;
  letter-spacing: 1px;
  line-height: 1;
}

.trust-score {
  margin: 8px 0 0;
  color: #111;
  font-size: 20px;
  font-weight: 400;
  line-height: 1.3;
}
 .talent-stats-section,
    .talent-stats-section * {
      box-sizing: border-box;
    }

    .talent-stats-section {
      width: 100%;
      padding: 48px 24px;
      background: #f0f1f2;
      font-family: "Poppins", sans-serif;
      overflow: hidden;
    }

    .talent-stats-container {
      width: 100%;

      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 24px;
    }

    .talent-stat-item {
      min-width: 0;
      opacity: 0;
      transform: translateY(16px);
      animation: talentStatReveal 0.6s ease forwards;
      animation-delay: calc(var(--stat-index) * 100ms);
    }

    .talent-stat-number {
      color: #191920;
      font-size: clamp(38px, 5vw, 84px);
      font-weight: 600;
      line-height: 1.12;
      letter-spacing: -3.5px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }

    .talent-stat-label {
      margin: 28px 0 0;
      color: #17171b;
      font-size: 15px;
      font-weight: 400;
      line-height: 1.5;
    }

    @keyframes talentStatReveal {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 1000px) {
      .talent-stats-container {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 32px 20px;
      }

      .talent-stat-number {
        font-size: clamp(42px, 6vw, 66px);
        letter-spacing: -2px;
      }

      .talent-stat-label {
        margin-top: 16px;
        font-size: 14px;
      }
    }

    @media (max-width: 600px) {
      .talent-stats-section {
        padding: 34px 18px;
      }

      .talent-stats-container {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 28px 18px;
      }

      .talent-stat-number {
        font-size: clamp(36px, 9vw, 52px);
        letter-spacing: -2px;
      }

      .talent-stat-label {
        margin-top: 12px;
        font-size: 13px;
      }
    }
.dm-top-contact-details {
    gap: 22px;
    min-width: 0;
}.dm-top-india .dm-top-country-flag {
    background: linear-gradient(to bottom, #ff9933 0 33.33%, #fff 33.33% 66.66%, #138808 66.66%);
}
    @media (prefers-reduced-motion: reduce) {
      .talent-stat-item {
        opacity: 1;
        transform: none;
        animation: none;
      }
    }
/* Heading */
.talent-trust-copy h2 {
  margin: 0;
  color: #050505;
  font-size: clamp(28px, 2.65vw, 48px);
  font-weight: 600;
  line-height: 1.28;
  letter-spacing: -1.8px;
}

.talent-trust-copy h2 span {
  display: block;
  color: #0871db;
}

/* Tablet */
@media (max-width: 900px) {
  .talent-trust-section {
    padding: 48px 22px;
  }

  .talent-trust-container {
    grid-template-columns: minmax(260px, 370px) minmax(0, 1fr);
    gap: 26px;
  }

  .trust-rating-card {
    min-height: 165px;
    padding: 20px 10px;
    border-radius: 20px;
  }

  .google-wordmark {
    font-size: 29px;
  }

  .clutch-wordmark {
    font-size: 26px;
  }

  .trust-stars {
    font-size: 20px;
  }

  .trust-score {
    font-size: 17px;
  }

  .talent-trust-copy h2 {
    font-size: clamp(25px, 3.1vw, 34px);
    letter-spacing: -1px;
  }
}

/* Mobile */
@media (max-width: 640px) {
  .talent-trust-section {
    padding: 38px 16px;
  }

  .talent-trust-container {
    grid-template-columns: 1fr;
    gap: 28px;
    max-width: 480px;
  }

  .trust-rating-cards {
    gap: 12px;
  }

  .trust-rating-card {
    min-height: 150px;
    padding: 18px 10px;
    border-radius: 18px;
  }

  .google-wordmark {
    font-size: 29px;
  }

  .clutch-wordmark {
    font-size: 26px;
  }

  .trust-stars {
    margin-top: 13px;
    font-size: 21px;
  }

  .trust-score {
    margin-top: 7px;
    font-size: 17px;
  }

  .talent-trust-copy h2 {
    font-size: clamp(27px, 7vw, 36px);
    line-height: 1.25;
    letter-spacing: -1.1px;
  }
}

@media (max-width: 360px) {
  .trust-rating-card {
    min-height: 138px;
  }

  .trust-stars {
    font-size: 18px;
    letter-spacing: 0;
  }

  .google-wordmark {
    font-size: 26px;
  }

  .clutch-wordmark {
    font-size: 23px;
  }
}
        .profile-info {
          position: absolute;
          z-index: 1;
          bottom: 0;
          left: 0;
          right: 0;
          min-height: 68px;
          padding: 10px 8px 11px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 4px;
          color: #fff;
          background: linear-gradient(transparent, #171923ed 28%);
          overflow: hidden;
        }.work-por .pp-slider .slick-slide {
    /* padding: 0 8px; */
    /* height: auto; */
    display: block !important;
}

        .profile-info strong {
          font-size: 11px;
          font-weight: 600;
          color: #fff;
        }

        .profile-info > span {
          font-size: 9px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          color: #fff;
        }

        .profile-info b {
          font-size: 10px;
          color: #e4ff83;
          font-weight: 600;
        }

        .profile-bottom {
          position: absolute;
          z-index: 2;
          bottom: 0;
          left: 0;
          right: 0;
          height: 5px;
        }

        /* SEE MORE */

        .see-profiles {
          width: 100%;
          min-width: 0;
          height: 250px;
          border: 1px solid #d8e4f8;
          border-radius: 14px;
          color: #1260d5;
          font-family: inherit;
          font-size: 11px;
          cursor: pointer;
          background-color: #f5f8ff;
          background-image:
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 17px,
              #dce8fb 18px,
              transparent 19px
            ),
            repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 17px,
              #dce8fb 18px,
              transparent 19px
            );
          transition: background-color .2s, transform .2s;
        }

        .see-profiles:hover {
          background-color: #eaf2ff;
          transform: translateY(-3px);
        }

        .see-profiles span {
          margin-right: 4px;
        }

        .talent-empty {
          grid-column: 1 / -1;
          min-height: 120px;
          display: grid;
          place-items: center;
          border: 1px dashed #d9dce6;
          border-radius: 14px;
          color: #777787;
          font-size: 12px;
        }

        .talent-hint {
          font-size: 13px;
    text-align: center;
    line-height: 1.6;
    color: #1848d8;
    margin: 13px 0 17px;
        }

        /* YOUR TEAM */

        .selected-team {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 10px;
        }

        .selected-team-member {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 42px;
          padding: 5px 10px 5px 6px;
          border: 1px solid #e6e4eb;
          border-radius: 999px;
          background: #fff;
          color: #2d193b;
          font: inherit;
          font-size: 12px;
          cursor: pointer;
        }

        .selected-team-member img {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          object-fit: cover;
        }
body {
    padding-top: 0;
}
        .selected-team-member .remove-person {
          color: #777;
          font-size: 17px;
          line-height: 1;
        }
.landing-header-contact span {
    color: #000;
    font-family: 'Poppins';
}.dm-top-contact-details {
    display: flex;
      }
        .team-area {
          display: grid;
          grid-template-columns: auto repeat(3, minmax(0, 1fr));
          gap: 8px;
          align-items: center;
          padding-top: 14px;
        
        }

        .team-label {
          font-size: 10px;
          letter-spacing: 1.2px;
          color: #747484;
          white-space: nowrap;
        }

        .team-slot {
          position: relative;
          min-width: 0;
          height: 43px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 6px;
          border: 1px dashed #d9dce6;
          border-radius: 12px;
          background: #fff;
          font-family: inherit;
          font-size: 10px;
          color: #383844;
          cursor: pointer;
          padding: 4px;
        }

        .team-slot.filled {
          border-style: solid;
          border-color: #cbd8f7;
        }

        .team-slot img {
          width: 25px;
          height: 25px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
        }

        .team-slot > span:not(.remove-person) {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .empty-plus {
          color: #c8cbd5;
          font-size: 15px;
        }

        .remove-person {
          color: #888;
          font-size: 15px;
          flex-shrink: 0;
        }

        .start-hiring-btn {
          grid-column: 2 / -1;
          width: 100%;
          min-height: 43px;
          border: 0;
          border-radius: 30px;
          padding: 10px 15px;
          background: linear-gradient(100deg, #0864df, #0bbacb);
          color: #fff;
          font-family: inherit;
          font-size: 11px;
          white-space: nowrap;
          cursor: pointer;
          box-shadow: 0 6px 16px #087bd333;
          transition: transform .2s;
        }

        .start-hiring-btn:hover {
          transform: translateY(-2px);
        }

        .start-hiring-btn span {
          margin-left: 4px;
        }

        /* HIRING MODAL */

        .hiring-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(15, 18, 25, .55);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
        }

        .hiring-modal {
          width: 100%;
          max-width: 500px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: 17px;
          background: #fff;
          box-shadow: 0 24px 80px #00000030;
          font-family: Poppins, sans-serif;
          color: #20212a;
        }

        .hiring-modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 15px;
          padding: 20px 23px 16px;
          background: linear-gradient(110deg, #f1f6ff, #fff);
          border-bottom: 1px solid #e9ebf0;
        }

        .hiring-modal-header h2 {
          margin: 0 0 5px;
          font-size: 19px;
          line-height: 1.4;
          font-weight: 600;
          color: #20212a;
        }

        .hiring-modal-header p {
          margin: 0;
          font-size: 11px;
          color: #777987;
        }

        .hiring-close {
          flex-shrink: 0;
          width: 29px;
          height: 29px;
          border: 0;
          border-radius: 50%;
          background: #f0f1f4;
          color: #4c4e58;
          font-size: 22px;
          line-height: 1;
          cursor: pointer;
        }

        .hiring-form {
          padding: 18px 23px 20px;
        }

        .hiring-intro strong {
          font-size: 11px;
          font-weight: 600;
        }

        .hiring-intro p {
          margin: 7px 0 12px;
          font-size: 10px;
          line-height: 1.8;
          color: #777987;
        }
.trusted-logos-section,
.trusted-logos-section * {
  box-sizing: border-box;
}

.trusted-logos-section {
  width: 100%;
  padding: 28px 24px 44px;
  background: #edeeef;
  font-family: 'Poppins', sans-serif;
}

.trusted-logos-container {
  width: 100%;
  max-width: 1580px;
  margin: 0 auto;
  overflow: hidden;
  background: #fff;
  border-radius: 28px;
  padding: 16px 0 25px;
}

.trusted-logos-heading {
  margin: 0 20px 30px;
  color: #777583;
  text-align: center;
  font-size: clamp(12px, 1.3vw, 20px);
  line-height: 1.5;
  font-weight: 400;
  letter-spacing: 0.3px;
}

.trusted-logos-viewport {
  width: 100%;
  overflow: hidden;
  position: relative;
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    #000 5%,
    #000 95%,
    transparent
  );
  mask-image: linear-gradient(
    to right,
    transparent,
    #000 5%,
    #000 95%,
    transparent
  );
}

.trusted-logos-track {
  display: flex;
  width: max-content;
  animation: trustedLogosScroll 28s linear infinite;
  will-change: transform;
}

.trusted-logos-container:hover .trusted-logos-track {
  animation-play-state: paused;
}

.trusted-logos-group {
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex-shrink: 0;
  gap: clamp(35px, 5vw, 85px);
  width: max-content;
  padding: 0 clamp(35px, 5vw, 85px);
}

.trusted-logo-item {
  width: clamp(135px, 14vw, 220px);
  height: 105px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.trusted-logo-item img {
  display: block;
  max-width: 100%;
  max-height: 72px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: grayscale(1);
  opacity: 0.85;
  transition: filter .25s ease, opacity .25s ease;
}

.trusted-logo-item img:hover {
  filter: grayscale(0);
  opacity: 1;
}

@keyframes trustedLogosScroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (max-width: 600px) {
  .trusted-logos-section {
    padding: 22px 12px 30px;
  }

  .trusted-logos-container {
    border-radius: 18px;
    padding: 18px 0 15px;
  }

  .trusted-logos-heading {
    margin: 0 18px 15px;
    font-size: 11px;
    line-height: 1.7;
  }

  .trusted-logos-group {
    gap: 32px;
    padding: 0 24px;
  }

  .trusted-logo-item {
    width: 115px;
    height: 75px;
  }

  .trusted-logo-item img {
    max-height: 48px;
  }

  .trusted-logos-track {
    animation-duration: 20s;
  }
}

@media (prefers-reduced-motion: reduce) {
  .trusted-logos-track {
    animation: none;
  }
}
        .selected-candidates {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          padding-bottom: 16px;
          border-bottom: 1px solid #ececf0;
        }

        .selected-candidate {
          flex: 1 1 190px;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 8px;
          border: 1px solid #e0e3eb;
          border-radius: 10px;
          background: #fafbfc;
        }

        .selected-candidate > img {
          width: 30px;
          height: 30px;
          flex-shrink: 0;
          border-radius: 50%;
          object-fit: cover;
        }

        .selected-candidate-info {
          display: flex;
          flex: 1;
          min-width: 0;
          flex-direction: column;
          gap: 3px;
        }

        .selected-candidate-info strong {
          font-size: 10px;
          font-weight: 600;
        }

        .selected-candidate-info span {
          font-size: 9px;
          line-height: 1.4;
          color: #777987;
        }

        .remove-selected {
          flex-shrink: 0;
          border: 0;
          background: transparent;
          color: #a0a1ab;
          font-size: 18px;
          cursor: pointer;
        }

        .hiring-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px 10px;
          padding-top: 16px;
        }

        .hiring-fields label {
          display: flex;
          flex-direction: column;
          gap: 7px;
          font-size: 10px;
          font-weight: 500;
          color: #383945;
        }

        .hiring-fields label > span {
          color: #f04455;
        }

        .hiring-fields label > small {
          font-size: 10px;
          color: #92939f;
          font-weight: 400;
        }

.marketing-services-inner {
  max-width: 1320px;
  margin: 0 auto;
}

.marketing-services-heading {
  max-width: 850px;
  margin: 0 auto 44px;
  text-align: center;
}

.marketing-services-kicker {
  display: inline-block;
  margin-bottom: 12px;
  color: #5b5ce2;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
}

.marketing-services-heading h2 {
  margin: 0 0 14px;
  color: #111827;
  font-size: clamp(32px, 4vw, 50px);
  font-weight: 600;
  letter-spacing: -1.5px;
}

.marketing-services-heading p {
 
  margin: 0 auto;
  color: #667085;
  font-size: 15px;
  line-height: 1.8;
}

.marketing-services-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.marketing-service-card {
  min-width: 0;
  padding: 18px;
  border: 1px solid #e6eaf0;
  border-radius: 20px;
  color: #111827;
  background: #ffffff;
  box-shadow: 0 8px 28px rgba(16, 24, 40, 0.045);
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.marketing-service-card:hover {
  transform: translateY(-5px);
  border-color: #d6d9ff;
  box-shadow: 0 16px 36px rgba(16, 24, 40, 0.09);
}

.marketing-service-number {
  display: block;
  margin-bottom: 12px;
  color: #667085;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}




img.marketing-service-image {
    /* width: 64px; */
    margin-bottom: 16px; 
    border-radius: 14px;
}
.marketing-service-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 12px;
  color: #344054;
  text-align: center;
  background: linear-gradient(135deg, #f5f3ff, #eff6ff);
}

.marketing-service-placeholder-icon {
  font-size: 34px;
  color: #6d5dfc;
}

.marketing-service-placeholder span:last-child {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
}

.marketing-service-card h3 {
  margin: 0 0 9px;
  color: #111827;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.4;
}

.marketing-service-card p {
  margin: 0;
  color: #667085;
  font-size: 13px;
  line-height: 1.7;
}

@media (max-width: 1100px) {
  .marketing-services-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .marketing-service-image-wrap {
    height: 170px;
  }
}

@media (max-width: 650px) {
  .marketing-services-section {
    padding: 52px 16px;
  }

  .marketing-services-heading {
    margin-bottom: 30px;
  }

  .marketing-services-heading p {
    font-size: 14px;
  }

  .marketing-services-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .marketing-service-card {
    padding: 15px;
    border-radius: 16px;
  }
.marketing-service-image {
    width: 64px;
    /* height: 100%; */
    display: block;
    object-fit: cover;
    margin-bottom: 19px;
}
  .marketing-service-image-wrap {
    height: 190px;
  }

  .marketing-service-card h3 {
    font-size: 16px;
  }
}

        .hiring-fields input {
          width: 100%;
          min-width: 0;
          height: 39px;
          padding: 0 12px;
          border: 1px solid #dfe2e9;
          border-radius: 9px;
          background: #fafafa;
          color: #20212a;
          font-family: inherit;
          font-size: 11px;
          outline: none;
        }

        .hiring-fields input:focus {
          border-color: #1769e8;
          background: #fff;
        }

        .hiring-fields input::placeholder {
          color: #92939f;
        }

        .phone-field {
          grid-column: 1 / -1;
        }

        .hiring-submit {
          width: 100%;
          min-height: 44px;
          margin-top: 15px;
          border: 0;
          border-radius: 30px;
          color: #fff;
          background: linear-gradient(100deg, #0864df, #0bbacb);
          font-family: inherit;
          font-size: 12px;
          cursor: pointer;
          box-shadow: 0 6px 16px #087bd333;
        }

        .hiring-submit:hover {
          filter: brightness(1.04);
        }

        .hiring-privacy {
          margin: 12px 8px 0;
          text-align: center;
          color: #818391;
          font-size: 9px;
          line-height: 1.7;
        }

        .hiring-success {
          padding: 35px 25px;
          text-align: center;
        }

        .hiring-success-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          margin: 0 auto 12px;
          border-radius: 50%;
          background: #e6f8ee;
          color: #138b52;
          font-size: 22px;
        }

        .hiring-success h3 {
          font-size: 17px;
          margin: 0 0 8px;
        }

        .hiring-success p {
          font-size: 12px;
          line-height: 1.7;
          color: #777987;
        }

        @media (max-width: 1100px) {
          .talent-layout {
            gap: 35px;
          }

          .talent-panel {
            padding: 20px 16px;
          }

          .talent-cards {
            gap: 9px;
          }

          .talent-profile,
          .see-profiles {
            height: 210px;
          }
        }

        @media (max-width: 950px) {
          .talent-layout {
            grid-template-columns: 1fr;
            gap: 40px;
            max-width: 680px;
          }

          .talent-copy h1 {
            font-size: 46px;
          }

          .talent-panel {
            padding: 22px;
          }

          .talent-profile,
          .see-profiles {
            height: 230px;
          }
        }
customer-stories-section,
.customer-stories-section * {
  box-sizing: border-box;
}

.customer-stories-section {
  width: 100%;
  padding: 0px 24px 30px;
  background: #eff0f2;
  font-family: 'Poppins', sans-serif;
  overflow: hidden;
}

.customer-stories-container {
  max-width: 1200px;
  margin: 0 auto;
}

.customer-stories-heading {
  text-align: center;
  margin-bottom: 52px;
}

.customer-stories-eyebrow {
  display: block;
  margin-bottom: 24px;
  color: #3533cc;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 3px;
}

.customer-stories-heading h2 {
  margin: 0;
  color: #191920;
  font-size: clamp(32px, 4vw, 52px);
font-weight: 700;
    font-family: 'Poppins';
    text-transform: capitalize;
}

.customer-stories-heading p {
  margin: 20px 0 0;
  color: #494951;
  font-size: 15px;
  line-height: 1.6;
}

.customer-stories-slider {
  margin: 0 -14px;
}

.customer-stories-slider .slick-list {
  padding: 4px 0 12px;
}

.customer-stories-slider .slick-track {
  display: flex;
}

.customer-stories-slider .slick-slide {
  height: auto;
}

.customer-stories-slider .slick-slide > div {
  height: 100%;
}

.customer-story-slide {
  height: 100%;
  padding: 0 14px;
}

.customer-story-card {
  min-height: 420px;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 26px 24px 22px;
  background: #fff;
  border-radius: 22px;
  box-shadow: 0 5px 18px rgba(0, 0, 0, 0.035);
}

.customer-story-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 42px;
}

.customer-story-logo {
  color: #24212a;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.6px;
}

.customer-story-industry {
  flex-shrink: 0;
  padding: 10px 17px;
  border-radius: 30px;
  background: #f0f0f2;
  color: #44444d;
  font-size: 12px;
  font-weight: 500;
}

.customer-story-quote-mark {
  height: 48px;
  margin-top: 20px;
  color: #fce4df;
  font-family: Georgia, serif;
  font-size: 82px;
  font-weight: 700;
  line-height: 1;
}

.customer-story-quote {
  margin: 0 0 22px;
  color: #202027;
  font-size: clamp(20px, 2vw, 27px);
  font-weight: 600;
  line-height: 1.42;
  letter-spacing: -0.5px;
  flex: 1;
}

.customer-story-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  padding: 0 0 16px;
  border-bottom: 1px solid #ededf0;
}

.customer-story-stat {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 0 12px;
  border-right: 1px solid #ededf0;
}

.customer-story-stat:first-child {
  padding-left: 0;
}

.customer-story-stat:last-child {
  padding-right: 0;
  border-right: 0;
}

.customer-story-stat strong {
  color: #202027;
  font-size: 27px;
  line-height: 1.1;
  font-weight: 700;
}

.customer-story-stat span {
  color: #8b8b98;
  font-size: 10px;
  line-height: 1.5;
}

.customer-story-footer {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-top: 18px;
}

.customer-story-avatar {
  width: 57px;
  height: 57px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #fff;
  font-size: 17px;
  font-weight: 600;
}

.customer-story-author {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.customer-story-author strong {
  color: #24242b;
  font-size: 14px;
  line-height: 1.4;
  font-weight: 700;
}

.customer-story-author span {
  color: #888894;
  font-size: 11px;
  line-height: 1.5;
}

.customer-story-arrow {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border: 0;
  border-radius: 50%;
  background: #f4f4f6;
  color: #22222a;
  font-size: 23px;
  cursor: pointer;
  transition: background .2s, color .2s;
}

.customer-story-arrow:hover {
  background: #202027;
  color: #fff;
}

.customer-stories-slider .slick-prev,
.customer-stories-slider .slick-next {
  z-index: 2;
  width: 38px;
  height: 38px;
}

.customer-stories-slider .slick-prev {
  left: -30px;
}

.customer-stories-slider .slick-next {
  right: -30px;
}

.customer-stories-slider .slick-prev:before,
.customer-stories-slider .slick-next:before {
  color: #202027;
  font-size: 30px;
}

@media (max-width: 900px) {
  .customer-stories-section {
    padding: 5px 20px 30px;
  }

  .customer-stories-heading {
    margin-bottom: 35px;
  }

  .customer-story-card {
    min-height: 390px;
  }

  .customer-stories-slider .slick-prev {
    left: -12px;
  }

  .customer-stories-slider .slick-next {
    right: -12px;
  }
}

@media (max-width: 520px) {
  .customer-stories-section {
    padding: 0px 14px 25px;
  }

  .customer-stories-eyebrow {
    margin-bottom: 16px;
    font-size: 11px;
  }

  .customer-stories-heading h2 {
    font-size: 32px;
    letter-spacing: -1px;
  }

  .customer-stories-heading p {
    font-size: 13px;
  }

  .customer-stories-slider {
    margin: 0 -5px;
  }

  .customer-story-slide {
    padding: 0 5px;
  }

  .customer-story-card {
    min-height: 410px;
    padding: 21px 17px;
    border-radius: 17px;
  }

  .customer-story-logo {
    font-size: 15px;
  }

  .customer-story-industry {
    padding: 8px 10px;
    font-size: 10px;
  }

  .customer-story-quote {
    font-size: 21px;
  }

  .customer-story-stat {
    padding: 0 7px;
  }

  .customer-story-stat strong {
    font-size: 22px;
  }

  .customer-story-stat span {
    font-size: 9px;
  }

  .customer-story-avatar {
    width: 45px;
    height: 45px;
    font-size: 14px;
  }

  .customer-story-author strong {
    font-size: 12px;
  }

  .customer-story-author span {
    font-size: 10px;
  }

  .customer-story-arrow {
    width: 36px;
    height: 36px;
  }
}
        @media (max-width: 600px) {
          .landing-logo-row {
            padding: 14px 18px;
          }

          .landing-logo {
            width: 230px;
          }
        }

        @media (max-width: 520px) {
          .talent-section {
            padding: 10px 14px;
          }
.dm-top-contact-details {
    display: flex;
    display: none;
}
          .talent-copy h1 {
            font-size: 37px;
            letter-spacing: -1.7px;
          }

          .talent-copy > p {
            font-size: 13px;
          }

          .talent-panel {
            padding: 16px 12px;
            border-radius: 19px;
          }

          .talent-filters {
            gap: 6px;
          }

          .talent-filters select {
            font-size: 10px;
            padding: 0 8px;
          }

          .talent-cards {
            grid-template-columns: repeat(1, minmax(0, 1fr));
            gap: 10px;
          }

          .talent-profile,
          .see-profiles {
            height: 220px;
          }

          .team-area:has(.start-hiring-btn) {
            grid-template-columns: 1fr;
          }

          .start-hiring-btn {
            grid-column: 1;
          }

          .team-slot {
            height: 44px;
          }

          .hiring-modal-overlay {
            padding: 12px;
          }

          .hiring-modal {
            max-height: 92vh;
            border-radius: 14px;
          }

          .hiring-modal-header {
            padding: 17px;
          }

          .hiring-form {
            padding: 16px;
          }

          .hiring-fields {
            grid-template-columns: 1fr;
          }

          .phone-field {
            grid-column: auto;
          }
        }

        /* SERVICES GRID SECTION */
       
        .marketing-services-inner {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
        }
        .marketing-services-heading {
  
          margin: 0 auto 38px;
          text-align: center;
        }
        .marketing-services-kicker {
          display: block;
          margin-bottom: 10px;
          color: #d8ff36;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
        }
        .marketing-services-heading h2 {
          margin: 0 0 12px;
          color: #fff;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 600;
          line-height: 1.1;
          letter-spacing: -1.8px;
        }
        .marketing-services-heading p {
          margin: 0;
          color: #c5c5c5;
          font-size: 13px;
          line-height: 1.8;
        }
        .marketing-services-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 14px;
        }
        .marketing-service-card {
          min-width: 0;
          padding: 12px;
          border-radius: 13px;
          color: #151515;
          background: var(--service-bg, #dbe4ff);
          overflow: hidden;
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .marketing-service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 24px #0005;
        }
        .marketing-service-number {
          display: block;
          margin-bottom: 10px;
          color: #171717;
          font-size: 9px;
          font-weight: 600;
        }
        .marketing-service-image-wrap {
          height: 112px;
          margin-bottom: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border-radius: 8px;
          background: #101a2b;
        }
       
        .marketing-service-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 8px;
          color: #fff;
          text-align: center;
          background: radial-gradient(circle at 50% 25%, #284f9d, #0c1428 70%);
        }
        .marketing-service-placeholder-icon {
          font-size: 30px;
          line-height: 1;
        }
        .marketing-service-placeholder span:last-child {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
        }
        .marketing-service-card h3 {
          margin: 0 0 7px;
          color: #171717;
          font-size: 12px;
          font-weight: 700;
          line-height: 1.35;
          text-transform: uppercase;
        }
        .marketing-service-card p {
          margin: 0;
          color: #292929;
          font-size: 9px;
          line-height: 1.55;
        }
        @media (max-width: 1100px) {
          .marketing-services-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .marketing-service-image-wrap { height: 150px; }
        }
        @media (max-width: 650px) {
          .marketing-services-section { padding: 52px 16px 58px; }
          .marketing-services-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
          .marketing-service-card { padding: 9px; border-radius: 10px; }
          .marketing-service-image-wrap { height: 112px; }
          .marketing-service-card h3 { font-size: 10px; }
          .marketing-service-card p { font-size: 8px; }
        }
        @media (max-width: 360px) {
          .marketing-services-grid { grid-template-columns: 1fr; }
          .marketing-service-image-wrap { height: 170px; }
        }


        /* FINAL WHITE SERVICES OVERRIDES */
        .marketing-services-section {
          background: #f0f1f2 !important ;
          color: #111827 !important;
          font-family: "Poppins", sans-serif;
        }
        .marketing-services-heading h2 { color: #111827 !important; }
        .marketing-services-heading p { color: #667085 !important; }
        .marketing-services-kicker { color: #6257e8 !important; }
        .marketing-services-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; }
        .marketing-service-card {
          background: #ffffff !important;
          color: #111827 !important;
          border: 1px solid #e6eaf0;
          border-radius: 20px;
          box-shadow: 0 8px 28px rgba(16, 24, 40, 0.045);
          padding: 18px;
        }
        .marketing-service-card h3 { color: #111827 !important; font-size: 17px; text-transform: none; }
        .marketing-service-card p { color: #667085 !important; font-size: 13px; }
        .marketing-service-number { color: #667085 !important; }
        .marketing-service-image-wrap { background: #f3f5f9 !important; border-radius: 13px; height: 190px; }
        .marketing-service-placeholder { background: linear-gradient(135deg, #f5f3ff, #eff6ff) !important; color: #344054 !important; }
        .marketing-service-placeholder-icon { color: #6d5dfc !important; }
        @media (max-width: 1100px) {
          .marketing-services-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .marketing-service-image-wrap { height: 170px; }
        }
        @media (max-width: 650px) {
          .marketing-services-section { padding: 52px 16px; }
          .marketing-services-grid { grid-template-columns: 1fr; gap: 16px; }
          .marketing-service-card { padding: 16px; }
          .marketing-service-card h3 { font-size: 16px; }
          .marketing-service-card p { font-size: 13px; }
          .marketing-service-image-wrap { height: 180px; }
        }.ts-tabs button.active {
  
    color: #fff;
    background: linear-gradient(105deg, #0864df, #0bbacb) !important;
}.vt-section.pp-slider {
    padding: 0;
}
.sectionHeading h2, .blogDetailsBx h2,section.ts-wrap .vt-section.pp-slider .container {
    font-size: 43px;
    color: #05164d;
    font-weight: 600;
    margin-bottom: 20px;
}

/* WORK PORTFOLIO SECTION */
.work-por {
  width: 100%;
  padding: 64px 24px;    padding-bottom: 0;
  background: #f0f1f3;
}
.work-por .container {
  width: 100%;
  max-width: 1460px;
  margin: 0 auto;
}
.work-por .work-portfolio-inner {
  padding:60px;
    background: linear-gradient(105deg, #0864df, #0bbacb);
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
  color: #20202a;
}
.work-por .title-bar {
  width: 100%;
}
.work-por .search-reality-intro {
  margin: 0 0 28px;
}
.work-por .search-reality-eyebrow {
display: block;
    margin-bottom: 10px;
    color: #fff;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    font-family: 'Poppins';
    text-align: center;
}
.work-por .search-reality-intro h2 {
  margin: 0;
  color: #fff;
  font-weight:bold;
  text-align:center;
  font-size: clamp(25px, 3vw, 42px);
  line-height: 1.15;


      font-family: 'Poppins';
    margin-bottom: 69px;
}
.work-por .search-reality-intro h2 strong {
  font-weight: 700;
}
.work-por .services {
  display: grid;
  grid-template-columns: minmax(240px, 0.78fr) minmax(0, 1.6fr);
  gap: 28px;
  align-items: start;
}
.work-por .left {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}
.work-por .tab-wrapper {
  min-width: 0;
}
.work-por .tab {
  width: 100%;
  min-height: 58px;
  height: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 15px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: #f7f7f9;
  color: #282532;
  font-family: 'Poppins', sans-serif;
  font-size: 17px;
  text-align: left;
  cursor: pointer;
  transition: background .2s ease, border-color .2s ease, color .2s ease;
}
.work-por .tab:hover {
  background: #f0edf3;
}
.work-por .tab.active {
background: #FF9800;
  border-color: transparent;
  color: #000;
  font-family: 'Poppins', sans-serif;
}
.work-por .icon-name-tab {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.work-por .icon-name-tab svg {
  flex: 0 0 22px;
}
.work-por .tab .arrow {
  display: flex;
  flex: 0 0 32px;
  width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #eceaf0;
  color: #2d193b;
}
.work-por .tab.active .arrow {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}
.work-por .right {
  width: 100%;
  min-width: 0;
}
.work-por .pp-slider {
  min-width: 0;
}
.work-por .pp-slider .slick-list {
  margin: 0 -8px;
}
.work-por .pp-slider .slick-slide {
  padding: 0 8px;
  height: auto;
}
.work-por .pp-slider .slick-slide > div {
  height: 100%;
}
.work-por .portfolio-card {
  height: 100%;
  overflow: hidden;
  border: 1px solid #e8e7ec;
  border-radius: 12px;
  background: #fff;
}
.work-por .portfolio-img,
.work-por .portfolio-media {
  display: block;
  width: 100%;
  height: 320px;
  object-fit: cover;
}
.work-por .portfolio-video {
  position: relative;
  width: 100%;
  overflow: hidden;
  cursor: pointer;
}
.work-por .portfolio-media {
  position: relative;
  overflow: hidden;
  background: #f0f0f2;
}
.work-por .portfolio-media .hover-image,
.work-por .portfolio-media .hover-video {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.work-por .portfolio-media .hover-video {
  opacity: 0;
  transition: opacity .25s ease;
}
.work-por .portfolio-media .hover-video.show {
  opacity: 1;
}
.work-por .portfolio-media .hover-image.hide {
  opacity: 0;
}
.work-por .play-btn {
  position: absolute;
  left: 50%;
  top: 50%;
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  border-radius: 50%;
  background: #ffffffdf;
  color: #2d193b;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.work-por .portfolio-info {
  min-height: 76px;
  padding: 16px;
  background: #f7f7fa;
  border-radius: 0 0 10px 10px;
}
.work-por .portfolio-info p {
  margin: 0;
  color: #4b4b58;
  font-size: 13px;
  line-height: 1.65;
}
.work-por .pp-slider .slick-dots {
  position: static;
  display: flex !important;
  justify-content: center;
  gap: 5px;
  margin-top: 18px;
}
.work-por .pp-slider .slick-dots li {
  width: 8px;
  height: 8px;
  margin: 0;
}
.work-por .pp-slider .slick-dots li button {
  width: 8px;
  height: 8px;
  padding: 0;
}
.work-por .pp-slider .slick-dots li button:before {
  width: 8px;
  height: 8px;
  color: #c8c5cf;
  font-size: 8px;
  opacity: 1;
}
.work-por .pp-slider .slick-dots li.slick-active button:before {
  color: #d92cff;
  opacity: 1;
}
.work-por .mobile-slider {
  display: none;
}
@media (max-width: 767px) {
  .work-por {
    padding: 42px 16px;
  }
  .work-por .work-portfolio-inner {
    padding: 22px 14px;
  }
  .work-por .services {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
  .work-por .left {
    gap: 8px;
  }
  .work-por .tab {
    min-height: 54px;
    padding: 11px 12px;
  }
  .work-por .right {
    display: none;
  }
  .work-por .mobile-slider {
    display: block;
    margin: 12px 0 8px;
  }
  .work-por .portfolio-img,
  .work-por .portfolio-media {
    height: min(68vw, 360px);
  }
  .work-por .portfolio-info {
    min-height: auto;
    padding: 13px;
  }
}
@media (min-width: 768px) {
  .work-por .mobile-slider {
    display: none !important;
  }
}
        /* STICKY MARKETING PROCESS */
        .offshore-stacking-section,
        .offshore-stacking-section * {
          box-sizing: border-box;
        }

        .offshore-stacking-section {
          width: 100%;
          padding: 72px 24px 100px;
       
          background: #f0f1f3;
          color: #191920;
          font-family: 'Poppins', sans-serif;
          overflow: visible;
          position: relative;
        }

        .marketing-process-inner {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
          position: relative;
          isolation: isolate;
        }

        .marketing-process-heading {
          max-width: 900px;
          margin: 0 auto 42px;
          text-align: center;
          color: #191920;
        }

        .marketing-process-kicker {
          display: inline-block;
          margin-bottom: 14px;
          color: #087bd3;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2.6px;
          text-transform: uppercase;
        }

        .marketing-process-heading h2 {
          margin: 0;
          color: #191920;
          font-size: clamp(32px, 4.5vw, 58px);
          line-height: 1.08;
          letter-spacing: -1.8px;
          font-weight: 700;
        }

        .marketing-process-heading p {
          max-width: 680px;
          margin: 16px auto 0;
          color: #646471;
          font-size: 15px;
          line-height: 1.75;
        }

        .marketing-process-card {
          position: sticky;
          top: 22px;
          min-height: 500px;
          margin: 0 0 34px;
          padding: clamp(30px, 4vw, 58px);
          border-radius: 30px;
          border: 1px solid rgba(25, 25, 32, .06);
          background: #fff;
          color: #191920;
          box-shadow: 0 18px 55px rgba(30, 45, 70, .10);
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(360px, .88fr);
          align-items: center;
          gap: clamp(30px, 4.5vw, 72px);
          isolation: isolate;
        }

        .marketing-process-card:nth-of-type(1) { top: 22px; z-index: 1; }
        .marketing-process-card:nth-of-type(2) { top: 36px; z-index: 2; }
        .marketing-process-card:nth-of-type(3) { top: 50px; z-index: 3; }
        .marketing-process-card:nth-of-type(4) { top: 64px; z-index: 4; }

        .marketing-process-copy { min-width: 0; position: relative; z-index: 1; }

        .marketing-process-title-row {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .marketing-process-number {
          flex: 0 0 auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 70px;
          min-height: 70px;
          padding: 0 12px;
          border-radius: 18px;
          background: linear-gradient(105deg, #08bff0, #4dc1a5);
          color: #fff;
          font-size: clamp(24px, 2.4vw, 32px);
          font-weight: 700;
          line-height: 1;
        }

        .marketing-process-card:nth-of-type(2) .marketing-process-number {
          background: linear-gradient(105deg, #f4512c, #ffad1f);
        }

        .marketing-process-card:nth-of-type(3) .marketing-process-number {
          background: linear-gradient(105deg, #8cdb55, #54c3a5);
        }

        .marketing-process-card:nth-of-type(4) .marketing-process-number {
          background: linear-gradient(105deg, #7868f5, #b16be8);
        }

        .marketing-process-title-row h3 {
          margin: 0;
          color: #191920;
          font-size: clamp(28px, 3vw, 40px);
          line-height: 1.12;
          font-weight: 700;
          letter-spacing: -1px;
            text-transform: none;
    font-family: 'Poppins';
        }

        .marketing-process-card p {
          max-width: 620px;
          margin: 0;
          color: #626270;
    font-weight: 400;
    font-family: 'Poppins';
          line-height: 1.85;
          font-weight: 400;
        }

        .marketing-process-cta {
          display: inline-flex;
          align-items: center;
          gap: 16px;
          margin-top: 30px;    font-family: 'Poppins';
          color: #111827;
          font-size: 16px;
          font-weight: 600;
          text-decoration: none;
          transition: color .2s ease, gap .2s ease;
        }

        .marketing-process-cta span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border: 1px solid #d9e1eb;
          border-radius: 50%;
          font-size: 23px;
          line-height: 1;
          transition: background .2s ease, color .2s ease;
        }

        .marketing-process-cta:hover { color: #087bd3; gap: 22px; }
        .marketing-process-cta:hover span { background: #087bd3; color: #fff; border-color: #087bd3; }

        .marketing-process-visual {
          position: relative;
          min-width: 0;
          height: clamp(330px, 34vw, 460px);
          overflow: hidden;
          border-radius: 28px;
          background: linear-gradient(115deg, #0864df, #0bbacb);
          isolation: isolate;
        }

        .marketing-process-visual img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: .94;
          mix-blend-mode: normal;
        }
a.dm-top-contact-item {
    display: flex;
    align-items: center;
    gap: 5px;
}a.dm-top-contact-item svg {
        fill: #0977db;
    font-size: 22px;
      }
    a.dm-top-contact-item svg path{
        fill: #0977db;
    font-size: 22px;
      }
        .marketing-process-visual-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(8,100,223,.06), rgba(11,186,203,.18));
          pointer-events: none;
        }

        .marketing-process-visual-number {
          position: absolute;
          right: 22px;
          bottom: 18px;
          color: rgba(255,255,255,.92);
          font-size: clamp(44px, 6vw, 76px);
          font-weight: 800;
          line-height: 1;
          text-shadow: 0 4px 24px rgba(0,0,0,.2);
        }

        @media (max-width: 767px) {
          .offshore-stacking-section {
            padding: 48px 14px 64px;
            background: #f0f1f3;
          }

          .marketing-process-heading { margin-bottom: 28px; }
          .marketing-process-heading h2 { letter-spacing: -0.8px; }
          .marketing-process-heading p { font-size: 13px; }

          .marketing-process-card {
            top: 12px;
            grid-template-columns: minmax(0, 1fr);
            min-height: 0;
            gap: 24px;
            margin-bottom: 20px;
            padding: 24px 20px;
            border-radius: 22px;
          }

          .marketing-process-card:nth-of-type(n) { top: 12px; }
          .marketing-process-title-row { gap: 12px; margin-bottom: 18px; }
          .marketing-process-title-row h3 { font-size: clamp(23px, 6vw, 30px); }
          .marketing-process-number { min-width: 54px; min-height: 54px; border-radius: 13px; font-size: 22px; }
          .marketing-process-card p { font-size: 14px; line-height: 1.75; }
          .marketing-process-cta { margin-top: 22px; font-size: 14px; }
          .marketing-process-visual { height: 270px; border-radius: 18px; }
        }

        @media (min-width: 768px) and (max-width: 1050px) {
          .marketing-process-card { grid-template-columns: minmax(0, 1fr) minmax(260px, .8fr); gap: 26px; padding: 32px; min-height: 420px; }
          .marketing-process-visual { height: 330px; }
        }

      `}</style>

      <div className="talent-page">
        {/* LOGO HEADER */}
        <header className="landing-logo-row">
          <div className="container landing-header-inner">
            <a
              href="https://citadelcoworkers.com/"
              className="landing-logo-link"
              aria-label="Citadel Coworkers homepage"
            >
              <img
                src="https://citadelcoworkers.com/images/logo-new-black.png"
                alt="Citadel Coworkers"
                className="landing-logo"
              />
            </a>
            <div className="landing-header-contact">
              <div class="dm-top-contact-details">
     <span class="dm-top-divider"></span><a href="mailto:sales@citadelcoworkers.com" class="dm-top-contact-item"><svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="envelope" class="svg-inline--fa fa-envelope dm-top-email-icon" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48L48 64zM0 176L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-208L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"></path></svg><span>sales@citadelcoworkers.com</span></a><a href="tel:+19294707990" class="dm-top-contact-item" aria-label="Call USA number +1 929-470-7990"><svg aria-hidden="true" focusable="false" class="dm-top-phone-icon" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.56 3.58.56a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.19 2.46.56 3.58a1 1 0 01-.25 1.01z"/></svg><span>+1 (929) 470-7990</span></a></div>
              
            </div>
          </div>
        </header>

        {/* MAIN TALENT SECTION */}
        <section className="talent-section">
                  <div className="container">
          <div className="talent-layout">
            <div className="talent-copy">
              {/* Draft headline for Santosh to refine before publishing. */}
              <h1>Hire Marketing Experts Your Business Needs for the AI Era </h1>

              <p>
                Build a marketing team that combines human expertise, AI-powered strategies, and performance-driven execution to grow your business.
              </p>

              <a className="talent-cta" href="#available-marketing-talent">
               Build Your Marketing Team <span>→</span>
              </a>

              <div className="hero-credibility" aria-label="Client reviews and ratings">
                <img
                  className="hero-reviews-image"
                  src="https://virtualassistant24x7.com/wp-content/uploads/2026/10/hero-reviews-04-1-1-1.webp"
                  alt="Google, Clutch and Semrush review ratings"
                  width="506"
                  height="51"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
 
            </div>

            <div className="talent-panel" id="available-marketing-talent">
              <span className="talent-eyebrow">
         Your Next Marketing Hire Starts Here
              </span>

              <div className="talent-cards">
                {visibleCandidates.map((person) => {
                  const selected = team.some(
                    (item) => item.id === person.id
                  );

                  return (
                    <button
                      type="button"
                      className={`talent-profile ${
                        selected ? "selected" : ""
                      }`}
                      key={person.id}
                      onClick={() => toggleTeam(person)}
                      aria-label={`${selected ? "Remove" : "Add"} ${
                        person.name
                      } ${selected ? "from" : "to"} your team`}
                    >
                      <img
                        className="profile-photo"
                        src={person.image}
                        alt={person.name}
                        loading="lazy"
                      />

                      <span className="profile-info">
                        <strong>{person.name}</strong>
                        <span>{person.role}</span>
                        <b>{person.service}</b>
                      </span>

                      <span
                        className="profile-bottom"
                        style={{ background: person.color }}
                      />

                    </button>
                  );
                })}

                {visibleCandidates.length === 0 && (
                  <div className="talent-empty">
                    No profiles available.
                  </div>
                )}

              </div>

              {candidates.length > 2 && (
                <div className="profile-pagination">
                  <button
                    className="see-profiles"
                    type="button"
                    onClick={() =>
                      setVisibleProfileStart((prev) =>
                        prev + 2 >= candidates.length ? 0 : prev + 2
                      )
                    }
                    aria-label="See next profiles"
                  >
                    <span>＋</span>
                    See More Profiles
                  </button>
                </div>
              )}

              <div className="team-area">
            

                <div className="selected-team">
                  {team.map((person) => (
                    <button
                      key={person.id}
                      type="button"
                      className="selected-team-member"
                      onClick={() => toggleTeam(person)}
                      aria-label={`Remove ${person.name} from your team`}
                    >
                      <img src={person.image} alt="" />
                      <span>{person.name}</span>
                      <span className="remove-person">×</span>
                    </button>
                  ))}
                </div>

                {team.length > 0 && (
                  <button
                    type="button"
                    className="start-hiring-btn"
                    onClick={openHiringForm}
                  >
                    Start Hiring <span>→</span>
                  </button>
                )}
              </div>
            </div>
          </div>
          </div>
        </section>

      </div>


        

      {/* HIRING REQUEST MODAL */}
      {showHiringForm && (
        <div
          className="hiring-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowHiringForm(false);
            }
          }}
        >
          <div
            className="hiring-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hiring-modal-title"
          >
            <div className="hiring-modal-header">
              <div>
                <h2 id="hiring-modal-title">Request Your Team</h2>
                <p>We follow up within one business day</p>
              </div>

              <button
                type="button"
                className="hiring-close"
                onClick={() => setShowHiringForm(false)}
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            {submitted ? (
              <div className="hiring-success">
                <div className="hiring-success-icon">✓</div>
                <h3>Thank you for your request!</h3>
                <p>
                  Your hiring request has been submitted successfully.
                  Our team will follow up within one business day.
                </p>
                <button
                  type="button"
                  className="hiring-submit"
                  onClick={() => setShowHiringForm(false)}
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                className="hiring-form"
                onSubmit={handleFormSubmit}
              >
                {submitError && (
                  <div
                    role="alert"
                    style={{
                      marginBottom: "12px",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      background: "#fff0f0",
                      color: "#b42318",
                      fontSize: "11px",
                    }}
                  >
                    {submitError}
                  </div>
                )}
                <div className="hiring-intro">
                  <strong>Candidates matching these profiles</strong>
                  <p>
                    These are example profiles to give you a sense
                    of the talent and rates available. Our team
                    will match you with the best fits.
                  </p>
                </div>

                <div className="selected-candidates">
                  {team.map((person) => (
                    <div
                      className="selected-candidate"
                      key={person.id}
                    >
                      <img src={person.image} alt="" />

                      <div className="selected-candidate-info">
                        <strong>{person.name}</strong>
                        <span>
                          {person.role} · {person.rate}
                        </span>
                      </div>

                      <button
                        type="button"
                        className="remove-selected"
                        aria-label={`Remove ${person.name}`}
                        onClick={() => toggleTeam(person)}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                <div className="hiring-fields">
                  <label>
                    Name <span>*</span>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          name: e.target.value,
                        })
                      }
                      required
                    />
                  </label>

                  <label>
                    Email <span>*</span>
                    <input
                      type="email"
                      name="email"
                      placeholder="you@company.com"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        })
                      }
                      required
                    />
                  </label>

                  <label className="phone-field">
                    Phone <small>(optional)</small>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phone: e.target.value,
                        })
                      }
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="hiring-submit"
                  disabled={loading}
                  style={{
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? "wait" : "pointer",
                  }}
                >
                  {loading ? "Sending Request..." : "Send Request"}
                </button>

                <p className="hiring-privacy">
                  By submitting, you agree to be contacted about
                  your request. Your information will be handled
                  according to our privacy policy.
                </p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* TALENT STATS SECTION */}
        <section className="talent-stats-section" aria-label="Talent hiring statistics">
          <div className="talent-stats-container container">
            {[
              { value: 97, suffix: "%", label: "Retention Rate" },
            { value: 750, suffix: "K+", label: "Candidates" },
              { value: 150, suffix: "+", label: "Active clients" },
            
            
                  { value: 1000, suffix: "+", label: "Employees Hired" },
            ].map((stat, index) => (
              <div
                className="talent-stat-item"
                key={stat.label}
                style={{ "--stat-index": index }}
              >
                <div className="talent-stat-number">
                  {stat.prefix || ""}
                  <CountUp end={stat.value} />
                  {stat.suffix}
                </div>
                <p className="talent-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
{/* MARKETING SERVICES SECTION */}
<section className="marketing-services-section">
  <div className="marketing-services-inner">
    <div className="marketing-services-heading">
      <span className="marketing-services-kicker">OUR SERVICES</span>
      <h2>Marketing That Moves You Forward</h2>
      <p>
        Explore our digital marketing services to grow your brand,
        reach more customers, and generate results.
      </p>
    </div>

    <div className="marketing-services-grid">
      {capabilities.map((item, index) => (
        <article
          className="marketing-service-card"
          key={item.title}
          style={{ "--service-bg": item.bg }}
        >
       

          <div className="marketing-service-simple-visual" aria-hidden="true">
            {item.icon ? (
              <img src={item.icon} alt="" loading="lazy" />
            ) : (
              <img
                src="https://virtualassistant24x7.com/wp-content/uploads/2026/10/target.png"
                alt=""
                loading="lazy"
              />
            )}
          </div>

          <h3>{item.title}</h3>
          <p>{item.des}</p>
        </article>
      ))}
    </div>
  </div>
</section>

{/* Work Section */}
<section className="work-por">
    <div className="p">
        <div className="work-portfolio-inner">
        <div className="title-bar">
            <div class="search-reality-intro">
                <span class="search-reality-eyebrow">Our work portfolio</span>
                <h2 class="">WHAT WORKING <strong>WITH US LOOKS LIKE</strong></h2>
                
            </div>

            
            <div className="services">
<div className="left">
  {data.map((item, index) => (
    <div key={index} className="tab-wrapper">

      <button
        className={active === index ? "tab active" : "tab"}
        onClick={() => setActive(index)}
      >
        
        <span className="icon-name-tab">{item.icon}{item.title}</span>

        <div className="arrow">→</div>
      </button>

      {/* Mobile Slider */}
      {active === index && (
        <div className="mobile-slider g">
          <Slider
            key={index}
            dots={true}
            arrows={false}
            infinite={false}
            slidesToShow={1}
            slidesToScroll={1}
            className="pp-slider"
          >
            {item.portfolio.map((portfolioItem, i) => (
              <div key={i}>
                <div className="portfolio-card ">

                  {portfolioItem.type === "video" ? (

                    <div
                      className="portfolio-video gfgggg"
                      onMouseEnter={(e) => {
                        setHoveredIndex(i);
                        const video = e.currentTarget.querySelector("video");
                        if (video) video.play().catch(() => {});
                      }}
                      onMouseLeave={(e) => {
                        setHoveredIndex(null);
                        const video = e.currentTarget.querySelector("video");
                        if (video) video.pause();
                      }}
                      onClick={() => setPreviewIndex(i)}
                    >
                      
                 <div className="portfolio-media">
  <img
    src={portfolioItem.thumbnail}
    alt={item.title}
    className={`hover-image ${hoveredIndex === index ? "hide" : ""}`}
    loading="lazy"
    decoding="async"
  />

  <video
    src={portfolioItem.video}
    muted
    loop
    playsInline
    preload="none"
    className={`hover-video ${hoveredIndex === index ? "show" : ""}`}
  />
</div>

                      <div className="play-btn">▶</div>
                    </div>

                  ) : (

                    <img
                      src={portfolioItem.image}
                      alt={portfolioItem.title}
                      onClick={() => setPreviewIndex(i)}
                      className="portfolio-img"
                      loading="lazy"
                      decoding="async"
                    />

                  )}

                  <div
                    className="portfolio-info"
                    style={{
                      borderLeft: `5px solid ${
                        portfolioItem.color || "#ffc2c2"
                      }`,
                    }}
                  >
                    <p>{portfolioItem.desc}</p>
                  </div>

                </div>
              </div>
            ))}
          </Slider>
        </div>
      )}

    </div>
  ))}
</div>

      <div className="right">

<Slider
   key={active}
  dots={true}
  arrows={false}
  infinite={false}
   slidesToShow={2}
  slidesToScroll={1}
className="pp-slider"
  responsive={[
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 1,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      },
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1,

      },
    },
  ]}

>
  {activePortfolio.map((item, index) => (
    <div key={index}>
      <div className="portfolio-card ">

{item.type === "video" ? (

<div
  className="portfolio-video ffff"
  onMouseEnter={(e) => {
    setHoveredIndex(index);
    const video = e.currentTarget.querySelector("video");
    if (video) video.play().catch(() => {});
  }}
  onMouseLeave={(e) => {
    setHoveredIndex(null);
    const video = e.currentTarget.querySelector("video");
    if (video) video.pause();
  }}
onClick={() => setPreviewIndex(index)}
>
<div className="portfolio-media">
  <img
    src={item.thumbnail}
    alt={item.title}
    className={`hover-image ${hoveredIndex === index ? "hide" : ""}`}
    loading="lazy"
    decoding="async"
  />

  <video
    src={item.video}
    muted
    loop
    playsInline
    preload="none"
    className={`hover-video ${hoveredIndex === index ? "show" : ""}`}
  />
</div>

  <div className="play-btn">▶</div>
</div>
) : (
  <img
    src={item.image}
    alt={item.title}
   onClick={() => setPreviewIndex(index)}
    className="portfolio-img"
    loading="lazy"
    decoding="async"
  />
)}
        <div className="portfolio-info"   style={{
    borderLeft: `5px solid ${item.color || "#ffc2c2"}`
  }}>
        

    
          <p>{item.desc}</p>
        </div>

      </div>
    </div>
  ))}
</Slider>
</div>
      </div>
        </div>
        </div>
    </div>
</section>
<WrittenTestimonials></WrittenTestimonials>
<section class="ts-wrap "><div class="container">
<VideoTestimonial></VideoTestimonial>
</div>
</section>
<section className="customer-stories-section">
  <div className="customer-stories-container">
    <div className="customer-stories-heading">
      <span className="customer-stories-eyebrow">
        CUSTOMER STORIES
      </span>

      <h2>
        Teams that tried offshore,
        <br />
        then doubled down.
      </h2>

      <p>
        From "I don't think this works for us" to "Can we get hire another?"
      </p>
    </div>

    <Slider
      className="customer-stories-slider"
      dots={false}
      arrows={true}
      infinite={true}
      speed={500}
      slidesToShow={2}
      slidesToScroll={1}
      responsive={[
        {
          breakpoint: 900,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ]}
    >
      {[
        {
          logo: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/trigen-logo-horizontal-1.webp",
          industry: "LOGISTICS",
          quote:
            "Five years in and still our most reliable hire — no one else on the team has stayed this long doing this kind of work.",
          stats: [
            ["+5 Years", "Continuous Partnership"],
            ["3+", "Peak Logistics Seasons Navigated Without Disruption"]
          
          ],
          initials: "GL ",
          name: "Greg Lodrup",
          company: "Chief Financial Officer, Trigen Logistics Corporation",
          location: "USA",
          color: "#76203b",
        },
        {
          logo: "https://virtualassistant24x7.com/wp-content/uploads/2026/10/Adinath-Enterprises-1.webp",
          industry: "MANUFACTURING",
          quote:
            "Partnering with Citadel completely transformed our digital presence.  ",
          stats: [
            ["+24.45%", "Organic Traffic"],
            ["59 → 105", "Ranking Keywords"]
        
          ],
          initials: "LK",
          name: "L.K. Jain",
          company: "Managing Director Adinath Enterprises",
          location: "UAE",
          color: "#244566",
          url:"https://citadelcoworkers.com/case-study/adinathenterprises"
        },

          {
          logo: "https://virtualassistant24x7.com/wp-content/uploads/2026/04/logo-v.webp",
          industry: "DIGITAL MARKETING",
          quote:
            "Working with Citadel helped us streamline our entire digital growth strategy. Every step was planned out,",
          stats: [
            ["72K+", "Search Impressions"],
            ["500+", "Organic Clicks"]
        
          ],
          initials: "PW",
          name: "Prachi Walia",
          company: "Managing Director Adinath Enterprises",
          location: "UAE",
          color: "#7569e2",
          url:"https://www.citadelcoworkers.com/case-study/virtualassistantseo"
        },



      ].map((story, index) => (
        <div className="customer-story-slide" key={index}>
          <article className="customer-story-card">
            <div className="customer-story-top">
              <div className="customer-story-logo" aria-label={story.company}>
                <img src={story.logo} alt={story.company} />
              </div>
              <span className="customer-story-industry">
                {story.industry}
              </span>
            </div>

            <div className="customer-story-quote-mark">“</div>

            <blockquote className="customer-story-quote">
              {story.quote}
            </blockquote>

            <div className="customer-story-stats">
              {story.stats.map((stat, statIndex) => (
                <div className="customer-story-stat" key={statIndex}>
                  <strong>{stat[0]}</strong>
                  <span>{stat[1]}</span>
                </div>
              ))}
            </div>

            <div className="customer-story-footer">
              <div
                className="customer-story-avatar"
                style={{ background: story.color }}
              >
                {story.initials}
              </div>

              <div className="customer-story-author">
                <strong>{story.name}</strong>
                <span>
                  {story.company} · {story.location}
                </span>
              </div>

              <button
                className="customer-story-arrow"
                type="button"
                aria-label={`Read ${story.name} customer story`}
                onClick={() => window.open(story.url, "_blank")}
              >
                →
              </button>
            </div>
          </article>
        </div>
      ))}
    </Slider>
  </div>
</section>
<section className="offshore-stacking-section" aria-label="Our marketing process">
  <div className="marketing-process-inner">
    <div className="marketing-process-heading">
      <span className="marketing-process-kicker">HOW WE WORK</span>
      <h2>One Team. One Strategy. Measurable Growth.</h2>
      <p>
        From the first audit to ongoing optimization, we bring every marketing
        channel together in one clear, accountable process.
      </p>
    </div>

    {steps.map((step) => (
      <article className="marketing-process-card" key={step.number}>
        <div className="marketing-process-copy">
          <div className="marketing-process-title-row">
            <span className="marketing-process-number">{step.number}</span>
            <h3>{step.title}</h3>
          </div>
          <p>{step.description}</p>
          <a className="marketing-process-cta" href={step.href}>
            {step.cta}<span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="marketing-process-visual">
          <img src={step.image} alt={step.imageAlt} loading="lazy" />
          <span className="marketing-process-visual-glow" aria-hidden="true" />
        </div>
      </article>
    ))}
  </div>
</section>

<section className="hire-global-cta-section">
     <div className="container">
  <div className="hire-global-cta-inner">
    <div className="hire-global-cta-copy">
      <span className="hire-global-cta-eyebrow">GLOBAL TALENT, MADE SIMPLE</span>
      <h2>Ready to Hire Global Talent Easily and Quickly?</h2>
      <p>We connect great companies with top remote talent. Tell us what you need, and let’s find the right people for your team.</p>
      <a className="hire-global-cta-link" href="#contact">Start Your Free Search Today <span aria-hidden="true">→</span></a>
      <div className="hire-global-cta-points">
        <span><i aria-hidden="true">✓</i> Pre-vetted global talent</span>
        <span><i aria-hidden="true">✓</i> Fast, simple hiring process</span>
        <span><i aria-hidden="true">✓</i> Support from discovery to onboarding</span>
      </div>
    </div>
    <div className="hire-global-cta-form-wrap" id="contact">
      <ContactFormDM />
    </div>
  </div>
  </div>
</section>
<style>{`
.App.newlandingpage footer.footer {
    display: none;
}

.App.newlandingpage {}

.App.newlandingpage .copyright {
    display: none;
}
.hire-global-cta-section, .hire-global-cta-section * { box-sizing: border-box; }
.hire-global-cta-section { width: 100%; padding: 32px 24px 64px; background: #f0f1f3; font-family: 'Poppins', sans-serif; }
.hire-global-cta-inner {  margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1fr) minmax(390px, .82fr); gap: clamp(32px, 5vw, 80px); align-items: center; padding: clamp(34px, 5vw, 76px); border-radius: 30px; background: linear-gradient(112deg, #075bd4 0%, #087fca 48%, #0bb9c5 100%); color: #fff; overflow: hidden; }
.hire-global-cta-copy { max-width: 660px; }
.hire-global-cta-eyebrow { display: inline-block; margin-bottom: 20px; font-size: 12px; font-weight: 600; letter-spacing: 2.4px; text-transform: uppercase; color: rgba(255,255,255,.82); }
.hire-global-cta-copy h2 { margin: 0 0 22px; max-width: 680px; color: #fff; font-size: clamp(34px, 4vw, 58px); line-height: 1.1; font-weight: 600; letter-spacing: -1.8px; }
.hire-global-cta-copy p { margin: 0; max-width: 560px; color: rgba(255,255,255,.92);  line-height: 1.7; }
.hire-global-cta-link { display: inline-flex; align-items: center; gap: 18px; margin-top: 32px; padding: 15px 25px; border: 2px solid #fff; border-radius: 999px; color: #fff; text-decoration: none; font-size: 16px; font-weight: 500; transition: background .2s ease, color .2s ease; }
.hire-global-cta-link:hover { background: #fff; color: #086fc9; }
.hire-global-cta-link span { font-size: 23px; line-height: 1; }
.hire-global-cta-points { display: flex; flex-wrap: wrap; gap: 12px 20px; margin-top: 28px; }
.hire-global-cta-points span { display: inline-flex; align-items: center; gap: 8px; color: rgba(255,255,255,.94); font-size: 13px; }
.hire-global-cta-points i { width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; background: rgba(255,255,255,.18); font-style: normal; font-size: 13px; }
 
.hire-global-cta-form-wrap > * { max-width: 100%; }
@media (max-width: 900px) { .hire-global-cta-inner { grid-template-columns: 1fr; gap: 30px; padding: 36px 28px; } .hire-global-cta-copy { max-width: 100%; } .hire-global-cta-form-wrap { max-width: 700px; width: 100%; margin: 0 auto; } }
@media (max-width: 520px) { .hire-global-cta-section { padding: 22px 12px 38px; } .hire-global-cta-inner { padding: 28px 18px; border-radius: 22px; gap: 24px; } .hire-global-cta-copy h2 { font-size: 34px; letter-spacing: -1px; } .hire-global-cta-copy p { font-size: 15px; } .hire-global-cta-link { margin-top: 24px; padding: 13px 18px; font-size: 14px; } .hire-global-cta-points { flex-direction: column; gap: 10px; } .hire-global-cta-form-wrap { padding: 14px; border-radius: 18px; } }
`}</style>
 <section className="newsletter-section">
      <div className="container newsletter-container">
        <div className="newsletter-card">
          <h2 className="newsletter-heading">
          Find the right talent to scale your <span>business with confidence.</span>
           
          </h2>
          <a className="newsletter-cta" href="#contact">
            <span>SEE WHO’S AVAILABLE NOW</span>
            <span className="newsletter-cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <style>{`
        .newsletter-section,
        .newsletter-section * {
          box-sizing: border-box;
        }

        .newsletter-section {
          width: 100%;
          padding: 12px 0 28px;
          background: #edeeef;
          font-family: 'Poppins', sans-serif;
        }

        .newsletter-section .newsletter-container {
          width: min(100% - 36px, 1580px);
          margin: 0 auto;
        }

        .newsletter-section .newsletter-card {
          width: 100%;
          min-height: 280px;
          padding: 42px clamp(22px, 5vw, 80px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 28px;
          background: #fff;
          border-radius: 28px;
        }

        .newsletter-section .newsletter-heading {
          max-width: 1180px;
          margin: 0 auto;
          color: #202027;
          text-align: center;
          font-size: clamp(20px, 1.7vw, 28px);
          line-height: 1.32;
          letter-spacing: -0.45px;
          font-weight: 600;
        }

        .newsletter-section .newsletter-heading span {
          color: #0872ce;
        }

        .newsletter-section .newsletter-cta {
          width: min(100%, 360px);
          min-height: 58px;
          padding: 8px 10px 8px 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          border-radius: 999px;
          background: linear-gradient(112deg, #075bd4 0%, #087fca 48%, #0bb9c5 100%);
          color: #fff;
          text-decoration: none;
          font-size: 14px;
          line-height: 1.25;
          font-weight: 700;
          letter-spacing: .25px;
          box-shadow: 0 10px 24px rgba(7, 91, 212, .18);
          transition: transform .2s ease, box-shadow .2s ease;
        }

        .newsletter-section .newsletter-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(7, 91, 212, .25);
        }

        .newsletter-section .newsletter-cta-arrow {
          width: 38px;
          height: 38px;
          flex: 0 0 38px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(255, 255, 255, .2);
          color: #fff;
          font-size: 23px;
          font-weight: 400;
          line-height: 1;
        }

        @media (max-width: 767px) {
          .newsletter-section {
            padding: 10px 0 22px;
          }

          .newsletter-section .newsletter-container {
            width: calc(100% - 24px);
          }

          .newsletter-section .newsletter-card {
            min-height: 0;
            padding: 34px 20px 28px;
            border-radius: 20px;
            gap: 22px;
          }

          .newsletter-section .newsletter-heading {
            font-size: clamp(20px, 5vw, 27px);
            line-height: 1.35;
            letter-spacing: -0.25px;
          }

          .newsletter-section .newsletter-cta {
            width: min(100%, 330px);
            min-height: 54px;
            padding: 7px 8px 7px 16px;
            font-size: 12px;
            gap: 10px;
          }

          .newsletter-section .newsletter-cta-arrow {
            width: 36px;
            height: 36px;
            flex-basis: 36px;
            font-size: 22px;
          }
        }
      `}</style>
    </section>
    </>
  );
}

// Animated statistics: counting starts when each number enters the viewport.
function CountUp({ end, duration = 4000 }) {
  const numberRef = useRef(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let frame;
    let startTime;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easedProgress * end));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, end, duration]);

  return <span ref={numberRef}>{count.toLocaleString("en-US")}</span>;
}