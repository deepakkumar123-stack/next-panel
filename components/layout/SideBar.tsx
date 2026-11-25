"use client";

import Link from "next/link";
import {
  Squares2X2Icon,
  FolderIcon,
  UserGroupIcon,
  Cog6ToothIcon,
  ChevronRightIcon,
  MinusIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navItems = [
  {
    name: "Dashboard",
    icon: Squares2X2Icon,
    href: "/dashboard",
  },
  {
    name: "Projects",
    icon: FolderIcon,
    href: "/projects",
  },
  {
    name: "Team",
    icon: UserGroupIcon,
    href: "/team",
  },
  {
    name: "Settings",
    icon: Cog6ToothIcon,
    href: "/settings",
  },
];

const SideBar = () => {
  const pathname = usePathname();
  const [manualOpen, setManualOpen] = useState(false);
  const [isH, setIsH] = useState(false);

  const isExpanded = manualOpen;

  const handleToggleClick = () => {
    const nextState = !isExpanded;
    setManualOpen(nextState);
  };

  return (
    <aside
      className={`relative h-screen   px-3 py-4 transition-[width] duration-300 ease-in-out ${
        isExpanded ? (isH ? "w-56" : "w-58") : !isH ? "w-18" : "w-20"
      }`}
    >
      {/* Toggle Button */}
      <button
        type="button"
        onClick={handleToggleClick}
        onMouseEnter={() => setIsH(true)}
        onMouseLeave={() => setIsH(false)}
        aria-label={isH ? "Collapse sidebar" : "Expand sidebar"}
        aria-expanded={isExpanded}
        className="absolute -right-6 top-100 z-20 flex h-8 w-8
         cursor-pointer items-center justify-center  duration-200 "
      >
        {isH && (
          <ChevronRightIcon
            className={`size-5  text-neutral-600 transition-transform duration-300 ease-in-out ${
              isExpanded ? "rotate-180" : "rotate-0"
            }`}
          />
        )}
        {!isH && <MinusIcon className="rotate-90 text-neutral-600 size-6 " />}
      </button>
      <div className="flex flex-col gap-2">
        {" "}
        <Image
          src={isExpanded ? "/leelify-white.png" : "/favicodn.png"}
          width={150}
          height={2}
          alt="Leelify Logo"
          priority
          className="h-9 w-40 object-contain"
        />
        {/* Navigation Links */}
        <nav className="overflow-x-hidden">
          <ul className="space-y-2">
            {navItems.map((nav) => {
              const isActive =
                pathname === nav.href || pathname?.startsWith(`${nav.href}/`);
              const Icon = nav.icon;

              return (
                <li key={nav.name}>
                  <Link
                    href={nav.href}
                    title={!isExpanded ? nav.name : undefined}
                    className={`group flex items-center gap-3 rounded-lg px-3.5 py-3 text-sm 
                    font-semibold text-neutral-700 transition-colors duration-200  ${!isActive ? "hover:bg-neutral-200/70 hover:text-neutral-900" : " text-neutral-900 bg-neutral-400/50 "} `}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span
                      className={`whitespace-nowrap transition-all duration-300 ease-in-out ${
                        isExpanded
                          ? "max-w-35 translate-x-0 opacity-100"
                          : "max-w-0 -translate-x-2 opacity-0"
                      }`}
                    >
                      {nav.name}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default SideBar;
