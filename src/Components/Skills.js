import HTML from "../assets/html.png";
import CSS from "../assets/css.png";
import JavaScript from "../assets/javascript.png";
import React from "../assets/react.png";
import Bootstrap from "../assets/bootstrap.png";
import Tailwind from "../assets/tailwind.png";
import Node from "../assets/nodejs.png";
import Python from "../assets/python.png";
import Django from "../assets/django.png";
import MySQL from "../assets/mysql.png";
import Figma from "../assets/figma.png";
import GitHub from "../assets/github.png";

export default function Skills() {
  const skills = [
  { name: "HTML", img: HTML, level: "95%" },
  { name: "CSS", img: CSS, level: "90%" },
  { name: "JavaScript", img: JavaScript, level: "75%" }, 
  { name: "React JS", img:React, level: "70%" }, 
  { name: "Bootstrap", img: Bootstrap, level: "75%" }, 
  { name: "Tailwind", img: Tailwind, level: "75%" }, 
  { name: "Node JS", img: Node, level: "70%" }, 
  { name: "Python", img: Python, level: "85%" }, 
  { name: "Django", img: Django, level: "60%" }, 
  { name: "MySQL", img: MySQL, level: "75%" }, 
  { name: "Figma", img: Figma, level: "65%" }, 
  { name: "GitHub", img: GitHub, level: "80%" },
];
  return (
    <section className="bg-[#f4f4f4] pb-20">
      <h3 className="md:text-4xl text-center font-bold tracking-wide py-10">
         My Skills
       </h3>
        <div className="overflow-hidden w-full bg-gray-100">
         <div className="flex animate-scrollLeft whitespace-nowrap">
           <div className="flex gap-8">
             {skills.map((skill, index) => (
            <div
             key={index}
             className="bg-white md:w-[180px] rounded-2xl shadow-md p-5 flex flex-col items-center cursor-pointer"
            >
            
            <img
              src={skill.img}
              alt={skill.name}
              className="w-16 h-16 object-contain mb-3"
            />

          
            <h4 className="text-lg font-semibold">{skill.name}</h4>

         
            <div className="text-sm text-gray-600 mt-1">{skill.level}</div>

            
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div
                className="bg-gradient-to-r from-blue-900 to-blue-700 h-2 rounded-full"
                style={{ width: skill.level }}
              ></div>
            </div>
          </div>
        ))}
          </div>

          <div className="flex gap-8 ml-8">
            {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-5 flex flex-col items-center hover:shadow-xl transition-shadow duration-300"
          >
            
            <img
              src={skill.img}
              alt={skill.name}
              className="w-16 h-16 object-contain mb-3"
            />

          
            <h4 className="text-lg font-semibold">{skill.name}</h4>

         
            <div className="text-sm text-gray-600 mt-1">{skill.level}</div>

            
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-blue-700 h-2 rounded-full"
                style={{ width: skill.level }}
              ></div>
            </div>
          </div>
        ))}
          </div>
        </div>
      </div>




       {/* <div className="min-h-screen  flex justify-center items-center">
       
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-5 flex flex-col items-center hover:shadow-xl transition-shadow duration-300"
          >
            
            <img
              src={skill.img}
              alt={skill.name}
              className="w-16 h-16 object-contain mb-3"
            />

          
            <h4 className="text-lg font-semibold">{skill.name}</h4>

         
            <div className="text-sm text-gray-600 mt-1">{skill.level}</div>

            
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-blue-700 h-2 rounded-full"
                style={{ width: skill.level }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div> */}
    </section>
   
  );
}




//   return (
//     <section className="bg-[#f4f4f4]">
//       <h3 className="md:text-4xl text-center font-bold tracking-wide py-10">
//         My Skills
//       </h3>
//       <div className="overflow-hidden w-full bg-gray-100 py-6">
//         <div className="flex animate-scrollLeft whitespace-nowrap">
//           <div className="flex gap-8">
//             {skills.map((img, i) => (
//               <div
//                 key={i}
//                 className="flex flex-col items-center min-w-[150px] shadow bg-white rounded-md py-3"
//               >
//                 <img
//                   src={img}
//                   alt={`Skill ${i}`}
//                   className="w-16 h-16 object-contain"
//                 />
//                 <p>{}</p>
//               </div>
//             ))}
//           </div>

//           <div className="flex gap-8 ml-8">
//             {skills.map((img, i) => (
//               <div
//                 key={`copy-${i}`}
//                 className="flex flex-col items-center min-w-[150px] shadow bg-white rounded-md py-3"
//               >
//                 <img
//                   src={img}
//                   alt={`Skill copy ${i}`}
//                   className="w-16 h-16 object-contain"
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
















// import React from "react";

// import html from "../assets/html.png";
// import css from "../assets/css.png";
// import js from "../assets/javascript.png";
// import bootstrap from "../assets/bootstrap.png";
// import reactImg from "../assets/react.png";
// import figma from "../assets/figma.png";
// import nodejs from "../assets/nodejs.png";
// import github from "../assets/github.png";


// const skills = [
//   { name: "Figma", img: html, level: "60%" },
//   { name: "Java", img: css, level: "75%" },
//   { name: "Node JS", img: js, level: "70%" },
//   { name: "GitHub", img: github, level: "70%" },
// ];

// export default function Skills() {
//   return (
//     <div className="min-h-screen bg-gray-50 flex justify-center items-center">
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
//         {skills.map((skill, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-2xl shadow-md p-5 flex flex-col items-center hover:shadow-xl transition-shadow duration-300"
//           >
            
//             <img
//               src={skill.img}
//               alt={skill.name}
//               className="w-16 h-16 object-contain mb-3"
//             />

          
//             <h4 className="text-lg font-semibold">{skill.name}</h4>

         
//             <div className="text-sm text-gray-600 mt-1">{skill.level}</div>

            
//             <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
//               <div
//                 className="bg-gradient-to-r from-blue-500 to-blue-700 h-2 rounded-full"
//                 style={{ width: skill.level }}
//               ></div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
