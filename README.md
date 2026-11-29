# LEX // ARCHIVE

A personal portfolio built as a digital project archive. Instead of presenting work in a conventional grid, each entry is organized like a case file, with its own context, role, tools, status, and contributions.

**Live portfolio:** https://lexyian.github.io/LEX-ARCHIVE/  
**Repository:** https://github.com/lexyian/LEX-ARCHIVE

---

## About

I'm Lex, a BSIT student focused on building useful digital experiences and understanding how systems work.

My interests and experience span:

- Frontend development and responsive interfaces
- Backend integration and data-driven web applications
- Quality assurance and functional testing
- System analysis and technical documentation
- Networking and infrastructure configuration
- Video editing and post-production

I enjoy moving between the visual, technical, and analytical parts of a project, from shaping an interface to testing its behavior and understanding the system behind it.

## Capabilities

| Area | Focus |
| --- | --- |
| Frontend Development | Responsive layouts, interface development, JavaScript interactions |
| Backend & Integration | APIs, server-side workflows, database integration |
| Quality Assurance | Functional checks, bug identification, usability review, verification |
| System Analysis | Understanding project needs, defining system scope, analyzing workflows and requirements |
| Networking | IPv4 addressing, WAN configuration, PPP, static routing, connectivity testing |
| Post-production | Video editing, pacing, transitions, color grading, and audio work |

## Selected Work

The archive contains individual project entries. Project status is stated as accurately as possible; planned or in-development work is not presented as a completed product.

### FILE 001 — Panelly

**Manga discovery and reading platform**  
**Role:** Designer + Developer  
**Status:** Live build

A responsive manga discovery and reading website that brings together series discovery, manga information, available chapters, bookmarks, and reading progress.

**Highlights**
- Search and browse manga by genre
- View trending and recently updated titles
- Open manga details and available chapter listings
- Read supported chapters with previous/next navigation
- Save bookmarks and reading progress with Local Storage
- Responsive desktop and mobile layouts

**Built with:** HTML, CSS, JavaScript, AniList API, MangaDex API, Jikan API, Local Storage, Vercel

- [Open Panelly](https://panelly-delta.vercel.app/)
- [Source code](https://github.com/lexyian/Panelly)

### FILE 002 — NOIR Cinema

**Cinema catalogue and movie-management website**  
**Role:** Designer + Developer  
**Status:** Live deployment

A cinema-themed web application with a dynamic movie catalogue and movie-management workflow. The frontend communicates with an Express API, movie records are stored in MongoDB Atlas, and poster images are hosted through Cloudinary.

**Highlights**
- Designed and developed the cinema website interface
- Connected frontend features to Express API routes
- Integrated MongoDB Atlas for persistent movie records
- Integrated Cloudinary for poster image hosting
- Configured deployment on Vercel

**Built with:** HTML, CSS, JavaScript, Node.js, Express.js, MongoDB Atlas, Cloudinary, Vercel

- [Open NOIR Cinema](https://noir-cinema-project-fixed.vercel.app/)

### FILE 003 — HireLens

**Browser-based interview practice application**  
**Role:** Designer + Developer  
**Status:** Core features complete · Deployed

HireLens is an interview practice application for students, fresh graduates, and job seekers. Users can choose from a range of job positions or enter a custom role, configure an interview session, answer by voice or text, and review their responses after completing the session.

**Highlights**
- Choose from 18 job positions or enter a custom job title
- Configure the interview type, difficulty, and number of questions
- Practice behavioral, general HR, mixed, and role-related technical questions
- Use browser speech recognition for spoken answers, with a typing alternative
- Follow question progress and session duration while practicing
- Review and edit submitted answers after the session
- See answer completion, total word count, filler-word counts, and rule-based improvement suggestions
- Save session data locally in the browser with Local Storage

**Built with:** HTML5, CSS3, Vanilla JavaScript, Web Speech API, Local Storage, Vercel

Speech recognition depends on browser support and microphone permission. Results use simple counts and rules, not AI evaluation. HireLens does not currently include user accounts or cloud synchronization.

- [Open HireLens](https://hirelens-chi-eight.vercel.app/)
- [Source code](https://github.com/lexyian/hirelens)

### FILE 004 — AURA//GEN

**Generative art studio concept**  
**Role:** Designer + Developer  
**Status:** Concept in development

A planned interactive art studio where movement, mood, color, and code shape generated visuals. The concept includes a Canvas-based visual engine, presets, local saving, and image export.

**Planned stack:** HTML, CSS, Vanilla JavaScript, Canvas API, Local Storage, PWA technologies

### FILE 005 — EduHub

**K–12 educational platform**  
**Role:** Frontend Contributor + QA Tester  
**Status:** Completed academic project

A team-built educational platform containing learning resources, study tools, and educational activities.

**My contributions**
- Built the Learning Resources page
- Built the PDF and learning-material viewing experience
- Worked on frontend integration
- Tested pages and interactive features
- Checked usability issues and verified fixes

**Built with:** HTML, CSS, JavaScript, GitHub

- [Project repository](https://github.com/villgrum/EduHub)

### FILE 006 — WAN Technologies Lab

**Router-to-router WAN configuration**  
**Role:** Network Configuration  
**Status:** Completed laboratory

A networking laboratory connecting an HQ network and a branch network through a serial WAN connection.

**Work completed**
- Configured HQ and branch network devices with a partner
- Set up the serial WAN connection
- Configured PPP and static routes
- Checked interface status and routing tables
- Tested connectivity using ping and traceroute

**Tools:** Cisco Packet Tracer, Cisco IOS, IPv4, PPP, static routing

### FILE 007 — Hin(taya)n

**Short-film post-production**  
**Role:** Editor  
**Status:** Academic film project

A short-film project where I handled editing and post-production for the main film and promotional cuts.

**My contributions**
- Edited the full film, teaser, and trailer
- Worked on pacing, continuity, and scene transitions
- Created distinct visual treatments for present-day and flashback scenes
- Performed color grading and stabilization where needed
- Cleaned dialogue and worked on ambience and sound effects
- Created titles and supporting visual elements

**Software:** DaVinci Resolve — Edit, Color, Fairlight, Fusion

### FILE 008 — SmartFlow

**IoT-assisted water-flow anomaly detection and leak-alert decision-support system**  
**Role:** System Analyst  
**Status:** Title approved · In planning

A proposed web and mobile decision-support system for a selected water district in Dasmariñas, Cavite. The concept combines IoT water-flow monitoring and machine-learning anomaly detection to help authorized personnel review possible irregularities and manage field inspections.

**Proposed features**
- IoT water-flow monitoring
- Machine-learning anomaly detection
- Automated alerts for potential anomalies
- Web monitoring dashboard
- Mobile field-inspection management
- Historical reporting and role-based access

**Proposed stack:** React.js, Flutter, Node.js, Express.js, PostgreSQL, Python, Scikit-learn, IoT sensors and microcontroller, JWT

This project is in the planning stage. Alerts are intended to indicate potential anomalies, not confirm a leak or identify its exact location. Physical inspection is still required. The proposed project aligns with SDGs 6, 9, and 11.

---

## Portfolio Features

- Archive-inspired visual identity and case-file presentation
- Individual project detail dialogs
- Project previews and contribution breakdowns
- Links to live projects and repositories where available
- Quick project navigation and random project selection
- Keyboard-friendly interactions
- Animated archive ticker and scroll progress indicator
- Responsive desktop and mobile layouts
- Reduced-motion support

## Built With

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
- GitHub
- Visual Studio Code
- GitHub Pages

The portfolio is a static website and does not require a frontend framework or build step.

## Project Structure

```text
LEX-ARCHIVE/
├── index.html
├── style.css
├── app.js
├── README.md
└── assets/
    └── images/
        └── project screenshots and visual assets
```

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/lexyian/LEX-ARCHIVE.git
   ```

2. Open the project folder:

   ```bash
   cd LEX-ARCHIVE
   ```

3. Open `index.html` in your browser, or use the Live Server extension in Visual Studio Code.

No package installation or build command is required.

## Deployment

The portfolio is published through GitHub Pages. Changes pushed to the configured branch are published by GitHub Pages.

**Live site:** https://lexyian.github.io/LEX-ARCHIVE/

## Contact

- **Email:** [lexpanerio@gmail.com](mailto:lexpanerio@gmail.com)
- **GitHub:** [@lexyian](https://github.com/lexyian)

---

*LEX // ARCHIVE is an ongoing collection. Entries may be updated as projects progress, improve, and become ready to share.*
