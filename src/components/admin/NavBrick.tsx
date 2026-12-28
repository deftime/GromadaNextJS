'use client'

import Link from "next/link";
import '@/styles/admin/NavBrick.scss';

type NavBrickProps = {
  title: string;
  href: string;
  icon: string;
  desc?: string;
};

export function NavBrick({ title, desc, href, icon }: NavBrickProps) {

  return (
    <Link href={href} className={`nav-brick ${title.toLowerCase()}`}>
      <div className="top">
        <img src={icon} alt="Admin page icon" />
        <span>{title}</span>
      </div>
      {desc && <div className="desc">{desc}</div>}
    </Link>
  );
}