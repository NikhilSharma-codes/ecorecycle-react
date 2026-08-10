import SectionHead from "../components/SectionHead";
import PickupForm from "../components/PickupForm";
import DropLocations from "../components/DropLocations";

export default function ContactPage() {
  return (
    <section className="page wrap">
      <SectionHead
        eyebrow="Get started"
        title="Schedule a pickup or find a drop-off point."
      />
      <div className="contact-grid">
        <PickupForm />
        <DropLocations />
      </div>
    </section>
  );
}
