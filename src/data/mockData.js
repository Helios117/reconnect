// Mock User Data
export const currentUser = {
  id: 'user_001',
  name: 'Rahul Kumar',
  email: 'rahul.kumar@example.com',
  avatar: null,
  dropoutYear: 2022,
  targetExam: 'Class 12 Board Exams',
  targetDate: '2025-03-15',
  overallProgress: 42,
  streakDays: 7,
  totalHoursLearned: 45,
  joinedDate: '2024-11-15',
};

// Knowledge Graph Nodes
export const knowledgeNodes = [
  // Math Topics
  { id: 'math_1', label: 'Basic Algebra', subject: 'Mathematics', status: 'complete', progress: 100, x: 50, y: 100 },
  { id: 'math_2', label: 'Linear Equations', subject: 'Mathematics', status: 'complete', progress: 100, x: 150, y: 80 },
  { id: 'math_3', label: 'Quadratic Equations', subject: 'Mathematics', status: 'partial', progress: 65, x: 250, y: 100 },
  { id: 'math_4', label: 'Polynomials', subject: 'Mathematics', status: 'gap', progress: 0, x: 350, y: 80 },
  { id: 'math_5', label: 'Trigonometry Basics', subject: 'Mathematics', status: 'complete', progress: 100, x: 100, y: 180 },
  { id: 'math_6', label: 'Trigonometry Advanced', subject: 'Mathematics', status: 'current', progress: 30, x: 200, y: 180 },
  { id: 'math_7', label: 'Calculus Intro', subject: 'Mathematics', status: 'gap', progress: 0, x: 300, y: 180 },
  
  // Physics Topics
  { id: 'phy_1', label: 'Mechanics', subject: 'Physics', status: 'complete', progress: 100, x: 50, y: 280 },
  { id: 'phy_2', label: 'Kinematics', subject: 'Physics', status: 'partial', progress: 45, x: 150, y: 260 },
  { id: 'phy_3', label: 'Laws of Motion', subject: 'Physics', status: 'gap', progress: 0, x: 250, y: 280 },
  { id: 'phy_4', label: 'Thermodynamics', subject: 'Physics', status: 'gap', progress: 0, x: 350, y: 260 },
  
  // Chemistry Topics
  { id: 'chem_1', label: 'Atomic Structure', subject: 'Chemistry', status: 'complete', progress: 100, x: 50, y: 380 },
  { id: 'chem_2', label: 'Chemical Bonding', subject: 'Chemistry', status: 'complete', progress: 100, x: 150, y: 360 },
  { id: 'chem_3', label: 'Organic Chemistry', subject: 'Chemistry', status: 'partial', progress: 20, x: 250, y: 380 },
  { id: 'chem_4', label: 'Electrochemistry', subject: 'Chemistry', status: 'gap', progress: 0, x: 350, y: 360 },
];

// Knowledge Graph Edges
export const knowledgeEdges = [
  { from: 'math_1', to: 'math_2' },
  { from: 'math_2', to: 'math_3' },
  { from: 'math_3', to: 'math_4' },
  { from: 'math_1', to: 'math_5' },
  { from: 'math_5', to: 'math_6' },
  { from: 'math_6', to: 'math_7' },
  { from: 'math_3', to: 'math_7' },
  { from: 'phy_1', to: 'phy_2' },
  { from: 'phy_2', to: 'phy_3' },
  { from: 'phy_3', to: 'phy_4' },
  { from: 'chem_1', to: 'chem_2' },
  { from: 'chem_2', to: 'chem_3' },
  { from: 'chem_3', to: 'chem_4' },
];

// Learning Path Items
export const learningPath = [
  {
    id: 'path_1',
    title: 'Complete Trigonometry Advanced',
    topic: 'math_6',
    subject: 'Mathematics',
    duration: '2 hours',
    difficulty: 'Medium',
    status: 'in_progress',
    progress: 30,
    resources: 3,
  },
  {
    id: 'path_2',
    title: 'Master Kinematics',
    topic: 'phy_2',
    subject: 'Physics',
    duration: '3 hours',
    difficulty: 'Medium',
    status: 'in_progress',
    progress: 45,
    resources: 4,
  },
  {
    id: 'path_3',
    title: 'Finish Quadratic Equations',
    topic: 'math_3',
    subject: 'Mathematics',
    duration: '1.5 hours',
    difficulty: 'Easy',
    status: 'in_progress',
    progress: 65,
    resources: 2,
  },
  {
    id: 'path_4',
    title: 'Learn Polynomials',
    topic: 'math_4',
    subject: 'Mathematics',
    duration: '2.5 hours',
    difficulty: 'Hard',
    status: 'not_started',
    progress: 0,
    resources: 5,
  },
  {
    id: 'path_5',
    title: 'Introduction to Organic Chemistry',
    topic: 'chem_3',
    subject: 'Chemistry',
    duration: '4 hours',
    difficulty: 'Hard',
    status: 'in_progress',
    progress: 20,
    resources: 6,
  },
];

// Mentors
export const mentors = [
  {
    id: 'mentor_1',
    name: 'Dr. Priya Sharma',
    avatar: null,
    expertise: ['Mathematics', 'Physics'],
    dropoutYear: 2015,
    successStory: 'Dropped out due to family issues, completed education in 2018, now a professor.',
    matchScore: 95,
    rating: 4.9,
    studentsHelped: 124,
    isOnline: true,
  },
  {
    id: 'mentor_2',
    name: 'Amit Patel',
    avatar: null,
    expertise: ['Chemistry', 'Biology'],
    dropoutYear: 2017,
    successStory: 'Financial constraints led to dropout, got scholarship and completed MBBS.',
    matchScore: 87,
    rating: 4.7,
    studentsHelped: 89,
    isOnline: false,
  },
  {
    id: 'mentor_3',
    name: 'Sneha Reddy',
    avatar: null,
    expertise: ['Mathematics', 'Computer Science'],
    dropoutYear: 2019,
    successStory: 'Mental health issues caused a break, now working at a tech company.',
    matchScore: 82,
    rating: 4.8,
    studentsHelped: 56,
    isOnline: true,
  },
];

// Peers
export const peers = [
  {
    id: 'peer_1',
    name: 'Arjun Singh',
    avatar: null,
    targetExam: 'Class 12 Board Exams',
    currentTopics: ['Trigonometry Advanced', 'Kinematics'],
    matchScore: 92,
    studyHoursPerDay: 4,
    isOnline: true,
    streak: 12,
  },
  {
    id: 'peer_2',
    name: 'Meera Joshi',
    avatar: null,
    targetExam: 'Class 12 Board Exams',
    currentTopics: ['Quadratic Equations', 'Organic Chemistry'],
    matchScore: 88,
    studyHoursPerDay: 3,
    isOnline: true,
    streak: 8,
  },
  {
    id: 'peer_3',
    name: 'Vikram Das',
    avatar: null,
    targetExam: 'JEE Mains',
    currentTopics: ['Calculus', 'Thermodynamics'],
    matchScore: 75,
    studyHoursPerDay: 5,
    isOnline: false,
    streak: 21,
  },
  {
    id: 'peer_4',
    name: 'Ananya Gupta',
    avatar: null,
    targetExam: 'Class 12 Board Exams',
    currentTopics: ['Chemical Bonding', 'Laws of Motion'],
    matchScore: 79,
    studyHoursPerDay: 3.5,
    isOnline: true,
    streak: 5,
  },
];

// Deadlines & Events
export const deadlines = [
  {
    id: 'deadline_1',
    title: 'Board Exam Registration',
    type: 'exam',
    date: '2024-12-20',
    daysLeft: 18,
    status: 'urgent',
    description: 'Last date to register for Class 12 Board Exams',
    link: 'https://cbse.gov.in',
  },
  {
    id: 'deadline_2',
    title: 'Merit Scholarship Application',
    type: 'scholarship',
    date: '2024-12-31',
    daysLeft: 29,
    status: 'upcoming',
    description: 'National Merit Scholarship for returning students',
    amount: '₹50,000/year',
    link: 'https://scholarships.gov.in',
  },
  {
    id: 'deadline_3',
    title: 'JEE Mains Registration',
    type: 'exam',
    date: '2025-01-15',
    daysLeft: 44,
    status: 'upcoming',
    description: 'Registration for JEE Mains 2025',
    link: 'https://jeemain.nta.nic.in',
  },
  {
    id: 'deadline_4',
    title: 'Dropout Welfare Scheme',
    type: 'scholarship',
    date: '2025-01-31',
    daysLeft: 60,
    status: 'upcoming',
    description: 'Government scheme for students who re-enrolled',
    amount: '₹25,000 one-time',
    link: 'https://education.gov.in',
  },
];

// Free Resources
export const resources = [
  {
    id: 'res_1',
    title: 'Trigonometry Complete Course',
    type: 'video',
    platform: 'Khan Academy',
    duration: '4 hours',
    topic: 'Trigonometry Advanced',
    rating: 4.8,
    free: true,
    link: 'https://khanacademy.org',
  },
  {
    id: 'res_2',
    title: 'Kinematics Practice Problems',
    type: 'practice',
    platform: 'Physics Wallah',
    duration: '50 problems',
    topic: 'Kinematics',
    rating: 4.6,
    free: true,
    link: 'https://physicswallah.live',
  },
  {
    id: 'res_3',
    title: 'Organic Chemistry Basics',
    type: 'video',
    platform: 'NCERT Official',
    duration: '6 hours',
    topic: 'Organic Chemistry',
    rating: 4.5,
    free: true,
    link: 'https://ncert.nic.in',
  },
  {
    id: 'res_4',
    title: 'Quadratic Equations Notes',
    type: 'notes',
    platform: 'Toppr',
    duration: '25 pages',
    topic: 'Quadratic Equations',
    rating: 4.4,
    free: true,
    link: 'https://toppr.com',
  },
];

// SOS Resources
export const sosResources = {
  mental_health: [
    {
      id: 'sos_1',
      name: 'iCall',
      type: 'helpline',
      number: '9152987821',
      hours: '8 AM - 10 PM',
      description: 'Free counseling service by TISS',
    },
    {
      id: 'sos_2',
      name: 'Vandrevala Foundation',
      type: 'helpline',
      number: '1860-2662-345',
      hours: '24/7',
      description: 'Free mental health support',
    },
    {
      id: 'sos_3',
      name: 'Chat with Counselor',
      type: 'chat',
      description: 'Connect with a trained counselor',
      available: true,
    },
  ],
  academic: [
    {
      id: 'sos_4',
      name: 'Doubt Resolution',
      type: 'feature',
      description: 'Get your academic doubts resolved instantly',
      icon: 'help-circle',
    },
    {
      id: 'sos_5',
      name: 'Emergency Tutoring',
      type: 'feature',
      description: 'Connect with a tutor for urgent help',
      icon: 'school',
    },
  ],
};

// Assessment Questions
export const assessmentQuestions = {
  background: [
    {
      id: 'bg_1',
      question: 'Which class/grade were you in when you left school?',
      type: 'select',
      options: ['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Undergraduate'],
    },
    {
      id: 'bg_2',
      question: 'What was the main reason for leaving?',
      type: 'multiselect',
      options: ['Financial Issues', 'Family Responsibilities', 'Health Issues', 'Mental Health', 'Academic Pressure', 'Other'],
    },
    {
      id: 'bg_3',
      question: 'How long has it been since you left?',
      type: 'select',
      options: ['Less than 6 months', '6 months - 1 year', '1-2 years', '2-5 years', 'More than 5 years'],
    },
    {
      id: 'bg_4',
      question: 'What do you want to achieve?',
      type: 'multiselect',
      options: ['Complete Board Exams', 'Prepare for Competitive Exams', 'Learn New Skills', 'Get a Job', 'Continue Higher Education'],
    },
  ],
  subjects: [
    {
      id: 'sub_1',
      subject: 'Mathematics',
      topics: [
        { id: 'sub_1_1', name: 'Basic Algebra', confident: null },
        { id: 'sub_1_2', name: 'Linear Equations', confident: null },
        { id: 'sub_1_3', name: 'Quadratic Equations', confident: null },
        { id: 'sub_1_4', name: 'Trigonometry', confident: null },
        { id: 'sub_1_5', name: 'Calculus', confident: null },
      ],
    },
    {
      id: 'sub_2',
      subject: 'Physics',
      topics: [
        { id: 'sub_2_1', name: 'Mechanics', confident: null },
        { id: 'sub_2_2', name: 'Thermodynamics', confident: null },
        { id: 'sub_2_3', name: 'Optics', confident: null },
        { id: 'sub_2_4', name: 'Electricity', confident: null },
      ],
    },
    {
      id: 'sub_3',
      subject: 'Chemistry',
      topics: [
        { id: 'sub_3_1', name: 'Atomic Structure', confident: null },
        { id: 'sub_3_2', name: 'Chemical Bonding', confident: null },
        { id: 'sub_3_3', name: 'Organic Chemistry', confident: null },
        { id: 'sub_3_4', name: 'Physical Chemistry', confident: null },
      ],
    },
  ],
};
