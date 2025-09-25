"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#F2F2F2] text-[#6B6B6B] px-6 md:px-12 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        {/* Brand Info */}
        <div className="space-y-4 max-w-sm">
          <div className="flex items-center space-x-3">
            <Image
              src="/SIBN/logo.png"
              alt="SIBN Logo"
              width={32}
              height={32}
            />
            <span className="text-[32px] font-[800]">SIBN</span>
          </div>
          <p className="text-[15px] font-[400]">User.Test@Samplemail.Net</p>
          <p className="text-[15px] font-[400] leading-relaxed">
            SIBN Global <br />
            Flat 12, Oakwood Court, 45 High Street, <br />
            Bristol BS1 5LT <br />
            United Kingdom
          </p>
        </div>

        <div className="flex justify-between gap-32">
          {/* Quick Links */}
          <div>
            <h4 className="text-[20px] font-[500] mb-3">Quick Links</h4>
            <ul className="space-y-2 font-[400] text-[15px] text-[#898989]">
              <li>
                <Link href="#">About Us</Link>
              </li>
              <li>
                <Link href="#">Contact Us</Link>
              </li>
              <li>
                <Link href="#">Terms Of Use</Link>
              </li>
              <li>
                <Link href="#">Privacy Policy & Cookie&apos;s</Link>
              </li>
              <li>
                <Link href="#">FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-[20px] font-[500] mb-3">Social Media</h4>
            <ul className="space-y-2 text-sm text-[#898989]">
              <li>
                <Link href="#">Facebook</Link>
              </li>
              <li>
                <Link href="#">YouTube</Link>
              </li>
              <li>
                <Link href="#">X</Link>
              </li>
              <li>
                <Link href="#">Instagram</Link>
              </li>
              <li>
                <Link href="#">LinkedIn</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
