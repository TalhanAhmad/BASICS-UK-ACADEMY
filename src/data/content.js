export const asset = (name) => `/assets/${name}`;

export const courses = [
  {
    title: "PLAB 1 Complete Course",
    category: "PLAB / UKMLA",
    description: "High-yield teaching, question practice and guided revision built around the current exam blueprint.",
    duration: "12 weeks",
    mode: "Online",
    price: "£249",
    image: asset("course-workshop.png"),
    features: ["Live & recorded classes", "2,000+ practice questions", "Six full mock exams"],
  },
  {
    title: "PLAB 2 Clinical Skills",
    category: "Clinical skills",
    description: "Realistic stations, communication frameworks and feedback from practising NHS doctors.",
    duration: "6 weeks",
    mode: "Hybrid",
    price: "£599",
    image: asset("hero-doctors.png"),
    features: ["Live OSCE circuits", "Personal feedback", "Small teaching groups"],
  },
  {
    title: "UKMLA AKT Preparation",
    category: "UKMLA",
    description: "Structured applied knowledge preparation with expert-led teaching and performance analytics.",
    duration: "10 weeks",
    mode: "Online",
    price: "£299",
    image: asset("webinar-studio.png"),
    features: ["Topic-led classes", "Question bank", "Progress analytics"],
  },
  {
    title: "GMC & NHS Career Launch",
    category: "GMC & careers",
    description: "Practical support for registration, NHS applications, interviews and your first UK role.",
    duration: "4 weeks",
    mode: "Online",
    price: "£149",
    image: asset("nhs-careers.png"),
    features: ["CV review", "Interview coaching", "Career roadmap"],
  },
];

export const events = [
  { day: "24", month: "JUL", title: "PLAB 2 Clinical Case Workshop", time: "10:00 AM BST", type: "Online", price: "Free" },
  { day: "31", month: "JUL", title: "PLAB 1 High-Yield Revision", time: "4:00 PM BST", type: "Online", price: "Free" },
  { day: "07", month: "AUG", title: "UKMLA AKT Strategy & Practice", time: "10:00 AM BST", type: "Online", price: "£12" },
  { day: "14", month: "AUG", title: "GMC Registration Live Q&A", time: "4:00 PM BST", type: "Online", price: "Free" },
];

export const mentors = [
  { name: "Dr. Ahmed Khan", role: "Consultant Physician, NHS", specialty: "PLAB 2 Lead Mentor", image: asset("mentor-ahmed.png") },
  { name: "Dr. Priya Nair", role: "GP Partner, NHS", specialty: "PLAB 1 Lead Mentor", image: asset("mentor-priya.png") },
  { name: "Dr. Abdul Basit Siddique", role: "Academy Director", specialty: "UKMLA & NHS Careers", image: asset("mentor-ahmed.png") },
  { name: "Dr. Sadia Shah", role: "Academy Director", specialty: "GMC & Clinical Skills", image: asset("mentor-priya.png") },
];

export const webinars = [
  { title: "PLAB 2 Communication Skills Explained", mentor: "Dr. Ahmed Khan", duration: "48:12", image: asset("webinar-studio.png") },
  { title: "Approach to PLAB 1 Data Interpretation", mentor: "Dr. Priya Nair", duration: "52:30", image: asset("course-workshop.png") },
  { title: "UKMLA AKT Exam Overview & Tips", mentor: "Dr. Abdul Basit", duration: "41:17", image: asset("hero-doctors.png") },
  { title: "GMC Registration: Step-by-Step Guide", mentor: "Dr. Sadia Shah", duration: "36:16", image: asset("nhs-careers.png") },
];

export const articles = [
  { title: "10 High-Yield Topics You Must Focus on for PLAB 1", category: "PLAB 1", read: "5 min read", image: asset("webinar-studio.png") },
  { title: "How to Structure Your PLAB 2 Case Answers", category: "PLAB 2", read: "6 min read", image: asset("course-workshop.png") },
  { title: "GMC Registration for IMGs: A Complete Guide", category: "GMC", read: "7 min read", image: asset("mentor-priya.png") },
  { title: "How IMGs Can Find NHS Jobs in 2026", category: "Career", read: "6 min read", image: asset("nhs-careers.png") },
];
