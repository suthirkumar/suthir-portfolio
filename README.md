# SUTHIR KUMAR — THE AI ENGINEER

A cinematic, streaming-inspired personal portfolio for **Suthir Kumar**, an **AI/ML Engineer with an Electrical and Electronics Engineering background** from KPR Institute of Engineering and Technology (KPRIET), Coimbatore.

Every section tells a part of my journey, every project represents an engineering challenge, and the entire website showcases how I bring together electrical engineering and intelligent software solutions.

> Engineering Intelligence Through AI.

A personal portfolio with a fictional streaming-platform-inspired design. It is not affiliated with Netflix or any other streaming service and does not use their logos.

---

## Run it locally

Requires **Node.js 18.17+**.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually [http://localhost:5173](http://localhost:5173)).

### Production build

```bash
npm run build
npm run preview
```

The static website is generated inside the `dist/` directory and can be deployed to Vercel, Netlify, GitHub Pages or another static hosting platform.

---

## About me

I work at the intersection of Artificial Intelligence, Machine Learning, Data Analytics and Electrical Engineering, with a focus on practical engineering problems.

My goal is to bridge the gap between core electrical engineering and modern software technologies by developing intelligent, practical and data-driven solutions.

**Academic background**

- B.E. Electrical and Electronics Engineering
- KPR Institute of Engineering and Technology, Coimbatore
- 2022–2026
- CGPA: 8.041

**Areas of interest**

- Artificial Intelligence and Machine Learning
- Data Science and Data Analytics
- Predictive Maintenance
- Electric Motors and Motor Drives
- Industrial Automation
- EV and Battery Technologies

---

## Updating the content

All portfolio content is centrally maintained in:

`src/data/portfolio.ts`

The components read from this file, making it easier to maintain and update the website.

| To change | Edit |
|---|---|
| Name, introduction, email, LinkedIn, GitHub | `profile` |
| Projects and project information | `projects` |
| Achievements and certifications | `achievements`, `certifications` |
| Technical skills and evidence | `skillCategories`, `skillEvidence` |
| Academic and career journey | `seasons` |
| Featured project selection | `topPicks` |
| Highlight reel content | `introSlides` |
| Portfolio section order | `viewerProfiles` |
| Opening studio card branding | `profile.originalLabel` |

**Resume:** Replace the PDF at `public/assets/Suthir_Kumar_Resume.pdf`.

**Profile photo:** Replace `public/assets/suthir-profile-2.png`, then run `npm run images` to regenerate the responsive portraits and social-sharing image.

If you use the image-generation script, run:

```bash
npm run images
```

---

## Featured projects

### 1. MotorGuard AI — Electric Motor Predictive Maintenance

An AI-powered predictive-maintenance project focused on identifying electric motor bearing conditions using vibration signal analysis.

- Uses the Case Western Reserve University Bearing Dataset.
- Extracts statistical vibration features such as RMS, standard deviation, kurtosis, skewness and crest factor.
- Classifies Normal and Outer Race bearing conditions.
- Includes an interactive Streamlit dashboard for exploring predictions and signal characteristics.

**Technologies:** Python, Machine Learning, Scikit-learn, Pandas, NumPy, Plotly and Streamlit.

**Repository:** [AI Motor Predictive Maintenance](https://github.com/suthirkumar/AI-Motor-Predictive-Maintenance)

### 2. AI-Based Foot Ulcer Detection

A deep-learning-based healthcare project that analyses thermal foot images to identify ulcer conditions and estimate severity.

- Classifies images into ulcer and no-ulcer categories.
- Uses a separate severity-classification model.
- Implements deep-learning architectures using PyTorch and DeiT.
- Provides a Streamlit-based interface for image submission and prediction.

**Technologies:** Python, Deep Learning, PyTorch, DeiT, Computer Vision and Streamlit.

**Repository:** [Foot Ulcer Diagnosis App](https://github.com/suthirkumar/foot-ulcer-diagnosis-app)

### 3. SportifyHub — Sports Event Management Backend

A backend development project focused on managing sports events and related application data.

- REST API development.
- Event management functionality.
- Database integration.
- Backend development using Spring Boot.

**Technologies:** Java, Spring Boot, PostgreSQL, Maven and REST APIs.

---

## Technical skills

| Category | Technologies and skills |
|---|---|
| Programming | Python, Java, C, SQL |
| AI / ML | Machine Learning, Deep Learning, CNNs, RNNs, NLP, OpenCV |
| Data Analytics | Data Cleaning, Predictive Analytics, Statistics, Data Visualization, Power BI |
| Electrical Engineering | Electrical Machines, Motor Drives, Control Systems |
| Engineering Software | MATLAB, Simulink, PLC, SCADA |
| Frameworks | Streamlit, Spring Boot, Scikit-learn, PyTorch |
| Tools | Git, GitHub, Jupyter Notebook, VS Code |
| Databases | MySQL, PostgreSQL, MongoDB |

---

## Internships and experience

- **Mahendra Pumps (P) Ltd.** — Student Intern: Exposure to motor testing, performance analysis, control panels and manufacturing processes.
- **Cisco – AICTE Virtual Internship** — Networking fundamentals, LAN, DHCP, wireless networking and network security.
- **Cispro** — AI/ML Internship.
- **DATAMITES** — Data Analyst Internship.

---

## Achievements and activities

- IEEE Power Electronics Society (PELS), KPRIET — Executive Committee Member.
- State-Level ASICS Competition — Two-Time Gold Medalist in Shot Put and Discus.
- NGP College — Second Place in Paper Presentation.
- MCUT Taiwan — Electronics Engineering with AI Workshop.
- IEEE PELS Celestia'25 — Event Organizer.
- National Cadet Corps (NCC) — Cadet.
- British English — School-Level Competition Participant.

---

## Technology stack

This portfolio is built using:

- React 18
- TypeScript
- Vite 6
- Tailwind CSS 4
- Framer Motion 11
- Lenis

---

## Features

- Cinematic opening animation and personalised portfolio experience.
- Responsive design for desktop, tablet and mobile.
- Animated hero section with profile photography.
- Interactive project cards and project detail modals.
- Featured project selection.
- Skills, achievements and certifications sections.
- Resume preview and PDF download.
- Custom cursor with interactive states.
- Magnetic interactions and 3D tilt effects.
- Smooth scrolling and scroll-lock support.
- Responsive project rails with touch-based scrolling.
- Lazy-loaded overlays for improved initial loading performance.

### Accessibility and performance

- Respects `prefers-reduced-motion`.
- Hover interactions are designed for devices with precise pointers.
- Touch devices use native swipe interactions.
- Custom cursor is disabled on touch devices.
- Project and resume overlays support keyboard dismissal using Escape.
- Animations and interactive effects are designed to work across different screen sizes.

### Keyboard shortcuts

- **Opening:** Enter or Escape skips the animation.
- **Play Intro:** Space pauses, arrow keys navigate slides, Escape closes.
- **Project and resume overlays:** Escape closes the overlay.

---

## Connect with me

I'm interested in opportunities involving Artificial Intelligence, Machine Learning, Data Analytics and the application of intelligent technologies to electrical and industrial engineering.

- **Email:** [suthirkumar5151@gmail.com](mailto:suthirkumar5151@gmail.com)
- **LinkedIn:** [Suthir Kumar](https://www.linkedin.com/in/suthirkumar/)
- **GitHub:** [suthirkumar](https://github.com/suthirkumar)

---

**SUTHIR KUMAR — THE AI ENGINEER**

*Engineering Intelligence Through AI.*