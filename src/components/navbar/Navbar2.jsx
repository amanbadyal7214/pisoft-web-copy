"use client";
import { useEffect, useState } from "react";
import {
  Navbar,
  NavBody,
  NavItems,
} from "../ResizableNavbar";

export function NavbarDemo() {
  const [erpNatures, setErpNatures] = useState([]);

  useEffect(() => {
    fetch("https://project.pisofterp.com/pipl/restworld/client-business-natures")
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
        setErpNatures(list);
      })
      .catch((err) => console.error("Error fetching ERP natures:", err));
  }, []);
  const navItems = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "About Us",
      link: "/about",
      children: [
        { name: "About Us", link: "/about#about-us" },
        { name: "Our Vision", link: "/about#our-vision" },
        { name: "Our Mission", link: "/about#our-mission" },
        { name: "Our Projects", link: "/all-projects" },
      ],
    },
    {
      name: "ERP Services",
      link: "/ERPSolutions",
      ...(erpNatures.length > 0 && {
        children: erpNatures.map((nature) => ({
          name: nature.businessNature,
          link: `/clientRegister?sectorId=${nature.id}`,
        })),
      }),
    },
    {
      name: "Our Services",
      link: "/WebApplications",
      children: [
        { name: "Websites", link: "/WebApplications" },
        { name: "Mobile Applications", link: "/MobileApplications" },
        { name: "Digital Marketing", link: "/DigitalMarketing" },
        { name: "ERP Solutions", link: "/ERPSolutions" },
        // { name: "Portals", link: "/WebPortals" },
      ],
    },
    {
      name: "Free Training",
      link: "/free-training",
    },
    {
      name: "Internship",
      link: "/InternshipProgram",
    },
    {
      name: "Gallery",
      link: "/OurGallery",
    },
    {
      name: "Blogs",
      link: "/Blogs",
    },
    {
      name: "Contact Us",
      link: "/contact",
    },
  ]

  return (
    <div className="relative w-full">
      <Navbar>
        <NavBody>
          <NavItems items={navItems} />
        </NavBody>
      </Navbar>

    </div>
  );
}
