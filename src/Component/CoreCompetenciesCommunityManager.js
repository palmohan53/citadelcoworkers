import React from "react";


const CoreCompetenciesCommunityManager = () => {

  const industries = [
    {
      icon:(
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="#fff" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 20v-2.5C6.5 16.5 5 14.2 5 11.5a7 7 0 0 1 14 0c0 1.8-.6 3.2-1.6 4.3-.9.9-1.4 1.6-1.4 2.7V20"></path><path d="M9 20h6"></path><path d="M12 8.5v6"></path><path d="M9 11.5h6"></path></svg>
    ),
      title: "Community Psychology ",
      description:
        "We know why members join, stay or leave and design habit loops and recognition that drive participation. ",
    },
    {
      icon:(
<svg viewBox="0 0 24 24" width="24" height="24" stroke="#fff" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"></path><path d="m3 12.5 9 5 9-5"></path><path d="m3 16.5 9 5 9-5"></path></svg>
    ),
      title: "Platform Fluency",
      description:
        "Trained across social, messaging, forum and branded platforms, with tactics built for each one. ",
    },
    {
      icon:(
 <svg viewBox="0 0 24 24" width="24" height="24" stroke="#fff" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H11l-4 4v-4H4V5Z"></path><path d="M8 9v3"></path><path d="M12 8v5"></path><path d="M16 9v3"></path></svg>
    ),
      title: "Brand Voice Consistency ",
      description:
        "Every reply, post and moderation action sounds like your brand, every time. ",
    },
    {
    icon:(
    <svg viewBox="0 0 24 24" width="24" height="24" stroke="#fff" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"></path><path d="m7 15 4-4 3 3 6-7"></path><path d="M16 7h4v4"></path></svg>
    ),
      title: "Data Literacy ",
      description:
        "We read engagement, sentiment and retention data to refine content and spot at-risk members. ",
    },
    {
      icon:(
<svg viewBox="0 0 24 24" width="24" height="24" stroke="#fff" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z"></path><path d="m9 12 2 2 4-4"></path></svg>
    ),
      title: "Conflict & Crisis Readiness",
      description:
        "Structured de-escalation and crisis protocols that protect your brand without inflaming the issue. ",
    },
    
  ];

  return (
    <section className="product-designer-industry ">

      <div className="container">

        <div className="sectionHeading text-center mb-3">

          <h2>
          5 Core Competencies Of A Professional Community Manager
 </h2>

          
        </div>

        <div className="product-designer-industry-grid game-des">

          {industries.map((item, index) => (
            <div className="industry-card" key={index}>

              <div className="icon-box">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default CoreCompetenciesCommunityManager;