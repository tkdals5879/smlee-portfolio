"use client";

export default function Header() {
  return <div className="max-w-[1500px] w-full h-[80px] flex justify-between items-center gap-4 px-5">
    <h2>this is header zone</h2>
    <nav>
      <ul className="flex gap-5 items-center">
        <li>menu1</li>
        <li>menu2</li>
        <li>menu3</li>
      </ul>
    </nav>
  </div>
}