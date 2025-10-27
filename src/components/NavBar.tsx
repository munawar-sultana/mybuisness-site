"use client";
import Link from "next/link";

export default function NavBar() {
  return (
    <nav className=".bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white py-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center px-6">
        <h1 className="text-xl font-bold">Munawar Sultana Business</h1>
        <ul className="flex space-x-6 font-medium">
          <li><Link href="/" className="hover:text-yellow-300">Home</Link></li>
          <li><Link href="/about" className="hover:text-yellow-300">About</Link></li>
          <li><Link href="/contact" className="hover:text-yellow-300">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
