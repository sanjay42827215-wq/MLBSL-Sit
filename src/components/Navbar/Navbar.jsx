import { NavLink } from "react-router-dom"
import { Navlinks } from "../../constants/Navlinks"
import { useState } from "react"
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi"
import { FiBell } from "react-icons/fi"
import UtilityBar from "./UtilityBar"
import NoticeTickerBar from "../updates/NoticeTickerBar"

function Navbar() {
    const [open, setOpen] = useState(false)
    const [openSubmenu, setOpenSubmenu] = useState(null)
    const openNotificationCenter = () => {
        window.dispatchEvent(new Event('open-notification-center'))
        setOpen(false)
    }
    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-300 bg-white">
            <UtilityBar />
            <div className="flex justify-between items-center p-2">
                <NavLink to="/" className="flex justify-center items-center gap-2">
                    <img src="/090112-mslb.png" alt="MLBSL" className="h-10 w-15" />
                    <div>
                        <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-none">
                            महुली लघुवित्त वित्तीय संस्था लि.
                        </h1>
                        
                        <span className="text-[10px] text-slate-500 font-medium">A National Level "D" Class Microfinance Institution</span>
                    </div>
                </NavLink>

                <div className="hidden lg:flex items-left gap-.5">
                    <div className="text-right border-r pr-6 border-slate-200">
                        <p className="text-xs text-slate-500 font-medium">Head Office</p>
                        <p className="text-sm font-bold text-slate-800">Agnisair Krishna Savaran-6, Saptari</p>
                    </div>
                    {/* <a
                        href="#rates"
                        className="bg-amber-400 hover:bg-amber-500 text-slate-950 px-0.5 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors shadow-sm flex items-center gap-1.2"
                    >
                        <TrendingUp className="w-0 h-4" /> Daily Interest Rates
                    </a> */}
                </div>

                <button
                    type="button"
                    aria-label={open ? "Close mobile menu" : "Open mobile menu"}
                    aria-expanded={open}
                    className="fixed right-3 top-12 z-[70] rounded-md border border-gray-300 bg-white p-2 text-xl shadow-sm lg:hidden"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <HiOutlineX /> : <HiOutlineMenu />}
                </button>

                <nav>
                    <ul className="gap-4 items-center relative right-2 font-semibold hidden lg:flex">
                        {
                            Navlinks.map((link) => (
                                <li
                                    key={link.id}
                                    className={link.submenu ? "relative flex items-center gap-1" : ""}
                                    onMouseEnter={() => link.submenu && setOpenSubmenu(link.id)}
                                    onMouseLeave={() => link.submenu && setOpenSubmenu(null)}
                                >
                                    <NavLink
                                        to={link.path}
                                        className={({ isActive }) => `relative font-medium transition-all duration-300 cursor-pointer 
                                        ${ 
                                            isActive ?
                                             "text-blue-600" 
                                             : "text-gray-700 hover:text-blue-600" 
                                            } 
                                            after:absolute 
                                            after:left-0 
                                            after:-bottom-1 
                                            after:h-[2px] 
                                            after:bg-blue-600 
                                            after:transition-all 
                                            after:duration-300 
                                            ${ 
                                                isActive ? "after:w-full" 
                                                : "after:w-0 hover:after:w-full" }
                                    `}
                                    >
                                        {link.label}
                                    </NavLink>
                                    {link.submenu && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => setOpenSubmenu(openSubmenu === link.id ? null : link.id)}
                                                aria-expanded={openSubmenu === link.id}
                                                aria-label={`Toggle ${link.label} submenu`}
                                            >
                                                <span aria-hidden="true">{openSubmenu === link.id ? "▴" : "▾"}</span>
                                            </button>
                                            {openSubmenu === link.id && (
                                                <ul className="absolute left-0 top-full z-50 w-56 rounded-b-md border-t-2 border-emerald-500 bg-white py-2 text-gray-800 shadow-lg">
                                                    {link.submenu.map((subItem) => (
                                                        <li key={subItem.label}>
                                                            <NavLink
                                                                to={subItem.href}
                                                                onClick={() => setOpenSubmenu(null)}
                                                                className="block px-4 py-2.5 text-sm hover:bg-emerald-50 hover:text-emerald-800"
                                                            >
                                                                {subItem.label}
                                                            </NavLink>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </>
                                    )}
                                </li>

                            ))
                        }
                        <li>
                            <button
                                type="button"
                                onClick={openNotificationCenter}
                                className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 transition-colors hover:border-emerald-300 hover:bg-emerald-100"
                            >
                                <FiBell className="h-4 w-4" aria-hidden="true" />
                                Notification Center
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>


            { 
                open &&


                <ul className="lg:hidden space-y-2 absolute left-0 top-full z-[60] max-h-[calc(100vh-7rem)] w-full overflow-y-auto bg-gray-300 pb-4 pt-4 text-gray-800 shadow-xl">
                    {
                        Navlinks.map((link) => (
                            <li key={link.id} className="px-8 py-3">
                                <div className="flex items-center justify-between">
                                    <NavLink
                                        to={link.path}
                                        onClick={() => setOpen(false)}
                                        className={({ isActive }) => isActive ? "text-emerald-700 font-semibold" : ""}
                                    >
                                        {link.label}
                                    </NavLink>
                                    {link.submenu && (
                                        <button
                                            type="button"
                                            onClick={() => setOpenSubmenu(openSubmenu === link.id ? null : link.id)}
                                            aria-expanded={openSubmenu === link.id}
                                            aria-label={`Toggle ${link.label} submenu`}
                                        >
                                            <span aria-hidden="true">{openSubmenu === link.id ? "▴" : "▾"}</span>
                                        </button>
                                    )}
                                </div>
                                {link.submenu && openSubmenu === link.id && (
                                    <ul className="space-y-2 pl-4 pt-3">
                                        {link.submenu.map((subItem) => (
                                            <li key={subItem.label}>
                                                <NavLink
                                                    to={subItem.href}
                                                    onClick={() => {
                                                        setOpen(false)
                                                        setOpenSubmenu(null)
                                                    }}
                                                    className="block"
                                                >
                                                    {subItem.label}
                                                </NavLink>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>

                        ))
                    }
                    <li className="px-8 py-3">
                        <button
                            type="button"
                            onClick={openNotificationCenter}
                            className="flex w-full items-center gap-2 font-semibold text-emerald-800"
                        >
                            <FiBell className="h-5 w-5" aria-hidden="true" />
                            Notification Center
                        </button>
                    </li>
                </ul>
            }
            <NoticeTickerBar />
        </header>
    )
}

export default Navbar