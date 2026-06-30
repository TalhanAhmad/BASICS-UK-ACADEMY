import { useState } from "react";
import { List, MagnifyingGlass, WhatsappLogo, X } from "@phosphor-icons/react";
import { NavLink } from "react-router-dom";
import { Brand } from "../ui/Brand";
import { Button } from "../ui/Button";

const links = [
  ["/", "Home"], ["/courses", "Courses"], ["/events", "Events"], ["/team", "Team"],
  ["/webinars", "Webinars"], ["/blog", "Blog"], ["/contact", "Contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);

  return (
    <>
      <div className="company-bar">
        <div className="container"><span>BASICS UK Ltd is a registered company in England & Wales</span><span>Company · Policies · Privacy</span></div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
            {links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>)}
          </nav>
          <div className="header-actions">
            <button className="icon-button" onClick={() => setSearch((v) => !v)} aria-label="Search"><MagnifyingGlass /></button>
            <Button to="/contact" icon={false}>Free consultation</Button>
            <a className="whatsapp-mini" href="https://wa.me/440000000000" aria-label="Chat on WhatsApp"><WhatsappLogo weight="fill" /></a>
            <button className="menu-toggle" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">{open ? <X /> : <List />}</button>
          </div>
        </div>
        {search && (
          <div className="search-drawer">
            <div className="container"><MagnifyingGlass /><input autoFocus placeholder="Search courses, webinars and guides…" /></div>
          </div>
        )}
      </header>
    </>
  );
}
