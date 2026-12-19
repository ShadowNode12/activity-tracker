import { ArrowRight } from "lucide-react";

function SectionPage({ icon: Icon, eyebrow, title, description, nextStep }) {
  return (
    <section className="section-page">
      <p className="eyebrow">{eyebrow}</p>
      <div className="section-page-title">
        <div className="section-page-icon"><Icon size={21} strokeWidth={1.8} /></div>
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>

      <div className="section-welcome-card">
        <div className="section-welcome-mark"><Icon size={20} /></div>
        <div>
          <p className="eyebrow">THIS PAGE IS READY FOR THE NEXT STEP</p>
          <h2>Let's build {title.toLowerCase()} together.</h2>
          <p>{nextStep}</p>
        </div>
        <ArrowRight className="section-welcome-arrow" size={18} />
      </div>
    </section>
  );
}

export default SectionPage;
