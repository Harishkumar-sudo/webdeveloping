// Course Catalog Data
const COURSES = [
  {
    id: "web-dev-101",
    title: "Full-Stack Web Development Specialization",
    category: "Web Development",
    instructor: "Prof. Elena Rostova",
    duration: "6 Weeks",
    description: "Build responsive websites using semantic HTML5, modern CSS, and JavaScript.",
    lessons: [
      "Module 1: HTML5 Document Structure & Semantics",
      "Module 2: Responsive Layouts with CSS Flexbox & Grid",
      "Module 3: JavaScript DOM Manipulation & Events",
      "Module 4: Working with Browser Storage & APIs",
      "Module 5: Capstone Portfolio Project"
    ]
  },
  {
    id: "data-python-202",
    title: "Data Science & Python Foundations",
    category: "Data Science",
    instructor: "Dr. Marcus Vance",
    duration: "8 Weeks",
    description: "Analyze datasets, clean data tables, and build predictive models in Python.",
    lessons: [
      "Module 1: Python Syntax, Lists & Dictionaries",
      "Module 2: Data Analysis with Pandas DataFrames",
      "Module 3: Exploratory Data Visualization",
      "Module 4: Statistical Inference & Hypothesis Testing",
      "Module 5: Final Data Analysis Case Study"
    ]
  },
  {
    id: "ui-ux-303",
    title: "UI/UX Design & Prototyping Certificate",
    category: "Design",
    instructor: "Sarah Jenkins",
    duration: "5 Weeks",
    description: "Design accessible user interfaces, wireframes, and interactive prototypes.",
    lessons: [
      "Module 1: User Research & Personas",
      "Module 2: Wireframing & Information Architecture",
      "Module 3: Typography, Color Contrast & Accessibility",
      "Module 4: Interactive Prototyping & Usability Testing"
    ]
  },
  {
    id: "cloud-aws-404",
    title: "Cloud Computing & DevOps Essentials",
    category: "Cloud & IT",
    instructor: "David Chen",
    duration: "6 Weeks",
    description: "Deploy scalable web applications, configure containers, and automate CI/CD.",
    lessons: [
      "Module 1: Cloud Architecture & Virtual Servers",
      "Module 2: Networking, DNS & Security Groups",
      "Module 3: Docker Containers Fundamentals",
      "Module 4: Automated Deployment Pipelines"
    ]
  }
];

// LocalStorage State Helpers
function getState() {
  const saved = localStorage.getItem("certifypro_state");
  if (saved) return JSON.parse(saved);

  // Default starter state with 1 enrolled course so dashboard looks ready immediately
  const initialState = {
    user: {
      name: "Alex Morgan",
      email: "alex.morgan@example.com",
      loggedIn: true
    },
    enrollments: {
      "web-dev-101": {
        completedLessons: [0, 1],
        certificateId: null,
        completedDate: null
      }
    }
  };
  saveState(initialState);
  return initialState;
}

function saveState(state) {
  localStorage.setItem("certifypro_state", JSON.stringify(state));
}

function getCourseById(id) {
  return COURSES.find(c => c.id === id);
}

function getProgressPercent(courseId) {
  const state = getState();
  const course = getCourseById(courseId);
  const enrollment = state.enrollments[courseId];
  if (!course || !enrollment) return 0;
  return Math.round((enrollment.completedLessons.length / course.lessons.length) * 100);
}

function enrollInCourse(courseId) {
  const state = getState();
  if (!state.enrollments[courseId]) {
    state.enrollments[courseId] = {
      completedLessons: [],
      certificateId: null,
      completedDate: null
    };
    saveState(state);
  }
  window.location.href = `course-player.html?course=${courseId}`;
}

// Update Navbar Account Link Across All Pages
document.addEventListener("DOMContentLoaded", () => {
  const state = getState();
  const navUserLink = document.getElementById("nav-user-link");
  if (navUserLink) {
    if (state.user && state.user.loggedIn) {
      navUserLink.textContent = `${state.user.name} (Account)`;
    } else {
      navUserLink.textContent = "Sign In";
    }
  }
});