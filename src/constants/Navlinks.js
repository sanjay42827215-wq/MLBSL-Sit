export const Navlinks = [
    {
        id: 1,
        label: "Home",
        path: "/"
    },
    {
        id: 2,
        label: "Projects",
        path: "/projects"
    },
    {
        id: 3,
        label: "About",
        path: "/about"
    },
    {
        id: 4,
        label: "Product",
        path: "/product",
        submenu: [
            { label: "Loan", href: "/product/loan" },
            { label: "Saving", href: "/product/saving" },
            { label: "Remittance", href: "/product/remittance" }
        ]
    },
    {
        id: 5,
        label: "About US",
        path: "/about-us",
        submenu: [
            { label: "Introduction", href: "/about-us/introduction" },
            { label: "Mission, Vision & Goal", href: "/about-us/mission-vision-goal" },
            { label: "Board of Directors", href: "/about-us#board-of-directors" },
            { label: "Management", href: "/about-us#management-team" },
            { label: "Organizational Structure", href: "/about-us/organizational-structure" },
            { label: "Corporate Team", href: "/about-us#corporate-team-head" }
        ]
    },
    {
        id: 6,
        label: "Contact",
        path: "/contact"
    },
    {
        id: 7,
        label: "Branches",
        path: "/branches"
    },
    {
        id: 8,
        label: "Bashrate",
        path: "/bashrate"
    }
]

