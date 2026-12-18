export interface Job {
  name: string;
  position: string;
  url: string;
  startDate: string;
  endDate?: string;
  highlights: string[];
}

export interface Skill {
  title: string;
  competency: number;
  category: string[];
}

export interface Course {
  title: string;
  institute: string;
  certificate_link: string;
  course_link: string;
  total_duration_in_hrs: number;
  hrs_per_day: number;
  end_date: string;
}

export const jobs: Job[] = [
  {
    name: 'Sensonic GmbH',
    position: 'AI ML Platform Engineer',
    url: 'https://sensonic.com',
    startDate: 'January 2024',
    highlights: [
      'Develop and operate production vision-based ML models, from data pipelines to deployment and monitoring',
      'Built the MLOps foundation from scratch — model training, versioning, deployment and retraining workflows',
      'Helped migrate the customer-facing data-hub platform from AWS to on-prem',
      'Publish and maintain shared data-engineering libraries used by all developers in the company',
      'Streamlined the multi-language user-documentation publishing pipeline based on releases',
    ],
  },
  {
    name: 'Kaizen Health (Chicago, USA)',
    position: 'Senior Software Engineer',
    url: 'https://kaizenhealth.org',
    startDate: 'January 2022',
    endDate: 'January 2024',
    highlights: [
      'Built realtime, large-scale time-series data ingestion and processing pipelines',
      'Designed analytics dashboards used across the USA',
      'Designed a softphone with call queueing functionality over WebRTC and WebSocket',
      'Integrated a ticketing system',
    ],
  },
  {
    name: 'Tata Consultancy Services',
    position: 'Software Engineer',
    url: 'https://tcs.com',
    startDate: 'June 2019',
    endDate: 'July 2021',
    highlights: [
      'Adobe: worked on the Salesforce Platform for existing Adobe Systems (in EAS – Enterprise Application System)',
      'Asana: got selected to work on POCs of a highly scalable application for a new client',
      'Credit-Suisse: worked on state management / Spring Boot micro services / Python automation to build a highly scalable and secure wealth management system for the client',
      'Tech stack: Salesforce — Workflow, Process, Automation; Backbase — Angular widgets, core payment systems libraries; HTML, CSS, JS, jQuery, Bootstrap, Angular 8 — Bitbucket CI/CD, JIRA',
    ],
  },
  {
    name: 'RR Tech World',
    position: 'Technical Consultant',
    url: 'https://rrtechworld.com',
    startDate: 'January 2019',
    endDate: 'May 2019',
    highlights: [
      'Worked closely with the technical team to provide the best tools / frameworks / platforms according to requirements and budget',
      'Tech stack: HTML/CSS/JS/jQuery/Bootstrap/Angular/Ionic — PHP/Laravel/MySQL/WordPress/Django — Python automation / AWS / GCP / Azure / Bitbucket CI/CD / JIRA / Docker / Firebase / Socket.io',
    ],
  },
  {
    name: 'OMO Productions',
    position: 'Full Stack Engineer',
    url: 'https://omoproductions.com',
    startDate: 'March 2018',
    endDate: 'December 2018',
    highlights: [
      'Built enterprise-level systems for clients, including e-commerce, employee management and chat systems',
      'Tech stack: HTML/CSS/JS/jQuery/Bootstrap/Angular/Ionic — PHP/Laravel/MySQL/WordPress — AWS / GitLab CI/CD / Docker / Firebase / Socket.io',
    ],
  },
  {
    name: 'I-Campus PRO',
    position: 'Front End Developer',
    url: 'https://icampuspro.com',
    startDate: 'June 2017',
    endDate: 'December 2017',
    highlights: [
      'Designed themes and follow-up guidelines for a fully responsive website',
      'Built a JS library similar to jQuery to implement native lazy loading for the whole application',
      'Took care of deployments and releases using cPanel',
      'Tech stack: HTML/CSS/JS/Ajax/Bootstrap/cPanel 5.0',
    ],
  },
];

export const education = [
  { year: '2024', degree: 'MS in Data Science', institute: 'University of Arizona', link: 'https://arizona.edu', grade: '3.8 GPA' },
  { year: '2019', degree: 'Bachelor of Engineering (Honours Computer Science)', institute: 'RGPV (AICTE)', link: 'https://www.rgpv.ac.in/', grade: '7.6 CGPA' },
  { year: '2014', degree: 'Senior Secondary / 12th / 10+2 / PCM', institute: 'VVVMS (CBSE)', link: 'https://vvvmol.com/', grade: '76.60 %' },
  { year: '2012', degree: 'Higher Secondary 10th', institute: 'VVVMS (CBSE)', link: 'https://vvvmol.com/', grade: '8.0 CGPA' },
];

export const skills: Skill[] = [
  { title: 'JavaScript', competency: 5, category: ['Web Development', 'Languages'] },
  { title: 'Laravel', competency: 4, category: ['Web Development', 'Tools', 'Frameworks'] },
  { title: 'Angular 2+', competency: 5, category: ['Web Development', 'Languages', 'Frameworks'] },
  { title: 'Bash', competency: 3, category: ['Tools', 'Languages'] },
  { title: 'Amazon Web Services', competency: 4, category: ['Web Development', 'Tools'] },
  { title: 'Heroku', competency: 2, category: ['Web Development', 'Tools'] },
  { title: 'SQLite3', competency: 3, category: ['Web Development', 'Tools'] },
  { title: 'MySQL', competency: 3, category: ['Web Development'] },
  { title: 'WordPress', competency: 2, category: ['Web Development', 'Tools'] },
  { title: 'Django 3', competency: 5, category: ['Web Development', 'Frameworks'] },
  { title: 'Git / Mercurial', competency: 5, category: ['Tools'] },
  { title: 'Ethical Hacking', competency: 4, category: ['Tools'] },
  { title: 'NumPy', competency: 3, category: ['Tools'] },
  { title: 'TensorFlow + Keras', competency: 3, category: ['Tools'] },
  { title: 'Jupyter', competency: 3, category: ['Tools'] },
  { title: 'TypeScript', competency: 5, category: ['Web Development', 'Languages'] },
  { title: 'PHP', competency: 5, category: ['Web Development', 'Languages'] },
  { title: 'HTML + SASS/SCSS/CSS', competency: 4, category: ['Web Development', 'Languages'] },
  { title: 'Python 3', competency: 5, category: ['Languages'] },
  { title: 'C / C++ / Java', competency: 3, category: ['Languages'] },
  { title: 'CI/CD', competency: 3, category: ['Tools'] },
  { title: 'Firebase', competency: 4, category: ['Web Development', 'Tools'] },
  { title: 'Docker', competency: 4, category: ['Web Development', 'Tools'] },
  { title: 'Socket.io', competency: 3, category: ['Web Development', 'Tools'] },
  { title: 'Ionic (Android/iOS)', competency: 5, category: ['Web Development', 'Tools', 'Frameworks'] },
].map((s) => ({ ...s, category: [...s.category].sort() }));

const categoryColors: Record<string, string> = {
  'Web Development': '#5b8def',
  Frameworks: '#a78bfa',
  Languages: '#34d399',
  Tools: '#fb7185',
};

export const skillCategories: { name: string; color: string }[] = [
  'Frameworks',
  'Languages',
  'Tools',
  'Web Development',
].sort().map((name) => ({ name, color: categoryColors[name] }));

export const courses: Course[] = [
  { title: 'AWS Cloud Practitioner', institute: 'TCS Internal', certificate_link: 'https://aws.amazon.com/certification/certified-cloud-practitioner/', course_link: 'https://aws.amazon.com/certification/certified-cloud-practitioner/', total_duration_in_hrs: 30, hrs_per_day: 2, end_date: '20/12/2019' },
  { title: 'Ethical Hacking / Penetration Testing', institute: 'Appin Technologies', certificate_link: 'http://appinindore.com/', course_link: 'http://appinindore.com/it-security-and-ethical-hacking/', total_duration_in_hrs: 120, hrs_per_day: 2, end_date: '24/12/2017' },
  { title: 'Android Native App Development (Java/XML)', institute: 'IBS – Innovative Business Solution', certificate_link: 'https://www.linkedin.com/company/innovativebiz/', course_link: 'https://www.linkedin.com/company/innovativebiz/', total_duration_in_hrs: 60, hrs_per_day: 1, end_date: '12/03/2017' },
  { title: 'C / C++ / Java', institute: 'Rishi Computers', certificate_link: 'https://www.justdial.com/Indore/Rishi-Computers/0731PX731-X731-180214200134-E3T6_BZDET', course_link: 'https://www.justdial.com/Indore/Rishi-Computers/0731PX731-X731-180214200134-E3T6_BZDET', total_duration_in_hrs: 60, hrs_per_day: 1, end_date: '17/12/2015' },
  { title: 'Salesforce Developer', institute: 'TCS Internal', certificate_link: 'https://trailblazer.me/id/jaysoni', course_link: 'https://trailblazer.me/id/jaysoni', total_duration_in_hrs: 160, hrs_per_day: 2, end_date: '12/03/2017' },
  { title: 'Machine Learning', institute: 'Coursera.org', certificate_link: 'https://www.coursera.org/account/accomplishments/verify/EYYQHZ6H2R8B', course_link: 'https://www.coursera.org/', total_duration_in_hrs: 60, hrs_per_day: 1, end_date: '12/03/2017' },
  { title: 'AI for Everyone', institute: 'Coursera.org', certificate_link: 'https://www.coursera.org/learn/ai-for-everyone/home/welcome', course_link: 'https://www.coursera.org/', total_duration_in_hrs: 32, hrs_per_day: 1, end_date: '12/03/2017' },
  { title: 'Introduction to Psychology', institute: 'Coursera.org', certificate_link: 'https://www.coursera.org/learn/introduction-psychology/home/welcome', course_link: 'https://www.coursera.org/', total_duration_in_hrs: 44, hrs_per_day: 1, end_date: '12/03/2017' },
  { title: 'Algorithms Part 1', institute: 'Coursera.org', certificate_link: 'https://www.coursera.org/learn/algorithms-part1/home/welcome', course_link: 'https://www.coursera.org/', total_duration_in_hrs: 28, hrs_per_day: 1, end_date: '12/03/2017' },
  { title: 'Algorithms Part 2', institute: 'Coursera.org', certificate_link: 'https://www.coursera.org/learn/algorithms-part2/home/welcome', course_link: 'https://www.coursera.org/', total_duration_in_hrs: 32, hrs_per_day: 2, end_date: '12/03/2017' },
  { title: 'Server-side Development with NodeJS, Express and MongoDB', institute: 'Coursera.org', certificate_link: 'https://www.coursera.org/learn/server-side-nodejs/home/welcome', course_link: 'https://www.coursera.org/', total_duration_in_hrs: 27, hrs_per_day: 1, end_date: '12/03/2017' },
  { title: 'ML with Python', institute: 'Coursera.org', certificate_link: 'https://www.coursera.org/learn/machine-learning-with-python/home/welcome', course_link: 'https://www.coursera.org/', total_duration_in_hrs: 44, hrs_per_day: 2, end_date: '12/03/2017' },
  { title: 'Cryptography', institute: 'Coursera.org', certificate_link: 'https://www.coursera.org/learn/cryptography/home/welcome', course_link: 'https://www.coursera.org/', total_duration_in_hrs: 34, hrs_per_day: 1, end_date: '12/03/2017' },
  { title: 'CompTIA PenTest+ Certified for Cybersecurity Professionals', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/104Rc42@FG5jV0tgc1MPckVABnpxfhRtYH0=/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 22, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Complete guide to Agile, Scrum, Kanban', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101xQQ2@PW1KV0tcS1QNcUJKBGJnVD5uY30=/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Complete Public Speaking Masterclass', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101Xp62@Pm1jVGJcS1QNcUJKBEtNVA==/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'An Entire MBA in 1 Course: Award Winning Business Schools', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101WeS2@PW5gV11bS1YMd05EEkhNVD0=/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Angular - The Complete Guide', institute: 'Udemy', certificate_link: '', course_link: 'https://www.udemy.com/share/101WgA2@PW1KfV1bS1YMd05EOEhn/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'NLP - Natural Language Processing with Python', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101WNA2@Pm5gVGJKTFQPcERGCnROfhRHSg==/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Scrum Certification Prep + Scrum Master + Agile Scrum Training', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101Wf62@PW5jV0tgWlMPckVABnpxfj5HSldi/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Soft Skills: The 11 Essential Career Soft Skills', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101zsU2@Pm1KfWJKTFQPcERGCnROVD1tYH0=/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'The 10 Challenges: Master Your Time, Habits, Goals & Life!', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/102CJV2@FG1ga1pbSVcKe0BSOGJn/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'The Complete Android N Developer Course', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101Wfk2@Pm1ja1pbSVcKe0B7EktnfhRH/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'The Complete Financial Analyst Course', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101WmC2@FG1jfWJjc1MPckVABnpxfj5uY1RiSg==/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'The Ultimate Excel Programmer Course', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101Wz42@FG1gfWFgTFQPcERGCnROfj5uSg==/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Vue.js Fast Crash Course', institute: 'Udemy', certificate_link: '', course_link: 'https://www.udemy.com/share/101shW2@FG5jVF1bS1YMd05EO2JnfhRu/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'AWS Essentials', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/104HGo2@PUdjVEtcS1QNcUJKBGJnfT4=/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Artificial Intelligence A-Z™: Learn How To Build An AI', institute: 'Udemy', certificate_link: '', course_link: 'https://www.udemy.com/course/artificial-intelligence-az/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Big Data and Hadoop Essentials', institute: 'Udemy', certificate_link: 'https://www.udemy.com/course/big-data-and-hadoop-essentials-free-tutorial/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Build a Responsive Website with a Modern Flat Design', institute: 'Udemy', certificate_link: 'https://www.udemy.com/course/build-responsive-website-designs-with-html5-and-css/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Business Intelligence Development using Python 3', institute: 'Udemy', certificate_link: 'https://www.udemy.com/course/business-intelligence-development-using-python/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Deep Learning and NLP A-Z™: How to create a ChatBot', institute: 'Udemy', certificate_link: 'https://www.udemy.com/course/chatbot/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Deep Learning A-Z™: Hands-On Artificial Neural Networks', institute: 'Udemy', certificate_link: 'https://www.udemy.com/course/deeplearning/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Entrepreneurship Accelerator Program', institute: 'Udemy', certificate_link: 'https://www.udemy.com/course/entrepreneurship-accelerator-program/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'SUPERHUMAN Learning: Speed Reading & Memory Booster', institute: 'Udemy', certificate_link: 'https://www.udemy.com/course/learn-speed-reading-memory-techniques/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Golang - JumpStart', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101ryW2@FG1ja1pbSVcKe0B7O0g=/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Hyperthinking: Improve Your Day-to-Day Learning & Creativity', institute: 'Udemy', certificate_link: 'https://www.udemy.com/course/hyperthinking-upgrade-your-mind-to-success-on-business/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Introduction to Project Management', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/102O1m2@FG5gV0tKTFQPcERGCnROfT4=/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Introduction To Parallel Test Execution with Selenium', institute: 'Udemy', certificate_link: 'https://www.udemy.com/course/parallel-test-execution/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Kubernetes: Getting Started', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101rBq2@Pm1KfUtcS1QNcUJKBEhOfT5t/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Leveling Up to ES6', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101BoE2@Pm1jVGFjcFMPckVABnpxfhRHYA==/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Modern React with Redux', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101WcY2@Pm5jfWFjTFQPcERGCnROVD5HSg==/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Microsoft Excel Masterclass for Business Managers', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101uoy2@Pm1jfWFcS1QNcUJKBGJNfT5uSlQ=/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'MBA in a Box: Business Lessons from a CEO', institute: 'Udemy', certificate_link: 'https://www.udemy.com/share/101WO42@FG1jVEtKTFQPcERGCnRNfj5tSg==/', course_link: 'https://www.udemy.com/', total_duration_in_hrs: 14, hrs_per_day: 1, end_date: '17/04/2020' },
  { title: 'Clean Code by Uncle Bob', institute: "O'Reilly", certificate_link: 'https://www.oreilly.com/library/view/clean-code/9780134661742/', course_link: 'https://www.oreilly.com/library/view/clean-code/9780134661742/', total_duration_in_hrs: 42, hrs_per_day: 1, end_date: '17/10/2020' },
];
