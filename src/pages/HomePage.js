import { Link } from "react-router-dom";
import { Zap, Recycle, CheckCircle2, ArrowRight } from "lucide-react";
import SectionHead from "../components/SectionHead";
import Card from "../components/Card";
import TraceDivider from "../components/TraceDivider";
import Mascot from "../components/Mascot";
import { stats, whyItMatters } from "../data/content";

const cardIcons = [Zap, Recycle, CheckCircle2];

export default function HomePage() {
  return (
    <section className="page wrap">
      <div className="hero hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">E-Waste Management Portal</div>
          <h1>
            Every gadget has <span className="accent">an afterlife.</span>
          </h1>
          <p className="lede">
            EcoRecycle helps users responsibly manage their old electronics
             by providing pickup requests, drop-off information, and guidance on proper e-waste recycling.
          </p>
          <div className="cta-row">
            <Link to="/contact" className="btn btn-primary">
              Schedule a pickup <ArrowRight size={14} />
            </Link>
            <Link to="/how-it-works" className="btn btn-ghost">
              See how it works
            </Link>
          </div>
          <TraceDivider />
        </div>
        <Mascot className="hero-mascot" />
      </div>

      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="num">{s.num}</div>
            <div className="label">{s.label}</div>
          </div>
        ))}
      </div>

      <SectionHead
        eyebrow="Why it matters"
        title="Old electronics aren't trash — they're unmined resources."
      />
      <div className="cards">
        {whyItMatters.map((item, i) => (
          <Card icon={cardIcons[i]} title={item.title} key={item.title}>
            {item.text}
          </Card>
        ))}
      </div>
    </section>
  );
}
