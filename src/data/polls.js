const polls = [
  {
    id: 1,
    question: "Which programming language do you prefer?",
    category: "Technology",
    creator: "Admin",
    options: [
      { id: 1, text: "JavaScript", votes: 25 },
      { id: 2, text: "Python", votes: 32 },
      { id: 3, text: "C++", votes: 18 },
      { id: 4, text: "Java", votes: 15 }
    ]
  },

  {
    id: 2,
    question: "Which technology should students learn?",
    category: "Education",
    creator: "Admin",
    options: [
      { id: 1, text: "Artificial Intelligence", votes: 40 },
      { id: 2, text: "Web Development", votes: 35 },
      { id: 3, text: "Cyber Security", votes: 20 },
      { id: 4, text: "Cloud Computing", votes: 25 }
    ]
  },

  {
    id: 3,
    question: "Which development platform do you like?",
    category: "Development",
    creator: "Mohan",
    options: [
      { id: 1, text: "React", votes: 42 },
      { id: 2, text: "Angular", votes: 20 },
      { id: 3, text: "Vue", votes: 15 },
      { id: 4, text: "Next.js", votes: 28 }
    ]
  },

  {
    id: 4,
    question: "What type of project do you prefer?",
    category: "Projects",
    creator: "Admin",
    options: [
      { id: 1, text: "Web Application", votes: 50 },
      { id: 2, text: "Mobile Application", votes: 35 },
      { id: 3, text: "Desktop Application", votes: 12 },
      { id: 4, text: "AI Project", votes: 45 }
    ]
  },

  {
    id: 5,
    question: "Which database would you choose?",
    category: "Database",
    creator: "Admin",
    options: [
      { id: 1, text: "MongoDB", votes: 35 },
      { id: 2, text: "MySQL", votes: 42 },
      { id: 3, text: "PostgreSQL", votes: 28 },
      { id: 4, text: "Oracle", votes: 18 }
    ]
  }
];

export default polls;
    