import { Leaf } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span className="brand-line">
          <Leaf size={14} /> EcoRecycle — E-Waste Management Portal
        </span>
        <span>A student environmental initiative</span>
        <span>Data Source: Global E-waste Monitor 2024, UNITAR & International Telecommunication Union (ITU).</span>
      </div>
    </footer>
  );
}
