import { Button } from "../components/Button";
import { Menu ,X} from "lucide-react";
import React, { useState } from "react";

const navLinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
];

export const Navbar = () => {

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    return (
        <header className="fixed top-0 left-0 right-0 bg-transparent py-5 z-50">
            <nav className="container mx-auto px-6 flex items-center justify-between px-10">
                <a href="#" className="text-xl font-bold tracking-tight hover:text-primary">
                    Kiz<span className="text-primary">.dev</span>
                </a>

                {/*desktop nav*/}
                <div className="hidden md:flex items-center gap-1">
                    <div className="glass rounded-full px-2 py-1 flex items-center gap-6">
                        {navLinks.map((link) => (
                            <a key={link.href} href={link.href} className="px-4 py-2 text-muted-foreground hover:text-forground rounded-full hover:bg-surface">
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
                {/*CTA Button*/}
                <div className="hidden md:block">
                    <Button size="sm" as="a" href="#contact">
                        Contact Me
                    </Button>
                </div>

                {/*mobile menu button*/}
                <button className="md:hidden p-2 text-foreground cursor-pointer" onClick={() => setIsMobileMenuOpen(prev => !prev)}>
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}  
                </button>

                {/*mobile menu*/}
                {isMobileMenuOpen && (
                    <div className="md:hidden glass-strong absolute top-full left-0 right-0 animate-fade-in">
                        <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a key={link.href} href={link.href} className="text-lg text-muted-foreground hover:text-forground py-2">
                                    {link.label}
                                </a>
                            ))}

                            <Button as="a" href="#contact">
                                Contact Me
                            </Button>
                        </div>
                    </div>
                )}

            </nav>
        </header>
    )
};