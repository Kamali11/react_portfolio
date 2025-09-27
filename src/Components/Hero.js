import HeroImg from '../assets/myn-removebg-preview.png';
    import { AiOutlineInstagram, AiOutlineWhatsApp, AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai";
// import { MdOutlineWhatsapp } from "react-icons/md";
// import { AiOutlineGithub } from "react-icons/ai";
// import { AiOutlineLinkedin } from "react-icons/ai";
// import { SiGmail } from "react-icons/si";


import Resume from '../assets/kamali_dev_resume.pdf'




export default function Hero() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = Resume;
    link.setAttribute("download", "Kamali_Dev_Resume.pdf");
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

    return <section className='flex max-sm:flex-col'>
        <div className='m-5 px:10 md:px-10  md:mt-[110px] md:w-1/2 xxxs:mt-16'>
            <p className="bg-secondary mb-4 md:mb-7 tracking-widest max-sm:text-[13px] xs:'200px">WE DESIGN & BUILD BRANDS</p>
            <h1 className='text-2xl md:text-5xl font-semibold xs:text-3xl'>Hi, I am <span className='bg-secondary md:text-5xl tracking-wider font-lavishly'>Kamali</span> <br /></h1>
            <p className='text-[13px] md:text-2xl sm:text-[15px] font-semibold mt-4 tracking-wide xs:text-[17px] xxxs:text-2xl'>I build responsive & modern websites.</p>
            <div className='flex gap-5 mt-16'>
                <button className='bg-blue-900 md:p-2 max-sm:p-1 md:px-7 md:py-3 text-white rounded-lg md:font-medium max-sm:text-sm hover:bg-black xxxs:p-2'>Hire Me</button>
                <button onClick={handleDownload}  className='border border-blue-900 border-b-4 border-r-4 rounded-md md:p-2 max-sm:p-1 max-sm:text-sm md:px-6 md:py-3 font-medium hover:scale-110 transition-transform duration-200 xxxs:p-2'>Download CV</button>
            </div>
        </div>

        <div className="flex-1 basis-[300px] relative flex justify-center items-center z-0 mt-4 md:w-1/2">
            <img
                src={HeroImg}
                alt="kamali"
                className="w-60 h-60 sm:w-72 sm:h-72  lg:w-[500px] lg:h-[500px] xxs:w-[300px] xxs:h-[300px] xxxs:w-[300px] xxxs:h-[300px] object-cover rounded-full border-1 border-blue-900 shadow-xl mr-7"
            />
        </div>

    </section>
}