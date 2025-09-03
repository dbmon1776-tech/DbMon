import Link from "next/link";
import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IconType } from "react-icons";
import { SiEagle } from "react-icons/si";

const navLinks = [
  { id: 1, name: "Home", navLink: "/" },
  { id: 2, name: "Speciality", navLink: "/speciality" },
  { id: 3, name: "Product", navLink: "/product" },
  { id: 4, name: "Solutions", navLink: "/solutions" },
  { id: 5, name: "Splunk-DbMon", navLink: "/splunk-dbmon" },
  { id: 6, name: "Contact Us", navLink: "/contact-us" },
];

const pageLinks = [
  { id: 1, name: "Features", navLink: "/#" },
  { id: 2, name: "About Us", navLink: "/#" },
  { id: 3, name: "FAQs", navLink: "/#" },
];

const socialLinks: {
  id: number;
  name: string;
  navLink: string;
  Icon: IconType;
}[] = [
  { id: 1, name: "LinkedIn", navLink: "/#", Icon: FaLinkedinIn },
  { id: 2, name: "Instagram", navLink: "/#", Icon: FaInstagram },
  { id: 3, name: "Twitter", navLink: "/#", Icon: FaXTwitter },
  { id: 4, name: "Facebook", navLink: "/#", Icon: FaFacebookF },
];

const Footer = () => {
  return (
    <footer className="bg-white lg:py-10 mx-auto w-[98%] max-w-[1200px]">
      <div className="max-w-7xl mx-auto rounded-3xl bg-gray-50 px-6 md:px-12 py-12 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center space-x-2 group w-fit">
              {/* Logo style */}
              <SiEagle className=" w-8 h-8" />
              <h2 className="text-xl font-bold tracking-wider text-gray-900 group-hover:text-black transition-colors duration-200">
                DbMon
              </h2>
            </Link>

            <p className="text-sm text-gray-600 mt-3">
              Merging simplicity, speed, and precision to monitor your databases
              like a hawk.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-3 mt-5">
              {socialLinks.map(({ id, navLink, Icon, name }) => (
                <a
                  key={id}
                  href={navLink}
                  aria-label={name}
                  className="text-gray-500 hover:text-black transition-colors duration-200"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gray-800 font-medium mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.navLink}
                    className="hover:text-black transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-gray-800 font-medium mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {pageLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.navLink}
                    className="hover:text-black transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
