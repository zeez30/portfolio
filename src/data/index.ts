export interface Project {
  id: string;
  title: string;
  subtitle: string;
  reflections: { label: string; text: string }[];
  tags: string[];
  github?: string;
  live?: string;
  liveLabel?: string;
  status?: 'private' | 'live' | 'in-progress';
}

export const projects: Project[] = [
  {
    "id": "cue",
    "title": "Cue",
    "subtitle": "Intuitive eating companion",
    "reflections": [
      {
        "label": "Why I built it",
        "text": "My own experience with calorie tracking made me curious about what a tool could offer people who wanted to move away from it. In my honours project research, I found far fewer tools for that than for tracking itself."
      },
      {
        "label": "What I explored",
        "text": "I looked at different approaches and chose intuitive eating. Cue was a way to test how those principles might translate into a mobile app, not a replacement for professional support."
      },
      {
        "label": "What I learned",
        "text": "My own experience gave me a starting point, but it couldn’t tell me whether a feature would actually help someone else. I’m not a clinician, so before taking Cue further, I’d want to work with people who have lived experience and professionals who support them to decide which features to keep, change or leave out."
      }
    ],
    "tags": [
      "Java",
      "Android",
      "Room",
      "MVVM"
    ],
    "github": "https://github.com/zeez30/Cue"
  },
  {
    "id": "clearpath",
    "title": "Clearpath",
    "subtitle": "An adaptable reader for dense documents",
    "reflections": [
      {
        "label": "Where it started",
        "text": "I presented research on interfaces that adapt to older adults’ needs. It made me wonder whether the same idea could help with dense paperwork, where it’s easy to miss something important. That’s something I sometimes struggle with myself."
      },
      {
        "label": "The reader gets the final say",
        "text": "Clearpath can suggest Guided mode, but readers can override it and change the font, text size, spacing or colours. I wanted people to find what works for them, rather than decide for them what makes a document easier to read."
      },
      {
        "label": "What I’d test next",
        "text": "I tested Clearpath on real documents, but not with the people I designed it for. I’d like to see which features they actually use when reading long, dense text, which ones get in the way, and what’s missing."
      }
    ],
    "tags": [
      "Accessibility",
      "UI/UX",
      "document processing"
    ]
  },
  {
    "id": "sudoku",
    "title": "Sudoku",
    "subtitle": "Solver and generator",
    "reflections": [
      {
        "label": "Why Python?",
        "text": "Sudoku started as a command-line game for my algorithms class. I picked Python because I hadn’t had much chance to use it at uni."
      },
      {
        "label": "From terminal to browser",
        "text": "I thought I might have to rewrite the game for the web, but I kept most of the Python core. It was my first pancake with web design: I got to play with colours, fonts and layouts in a way I rarely did at uni."
      },
      {
        "label": "What changed after playtesting",
        "text": "I sent the game to a few friends. The pencil marks got too cramped on mobile, so I reworked the cells. Some beginners found the timer stressful even on easy mode, so I took it out altogether."
      }
    ],
    "tags": [
      "React",
      "TypeScript",
      "Python",
      "Algorithm X",
      "Dancing Links"
    ],
    "live": "https://sudoku.zaidi.dev/",
    "liveLabel": "Play Sudoku ↗",
    "github": "https://github.com/zeez30/Sudoku"
  },
  {
    "id": "asset-management",
    "title": "Asset Management System",
    "subtitle": "Digital assets prototype",
    "reflections": [
      {
        "label": "What I built",
        "text": "During my internship at North Oil Company, I built a prototype that suggested related engineering documents and let users open them side by side. I presented it to the Head of IT alongside the pros and cons of building in-house."
      },
      {
        "label": "What I weighed up",
        "text": "Keeping the existing system meant building on a framework the company already had. Going in-house would give the team more say over which features to build, but it would also mean paying for development, hosting and ongoing maintenance. I estimated the in-house costs, but didn’t have the figures for a fair comparison."
      },
      {
        "label": "Where I landed",
        "text": "I thought building in-house could make more sense long term if control over the features mattered enough to justify the extra work. The prototype showed what was possible, not whether switching was worth the cost."
      }
    ],
    "tags": [
      "React",
      "C#",
      "ASP.NET Core",
      "SQL Server",
      "Entity Framework Core"
    ],
    "status": "private"
  },
  {
    "id": "image-analysis",
    "title": "Image Analysis Platform",
    "subtitle": "Grain size analysis for students",
    "reflections": [
      {
        "label": "What the client needed",
        "text": "Our client wanted students to try grain-size analysis in a browser without buying a licence or coming to campus. We were building a way to get familiar with the workflow, not a replacement for specialist software."
      },
      {
        "label": "My first time leading a project",
        "text": "I coordinated a five-person team, set milestones and checked our assumptions with the client. Grain-size analysis was new to us, so his feedback mattered as much as our own research. I also drew early wireframes and helped teammates debug."
      },
      {
        "label": "What stuck with me",
        "text": "I enjoyed working with the client and keeping the team moving. I learned that a good plan isn’t one everyone follows perfectly. It’s one you can adjust when someone hits a blocker or needs more time."
      }
    ],
    "tags": [
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "github": "https://github.com/zeez30/Image-Analysis-Package"
  },
  {
    "id": "cpp",
    "title": "Centre for Public Perception",
    "subtitle": "Totally unbiased feedback",
    "reflections": [
      {
        "label": "",
        "text": "I’d seen people make silly little sites like this and wanted to see if I could pull one off too. So I made a feedback form that takes it personally when you disagree."
      }
    ],
    "tags": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "live": "https://cpp.zaidi.dev",
    "liveLabel": "Try disagreeing ↗",
    "status": "live"
  },
  {
    "id": "maths-practice",
    "title": "Zaidi Maths",
    "subtitle": "Independent maths practice and question generation",
    "reflections": [
      {
        "label": "Why I'm building it",
        "text": "I tutor maths to children across Scotland and England. I wanted them to have somewhere they could practise individual skills independently, without having to search for worksheets or pay for another subscription."
      },
      {
        "label": "What I'm working on",
        "text": "I'm building a website that generates maths questions by topic and difficulty, lets students check their answers and shows them worked solutions. The aim is to cover skills across the Scottish and English curricula."
      },
      {
        "label": "What I'm exploring",
        "text": "I’m currently testing the question generators and their marking with students. I want students to be able to keep practising a skill with different questions, rather than run out of exercises on a worksheet."
      }
    ],
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Question generation"
    ],
    "live": "https://maths.zaidi.dev/",
    "liveLabel": "Try Zaidi Maths ↗",
    "status": "in-progress"
  }
];

