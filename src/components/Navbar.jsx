
import { Link, useLocation } from "react-router-dom"
import { Home, History, Info, Citrus } from "lucide-react"

function Navbar() {
    const location = useLocation()

    const links = [
        { name: "Home", path: "/", icon: Home },
        { name: "History", path: "/history", icon: History },
        { name: "About Us", path: "/about", icon: Info }
    ]

    return (
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-orange-100">
            <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">


                <Link to="/" className="flex items-center gap-3">
                    <div className=" p-2.5 rounded-full text-white bg-orange-500">
                        <Citrus size={23} />
                    </div>

                    <div>
                        <h1 className="font-bold text-xl tracking-tight">
                            Jerukin
                        </h1>
                        <p className="text-xs text-gray-400">
                            Orange Quality Classification
                        </p>
                    </div>
                </Link>


                <div className="flex items-center gap-2">
                    {links.map((link) => {
                        const Icon = link.icon
                        const active = location.pathname === link.path

                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${active
                                        ? "bg-orange-500 text-white shadow-md shadow-orange-200"
                                        : "text-gray-500 hover:bg-orange-50 hover:text-orange-500"
                                    }`}
                            >
                                <Icon size={17} />
                                {link.name}
                            </Link>
                        )
                    })}
                </div>
            </div>
        </nav>
    )
}

export default Navbar
