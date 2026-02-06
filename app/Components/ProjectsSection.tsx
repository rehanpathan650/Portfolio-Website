import React from 'react'

const projectsInfo = [
    {
        id:1,
        image:"/s-1.png",
        name: "Project One",
        techStack: "NextJS,Tailwindcss"
    },
    {
        id:2,
        image:"",
        name: "Project Two",
        techStack: "ReactJS,NodeJS,"
    },
    {
        id:3,
        image:"",
        name: "Project Three",
        techStack: "NextJS,Tailwindcss"
    },
    {
        id:4,
        image:"",
        name: "Project Four",
        techStack: "NextJS,Tailwindcss"
    },
    {
        id:5,
        image:"",
        name: "Project Five",
        techStack: "NextJS,Tailwindcss"
    },
    {
        id:6,
        image:"",
        name: "Project Six",
        techStack: "NextJS,Tailwindcss"
    }
]


function ProjectsSection() {
  return (
    <div className='flex flex-col gap-10 mt-0'>
        <div className='flex flex-col justify-center items-center text-center gap-1'>
            <h1 className='text-5xl'>Projects</h1>
        </div>
        <div className=''>
             
        </div>
        <br /><br /><br />
        <br /><br /><br />
    </div>
  )
}

export default ProjectsSection