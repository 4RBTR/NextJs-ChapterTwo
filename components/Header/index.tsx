import React from 'react'
import Link from "next/link";

type Prop = {
    children: React.ReactNode
}

const Header = (prop: Prop) => {
    return (
        <div>
            {/* Header section */}
            <div className="w-full p-5 bg-green-600 text-white shadow-md">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    {/* Title */}
                    <h1 className="text-2xl md:text-3xl font-bold">My Website</h1>
                    {/* Nav */}
                    <nav>
                        <ul className="flex space-x-6 text-lg font-medium">
                            <li>
                                <Link href="/" className="hover:text-yellow-300 transition">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/blogs" className="hover:text-yellow-300 transition">
                                    Blogs
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/portofolio"
                                    className="hover:text-yellow-300 transition"
                                >
                                    Portfolio
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
            {/* Header end */}
            {/* Content section */}
            <div className="p-5">{prop.children}</div>
            {/* Content end */}
            {/* footer */}
            <div className="w-full p-5 bg-gray-800">
                <p className="text-white text-center">© 2023 My Website. All rights reserved.</p>
            </div>
            {/* footer end */}
        </div>
    )
}

export default Header
