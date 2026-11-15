import React from "react";

const workflowSteps = [
  {
    number: "01",
    icon: (
   <svg viewBox="0 0 24 24" width="24" height="24" stroke="#fff" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"></circle><path d="M3 19c0-3 2.7-5 6-5 1.2 0 2.3.3 3.2.8"></path><circle cx="17" cy="16" r="3"></circle><path d="m19.2 18.2 2 2"></path></svg>
    ),
    title: "Member-First Community Design Process",
    description:
      "Every engagement begins with a member audit, platform review and competitive benchmark analysis. Our community management consultant understands what your audience expects from a brand community, where existing engagement falls short and how your community's structure can be redesigned to generate active participation. We design communities around member value, not brand convenience.",
  },

  {
    number: "02",
    icon: (
<svg viewBox="0 0 24 24" width="24" height="24" stroke="#fff" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="3" width="16" height="18" rx="2"></rect>
  <path d="m8 9 1.5 1.5L12 8"></path>
  <path d="M14 9.5h3"></path>
  <path d="m8 15 1.5 1.5L12 14"></path>
  <path d="M14 15.5h3"></path>
</svg>
    ),
    title: "Production-Ready Community Deliverables",
    description:
      "Every content calendar, moderation framework, onboarding flow and analytics report we deliver is structured for immediate implementation. Our community operations managers eliminate the ambiguity that creates gaps between strategy and execution, so your community programme moves forward clearly from day one rather than waiting for internal interpretation and re-briefing.",
  },

  {
    number: "03",
    icon: (
<svg viewBox="0 0 24 24" width="24" height="24" stroke="#fff" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"></circle><circle cx="5" cy="18" r="2.5"></circle><circle cx="19" cy="18" r="2.5"></circle><path d="m10.8 7.3-4.6 8.4"></path><path d="m13.2 7.3 4.6 8.4"></path><path d="M7.5 18h9"></path></svg>
    ),
    title: "Integrated Community Marketing & Brand Strategy",
    description:
      "Community engagement strategy is developed in direct alignment with your broader marketing calendar, product roadmap, customer success goals and brand positioning. The result is a community that amplifies your marketing investment rather than operating in a silo, turning member conversations into content signals, product insights and organic acquisition channels.",
  },

  {
    number: "04",
    icon: (
     <svg viewBox="0 0 24 24" width="24" height="24" stroke="#fff" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10"></path><path d="M10 20V5"></path><path d="M16 20v-7"></path><path d="M3 20h18"></path><path d="M19 4v4h-4"></path><path d="M19 8a6 6 0 0 0-3.5-3"></path></svg>
    ),
    title: " Data-Led Iteration & Continuous Optimisation ",
    description:
      "Our community engagement managers track member behaviour, platform analytics and engagement trends on a structured reporting cadence, using those insights to refine the content calendar, adjust engagement programming and report performance back to your stakeholders in formats that connect community metrics to business outcomes your leadership team cares about.",
  },

  
];

export default function CommunityManagementExpertise() {
  return (
    <section className="Workflowdesigner py-16">
      <div className="container">

        {/* Heading */}
        <div className="sectionHeading text-center mb-12">
          <h2 className="text-5xl font-bold tracking-tight text-black">
          Citadel Coworkers Community Management Strategies Built For Sustainable Growth

          </h2>
		  <p>Effective community management is not a single discipline. It is an interconnected system requiring brand fluency, platform expertise, behavioural insight, content strategy and operational rigour. Brands that outsource community management without a structured process often receive activity without outcomes. At Citadel Coworkers, our community-building agency model connects every engagement decision directly to member retention, brand advocacy and business growth.
</p>
        </div>

        {/* Cards */}
        <div className="grid new-grid-game">

          {workflowSteps.map((step, index) => (
            <div
              key={index}
              className="grid-col-game"
            >

              {/* Icon */}
              <div className="icon-game-ip">
                {step.icon}
              </div>

              {/* Number */}
              <span className="number-game">
                {step.number}
              </span>

              {/* Title */}
              <h3 className="text-[24px] leading-snug font-semibold text-black mb-2">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-[15px] leading-relaxed">
                {step.description}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}