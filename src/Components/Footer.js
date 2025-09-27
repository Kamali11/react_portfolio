import { AiOutlineInstagram, AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai";


export default function Footer() {
    return <footer className=" bg-blue-900">
        <div className="text-center p-5 text-white">
            <h3 className="text-3xl font-bold mb-5 max-sm:text-2xl">Kamali.DEV</h3>
            <p className="tracking-wide mb-5 max-sm:text-[12px]">Crafting frontend experiences with code & creativity ✨</p>
            <div className="flex text-3xl mb-5 items-center justify-center gap-4 hover:cursor-pointer max-sm:text-[25px] ">
                <a href="https://github.com/kamali11"><AiOutlineGithub /></a>
                <a href="https://www.linkedin.com/in/kamali-fullstack-dev/"><AiOutlineLinkedin /></a>
                <a href="https://www.instagram.com/_kamaliii.__/"> <AiOutlineInstagram /></a>
            </div>
            <p>© 2026 <span className="text-pink-600 font-bold tracking-wide">Kamali</span>. All rights reserved.</p>
        </div>
    </footer>
}