import React, { useEffect, useState } from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Menu, X, Heart, Sprout, GraduationCap, Stethoscope, Users, HandHeart, ArrowUp } from "lucide-react";

const campaigns = [
  {
    category: "Education initiatives",
    title: "A stronger start for every child",
    description: "Helping young people access the learning tools, safe spaces and encouragement they need to thrive.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    category: "Healthcare programs",
    title: "Care that reaches every corner",
    description: "Making everyday healthcare, trusted information and early support easier to reach.",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1000&q=85"
  },
  {
    category: "Community projects",
    title: "Building brighter neighbourhoods",
    description: "Backing local ideas and bringing people together to create lasting community change.",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85"
  }
];

function ScrollReset() {
  const { pathname } = useLocation();
  const [showTop, setShowTop] = useState(false);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [pathname]);
  useEffect(() => {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); reveal.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { reveal.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [pathname]);
  return <button className={`back-to-top ${showTop ? "shown" : ""}`} onClick={() => window.scrollTo({top:0,behavior:"smooth"})} aria-label="Back to top"><ArrowUp size={17}/></button>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <Link to="/" className="wordmark" onClick={close}><span className="mark"><Sprout size={18}/></span> udaan<span>collective</span></Link>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? "main-nav is-open" : "main-nav"}>
        <NavLink to="/" onClick={close}>Home</NavLink>
        <NavLink to="/about" onClick={close}>Our story</NavLink>
        <NavLink to="/campaigns" onClick={close}>Campaigns</NavLink>
        <a href="/#impact" onClick={close}>Our impact</a>
        <Link className="nav-cta" to="/campaigns" onClick={close}>Get involved <ArrowUpRight size={13}/></Link>
      </nav>
    </header>
  );
}

function Kicker({ children }) { return <div className="kicker"><span/> {children}</div>; }

function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div><Link to="/" className="wordmark footer-logo"><span className="mark"><Sprout size={18}/></span> udaan<span>collective</span></Link><p>More opportunity.<br/>More possibility. Together.</p></div>
      <div className="footer-col"><b>Explore</b><Link to="/about">Our story</Link><Link to="/campaigns">Campaigns</Link><a href="/#impact">Our impact</a></div>
      <div className="footer-col"><b>Be part of it</b><a href="mailto:hello@udaancollective.org">Volunteer with us</a><a href="mailto:hello@udaancollective.org">Partner with us</a><a href="mailto:hello@udaancollective.org">Get in touch</a></div>
      <div className="footer-signoff"><Heart size={19}/><h3>Every step<br/>moves us forward.</h3><span>MAKE GOOD HAPPEN <ArrowUpRight size={13}/></span></div>
    </div>
    <div className="footer-bottom"><span>© 2026 Udaan Collective</span><span>Built around people. Driven by possibility.</span><span>Privacy · Terms</span></div>
  </footer>;
}

function Home() {
  return <>
    <main className="page-shell">
      <section className="reveal home-intro">
        <div className="breadcrumb">UDAAN COLLECTIVE <span>·</span> HOME</div>
        <h1>Growing hope.<br/><em>Creating possibility.</em></h1>
        <p className="intro-sub">A little support can open up a world of possibility. We work with people and communities to make that happen.</p>
        <div className="hero-layout">
          <div className="hero-image-wrap">
            <img src="https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1500&q=90" alt="Children spending time together outdoors"/>
            <div className="hero-image-copy"><span>OUR PURPOSE</span><h2>Opening doors.<br/>Changing futures.</h2><Link to="/about">Meet Udaan <ArrowUpRight size={14}/></Link></div>
          </div>
          <aside className="hero-results">
            <span className="results-label">A SNAPSHOT OF OUR WORK</span>
            <div><strong>$50,000</strong><small>Raised for local initiatives</small></div>
            <div><strong>2,790</strong><small>People supported</small></div>
            <div><strong>500</strong><small>Volunteers involved</small></div>
          </aside>
        </div>
        <div className="pillars">
          <div><b>Our mission</b><p>Creating opportunity, one meaningful step at a time.</p></div>
          <div><b>Building futures</b><p>Supporting learning, wellbeing and confidence.</p></div>
          <div><b>Stronger communities</b><p>Backing local people and community-led ideas.</p></div>
          <div><b>A brighter tomorrow</b><p>Making room for more people to thrive.</p></div>
        </div>
      </section>

      <section className="reveal timeline-panel">
        <div className="timeline-heading"><span>OUR JOURNEY SO FAR</span><h2>Every chapter<br/><em>moves us forward.</em></h2><p>Good things grow when people keep showing up.</p></div>
        <div className="timeline-art">
          <div className="quote-chip">“Small steps can<br/>start big things.”</div>
          <div className="ribbon ribbon-one">Together, we make room for possibility.</div>
          <div className="ribbon ribbon-two">A better future is built side by side.</div>
          <div className="portrait"><img src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=500&q=85" alt="Children learning together"/></div>
          <div className="flower">✳</div>
        </div>
        <div className="timeline-track">
          <article><span>2017</span><i/><h3>A shared beginning</h3><p>A simple idea took shape: opportunity should be within everyone's reach.</p></article>
          <article><span>2020</span><i/><h3>Growing our reach</h3><p>New partnerships helped bring practical support to more communities.</p></article>
          <article><span>2023</span><i/><h3>More ways to help</h3><p>Education, wellbeing and local projects became the heart of our work.</p></article>
          <article><span>TODAY</span><i/><h3>Still moving forward</h3><p>More people are joining in and helping good ideas take root.</p></article>
        </div>
        <Link className="light-pill" to="/about">Discover our story <ArrowUpRight size={13}/></Link>
      </section>

      <section className="reveal impact-panel" id="impact">
        <div className="impact-stats">
          <div><strong>$4M+</strong><span>Funds raised</span></div>
          <div><strong>10K</strong><span>People reached</span></div>
          <div><strong>137</strong><span>Projects supported</span></div>
          <div><strong>312+</strong><span>Active volunteers</span></div>
        </div>
        <div className="impact-copy">
          <div><Kicker>Why it matters</Kicker><h2>Backing every child's<br/><em>future opportunities.</em></h2><Link to="/campaigns" className="dark-pill"><Heart size={12}/> Join the movement</Link></div>
          <div className="impact-description"><p>Behind every number is a person with their own story, strengths and hopes. We bring people together around practical ways to make everyday life better.</p><p>From learning resources to community-led projects, your support helps turn promising ideas into progress people can see and feel.</p></div>
        </div>
        <div className="partner-row"><span>IN GOOD COMPANY</span><b>bright<span>future</span></b><b>wellnest</b><b>goodroots</b><b>open<span>doors</span></b></div>
      </section>

      <section className="reveal campaign-section">
        <div className="campaign-title"><Kicker>Where change takes shape</Kicker><h2>Our <em>campaigns</em></h2><p>Different challenges. One shared belief in what's possible.</p></div>
        <div className="campaign-grid">{campaigns.map((item, i) => <article className="campaign-card" key={item.title}>
          <Link to="/campaigns" className="campaign-photo"><img src={item.image} alt={item.title}/><span><ArrowUpRight size={18}/></span></Link>
          <div className="campaign-card-label">{item.category}<span>0{i+1}</span></div><h3>{item.title}</h3><p>{item.description}</p>
        </article>)}</div>
        <Link className="campaign-link" to="/campaigns">Explore all campaigns <ArrowRight size={15}/></Link>
      </section>
      <section className="bottom-cta"><div><Kicker>There is a place for you here</Kicker><h2>Let's make good<br/><em>things happen.</em></h2></div><Link to="/campaigns" className="dark-pill">Find your way to help <ArrowUpRight size={14}/></Link></section>
    </main>
    <Footer/>
  </>;
}

function PageIntro({ tag, title, italic, copy }) {
  return <section className="subpage-intro"><Kicker>{tag}</Kicker><h1>{title}<br/><em>{italic}</em></h1><p>{copy}</p></section>;
}

function About() {
  return <><main className="page-shell subpage">
    <PageIntro tag="A little about Udaan" title="People first." italic="Possibility always." copy="We believe every person deserves the chance to shape a future they feel proud of. Our role is to help make that chance real."/>
    <div className="subpage-feature"><img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1500&q=85" alt="Community members working together"/><div><span>OUR BELIEF</span><h2>Progress is better<br/>when it's <em>shared.</em></h2></div></div>
    <section className="reveal story-grid"><div><Kicker>Our story</Kicker><h2>Listen closely.<br/><em>Act thoughtfully.</em></h2></div><div><p className="large-copy">Udaan means a journey forward. That's the spirit behind everything we do.</p><p>We work alongside communities, local organisations and people who understand the challenges around them best. Together, we focus on practical support that opens doors and builds confidence.</p><p>We are here for the long term — learning as we go, celebrating progress and making sure local voices stay at the centre of every decision.</p></div></section>
    <section className="reveal values"><Kicker>What guides us</Kicker><h2>Good intentions.<br/><em>Grounded action.</em></h2><div className="values-grid"><article><span>01</span><h3>Listen first</h3><p>Respect the people closest to the challenge and the knowledge they bring.</p></article><article><span>02</span><h3>Keep it practical</h3><p>Turn ambitious ideas into thoughtful steps that improve everyday life.</p></article><article><span>03</span><h3>Grow together</h3><p>Build trust, share progress and create change that can keep growing.</p></article></div></section>
  </main><Footer/></>;
}

function VolunteerSection() {
  const [form, setForm] = useState({ name: "", email: "", interest: "Volunteering", message: "" });
  const [sent, setSent] = useState(false);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); const subject = encodeURIComponent(`Udaan Collective – ${form.interest}`); const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nInterest: ${form.interest}\nMessage: ${form.message || "Not provided"}`); window.location.href = `mailto:hello@udaancollective.org?subject=${subject}&body=${body}`; setSent(true); };
  return <section className="volunteer-section" id="get-involved">
    <div className="volunteer-copy"><Kicker>Be part of the change</Kicker><h2>Your time can<br/><em>open new doors.</em></h2><p>Whether you can share a skill, lend a hand or bring a new idea, there is a place for you in the Udaan community.</p><div className="volunteer-note"><Heart size={17}/><span>Real change starts when people<br/>choose to show up for one another.</span></div></div>
    <form className="volunteer-form" onSubmit={submit}>
      <h3>Let's get to know you</h3><p>Leave your details and tell us how you'd like to get involved.</p>
      {sent ? <div className="form-success"><span>✓</span><b>Thank you, {form.name}!</b><small>Your interest has been recorded in this demo. Connect a form service to receive real submissions.</small><button type="button" onClick={() => {setSent(false);setForm({name:"",email:"",interest:"Volunteering",message:""})}}>Send another response</button></div> : <>
        <label>Your name<input name="name" value={form.name} onChange={update} placeholder="Full name" required minLength="2"/></label>
        <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label>
        <label>I'm interested in<select name="interest" value={form.interest} onChange={update}><option>Volunteering</option><option>Partnering with Udaan</option><option>Supporting a campaign</option><option>Sharing an idea</option></select></label>
        <label>Anything you'd like us to know?<textarea name="message" value={form.message} onChange={update} placeholder="Tell us a little more..." rows="3"/></label>
        <button className="dark-pill form-submit" type="submit">Send my interest <ArrowUpRight size={14}/></button>
      </>}
    </form>
  </section>;
}

function Campaigns() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Education initiatives", "Healthcare programs", "Community projects"];
  const visibleCampaigns = activeCategory === "All" ? campaigns : campaigns.filter(item => item.category === activeCategory);
  return <><main className="page-shell subpage">
    <PageIntro tag="The work in action" title="Small actions." italic="Lasting impact." copy="Explore the work we're doing with communities to create more opportunity in education, healthcare and everyday life."/>
    <div className="subpage-feature campaign-feature"><img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1500&q=85" alt="Students learning in a classroom"/><div><span>FEATURED FOCUS · EDUCATION</span><h2>A fair start<br/>can change <em>everything.</em></h2><p>Help make learning resources and supportive spaces easier to access.</p></div></div>
    <section className="reveal campaign-list"><div className="campaign-title"><Kicker>Choose where to begin</Kicker><h2>Ways to make<br/><em>a difference.</em></h2></div><div className="campaign-filters" role="group" aria-label="Filter campaigns">{categories.map(category => <button key={category} type="button" className={activeCategory === category ? "filter-chip active" : "filter-chip"} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category}>{category === "Education initiatives" ? "Education" : category === "Healthcare programs" ? "Healthcare" : category === "Community projects" ? "Community" : category}</button>)}</div><div className="campaign-grid">{visibleCampaigns.map((item,i)=><article className="campaign-card" key={item.title}><Link to="/campaigns" className="campaign-photo"><img src={item.image} alt={item.title}/><span><ArrowUpRight size={18}/></span></Link><div className="campaign-card-label">{item.category}<span>0{i+1}</span></div><h3>{item.title}</h3><p>{item.description}</p></article>)}</div><p className="filter-count" aria-live="polite">Showing {visibleCampaigns.length} {visibleCampaigns.length === 1 ? "campaign" : "campaigns"}</p></section>
    <section className="reveal faq-section"><Kicker>Good to know</Kicker><h2>Questions, <em>answered.</em></h2><div className="faq-list"><details><summary>How can I volunteer with Udaan?</summary><p>Complete the interest form below and tell us what kind of support you would like to offer. Our team can follow up to discuss suitable opportunities.</p></details><details><summary>Can my organisation partner with Udaan?</summary><p>Yes. Choose the partnership option in the form and share a little about your organisation and the kind of collaboration you have in mind.</p></details><details><summary>Can I support a specific campaign?</summary><p>Use the campaign categories above to explore our focus areas, then select “Supporting a campaign” in the form to tell us what interests you.</p></details></div></section>
    <VolunteerSection/>
    <section className="bottom-cta"><div><Kicker>Have an idea?</Kicker><h2>Let's build it<br/><em>together.</em></h2></div><a href="mailto:hello@udaancollective.org" className="dark-pill">Talk to our team <ArrowUpRight size={14}/></a></section>
  </main><Footer/></>;
}

export default function App() {
  return <><ScrollReset/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/campaigns" element={<Campaigns/>}/></Routes></>;
}
