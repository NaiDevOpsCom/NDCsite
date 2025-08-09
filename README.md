# Nairobi DevOps Community

A modern, responsive web application for the Nairobi DevOps Community. Built with React, TypeScript, Vite, and Tailwind CSS.

---

## Table of Contents

- [Nairobi DevOps Community](#nairobi-devops-community)
  - [Table of Contents](#table-of-contents)
  - [About](#about)
  - [Features](#features)
  - [Tech Stack](#tech-stack)
  - [Project Structure](#project-structure)
  - [Data Folder](#data-folder)
  - [Getting Started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
  - [Scripts](#scripts)
  - [Contributing](#contributing)
    - [How to Contribute](#how-to-contribute)
  - [License](#license)

---

## About

This platform empowers developers, automation experts, and tech enthusiasts to learn, network, and advance DevOps practices in Kenya's vibrant technology ecosystem. It features event management, community resources, and collaborative tools.

---

## Features

- Modern, responsive UI with dark mode
- Event and gallery management (static/demo only)
- Community and partner sections
- Modular, scalable codebase

---

## Tech Stack

- React (with hooks)
- TypeScript
- Vite
- Tailwind CSS
- Radix UI, Lucide Icons, Framer Motion, Wouter, React Query

---

## Project Structure

```
NairobiDevOps-1/
  client/         # React frontend (src/, components/, pages/, contexts/, hooks/, etc.)
  client/src/data/ # Static data files (testimonials, gallery images, partners, etc.)
  components.json # UI config
  tailwind.config.ts # Tailwind CSS config
  tsconfig.json   # TypeScript config
  vite.config.ts  # Vite config
  package.json    # Project dependencies and scripts
```

---

## Data Folder

The `client/src/data/` directory contains static data used throughout the application. This includes:

- **testimonialsData.ts**: Member testimonials displayed on the site
- **galleryData.ts**: Image URLs and metadata for the gallery section
- **partnersData.ts**: Information about community partners and sponsors
- **whatWeDoData.ts**: Details about the community's activities and offerings
---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd NDCsite
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   - The app will be available at `http://localhost:5173` or `http://localhost:4000` (default Vite port).

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview the production build:**
   ```bash
   npm run preview
   ```

---

## Scripts

- `npm run dev` — Start the app in development mode (with Vite and hot reload)
- `npm run build` — Build the client for production
- `npm run preview` — Preview the production build locally


---

## Contributing
We welcome contributions to enhance the Nairobi DevOps Community Platform! Whether it's fixing bugs, adding features, or improving documentation, your help is appreciated.
### How to Contribute
To contribute, please follow these steps:
  1. Clone the repository:
     ```bash
     git clone <repo-url>
     cd NDCsite
     ```
  2. Create a new feature branch:
     ```bash
     git checkout -b feature/YourFeature
     ```
  3. Make your changes and commit:
     ```bash
     git commit -am 'Describe your update'
     ```
  4. Push your branch:
     ```bash
     git push origin feature/YourFeature
     ```
  5. Notify the repository maintainer to review your changes and merge them.

- Please follow the code style and commit message guidelines used in this project.

---

## License

This project is licensed under the MIT License. 




width: 327;
height: 160;
angle: 0 deg;
opacity: 1;
top: 322px;
left: 99px;
padding-top: 10px;
padding-right: 21px;
padding-bottom: 10px;
padding-left: 21px;
gap: 8px;" 

<!-- css  -->
/*  Floating detail Frame */

/* Auto layout */
display: flex;
flex-direction: column;
justify-content: center;
align-items: flex-start;
padding: 10px 21px;
gap: 8px;

position: absolute;
width: 327px;
height: 160px;
left: 99px;
top: 322px;

background: #D1E2F2;


/* member name */

width: 285px;
height: 41px;
position: absolute;
width: 198px;
height: 41px;
left: 0px;
top: 0px;

font-family: 'Poppins';
font-style: normal;
font-weight: 700;
font-size: 24px;
line-height: 41px;


/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;


/* identical to box height, or 171% */

color: #000000;



/* Member title */

width: 99px;
height: 41px;
position: absolute;
width: 99px;
height: 41px;
left: 0px;
top: 0px;

font-family: 'Poppins';
font-style: normal;
font-weight: 400;
font-size: 24px;
line-height: 41px;
/* identical to box height, or 171% */

color: #000000;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* team social icons */

width: 140px;
height: 31px;


/* Inside auto layout */
flex: none;
order: 2;
flex-grow: 0;


/* X */

position: absolute;
width: 30px;
height: 31px;
left: 21px;
top: 113.5px;


/* LinkedIn */

position: absolute;
width: 30px;
height: 31px;
left: 76px;
top: 113.5px;


/* Instagram Circle */

position: absolute;
width: 30px;
height: 31px;
left: 131px;
top: 113.5px;


                 <div className="absolute bottom-0 left-0 right-0 bg-[#D1E2F2] rounded-t-lg shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 w-full h-40">
                   <div className="flex flex-col justify-center items-start px-5 py-2.5 gap-2 h-full">
                     <h3 className="font-poppins font-bold text-2xl leading-[41px] text-black flex-none order-0 self-stretch flex-grow-0">
                       {member.name}
                     </h3>
                     <p className="font-poppins font-normal text-2xl leading-[41px] text-black flex-none order-1 flex-grow-0">
                       {member.title}
                     </p>
                     <div className="flex space-x-4 flex-none order-2 flex-grow-0">
                       <a href={member.twitter} className="w-[30px] h-[31px] flex items-center justify-center text-black hover:text-blue-400 transition-colors">
                         <X className="h-5 w-5" />
                       </a>
                       <a href={member.linkedin} className="w-[30px] h-[31px] flex items-center justify-center text-black hover:text-blue-600 transition-colors">
                         <Linkedin className="h-5 w-5" />
                       </a>
                       <a href={member.website} className="w-[30px] h-[31px] flex items-center justify-center text-black hover:text-gray-600 transition-colors">
                         <Globe className="h-5 w-5" />
                       </a>
                     </div>
                   </div>
                 </div>


                 help me update the floating section to have bg color of, "bg-[#D1E2F2]" reduce the widith to be flexible to increase or reduce depending on inside content lenghth 