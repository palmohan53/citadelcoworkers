import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import API_HOST from "../config/APIHost";

export default function CaseStudySingle() {
  const { slug } = useParams();

  const [caseItem, setCaseItem] = useState(null);
  const [loading, setLoading] = useState(true);

  /* =====================
     BODY CLASS
  ===================== */
useEffect(() => {
  document.body.classList.add("case-study-page");

  // existing slug class
  if (slug) {
    document.body.classList.add(`case-${slug}`);

    // second extra class
    document.body.classList.add(`${slug}-page`);
  }

  return () => {
    document.body.classList.remove("case-study-page");

    if (slug) {
      document.body.classList.remove(`case-${slug}`);
      document.body.classList.remove(`${slug}-page`);
    }
  };
}, [slug]);

  /* =====================
     FETCH DATA (NEW API)
  ===================== */
  useEffect(() => {
    const getCaseStudy = async () => {
      try {
        const url = `${API_HOST}/api/getSinglecasestudy.php?slug=${slug}`;
        console.log("API URL:", url);

        const res = await axios.get(url);

        console.log("RESPONSE:", res.data);

        if (res.data.status === "success") {
          setCaseItem(res.data.data);
        } else {
          setCaseItem(null);
        }
      } catch (err) {
        console.log("ERROR:", err);
        setCaseItem(null);
      } finally {
        setLoading(false);
      }
    };

    if (slug) getCaseStudy();
  }, [slug]);

  /* =====================
     SEO: <head> TAGS
     post_content ke andar jo SEO tags hain (title, meta description, canonical,
     robots, Open Graph, Twitter, JSON-LD schema) unhe page ke <head> mein lagata hai.
     API alag fields bheje (meta_title / meta_description / canonical_url) to wo pehle use honge.
     Canonical na mile to current page URL canonical ban jata hai.
  ===================== */
  const SEO_SELECTOR = [
    "title",
    'meta[name="description"]',
    'meta[name="robots"]',
    'link[rel="canonical"]',
    'meta[property^="og:"]',
    'meta[name^="twitter:"]',
    'script[type="application/ld+json"]',
  ].join(",");

  // page par dikhane wala HTML — SEO tags hata kar (wo <head> mein jayenge, body mein nahi)
  const bodyHtml = useMemo(() => {
    if (!caseItem?.post_content) return "";
    const doc = new DOMParser().parseFromString(caseItem.post_content, "text/html");
    doc.querySelectorAll(SEO_SELECTOR).forEach((el) => el.remove());
    return doc.head.innerHTML + doc.body.innerHTML; // <style> waghera bache rehte hain
  }, [caseItem]);

  useEffect(() => {
    if (!caseItem?.post_content) return;

    const doc = new DOMParser().parseFromString(caseItem.post_content, "text/html");
    const added = [];      // naye tags (unmount par hata denge)
    const restored = [];   // site ke purane tags jinki value badli (unmount par wapas)

    const prevTitle = document.title;
    const title = caseItem.meta_title || doc.querySelector("title")?.textContent?.trim();
    if (title) document.title = title;

    // ek tag set karo: head mein pehle se ho to value update, warna naya banao
    const setTag = (tag, matchAttr, matchVal, valueAttr, value) => {
      if (!value) return;
      let el = document.head.querySelector(`${tag}[${matchAttr}="${matchVal}"]`);
      if (el) {
        restored.push([el, valueAttr, el.getAttribute(valueAttr)]);
      } else {
        el = document.createElement(tag);
        el.setAttribute(matchAttr, matchVal);
        document.head.appendChild(el);
        added.push(el);
      }
      el.setAttribute(valueAttr, value);
    };

    // meta description
    setTag("meta", "name", "description", "content",
      caseItem.meta_description ||
      doc.querySelector('meta[name="description"]')?.getAttribute("content"));

    // robots
    setTag("meta", "name", "robots", "content",
      doc.querySelector('meta[name="robots"]')?.getAttribute("content"));

    // canonical (fallback: current URL bina ?query / #hash)
    const canonical =
      caseItem.canonical_url ||
      doc.querySelector('link[rel="canonical"]')?.getAttribute("href") ||
      window.location.origin + window.location.pathname;
    setTag("link", "rel", "canonical", "href", canonical);

    // Open Graph + Twitter
    doc.querySelectorAll('meta[property^="og:"]').forEach((m) =>
      setTag("meta", "property", m.getAttribute("property"), "content", m.getAttribute("content")));
    doc.querySelectorAll('meta[name^="twitter:"]').forEach((m) =>
      setTag("meta", "name", m.getAttribute("name"), "content", m.getAttribute("content")));

    // JSON-LD schema
    doc.querySelectorAll('script[type="application/ld+json"]').forEach((s) => {
      const el = document.createElement("script");
      el.type = "application/ld+json";
      el.text = s.textContent;
      el.setAttribute("data-case-study-seo", "");
      document.head.appendChild(el);
      added.push(el);
    });

    return () => {
      document.title = prevTitle;
      added.forEach((el) => el.remove());
      restored.forEach(([el, attr, val]) =>
        val === null ? el.removeAttribute(attr) : el.setAttribute(attr, val));
    };
  }, [caseItem]);

  /* =====================
     SLIDER
  ===================== */
  useEffect(() => {
    if (!caseItem) return;

    const sliders = document.querySelectorAll(".cc-arrow-slider");
    const handlers = [];

    sliders.forEach((slider) => {
      const slides = slider.querySelector(".slides");
      const slideList = slider.querySelectorAll(".slide");
      const next = slider.querySelector(".next");
      const prev = slider.querySelector(".prev");

      if (!slides || !next || !prev) return;

      let index = 0;
      const total = slideList.length;

      const update = () => {
        slides.style.transform = `translateX(-${index * 100}%)`;
      };

      const handleNextClick = () => {
        index = (index + 1) % total;
        update();
      };

      const handlePrevClick = () => {
        index = (index - 1 + total) % total;
        update();
      };

      next.addEventListener('click', handleNextClick);
      prev.addEventListener('click', handlePrevClick);

      handlers.push({ next, prev, handleNextClick, handlePrevClick });
    });

    return () => {
      handlers.forEach(({ next, prev, handleNextClick, handlePrevClick }) => {
        next.removeEventListener('click', handleNextClick);
        prev.removeEventListener('click', handlePrevClick);
      });
    };
  }, [caseItem]);

  /* =====================
     ACCORDION FIX
  ===================== */
  useEffect(() => {
    if (!caseItem) return;

    const items = document.querySelectorAll(".cc-item");
    const handlers = new Map();

    items.forEach((item) => {
      const header = item.querySelector(".cc-header");

      if (!header) return;

      const handleClick = () => {
        items.forEach((i) => i.classList.remove("active"));
        item.classList.add("active");
      };

      header.addEventListener('click', handleClick);
      handlers.set(header, handleClick);
    });

    return () => {
      handlers.forEach((handleClick, header) => {
        header.removeEventListener('click', handleClick);
      });
    };
  }, [caseItem]);
useEffect(() => {
  if (!caseItem) return;

  // Hero fade-in
  setTimeout(() => {
    document.getElementById("ghost0")?.classList.add("on");

    [
      "hero-d1",
      "hero-d2",
      "hero-d3",
      "hero-d4",
      "hero-d5",
      "hero-card",
    ].forEach((id) => {
      document.getElementById(id)?.classList.add("on");
    });
  }, 80);

  // Counter Animation
  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-target"), 10);
    const suffix = el.getAttribute("data-suffix") || "";

    if (isNaN(target)) return;

    let current = 0;
    const step = Math.ceil(target / 40) || 1;

    const timer = setInterval(() => {
      current += step;

      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = current + suffix;
      }
    }, 28);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("on");

        entry.target
          .querySelectorAll(".fu")
          .forEach((el) => el.classList.add("on"));

        if (entry.target.id === "stats-grid") {
          entry.target
            .querySelectorAll(".stat-value")
            .forEach(animateCounter);
        }

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  [
    "stats-grid",
    "ch-head",
    "ap-head",
    "tl-head",
    "res-head",
    "testimonial",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  document
    .querySelectorAll(
      ".challenges-list .fu, .approach-grid .fu, .timeline-list .fu, .results-grid .fu"
    )
    .forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}, [caseItem]);
  /* =====================
     SCROLL REVEAL
  ===================== */
  useEffect(() => {
    if (!caseItem) return;

    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [caseItem]);

  /* =====================
     NAVIGATION SYNC
  ===================== */
  useEffect(() => {
    if (!caseItem) return;

    const links = document.querySelectorAll('.nav-list a');
    const sections = document.querySelectorAll('.section[id]');

    if (links.length === 0 || sections.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const active = document.querySelector(`.nav-list a[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(s => observer.observe(s));

    return () => observer.disconnect();
  }, [caseItem]);

  /* =====================
     LOADING
  ===================== */
  if (loading) return <h2>Loading...</h2>;
  if (!caseItem) return <h2>No Case Study Found</h2>;
  /* =====================
     UI
  ===================== */
  return (
    <div className="case-single">
      {bodyHtml && (
        <div
          dangerouslySetInnerHTML={{
            __html: bodyHtml,
          }}
        />
      )}
    </div>
  );
}