const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'docs/assets/index-DyHMlTHG.js');
let content = fs.readFileSync(filePath, 'utf8');

const newProjects = [
    {
        id: 99,
        title: "PromptBird",
        category: "Web Development, AI",
        image: "/media/card-99/cover3.mp4",
        staticImage: "/media/card-99/cover-image.png",
        type: "video",
        overview: "A friendly, utterly adorable Markdown-based prompt management system inspired by my love of penguins and the desperate need for a robust prompt iteration system in software engineering. Built to make experimenting, versioning, and organizing prompts fun and frictionless.",
        keyWork: ["Architected the system using fullstack technologies", "Implemented Markdown parsing and file I/O", "Designed a minimal yet flexible CLI/UX", "Integrated version control workflows"],
        technologies: ["Markdown", "Git", "CLI", "Fullstack"],
        roles: ["Full Stack Engineer", "UX Designer"],
        year: "2025",
        teamSize: "Just me",
        status: "Live",
        links: [{ type: "live", url: "https://github.com/charlottenickersonensc/PromptBirdApp", label: "GitHub" }]
    },
    {
        id: 2,
        title: "DealBird",
        category: "AR, AI",
        image: "/media/card-2/cover.mp4",
        staticImage: "/media/card-2/cover-image.png",
        type: "video",
        overview: "An AR system in Unity using OpenCV and Python to analyze body language and guide socially anxious users. It runs on lightweight embedded devices and gives real-time visual feedback.",
        keyWork: ["Developed computer vision algorithms for pose estimation", "Implemented real-time rendering in Unity", "Optimized for embedded hardware", "Designed AR UI for real-time feedback"],
        technologies: ["Unity", "OpenCV", "Python", "C#", "AR"],
        roles: ["AR Developer", "AI Engineer"],
        year: "2025",
        teamSize: "Just me",
        status: "Live",
        links: []
    },
    {
        id: 3,
        title: "Scout: Mars Rover",
        category: "Robotics, Education",
        image: "https://64uauol9km.ufs.sh/f/SNo22QO8bFjmhg0Ee3fyuGE9TAtl0d26HCb7DwY3jZWFfoSs",
        staticImage: "/media/card-3/cover-image.png",
        type: "video",
        overview: "A biomimetic Mars rover designed to make space engineering, AI, and math tangible for the public (~20,000 people). Focused on mechanical design, robotics, sensor integration, and AI pathfinding.",
        keyWork: ["Designed mechanical systems and robotics", "Integrated sensors and AI pathfinding", "Created user-facing interaction design", "Ensured physical durability for public exhibition"],
        technologies: ["CAD", "Robotics", "AI", "Sensors"],
        roles: ["Mechanical Engineer", "Robotics Engineer"],
        year: "2025",
        teamSize: "Just me",
        status: "Live",
        links: []
    },
    {
        id: 4,
        title: "SecondSense",
        category: "Full Stack, ML",
        image: "https://64uauol9km.ufs.sh/f/SNo22QO8bFjmnuo6MtmI5SrPLVvJzlUujsQFZmiWyCA3oX6K",
        staticImage: "/media/card-4/cover-image.png",
        type: "video",
        overview: "Built v1.0 and v2.0 of a full-stack app, serving as the sole engineer and UX designer. Involved front-end development (React), backend APIs (Node.js), database design, ML integration, and UX/UI prototyping.",
        keyWork: ["Built full-stack application from scratch", "Integrated Machine Learning models", "Designed database and API architecture", "Iterated on UX/UI based on user feedback"],
        technologies: ["React", "Node.js", "ML", "Database"],
        roles: ["Full Stack Engineer", "UX Designer"],
        year: "2025",
        teamSize: "Just me",
        status: "Completed",
        links: []
    },
    {
        id: 5,
        title: "TagadaBox",
        category: "Robotics, Education",
        image: "/media/card-5/cover2.mp4",
        staticImage: "/media/card-5/cover-image2.png",
        type: "video",
        overview: "An educational robot combining Raspberry Pi, MicroPython, servos, RFID, camera, and 3D-printed parts. Designed electronics and interactive logic for playful educational experiences.",
        keyWork: ["Coded in C++ and Python", "Designed electronics and interactive logic", "Rapid prototyping with CAD/3D printing", "Integrated sensors and feedback loops"],
        technologies: ["Raspberry Pi", "MicroPython", "C++", "Fusion 360"],
        roles: ["Robotics Engineer", "Educator"],
        year: "2024",
        teamSize: "Just me",
        status: "Completed",
        links: []
    },
    {
        id: 8,
        title: "Moodii",
        category: "IoT, Interaction Design",
        image: "/media/card-8/cover.mp4",
        staticImage: "/media/card-8/cover-image.png",
        type: "video",
        overview: "An IoT system with sensors that adapts light, sound, and ambiance to the user’s mood. Worked on sensor integration, real-time environmental feedback, microcontroller programming, and wireless protocols.",
        keyWork: ["Integrated sensors for real-time feedback", "Programmed microcontrollers", "Designed human-centered environmental cues", "Implemented wireless protocols"],
        technologies: ["IoT", "Microcontrollers", "Sensors", "Wireless"],
        roles: ["Interaction Designer", "Hardware Engineer"],
        year: "2020",
        teamSize: "Just me",
        status: "Completed",
        links: []
    },
    {
        id: 7,
        title: "AR Hypercube Simulator",
        category: "AR, Math",
        image: "/media/card-7/cover.mp4",
        staticImage: "/media/card-7/cover-image.png",
        type: "video",
        overview: "A Unity/C# AR app that lets people walk on and explore a tesseract. Worked on 3D modeling, AR physics, C# scripting, spatial reasoning algorithms, and interactive UX for non-Euclidean geometry.",
        keyWork: ["Modeled 3D tesseract", "Implemented AR physics and spatial reasoning", "Scripted in C# for Unity", "Designed interactive UX for complex math"],
        technologies: ["Unity", "C#", "AR", "3D Modeling"],
        roles: ["AR Developer", "3D Modeler"],
        year: "2019",
        teamSize: "Just me",
        status: "Completed",
        links: []
    },
    {
        id: 6,
        title: "io Health Internship",
        category: "Deep Learning, Full Stack",
        image: "/media/card-6/cover.mp4",
        staticImage: "/media/card-6/cover-image.png",
        type: "video",
        overview: "Deep Learning and Software Development Intern. Designed and implemented end-to-end deep learning pipelines optimized for Android tablets. Built real-time user-facing applications and an ROI calculator.",
        keyWork: ["Designed deep learning pipelines for mobile", "Built real-time user-facing apps", "Developed ROI calculator web project", "Optimized for resource-constrained devices"],
        technologies: ["Python", "TensorFlow/PyTorch", "React", "Android"],
        roles: ["Deep Learning Intern", "Software Developer"],
        year: "2025",
        teamSize: "Startup Team",
        status: "Completed",
        links: []
    },
    {
        id: 10,
        title: "Simple Fractal Internship",
        category: "Data Science, RPA",
        image: "/media/card-10/cover.mp4",
        staticImage: "/media/card-10/cover-image.png",
        type: "video",
        overview: "Data Science Intern. Designed data pipelines and interactive dashboards using Python and React. Automated administrative tasks and authored white papers influencing pricing strategy.",
        keyWork: ["Designed data pipelines and dashboards", "Automated tasks with JS and Google Apps Script", "Authored white papers and case studies", "Created ROI calculator"],
        technologies: ["Python", "React", "RPA", "Data Science"],
        roles: ["Data Science Intern"],
        year: "2024",
        teamSize: "Startup Team",
        status: "Completed",
        links: []
    },
    {
        id: 9,
        title: "Harvard Soft Robotics",
        category: "Research, Robotics",
        image: "/media/card-9/cover.mp4",
        staticImage: "/media/card-9/cover-image.png",
        type: "video",
        overview: "Research Assistant in modular soft robotics. Designed and fabricated novel “porous” soft robot molds using CAD and 3D printing. Taught FabLab skills to students.",
        keyWork: ["Designed porous soft robot molds", "Fabricated prototypes with 3D printing", "Taught FabLab skills (CAD, laser cutting)", "Maintained lab equipment"],
        technologies: ["Soft Robotics", "CAD", "3D Printing", "Prototyping"],
        roles: ["Research Assistant", "Instructor"],
        year: "2019-2024",
        teamSize: "Research Group",
        status: "Completed",
        links: []
    },
    {
        id: 11,
        title: "Cactus Internship",
        category: "User Research",
        image: "/media/card-11/cover.mp4",
        staticImage: "/media/card-11/cover-image.png",
        type: "video",
        overview: "User Research Intern. Contributed to projects tackling societal challenges like loneliness among older adults. Conducted user interviews and synthesized insights into design strategies.",
        keyWork: ["Conducted user interviews and ethnographic research", "Synthesized insights into design strategies", "Contributed to brand strategy and UI exploration", "Collaborated across disciplines"],
        technologies: ["User Research", "Ethnography", "Design Strategy"],
        roles: ["User Research Intern"],
        year: "2021",
        teamSize: "Agency Team",
        status: "Completed",
        links: []
    }
];

// Replace DS array
const dsRegex = /DS=\[\{.*?\}\],Kh=/;
const newDsString = `DS=${JSON.stringify(newProjects)},Kh=`;
content = content.replace(dsRegex, newDsString);

// Replace Name
content = content.replace(/Ian Curtis/g, "Charlotte Anne Nickerson");

// Replace Handle
content = content.replace(/XRarchitect/g, "charlottenickersonensc");

// Replace Title Tag (if present in JS, though it's usually in HTML)
// The HTML title is in index.html, but maybe JS updates it too.

fs.writeFileSync(filePath, content);
console.log("Content updated successfully.");
