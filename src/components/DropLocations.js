import { MapPin } from "lucide-react";
import { dropLocations } from "../data/content";

export default function DropLocations() {
  return (
    <div className="panel">
      <h4>
        <MapPin size={14} /> Drop-off points
      </h4>
      <ul className="drop-locations">
        {dropLocations.map((l) => (
          <li key={l.name}>
            <div className="dname">{l.name}</div>
            <div className="daddr">{l.addr}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
