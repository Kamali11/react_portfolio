import AboutImg from '../assets/about.jpg';
import { HiOutlineMusicalNote } from "react-icons/hi2";
import { MdOutlineMenuBook } from "react-icons/md";
import { MdDesignServices } from "react-icons/md";
import { GiWorld } from "react-icons/gi";

export default function About() {
    return <section className='flex flex-col md:flex-row bg-primary bg-[#f9f9f9] mt-7 justify-between'>
        <div className='md:w-1/2 max-sm:mt-5 p-2 max-sm:w-full mt-2 flex items-center justify-center'>
            <img className='w-[90%] h-[350px] xs:ml-4 xs:h-[400px] xxs:h-[450px] xxxs:h-[500px] md:ml-8  lg:ml-6 flex rounded-lg shadow-md tracking-wider items-center md:w-[60%] md:h-[500px]' src={AboutImg} />
             {/* ' */}
        </div>
        <div className='md:w-1/2 flex max-sm:p-2 sm:p-5'>
            <div className='flex flex-col justify-center lg:px-5'>
                <h4 className='text-3xl font-lavishly'>My Introduction</h4>
                <h3 className='md:text-3xl mb-4 w-[180px] font-bold'>About Me</h3>
                <div className='max-sm:text-[14px] text-justify md:pb-4 md:text-[13px] lg:text-[16px]'>
                    <p className=' max-sm:p-2'>
                        I'm Kamali, a frontend developer from Tamil Nadu.
                        I enjoy building responsive and user-friendly websites.
                        Skilled in HTML, CSS, and JavaScript with Frameworks like React JS hands-on project experience.
                        Created a fashion React e-commerce site and personal portfolio.
                        I'm passionate about clean UI and mobile-first design.
                        Looking to grow in a tech-driven team and learn more every day.
                    </p>
                    <p className='mt-4  max-sm:p-2' ><em>“Design is intelligence made visible. Code brings it to life.”</em></p>
                    <div className='mt-4 max-sm:p-2'>
                        <p><strong>Name:</strong> Kamali</p>
                        <p><strong>Date of birth:</strong> January 11, 2001</p>
                        <p><strong>Native:</strong> Madurai District</p>
                        <p><strong>Living:</strong> Chennai City</p>
                        <p><strong>Email:</strong> kamaligopi2997@gmail.com</p>
                        <p><strong>Phone:</strong> +91-90873-92781</p>
                    </div>
                    <div className='flex flex-col xs:flex-row md:flex-row xxs:justify-evenly xs:justify-around md:justify-between'>
                        <div className='flex gap-4 mt-2 justify-around'>
                            <p className='flex border-2 border-blue-900 p-1 rounded bg-gray-200 md:m-1'> <HiOutlineMusicalNote size={17} /> Music</p>
                            <p className='flex border-2 border-blue-900 p-1 rounded bg-gray-200 md:m-1'> <MdDesignServices size={17} /> Designing</p>
                        </div>
                        <div className='flex gap-4 mt-2 md:ml-4 justify-around'>
                            <p className='flex border-2 border-blue-900 p-1 rounded bg-gray-200 md:m-1'> <MdOutlineMenuBook size={17} />Books</p>
                            <p className='flex border-2 border-blue-900 p-1 rounded bg-gray-200 md:m-1'> <GiWorld size={17} />Travel</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>
}