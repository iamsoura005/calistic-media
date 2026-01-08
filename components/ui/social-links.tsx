"use client";

import { Instagram, Facebook, Mail, Phone, Linkedin } from "lucide-react";
import Link from "next/link";

const socialLinks = [
    {
        name: "Instagram",
        icon: Instagram,
        href: "https://www.instagram.com/calisticmedia/",
        color: "hover:text-pink-500",
    },
    {
        name: "Facebook",
        icon: Facebook,
        href: "https://facebook.com",
        color: "hover:text-blue-600",
    },
    {
        name: "LinkedIn",
        icon: Linkedin,
        href: "https://www.linkedin.com/company/calistic-production/?originalSubdomain=in",
        color: "hover:text-blue-500",
    },
    {
        name: "Email",
        icon: Mail,
        href: "mailto:calisticproduction@gmail.com",
        color: "hover:text-gray-300",
    },
    {
        name: "Phone",
        icon: Phone,
        href: "tel:+918240721057",
        color: "hover:text-green-500",
    },
];

export function SocialLinks() {
    return (
        <div className="flex gap-6 items-center justify-center p-6">
            {socialLinks.map((item) => (
                <Link
                    key={item.name}
                    href={item.href}
                    className={`transition-colors duration-300 text-white/50 ${item.color}`}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                >
                    <item.icon className="w-6 h-6" />
                    <span className="sr-only">{item.name}</span>
                </Link>
            ))}
        </div>
    );
}
