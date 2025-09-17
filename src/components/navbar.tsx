"use client";

import { navbar } from "@/contents";
import clsx from "clsx";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="shadow-md">
      <nav className="relative container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-2xl font-medium">
          StarLane
        </Link>

        <ul
          className={clsx(
            "absolute top-16 flex flex-col md:static md:flex md:flex-row md:space-x-6",
            {
              "right-0 w-full gap-4 bg-white p-4 md:w-fit md:p-0": open,
              hidden: !open,
            },
          )}
        >
          {navbar.map((list, i) => (
            <li key={i}>
              <Link href={list.href}>{list.label}</Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center space-x-2">
          <button className="btn login bg-black">Login</button>
          <button className="btn register hidden md:block">Register</button>
          <button onClick={() => setOpen((prev) => !prev)} className="">
            {open ? <X className="icon" /> : <Menu className="icon" />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
