import { ReactNode } from "react";
import { Metadata } from "next";
import Link from "next/link";

import { NavElem } from "@/components/admin/NavElem";
import { AuthClientProvider } from "@/components/admin/AuthClientProvider";
import { LoginStatus } from "@/components/admin/LoginStatus";

import homeLogo from '@/assets/home.svg';
import formLogo from '@/assets/form.svg';
import panelLogo from '@/assets/dashboard.svg';
import teamLogo from '@/assets/team.svg';
import serviceLogo from '@/assets/services.svg';
import aboutLogo from '@/assets/about.svg';
import '@/styles/admin/general.scss';

export const metadata: Metadata = {
  title: "Admin Next.JS",
  description: "Content Management System",
};

export default function Layout({ children }: { children: ReactNode}) {
  return (
    <section className="admin-layout">
      <AuthClientProvider>
        <div className="admin-top">
          <div className="title">FirebaseMyAdmin</div>
          <Link href="/" className="site-link" target='_blank'>
            <img src={homeLogo.src} alt="Home logo" />
            <span>To site</span>
          </Link>
          <LoginStatus />
        </div>
        <div className="admin-base">
          <div className="sidebar">
            <NavElem title="Panel" href="/admin" icon={panelLogo.src} />
            <NavElem title="About Us" href="/admin/about-us" icon={aboutLogo.src} />
            <NavElem title="Team" href="/admin/team" icon={teamLogo.src} />
            <NavElem title="Services" href="/admin/services" icon={serviceLogo.src} />
            <NavElem title="Feedback Form" href="/admin/feedback-form" icon={formLogo.src} />
          </div>
          <div className="page-zone">
            {children}
          </div>
        </div>
      </AuthClientProvider>
    </section>
  )
}