// components/navigation/MainNav.tsx
import { NavLink } from "../../components/navigation/NavLink";

const navItems = [
  { href: "/products", label: "Products" },
  { href: "/research", label: "Research" },
  { href: "/divisions", label: "Divisions" },
  { href: "/utopian-space", label: "Utopian Space" },
  { href: "/developers", label: "For Developers" },
  { href: "/company", label: "Company" },
  { href: "/resources", label: "Resources" },
];

export function MainNav() {
  return (
    <nav className="hidden md:flex items-center gap-5 text-[0.8rem] font-medium">
      {navItems.map((item) => (
        <NavLink key={item.href} href={item.href}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
