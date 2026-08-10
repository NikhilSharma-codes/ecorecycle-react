import SectionHead from "../components/SectionHead";
import { processSteps } from "../data/content";

export default function HowItWorksPage() {
  return (
    <section className="page wrap">
      <SectionHead
        eyebrow="Process"
        title="From your shelf to responsible recycling — five steps."
      />
      <div className="steps">
        {processSteps.map((step, i) => (
          <div className="step" key={step.title}>
            <div className="snum">{String(i + 1).padStart(2, "0")}</div>
            <div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
