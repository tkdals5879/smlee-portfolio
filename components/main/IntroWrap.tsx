import Link from "next/link"

export default function IntroWrap () {
  return (
    <div className="intro-wrap gap-7 grid grid-cols-2 mt-5">
          <div className="text-zone flex flex-col">
            <h1 className="text-3xl font-extrabold mb-1">Sangmin Lee</h1>
            <p className="text-ghost font-medium mb-4">Frontend Developer</p>
            <p className="text-light font-medium">Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore eveniet vitae nobis commodi. Laboriosam autem accusantium, suscipit et neque ex sunt, dolore, inventore magni expedita in? Dicta dolore pariatur alias!</p>
            <ul className="flex gap-3 font-medium text-ghost mt-3 text-sm">
              <li className="hover:text-point transition"><Link href="/about">About</Link></li>
              <span className="w-1 h-1 block bg-ghost rotate-45 self-center"></span>
              <li className="hover:text-point transition"><Link href="/posts">Posts</Link></li>
              <span className="w-1 h-1 block bg-ghost rotate-45 self-center"></span>
              <li className="hover:text-point transition"><Link href="/works">Work</Link></li>
            </ul>
          </div>

          <div className="visual-zone">
            {/* 비주얼 요소 추가 예정 */}
          </div>
        </div>
  )
}