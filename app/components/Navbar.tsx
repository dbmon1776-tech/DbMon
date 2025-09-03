"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SiEagle } from "react-icons/si";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { usePathname, useRouter } from "next/navigation";
import { TbMenu } from "react-icons/tb";
import { IoMdClose } from "react-icons/io";
import { useEffect, useState } from "react";

const navLinks = [
  {
    id: 1,
    name: "Home",
    navLink: "/",
  },
  {
    id: 2,
    name: "Speciality",
    navLink: "/speciality",
  },
  {
    id: 3,
    name: "Product",
    navLink: "/product",
  },
  {
    id: 4,
    name: "Solutions",
    navLink: "/solutions",
  },
];

const navLinksNested = [
  {
    id: 1,
    name: "Splunk DbMon",
    links: [
      {
        id: 1,
        name: "Splunk DbMon",
        navLink: "/splunk-dbmon",
      },
      {
        id: 2,
        name: "Customize Monitoring per Request",
        navLink: "/splunk-dbmon/customize-monitoring-per-request",
      },
    ],
  },
];
const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isScroll, setIsScroll] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const CloseMenu = () => {
    setTimeout(() => setIsMenuOpen(false), 100);
  };
  useEffect(() => {
    const scrollActive = () => {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      window.scrollY > 200 ? setIsScroll(true) : setIsScroll(false);
    };
    window.addEventListener("scroll", scrollActive);

    return () => {
      window.removeEventListener("scroll", scrollActive);
    };
  }, []);
  return (
    <header
      className={`${
        isScroll || pathname !== "/"
          ? "bg-white border-slate-300 shadow-sm"
          : "bg-transparent border-transparent"
      } z-[100] fixed top-2 md:top-4 left-1/2 -translate-x-1/2 w-[98%] max-w-[1200px] p-4 h-16 flex  items-center justify-between rounded-xl border-1 transition-all duration-200 ease-in-out`}
    >
      <Link href="/" className="flex items-center gap-2">
        <SiEagle className=" w-8 h-8" />
        <h2 className=" text-xl font-bold tracking-wider">DbMon</h2>
      </Link>
      <NavigationMenu className="hidden lg:inline">
        <NavigationMenuList>
          {navLinks.map((link) => (
            <NavigationMenuItem key={link.id}>
              <Link href={link.navLink} legacyBehavior passHref>
                <NavigationMenuLink
                  className={`${navigationMenuTriggerStyle()} ${
                    pathname === link.navLink ? "text-blue-500" : ""
                  }`}
                >
                  {link.name}
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          ))}
          {navLinksNested.map((r1) => (
            <NavigationMenuItem key={r1.id}>
              <NavigationMenuTrigger>{r1.name}</NavigationMenuTrigger>
              <NavigationMenuContent className="">
                <ul className="min-w-[300px] flex flex-col">
                  {r1.links.map((link) => (
                    <li key={link.id} className="">
                      <NavigationMenuLink href={link.navLink}>
                        <p
                          className={`text-sm font-medium ${
                            pathname === link.navLink
                              ? "text-blue-500"
                              : "text-black"
                          }`}
                        >
                          {link.name}
                        </p>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      <Button
        className=" hidden lg:flex"
        onClick={() => router.push("/contact-us")}
      >
        Contact us
      </Button>
      <Popover open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <PopoverTrigger className="lg:hidden cursor-pointer">
          {isMenuOpen ? (
            <IoMdClose className="w-6 h-6" />
          ) : (
            <TbMenu className="w-6 h-6" />
          )}
        </PopoverTrigger>
        <PopoverContent
          align="end"
          sideOffset={24}
          className="flex flex-col gap-2 lg:hidden"
        >
          <ul className="flex w-full flex-col py-2 gap-4">
            {navLinks.map((link) => (
              <Link key={link.id} href={link.navLink}>
                <li
                  onClick={CloseMenu}
                  className={`w-full hover:text-black cursor-pointer font-medium text-sm ${
                    pathname === link.navLink
                      ? "text-blue-500"
                      : "text-gray-600"
                  }`}
                >
                  {link.name}
                </li>
              </Link>
            ))}
          </ul>
          <section className=" flex flex-col gap-4 border-t-1 border-gray-300">
            {navLinksNested.map((r1) => (
              <div key={r1.id} className="pt-4 flex flex-col gap-2">
                <p className=" font-medium">{r1.name}</p>
                <ul className="flex w-full flex-col pl-2 py-2 gap-4">
                  {r1.links.map((link) => (
                    <Link key={link.id} href={link.navLink}>
                      <li
                        onClick={CloseMenu}
                        className={`w-full hover:text-black cursor-pointer font-medium text-sm ${
                          pathname === link.navLink
                            ? "text-blue-500"
                            : "text-gray-600"
                        }`}
                      >
                        {link.name}
                      </li>
                    </Link>
                  ))}
                </ul>
              </div>
            ))}
          </section>
          <section className=" flex flex-col gap-4 pt-4 border-t-1 border-gray-300">
            <Button
              onClick={() => {
                router.push("/contact-us");
                CloseMenu();
              }}
            >
              Contact us
            </Button>
          </section>
        </PopoverContent>
      </Popover>
    </header>
  );
};

export default Navbar;
