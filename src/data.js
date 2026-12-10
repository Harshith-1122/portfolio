// EDIT THIS FILE to customise the default portfolio (or edit live via the Dashboard).
export const profile = {
  name: 'Harshith Gowda YS',
  email: 'harshithgowdays1122@gmail.com',
  github: 'https://github.com/Harshith-1122',
  linkedin: 'https://www.linkedin.com/in/your-profile', // TODO
  resume: 'resume.pdf', // put your file in /public/resume.pdf
  roles: ['Full Stack Developer', 'Python Developer', 'React Developer', 'Data Analytics Enthusiast'],
  objective: 'To begin my professional journey as a Full Stack Developer, contribute to innovative software solutions, collaborate with talented teams, and continuously grow my technical and problem-solving skills.',
  photo: 'me.jpg',
  hobbies: ['Cooking', 'Playing Games']
}

export const aboutPoints = [
  'Interested in both frontend and backend development',
  'Experience building web applications',
  'Database management knowledge',
  'Interest in data analytics',
  'Problem-solving and logical thinking',
  'Continuous learning and innovation'
]

export const skills = [
  { group: 'Programming Languages', items: ['Python', 'JavaScript', 'Java'] },
  { group: 'Frontend Development', items: ['React.js', 'HTML5', 'CSS3', 'JavaScript'] },
  { group: 'Backend Development', items: ['Flask', 'Django', 'Python'] },
  { group: 'Database', items: ['MySQL', 'SQLite'] },
  { group: 'Data Analytics', items: ['Data Analysis', 'Data Interpretation', 'Data Visualization'] },
  { group: 'Additional Skills', items: ['Problem Solving', 'Database Design', 'Full Stack Development'] }
]

export const projects = [
  {
    title: 'MRIT 3.O Manufacturing Workspace (REPUAL)',
    overview: 'A Django full-stack manufacturing workspace unifying a machine manual assistant, AI visual quality inspection (BIT-PLATE-CV-1.0), and SOP-cited quality incidents.',
    features: [
      'Machine Manual Assistant for HP-200 & AC-90 technical manuals',
      'Single and batch Visual Quality Inspection using BIT-PLATE-CV-1.0',
      'Role-based access control (Admin, Engineer, Supervisor) & review workflow',
      'SOP-cited Quality Incidents API (/api/incidents) with Celery/Redis support'
    ],
    howItWorks: [
      'Users sign in with role-based MRIT accounts (Admin, Engineer, Supervisor).',
      'Engineers query HP-200/AC-90 machine manuals or upload P-PLATE01 images for single/batch CV inspection.',
      'BIT-PLATE-CV-1.0 validates JPEG/PNG uploads and classifies Normal vs Defective with confidence.',
      'Defective inspections create SOP-cited Quality Incidents (Q-PLATE-01/02) reviewed by Supervisors.'
    ],
    tech: ['Python', 'Django', 'DRF', 'SQLite', 'NumPy', 'Celery', 'Redis'],
    image: 'shots/repu-manufacturing.svg', github: 'https://github.com/Harshith-1122/REPUAL', demo: ''
  },
  {
    title: 'Smart Resume Keyword Matcher & Scorer',
    overview: 'A web application that analyzes how well a resume matches a job description by comparing keywords and calculating a match score.',
    features: ['Upload resume and job description in PDF, DOCX, or TXT format', 'Match percentage and detailed keyword analysis', 'Matched and missing keywords breakdown', 'Drag-and-drop responsive UI with progress indication'],
    howItWorks: [
      'Upload a resume and job description (PDF, DOCX, or TXT) via the drag-and-drop interface.',
      'The Python backend (app.py) extracts document text and tokenizes key skills and terms.',
      'Compares resume keywords against job requirements to compute an ATS match percentage.',
      'Highlights matched keywords and missing skills for targeted resume improvement.'
    ],
    tech: ['Python', 'HTML', 'CSS', 'JavaScript'],
    image: 'shots/resume-matcher.svg', github: 'https://github.com/Harshith-1122/smart-resume-keyword-matcher-and-scorer', demo: ''
  },
  {
    title: 'Business & Personal Management Suite',
    overview: 'A multi-interface management suite for business and personal tracking across desktop GUI, mobile web, and interactive CLI.',
    features: ['Desktop GUI application (app_gui.py)', 'Mobile web interface (app_mobile.html)', 'Interactive CLI and automated reporting', 'SQLite database persistence (business_tracker.db)'],
    howItWorks: [
      'Provides three interfaces: Desktop GUI (app_gui.py), Mobile Web (app_mobile.html), and CLI.',
      'Tracks business transactions, expenses, and personal tasks in organized categories.',
      'Stores desktop/CLI records in SQLite (business_tracker.db) and runs standalone in the mobile web UI.',
      'Generates automated summaries and financial reports via populate_and_report.py.'
    ],
    tech: ['Python', 'HTML', 'SQLite'],
    image: 'shots/business-suite.svg', github: 'https://github.com/Harshith-1122/Business-Personal-Management-Suite', demo: 'https://harshith-1122.github.io/Business-Personal-Management-Suite/app_mobile.html'
  },
  {
    title: 'Hostel Room Booking System',
    overview: 'A web-based Hostel Room Booking System structured with an MVC architecture for managing rooms and bookings.',
    features: ['MVC architecture with controllers and models', 'Database-backed room and booking records', 'Server-rendered templates and static frontend', 'Role-based room allocation workflow'],
    howItWorks: [
      'Routes requests from app.py through modular controllers/ and models/ following MVC.',
      'Queries database/ records for room types, bed capacity, and current occupancy.',
      'Students browse available hostel rooms and submit allocation requests via templates.',
      'Updates room availability and booking status automatically upon confirmation.'
    ],
    tech: ['Python', 'HTML', 'CSS', 'JavaScript'],
    image: 'shots/hostel-booking.svg', github: 'https://github.com/Harshith-1122/hostel-room-booking-system', demo: ''
  },
  {
    title: 'Hotel Room Booking System',
    overview: 'A web-based Hotel Room Booking System (Flask MVC Web Application) developed to simplify hotel room management and booking operations.',
    features: ['User registration and login', 'Role-based authentication', 'Hotel Manager dashboard', 'Guest dashboard', 'Room management: add and view room records', 'Search and filter functionality', 'Booking management', 'MySQL database integration'],
    howItWorks: [
      'Flask (app.py) authenticates users and separates access into Manager and Guest dashboards.',
      'Managers add, view, and manage hotel room inventory stored in MySQL.',
      'Guests search and filter rooms by availability and book stays directly.',
      'Relational MySQL tables synchronize bookings, users, and room statuses in real time.'
    ],
    tech: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    image: 'shots/hotel-booking.svg', github: 'https://github.com/Harshith-1122/mini-project', demo: ''
  },
  {
    title: 'ATM Simulator',
    overview: 'An interactive ATM simulation web application featuring a Python backend, SQL schema, and browser interface.',
    features: ['Python server backend (server.py)', 'SQL database schema (schema.sql)', 'Interactive HTML/CSS/JS ATM UI', 'Standalone single-file HTML version'],
    howItWorks: [
      'Authenticates PIN entry using the interactive on-screen keypad (index.html & app.js).',
      'Supports balance inquiry, cash withdrawal, and deposit with input validation.',
      'Updates account balance and transaction history immediately in the browser.',
      'Includes server.py and schema.sql for optional backend SQL persistence.'
    ],
    tech: ['Python', 'HTML', 'CSS', 'JavaScript', 'SQL'],
    image: 'shots/atm-simulator.svg', github: 'https://github.com/Harshith-1122/ATM-Simulator', demo: 'https://harshith-1122.github.io/ATM-Simulator/'
  },
  {
    title: 'Uniform Rental Management System',
    overview: 'A managed uniform rental web platform with customer and admin interfaces, PWA support, and garment tracking.',
    features: ['Customer portal and dedicated admin panel', 'Progressive Web App support (manifest & service worker)', 'Python backend (main.py)', 'Scheduled pickup, delivery, and garment tracking workflow'],
    howItWorks: [
      'Runs as an installable Progressive Web App backed by manifest.json and sw.js.',
      'Customers choose uniform sets, fittings, and weekly pickup/delivery schedules.',
      'Administrators track garment status, laundering, and replacements in admin.html.',
      'Pairs with main.py for backend API integration when self-hosted.'
    ],
    tech: ['Python', 'HTML', 'CSS', 'JavaScript', 'PWA'],
    image: 'shots/uniform-rental.svg', github: 'https://github.com/Harshith-1122/UNIFORM-RENTAL-', demo: 'https://harshith-1122.github.io/UNIFORM-RENTAL-/'
  },
  {
    title: 'Student Grade Tracker',
    overview: 'A student grade tracking application combining a web-based interface with a Java grade tracker module.',
    features: ['Interactive HTML/CSS/JavaScript web interface', 'Java StudentGradeTracker implementation'],
    howItWorks: [
      'Web frontend (index.html, app.js) captures student names and subject scores.',
      'Computes per-student average, highest, and lowest marks alongside class stats.',
      'Connects to the Java backend API (/api/students, /api/grades) for persistence.',
      'Supports live search, grade editing, and detailed student summary modals.'
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'Java'],
    image: 'shots/grade-tracker.svg', github: 'https://github.com/Harshith-1122/student-grade-tracker', demo: ''
  },
  {
    title: 'Stock Trading Platform',
    overview: 'A console-based stock trading simulation project designed in Java using Object-Oriented Programming principles.',
    features: ['Market data viewing', 'Buy and sell operations simulation', 'Portfolio performance tracking over time'],
    howItWorks: [
      'Models Stock, User, and Market behavior with clean Java OOP classes.',
      'Displays simulated market tickers and fluctuating share prices.',
      'Processes buy and sell orders while validating cash balance and holdings.',
      'Calculates updated portfolio valuation and profit/loss after each trade.'
    ],
    tech: ['Java', 'OOP'],
    image: 'shots/stock-trading.svg', github: 'https://github.com/Harshith-1122/stock-trading-platform', demo: ''
  },
  {
    title: 'AI Health Assistant',
    overview: 'An AI-powered health assistance project designed to make health-related information more accessible through intelligent technology.',
    features: ['AI-assisted interaction', 'User-friendly interface', 'Health information assistance', 'Intelligent response capabilities', 'Modern application design'],
    howItWorks: [
      'Accepts natural-language wellness and health queries from the user.',
      'Processes prompts to generate structured, easy-to-read health guidance.',
      'Organizes practical lifestyle, hydration, sleep, and wellness recommendations.',
      'Presents responses inside an accessible conversational UI.'
    ],
    tech: ['Python', 'React', 'AI'],
    image: 'shots/ai-health.svg', github: '', demo: ''
  },
  {
    title: 'Automated File Watcher Script',
    overview: 'A Bash automation script that monitors the filesystem for a target file and displays its contents once created without busy-waiting.',
    features: ['Target file existence polling (! -f)', 'CPU-friendly 2-second sleep interval', 'Terminal status notifications', 'Automatic file content display via cat'],
    howItWorks: [
      'Defines TARGET_FILE="data_output.txt" and prints a waiting message in the terminal.',
      'Polls continuously using while [ ! -f "$TARGET_FILE" ] until the file appears.',
      'Executes sleep 2 on each iteration to prevent 100% CPU busy-waiting.',
      'Prints a creation confirmation and outputs the file contents using cat.'
    ],
    tech: ['Bash', 'Shell Scripting', 'Linux CLI'],
    image: 'shots/bash-file-watcher.png', github: '', demo: ''
  }
]

export const education = [
  {
    school: 'Mysuru Royal Institute of Technology, Mandya',
    degree: 'Bachelor of Engineering (B.E.)',
    years: '3rd Year · 5th Semester (Pursuing)',
    cgpa: '8.89',
    sgpa: '9.0',
    coursework: 'Data Structures, Database Management Systems, Operating Systems, Web Technologies, Python & Java Programming',
    achievements: 'Present CGPA: 8.89 | Latest SGPA: 9.0'
  }
]

export const achievements = [
  { type: 'Technical Certification', text: 'Add certification name and issuer via Dashboard', image: '' },
  { type: 'Hackathon', text: 'Add hackathon participation details via Dashboard', image: '' },
  { type: 'Workshop', text: 'Add workshop details via Dashboard', image: '' },
  { type: 'Coding Competition', text: 'Add competition details via Dashboard', image: '' },
  { type: 'Technical Event', text: 'Add event details via Dashboard', image: '' },
  { type: 'Award', text: 'Add award or recognition via Dashboard', image: '' }
]

export const journey = [
  ['Full Stack Development', 'Building complete applications from database to interface.'],
  ['Personal Projects', 'Built multiple full-stack, Python, Java, and web applications on GitHub.'],
  ['Technical Learning', 'Continuously learning new tools and best practices.'],
  ['Team Collaboration', 'Looking to grow by working with talented teams.'],
  ['Problem Solving', 'Breaking down real-world problems with logical thinking.'],
  ['Career Aspiration', 'Seeking internship and placement opportunities as a Full Stack Developer.']
]
