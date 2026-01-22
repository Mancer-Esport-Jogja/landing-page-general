import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ComputerTerminal01Icon } from "@hugeicons/core-free-icons";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-deep-black/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <HugeiconsIcon icon={ComputerTerminal01Icon} className="w-6 h-6 text-neon-red group-hover:text-white transition-colors" />
                    <span className="font-pixel text-xl tracking-tighter">ALPHABIT</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    {["Features", "Docs", "Pricing", "Blog"].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-sm font-medium text-gray-400 hover:text-neon-red transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <Link
                        href="/login"
                        className="hidden md:block text-sm font-medium text-white hover:text-neon-red transition-colors"
                    >
                        Log in
                    </Link>
                    <Link
                        href="/signup"
                        className="px-4 py-2 bg-[#4ADE80] text-deep-black font-bold text-xs uppercase tracking-wider hover:bg-white hover:scale-105 transition-all"
                    >
                        Start Building
                    </Link>
                </div>
            </div>
        </nav>
    );
}
