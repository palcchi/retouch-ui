// Public practice assessment only. Never use this client-side bank for verified credentials.
export const reviewCases = [
  {
    "id": "review-1",
    "context": "Library kiosk",
    "prompt": "A visitor wants to renew a book before leaving. What belongs on the first screen?",
    "options": [
      "Renew borrowed books",
      "Library history",
      "Staff profiles",
      "Theme gallery"
    ],
    "answer": 0,
    "topic": "Fundamentals"
  },
  {
    "id": "review-2",
    "context": "Grocery delivery",
    "prompt": "People leave when delivery fees appear at the final step. What should be tested?",
    "options": [
      "New icon pack",
      "Earlier price disclosure",
      "Larger logo",
      "More animation"
    ],
    "answer": 1,
    "topic": "Fundamentals"
  },
  {
    "id": "review-3",
    "context": "Travel planner",
    "prompt": "What measures whether a route planner helps people?",
    "options": [
      "Number of cards",
      "Number of colors",
      "Successful route selection",
      "Logo recognition only"
    ],
    "answer": 2,
    "topic": "Fundamentals"
  },
  {
    "id": "review-4",
    "context": "Health appointment",
    "prompt": "What should have the greatest visual prominence when confirming a visit?",
    "options": [
      "Terms footer",
      "Decorative illustration",
      "Clinic branding only",
      "Appointment time and confirmation"
    ],
    "answer": 3,
    "topic": "Typography"
  },
  {
    "id": "review-5",
    "context": "Reading app",
    "prompt": "How should a long article adapt on a wide monitor?",
    "options": [
      "Limit the text measure",
      "Fill the entire width",
      "Use uppercase body",
      "Reduce size to 9px"
    ],
    "answer": 0,
    "topic": "Typography"
  },
  {
    "id": "review-6",
    "context": "Parcel tracking",
    "prompt": "What distinguishes current status from earlier events?",
    "options": [
      "Same weight for everything",
      "Clear current-status emphasis",
      "Hidden timestamp",
      "Random color per word"
    ],
    "answer": 1,
    "topic": "Typography"
  },
  {
    "id": "review-7",
    "context": "Expense report",
    "prompt": "Which spacing best separates related expense rows from the total?",
    "options": [
      "No gap",
      "Different gaps at random",
      "Small row gaps and larger total separation",
      "Identical huge gaps"
    ],
    "answer": 2,
    "topic": "Layout"
  },
  {
    "id": "review-8",
    "context": "Analytics app",
    "prompt": "Which narrow-screen solution preserves access to key metrics?",
    "options": [
      "Clip the last columns",
      "Shrink text indefinitely",
      "Remove key figures",
      "Stack or reflow metrics"
    ],
    "answer": 3,
    "topic": "Layout"
  },
  {
    "id": "review-9",
    "context": "Dark theme",
    "prompt": "Which token should define the default body text?",
    "options": [
      "Semantic text role",
      "A fixed white regardless of theme",
      "A random color",
      "A marketing image"
    ],
    "answer": 0,
    "topic": "Layout"
  },
  {
    "id": "review-10",
    "context": "Calendar",
    "prompt": "Which control is suitable for choosing exactly one of three recurrence options?",
    "options": [
      "Three independent switches",
      "Radio group",
      "Text area",
      "Progress indicator"
    ],
    "answer": 1,
    "topic": "Components"
  },
  {
    "id": "review-11",
    "context": "Mail app",
    "prompt": "Which feedback suits archiving a conversation?",
    "options": [
      "Mandatory dialog for every archive",
      "No indication",
      "Archived with Undo",
      "Restart application"
    ],
    "answer": 2,
    "topic": "Components"
  },
  {
    "id": "review-12",
    "context": "File form",
    "prompt": "When the file format is invalid, what is the best response?",
    "options": [
      "Clear all fields",
      "Show just a red icon",
      "Report unknown error",
      "Explain supported formats and retain other input"
    ],
    "answer": 3,
    "topic": "Components"
  },
  {
    "id": "review-13",
    "context": "Cloud notes",
    "prompt": "Which animation state should only appear after confirmed persistence?",
    "options": [
      "Saved ✓",
      "Saving…",
      "Pressed",
      "Pending"
    ],
    "answer": 0,
    "topic": "Motion"
  },
  {
    "id": "review-14",
    "context": "Navigation drawer",
    "prompt": "Which transition best explains where the panel came from?",
    "options": [
      "Full-screen spin",
      "Short reveal from its trigger",
      "Unrelated bounce",
      "Long fade before any response"
    ],
    "answer": 1,
    "topic": "Motion"
  },
  {
    "id": "review-15",
    "context": "Reduced motion",
    "prompt": "Which alternative is appropriate for a moving progress flourish?",
    "options": [
      "Remove completion state",
      "Disable input",
      "Static progress and completion feedback",
      "Require animation"
    ],
    "answer": 2,
    "topic": "Motion"
  },
  {
    "id": "review-16",
    "context": "Mobile editor",
    "prompt": "Which provides equivalent access to reordering for keyboard users?",
    "options": [
      "Faster drag",
      "Smaller handle",
      "Color-coded rows",
      "Move up/down actions"
    ],
    "answer": 3,
    "topic": "Accessibility"
  },
  {
    "id": "review-17",
    "context": "Account modal",
    "prompt": "Where should focus return after closing the modal?",
    "options": [
      "The opening control",
      "A random heading",
      "Nowhere",
      "An unrelated sidebar"
    ],
    "answer": 0,
    "topic": "Accessibility"
  },
  {
    "id": "review-18",
    "context": "Form feedback",
    "prompt": "Which communicates an invalid field without relying on color?",
    "options": [
      "Red outline alone",
      "Associated error text with fix",
      "Blinking background",
      "No message"
    ],
    "answer": 1,
    "topic": "Accessibility"
  },
  {
    "id": "review-19",
    "context": "Rail booking",
    "prompt": "A network interruption leaves payment status uncertain. What is safer?",
    "options": [
      "Charge again automatically",
      "Display success",
      "Show pending status and check payment",
      "Erase booking"
    ],
    "answer": 2,
    "topic": "Flows"
  },
  {
    "id": "review-20",
    "context": "Usability review",
    "prompt": "What is the best evidence that a redesign improved a task?",
    "options": [
      "A new font",
      "More decorative elements",
      "More total clicks",
      "Higher task success with fewer errors"
    ],
    "answer": 3,
    "topic": "Flows"
  }
];
export const passingScore=80;
