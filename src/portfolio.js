import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

const illustration = {
  animated: true
};

const greeting = {
  username: "Dalaa Darkoush",
  title: "Hi all, I'm Dalaa",
  subTitle: emoji(
    "Informatics Engineer specializing in Software Engineering 💻, Flutter Mobile Developer, and UI/UX Designer crafting scalable cross-platform apps and intuitive interfaces in Figma."
  ),
  resumeLink: "",
  displayGreeting: true
};

const socialMediaLinks = {
  github: "https://github.com/dalaadar50-max",
  linkedin: "",
  gmail: "dalaadar50@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  display: true
};

const skillsSection = {
  title: "What I do",
  subTitle: "FLUTTER MOBILE DEVELOPER & UI/UX DESIGNER",
  skills: [
    emoji(
      "⚡ Build cross-platform Flutter applications with GetX state management, MVC architecture, and Clean Code"
    ),
    emoji(
      "⚡ Design clean, responsive mobile UI/UX and bilingual interfaces in Figma"
    ),
    emoji(
      "⚡ Integrate RESTful APIs, Firebase services, Pusher real-time updates, and interactive maps"
    )
  ],
  softwareSkills: [
    {
      skillName: "Flutter",
      fontAwesomeClassname: "fab fa-flutter"
    },
    {
      skillName: "Dart",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "GetX & MVC",
      fontAwesomeClassname: "fas fa-layer-group"
    },
    {
      skillName: "Firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "REST APIs & Pusher",
      fontAwesomeClassname: "fas fa-exchange-alt"
    },
    {
      skillName: "Figma UI/UX",
      fontAwesomeClassname: "fab fa-figma"
    },
    {
      skillName: "Git & GitHub",
      fontAwesomeClassname: "fab fa-github"
    }
  ],
  display: true
};

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Damascus University, Syria",
      logo: require("./assets/images/damascusUniversityLogo.png"),
      subHeader: "B.Sc. in Informatics Engineering - Software Engineering",
      duration: "2022 - 2026",
      desc: "Graduated with a focus on software engineering principles, mobile application development, and user interface design.",
      descBullets: [
        "Cross-platform mobile development with Flutter and Dart",
        "Clean architecture, state management, and API integration",
        "UI/UX design and collaborative software engineering projects"
      ]
    }
  ]
};

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Flutter & Mobile UI/UX",
      progressPercentage: "92%"
    },
    {
      Stack: "State Management & Architecture",
      progressPercentage: "85%"
    },
    {
      Stack: "APIs, Firebase & Realtime",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false
};

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Flutter Mobile Developer & UI/UX Designer",
      company: "Freelance & Graduation Projects",
      companylogo: require("./assets/images/flutter-logo.png"),
      date: "2024 – Present",
      desc: "Developed mobile applications and designed user interfaces using Flutter and Figma with focus on maintainable architecture and smooth user experiences.",
      descBullets: [
        "Built Flutter mobile apps using GetX, MVC, and Clean Code practices",
        "Integrated RESTful APIs, Firebase services, Pusher, and flutter_map",
        "Created mobile UI/UX prototypes and responsive layouts in Figma"
      ]
    }
  ]
};

const openSource = {
  showGithubProfile: "true",
  display: false
};

const bigProjects = {
  title: "Featured Projects",
  subtitle: "SELECTED MOBILE APPLICATIONS AND UI/UX WORK",
  projects: [
    // ... المشاريع التانية (Smile, Tinytots)

    {
      category: "FLUTTER · RIDE-HAILING · PASSENGER APP",
      status: "COMPLETED",
      projectName: "ServiceX — Passenger",
    projectDesc:
  "Ride-hailing Flutter application for passengers built with GetX and a clean MVC architecture. Covers the full user journey from onboarding and secure login to requesting a ride, tracking the driver live on flutter_map, and completing the trip with cash or wallet payment. Includes real-time location updates via Pusher, microbus line subscriptions, pinned drivers, push notifications, and a bilingual (AR/EN) RTL interface designed in Figma.", 
   tags: ["FLUTTER", "DART", "GETX", "PUSHER", "FLUTTER MAP", "FIREBASE", "BILINGUAL", "RTL", "UI/UX"],
      screens: [
        {
          label: "SPLASH",
          src: require("./assets/images/imag00.jpg")
        },
        {
          label: "ONBOARDING 1",
          src: require("./assets/images/imag01.jpg")
        },
        {
          label: "ONBOARDING 2",
          src: require("./assets/images/imag02.jpg")
        },
        {
          label: "ONBOARDING 3",
          src: require("./assets/images/imag03.jpg")
        },
        {
          label: "LOGIN",
          src: require("./assets/images/imag16.jpg")
        },
        {
          label: "SIGNUP",
          src: require("./assets/images/imag17.jpg")
        },
        {
          label: "HOME",
          src: require("./assets/images/imag04.jpg")
        },
        {
          label: "PICKUP",
          src: require("./assets/images/imag1.jpg")
        },
        {
          label: "PAYMENT",
          src: require("./assets/images/imag2.jpg")
        },
        {
          label: "SEARCH",
          src: require("./assets/images/imag3.jpg")
        },
        {
          label: "FIND TRIP",
          src: require("./assets/images/imag4.jpg")
        },
        {
          label: "WAITING DRIVER",
          src: require("./assets/images/imag6.jpg")
        },
        {
          label: "TRACK TRIP",
          src: require("./assets/images/imag8.jpg")
        },
        {
          label: "END TRIP",
          src: require("./assets/images/imag10.jpg")
        },
        {
          label: "DRAWER MENU",
          src: require("./assets/images/imag11.jpg")
        },
        {
          label: "SUBSCRIBE",
          src: require("./assets/images/imag12.jpg")
        },
        {
          label: "MICROBUS LINES",
          src: require("./assets/images/imag13.jpg")
        },
        {
          label: "PINNED DRIVERS",
          src: require("./assets/images/imag14.jpg")
        },
        {
          label: "WALLET",
          src: require("./assets/images/imag15.jpg")
        }
      ],
      footerLink: []
    },

    {
      category: "FLUTTER · RIDE-HAILING · CAPTAIN APP",
      status: "COMPLETED",
      projectName: "ServiceX — Captain",
    projectDesc:
  "Ride-hailing Flutter application for captains built with GetX and MVC architecture. Features a complete driver workflow: online/offline toggle, real-time ride request popups with accept/decline, dual navigation (pickup & drop-off) via flutter_map, and live trip management. Includes earnings tracking with withdrawal requests, performance stats (acceptance rate, rating), document upload for verification, emergency button, and a fully bilingual (AR/EN) RTL interface designed in Figma.", tags: ["FLUTTER", "DART", "GETX", "PUSHER", "FLUTTER MAP", "FIREBASE", "BILINGUAL", "RTL", "UI/UX"],
      screens: [
        {
          label: "LOGIN",
          src: require("./assets/images/imagecap1.jpg")
        },
          {
          label: "CHANGE PASSWORD_1",
          src: require("./assets/images/imagecap2.jpg")
        },
          {
          label: "CHANGE PASSWORD_2",
          src: require("./assets/images/imagecap3.jpg")
        },  {
          label: "CHANGE PASSWORD_3",
          src: require("./assets/images/imagecap4.jpg")
        },  {
          label: "CHANGE PASSWORD_4",
          src: require("./assets/images/imagecap5.jpg")
        },  {
          label: "SIGNUP",
          src: require("./assets/images/imagecap6.jpg")
        }, {
          label: "VERIFY",
          src: require("./assets/images/imagecap7.jpg")
        }, {
          label: "DETAILS_1",
          src: require("./assets/images/imagecap8.jpg")
        }, {
          label: "DETAILS_2",
          src: require("./assets/images/imagecap9.jpg")
        }, {
          label: "",
          src: require("./assets/images/imagecap10.jpg")
        }, {
          label: "SUCCESS",
          src: require("./assets/images/imagecap11.jpg")
        }, {
          label: "OFFLINE",
          src: require("./assets/images/imagecap12.jpg")
        }, {
          label: "ONLINE",
          src: require("./assets/images/imagecap13.jpg")
        }, {
          label: "ACCEPT TRIP",
          src: require("./assets/images/imagecap14.jpg")
        }, {
          label: "WAITING PASSENGER",
          src: require("./assets/images/imagecap15.jpg")
        }, {
          label: "START TRIP",
          src: require("./assets/images/imagecap16.jpg")
        }, {
          label: "PAYMENT",
          src: require("./assets/images/imagecap17.jpg")
        }, {
          label: "RATING",
          src: require("./assets/images/imagecap18.jpg")
        },
      
      ],
      footerLink: []
    }
  ],
  display: true
};

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆"),
  subtitle: "Academic milestones, certifications, and project highlights.",
  achievementsCards: [],
  display: false
};

const blogSection = {
  title: "Blogs",
  subtitle: "Notes and articles on mobile engineering and UI/UX.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

const talkSection = {
  title: "TALKS",
  subtitle: "Presentations and technical walkthroughs.",
  talks: [],
  display: false
};

const podcastSection = {
  display: false
};

const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: false
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Have a mobile app or UI/UX project in mind? Feel free to reach out.",
  number: "+963993148375",
  email_address: "dalaadar50@gmail.com"
};

const twitterDetails = {
  userName: "twitter",
  display: false
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};