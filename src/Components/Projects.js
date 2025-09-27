import Project1 from "../assets/project_1.png"
import Project2 from "../assets/project_2.png"
import Project3 from "../assets/project_3.png"
import Project4 from "../assets/project_4.png"
import Project5 from "../assets/project_5.png"
import Project6 from "../assets/project_6.png"

const projects = [
    {
        title: 'Grano Shop',
        img: Project1,
        btn_link: "https://kamali11.github.io/Grano_shop/"
    },
    {
        title: 'Crypto Currency',
        img: Project2,
        btn_link: "https://kamali11.github.io/Crypto-website/"
    },
    {
        title: 'Real Estate',
        img: Project3,
        btn_link: "https://kamali11.github.io/RealEstate/"
    },
    {
        title: 'Home Planner',
        img: Project4,
        btn_link: "https://kamali11.github.io/Home_design/"
    },
    {
        title: 'Travel Booking'
        , img: Project5,
        btn_link: "https://kamali11.github.io/Travel_website/"
    },
    {
        title: 'Web Development Service'
        , img: Project6,
        btn_link: "http://kamali11.github.io/Fourchain_New/"
    },

]

const ProjectCard = ({ img, title, btn_link }) => (
    <div className="relative w-[360px] h-[200px] overflow-hidden rounded shadow-lg cursor-pointer bg-gray-100 group">
        <img
            src={img}
            alt={title}
            className="w-full h-full object-cover rounded transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:blur-sm"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center items-center text-center p-4">
            <h3 className="text-lg font-bold mb-2">{title}</h3>
            {/* <p className="text-sm mb-3">{tech}</p> */}
            <a
                href={btn_link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1 bg-white text-black rounded-md font-semibold hover:bg-black hover:text-white transition"
            >
                View Project
            </a>
        </div>
    </div>
);


export default function Projects() {
    return <section id="projects" className="py-10">
        <h2 className="text-3xl font-bold text-center mb-8">My Projects</h2>
        <div className="flex flex-wrap gap-6 justify-center p-2">
            {projects.map((project, index) => (
                <ProjectCard key={index} {...project} />
            ))}
        </div>
    </section>

}

