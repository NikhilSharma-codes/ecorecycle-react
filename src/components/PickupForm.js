import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { deviceTypes } from "../data/content";

export default function PickupForm() {
  const [mode, setMode] = useState("pickup");
  const [name, setName] = useState("");
  const [device, setDevice] = useState(deviceTypes[0]);
  const [submitted, setSubmitted] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted({ name: name || "there", mode, device });
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="toggle-row">
          {["pickup", "dropoff"].map((m) => (
            <div
              key={m}
              className={`toggle-opt ${mode === m ? "sel" : ""}`}
              onClick={() => setMode(m)}
            >
              {m === "pickup" ? "Pickup" : "Drop-off"}
            </div>
          ))}
        </div>

        <div className="field">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="contactinfo">Email or phone</label>
          <input id="contactinfo" type="text" placeholder="you@example.com" required />
        </div>

        <div className="field">
          <label htmlFor="device">Device type</label>
          <select id="device" value={device} onChange={(e) => setDevice(e.target.value)}>
            {deviceTypes.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="date">Preferred date</label>
          <input id="date" type="date" />
        </div>

        <div className="field">
          <label htmlFor="notes">Notes (optional)</label>
          <textarea id="notes" rows={3} placeholder="Anything we should know?" />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit request →
        </button>
      </form>

      {submitted && (
        <div className="confirm-box">
          <div className="tick">
            <CheckCircle2 size={16} /> REQUEST RECEIVED
          </div>
          <p>
            Thanks, {submitted.name}! Your {submitted.mode} request for a{" "}
            {submitted.device.toLowerCase()} has been logged. We'll reach out on the
            contact you provided to confirm details.
          </p>
        </div>
      )}
    </div>
  );
}
