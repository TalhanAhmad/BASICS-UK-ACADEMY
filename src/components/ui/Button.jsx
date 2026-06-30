import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

export function Button({ to, children, variant = "primary", icon = true, className = "" }) {
  const classes = `button button--${variant} ${className}`;
  const content = <>{children}{icon && <ArrowRight weight="bold" />}</>;
  return to ? <Link className={classes} to={to}>{content}</Link> : <button className={classes}>{content}</button>;
}
