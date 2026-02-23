/**
 * navMenus.js
 * Menu structure for the NABI Homepage Replication
 * Primary Color: #025d7b
 */

export const navMenus = Object.freeze([
  {
    name: "HOME",
    path: "/",
    subMenus: null,
  },
  {
    name: "ABOUT US",
    path: "/about-us",
    subMenus: [
      { name: "ABOUT NABI", path: "/about/nabi" },
      { name: "VISION & MISSION", path: "/about/vision-mission" },
      { name: "GOVERNING BODY", path: "/about/governing-body" },
      { name: "SCIENTIFIC ADVISORY COMMITTEE", path: "/about/sac" },
    ],
  },
  {
    name: "PEOPLE",
    path: "/people",
    subMenus: [
      { name: "SCIENTISTS", path: "/people/scientists" },
      { name: "TECHNICAL STAFF", path: "/people/technical" },
      { name: "ADMINISTRATIVE STAFF", path: "/people/admin" },
      { name: "RESEARCH SCHOLARS", path: "/people/scholars" },
    ],
  },
  {
    name: "DIVISION",
    path: "/division",
    subMenus: [
      { name: "AGRICULTURAL BIOTECHNOLOGY", path: "/division/agri-biotech" },
      { name: "FOOD & NUTRITIONAL BIOTECHNOLOGY", path: "/division/food-biotech" },
      { name: "HUMAN HEALTH BIOTECHNOLOGY", path: "/division/human-health" },
    ],
  },
  {
    name: "PUBLICATIONS",
    path: "/publications",
    subMenus: null,
  },
  {
    name: "SERVICES",
    path: "/services",
    subMenus: [
      { name: "ANALYTICAL SERVICES", path: "/services/analytical" },
      { name: "BIO-IT SERVICES", path: "/services/bio-it" },
    ],
  },
  {
    name: "FACILITIES",
    path: "/facilities",
    subMenus: null,
  },
  {
    name: "CONTACT US",
    path: "/contact-us",
    subMenus: null,
  },
]);