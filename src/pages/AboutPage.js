import SectionHead from "../components/SectionHead";
import { aboutFacts } from "../data/content";

export default function AboutPage() {
  return (
    <section className="page wrap">
      <SectionHead
        eyebrow="About EcoRecycle"
        title="Closing the gap between knowing and doing."
      />
      <div className="split">
        <div>
          <p className="lede" style={{ maxWidth: "60ch" }}>
            Most people know electronics shouldn't go in the regular bin, but 
            finding the right disposal option can be difficult. EcoRecycle is 
            a student-built portal designed to make responsible e-waste disposal 
            easier by providing pickup requests, drop-off information, and recycling guidance.
          </p>
          <ul className="fact-list">
            {aboutFacts.map((fact, i) => (
              <li key={i}>
                <span className="fnum">{String(i + 1).padStart(2, "0")}</span>
                <p>{fact}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="panel">
          <h4>Our approach</h4>
          <p>
            We provide a simple request form and organized drop-off information 
            to make responsible e-waste disposal easier to understand and access.
          </p>
          <h4 style={{ marginTop: 24 }}>Built for</h4>
          <p>
            Campus communities, households, and small offices looking for convenient 
            and responsible ways to dispose of old electronics such as laptops, phones, chargers, batteries, and peripherals.
          </p>
        </div>
      </div>
    </section>
  );
}
