import { FirstAidKit } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

export function Brand({ inverse = false }) {
  return (
    <Link className={`brand ${inverse ? "brand--inverse" : ""}`} to="/" aria-label="BASICS UK Academy home">
      <span className="brand__mark"><FirstAidKit weight="duotone" /></span>
      <span><strong>BASICS UK</strong><small>ACADEMY</small></span>
    </Link>
  );
}
