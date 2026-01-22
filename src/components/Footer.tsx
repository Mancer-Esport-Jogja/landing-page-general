import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ComputerTerminal01Icon, GithubIcon, NewTwitterIcon, DiscordIcon } from "@hugeicons/core-free-icons";

export default function Footer() {
    return (
        <footer className="bg-neon-red text-deep-black pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <HugeiconsIcon icon={ComputerTerminal01Icon} className="w-8 h-8 text-deep-black" />
                            <span className="font-pixel text-3xl tracking-tighter">ALPHABIT</span>
                        </Link>
                        <p className="font-medium max-w-sm mb-8">
                            The next generation of Bitcoin infrastructure.
                            Built for builders, optimized for speed.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 border-2 border-deep-black hover:bg-deep-black hover:text-neon-red transition-colors">
                                <HugeiconsIcon icon={GithubIcon} className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 border-2 border-deep-black hover:bg-deep-black hover:text-neon-red transition-colors">
                                <HugeiconsIcon icon={NewTwitterIcon} className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 border-2 border-deep-black hover:bg-deep-black hover:text-neon-red transition-colors">
                                <HugeiconsIcon icon={DiscordIcon} className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold uppercase tracking-wider mb-6 border-b-2 border-deep-black inline-block pb-1">Product</h4>
                        <ul className="space-y-3 font-medium">
                            <li><Link href="#" className="hover:underline">Features</Link></li>
                            <li><Link href="#" className="hover:underline">Integrations</Link></li>
                            <li><Link href="#" className="hover:underline">Pricing</Link></li>
                            <li><Link href="#" className="hover:underline">Changelog</Link></li>
                            <li><Link href="#" className="hover:underline">Docs</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold uppercase tracking-wider mb-6 border-b-2 border-deep-black inline-block pb-1">Company</h4>
                        <ul className="space-y-3 font-medium">
                            <li><Link href="#" className="hover:underline">About</Link></li>
                            <li><Link href="#" className="hover:underline">Blog</Link></li>
                            <li><Link href="#" className="hover:underline">Careers</Link></li>
                            <li><Link href="#" className="hover:underline">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t-2 border-deep-black/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium">
                    <p>&copy; 2026 Alphabit Inc. All rights reserved.</p>
                    <div className="flex gap-8">
                        <Link href="#" className="hover:underline">Privacy Policy</Link>
                        <Link href="#" className="hover:underline">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
