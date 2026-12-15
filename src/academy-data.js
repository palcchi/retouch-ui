/** Original case-based practice; public answers are for learning, not certification. */
export const modules = [
  {
    "id": "fundamentals",
    "title": "UI/UX fundamentals",
    "cases": [
      {
        "id": "fundamentals-1",
        "context": "Train app",
        "prompt": "A commuter has 20 seconds to find their platform. What comes first?",
        "options": [
          "Station history",
          "Platform and departure",
          "Promotional banner",
          "Profile settings"
        ],
        "answer": 1,
        "why": "Prioritize the task the commuter came to complete.",
        "kind": "choice"
      },
      {
        "id": "fundamentals-2",
        "context": "Food delivery",
        "prompt": "Customers abandon a beautiful checkout. What should you investigate first?",
        "options": [
          "New gradient",
          "Logo size",
          "Where and why they stop",
          "More illustrations"
        ],
        "answer": 2,
        "why": "UX concerns whether people can complete their goal, not just appearance.",
        "kind": "choice"
      },
      {
        "id": "fundamentals-3",
        "context": "Clinic booking",
        "prompt": "A patient wants to change an appointment. Which success measure is most useful?",
        "options": [
          "Successful reschedules",
          "Page views",
          "Number of colors",
          "Time spent browsing"
        ],
        "answer": 0,
        "why": "Measure completion of the intended task.",
        "kind": "choice"
      },
      {
        "id": "fundamentals-4",
        "context": "Music app",
        "prompt": "A listener needs to pause quickly. Which control is most important?",
        "options": [
          "Album credits",
          "Share link",
          "Theme switch",
          "Play/pause"
        ],
        "answer": 3,
        "why": "The primary action reflects the current user goal.",
        "kind": "choice"
      },
      {
        "id": "fundamentals-5",
        "context": "Learning site",
        "prompt": "Beginners cannot find the next lesson. What should you do first?",
        "options": [
          "Add more links",
          "Observe a learner using the page",
          "Change every font",
          "Hide navigation"
        ],
        "answer": 1,
        "why": "Observe behavior before deciding on a solution.",
        "kind": "choice"
      },
      {
        "id": "fundamentals-6",
        "context": "Bank dashboard",
        "prompt": "What is an example of a design constraint?",
        "options": [
          "Brand is attractive",
          "Users like blue",
          "Balances must remain readable at 320px",
          "A designer prefers cards"
        ],
        "answer": 2,
        "why": "A constraint describes a requirement the solution must satisfy.",
        "kind": "choice"
      },
      {
        "id": "fundamentals-7",
        "context": "Hotel search",
        "prompt": "A user sees no rooms for selected dates. What is helpful?",
        "options": [
          "Explain why and offer alternative dates",
          "Blank page",
          "Generic error",
          "Spinner forever"
        ],
        "answer": 0,
        "why": "An empty state should help recovery.",
        "kind": "choice"
      },
      {
        "id": "fundamentals-8",
        "context": "Ticket kiosk",
        "prompt": "Travelers speak several languages. Which design decision helps?",
        "options": [
          "Use unexplained icons only",
          "Use tiny labels",
          "Make text decorative",
          "Clear language choices and labels"
        ],
        "answer": 3,
        "why": "Language and understandable labels reduce barriers.",
        "kind": "choice"
      },
      {
        "id": "fundamentals-9",
        "context": "Photo editor",
        "prompt": "Which is a testable design hypothesis?",
        "options": [
          "Make it premium",
          "A visible Undo will reduce accidental edit loss",
          "Use modern UI",
          "Add delightful vibes"
        ],
        "answer": 1,
        "why": "A hypothesis links a change to an observable outcome.",
        "kind": "choice"
      },
      {
        "id": "fundamentals-10",
        "context": "Campus app",
        "prompt": "Students need a room number, not a complete course history. Which principle applies?",
        "options": [
          "Add navigation",
          "Use more icons",
          "Show relevant information first",
          "Use a larger logo"
        ],
        "answer": 2,
        "why": "Relevance and hierarchy support fast task completion.",
        "kind": "choice"
      }
    ]
  },
  {
    "id": "hierarchy",
    "title": "Visual hierarchy & typography",
    "cases": [
      {
        "id": "hierarchy-1",
        "context": "Event listing",
        "prompt": "Which heading makes the event title easiest to find?",
        "options": [
          "All text equal",
          "Large title, smaller details",
          "Tiny title, large metadata",
          "All caps everywhere"
        ],
        "answer": 1,
        "why": "Relative size and weight communicate priority.",
        "kind": "hierarchy"
      },
      {
        "id": "hierarchy-2",
        "context": "News article",
        "prompt": "What improves reading of a long paragraph?",
        "options": [
          "Moderate line length",
          "Edge-to-edge on wide desktop",
          "Dense all-caps",
          "Very small text"
        ],
        "answer": 0,
        "why": "Comfortable line length makes it easier to track lines.",
        "kind": "choice"
      },
      {
        "id": "hierarchy-3",
        "context": "Payment confirmation",
        "prompt": "What should stand out after payment?",
        "options": [
          "Navigation",
          "Footer copyright",
          "Successful payment and amount",
          "Decorative image"
        ],
        "answer": 2,
        "why": "Show the outcome and important transaction information.",
        "kind": "choice"
      },
      {
        "id": "hierarchy-4",
        "context": "Settings screen",
        "prompt": "Which helps distinguish labels from values?",
        "options": [
          "Use four fonts",
          "Remove all labels",
          "Make every word bold",
          "Use consistent size and weight roles"
        ],
        "answer": 3,
        "why": "Typography roles create predictable structure.",
        "kind": "choice"
      },
      {
        "id": "hierarchy-5",
        "context": "Museum ticket",
        "prompt": "Adjust the title so it is noticeably larger than the 14px details.",
        "options": [],
        "answer": 0,
        "why": "A stronger title helps readers recognize the event first.",
        "kind": "size"
      },
      {
        "id": "hierarchy-6",
        "context": "Recipe",
        "prompt": "Which text deserves the most emphasis during cooking?",
        "options": [
          "Current instruction",
          "Author biography",
          "Terms of service",
          "Suggested recipes"
        ],
        "answer": 0,
        "why": "Emphasize the content needed in the current task.",
        "kind": "choice"
      },
      {
        "id": "hierarchy-7",
        "context": "Product specs",
        "prompt": "Which alignment helps compare numeric values?",
        "options": [
          "Random alignment",
          "Right-align numbers consistently",
          "Center every number",
          "Rotate values"
        ],
        "answer": 1,
        "why": "Consistent alignment supports comparison.",
        "kind": "choice"
      },
      {
        "id": "hierarchy-8",
        "context": "Transit notice",
        "prompt": "A route is cancelled. Which text treatment is most useful?",
        "options": [
          "Make status pale",
          "Use decorative type",
          "Use clear status text and prominence",
          "Hide until tapped"
        ],
        "answer": 2,
        "why": "Critical information needs explicit readable hierarchy.",
        "kind": "choice"
      },
      {
        "id": "hierarchy-9",
        "context": "Profile page",
        "prompt": "Which label is clearest for editing account details?",
        "options": [
          "Do it",
          "Proceed",
          "Explore",
          "Edit profile"
        ],
        "answer": 3,
        "why": "Action labels should predict what happens.",
        "kind": "choice"
      },
      {
        "id": "hierarchy-10",
        "context": "Long form",
        "prompt": "How should optional information be marked?",
        "options": [
          "Clear optional label near field",
          "Color only",
          "A hidden footnote",
          "Remove label"
        ],
        "answer": 0,
        "why": "Place relevant guidance close to the input.",
        "kind": "choice"
      }
    ]
  },
  {
    "id": "layout",
    "title": "Colors, spacing & layout",
    "cases": [
      {
        "id": "layout-1",
        "context": "Receipt",
        "prompt": "Which spacing makes subtotal, tax and total easy to understand?",
        "options": [
          "Same gap everywhere",
          "Random margins",
          "Small gaps inside groups, larger gaps between groups",
          "No spacing"
        ],
        "answer": 2,
        "why": "Proximity communicates grouping.",
        "kind": "spacing"
      },
      {
        "id": "layout-2",
        "context": "Weather app",
        "prompt": "Which color use is best for a storm warning?",
        "options": [
          "Decorative color on everything",
          "Distinct warning with text",
          "Pale warning without text",
          "Hide warning in theme"
        ],
        "answer": 1,
        "why": "Use semantic emphasis and a non-color cue.",
        "kind": "choice"
      },
      {
        "id": "layout-3",
        "context": "Calendar",
        "prompt": "What layout helps compare available time slots?",
        "options": [
          "Random cards",
          "Stack unrelated days",
          "Animated carousel",
          "Aligned time grid"
        ],
        "answer": 3,
        "why": "A common grid makes temporal comparison easier.",
        "kind": "choice"
      },
      {
        "id": "layout-4",
        "context": "Contact card",
        "prompt": "Set a comfortable gap between the two separate information groups.",
        "options": [],
        "answer": 0,
        "why": "Larger between-group spacing separates related clusters.",
        "kind": "gap"
      },
      {
        "id": "layout-5",
        "context": "Invoice",
        "prompt": "What keeps columns aligned across rows?",
        "options": [
          "A shared grid",
          "Random padding",
          "Different column widths per row",
          "Floating labels"
        ],
        "answer": 0,
        "why": "A common alignment system reduces visual effort.",
        "kind": "choice"
      },
      {
        "id": "layout-6",
        "context": "Portfolio",
        "prompt": "Which is a useful reason for whitespace?",
        "options": [
          "Make all content below fold",
          "Fill blank areas with logos",
          "Separate sections and focus attention",
          "Avoid responsive design"
        ],
        "answer": 2,
        "why": "Whitespace communicates relationships.",
        "kind": "choice"
      },
      {
        "id": "layout-7",
        "context": "Shopping app",
        "prompt": "Why use a semantic token such as text-muted?",
        "options": [
          "To make all text gray",
          "To express a role across themes",
          "To replace accessibility tests",
          "To add more colors"
        ],
        "answer": 1,
        "why": "Semantic roles adapt consistently to themes.",
        "kind": "choice"
      },
      {
        "id": "layout-8",
        "context": "Dashboard",
        "prompt": "What should a crowded dashboard do on narrow screens?",
        "options": [
          "Shrink all text",
          "Clip right side",
          "Disable scrolling",
          "Reflow important content"
        ],
        "answer": 3,
        "why": "Reflow preserves readable content and actions.",
        "kind": "choice"
      },
      {
        "id": "layout-9",
        "context": "Search filter",
        "prompt": "What distinguishes a selected filter?",
        "options": [
          "Selected state plus clear text/indicator",
          "Color alone",
          "A hidden icon",
          "A random animation"
        ],
        "answer": 0,
        "why": "Selection must be perceivable without relying on color alone.",
        "kind": "choice"
      },
      {
        "id": "layout-10",
        "context": "List view",
        "prompt": "Which visual structure best shows equal-level items?",
        "options": [
          "Different shapes for every row",
          "Consistent alignment and spacing",
          "All items on different planes",
          "Random shadows"
        ],
        "answer": 1,
        "why": "Consistent structure signals equivalent roles.",
        "kind": "choice"
      }
    ]
  },
  {
    "id": "components",
    "title": "Components & design systems",
    "cases": [
      {
        "id": "components-1",
        "context": "File manager",
        "prompt": "Which delete action is appropriate for irreversible deletion?",
        "options": [
          "Silent immediate deletion",
          "Automatic page reload",
          "Clear confirmation with specific item",
          "A random toast"
        ],
        "answer": 2,
        "why": "Consequential actions need appropriate confirmation.",
        "kind": "choice"
      },
      {
        "id": "components-2",
        "context": "Account settings",
        "prompt": "Which control fits a preference that turns on immediately?",
        "options": [
          "Toggle switch",
          "Radio group of four unrelated options",
          "Text field",
          "Progress bar"
        ],
        "answer": 0,
        "why": "A switch represents an immediate binary setting.",
        "kind": "choice"
      },
      {
        "id": "components-3",
        "context": "Search field",
        "prompt": "Which empty search response is most useful?",
        "options": [
          "Nothing",
          "Infinite spinner",
          "Error code only",
          "No matches, with clear filter reset"
        ],
        "answer": 3,
        "why": "Explain the state and offer recovery.",
        "kind": "choice"
      },
      {
        "id": "components-4",
        "context": "Checkout",
        "prompt": "What is the best button label on the final payment step?",
        "options": [
          "Go",
          "Pay $24.00",
          "Continue maybe",
          "Next thing"
        ],
        "answer": 1,
        "why": "Specific action and amount clarify consequences.",
        "kind": "choice"
      },
      {
        "id": "components-5",
        "context": "Form",
        "prompt": "Which error placement is easiest to act on?",
        "options": [
          "At bottom of unrelated page",
          "In a tooltip only",
          "Next to the field with a fix",
          "Remove the entered value"
        ],
        "answer": 2,
        "why": "Field-specific errors explain how to recover.",
        "kind": "choice"
      },
      {
        "id": "components-6",
        "context": "Team settings",
        "prompt": "A dropdown has one disabled member. What should it show?",
        "options": [
          "Disabled option with explanation",
          "Allow selection then fail silently",
          "Remove every option",
          "Close on focus"
        ],
        "answer": 0,
        "why": "Visible reasons help users understand unavailability.",
        "kind": "choice"
      },
      {
        "id": "components-7",
        "context": "Design system",
        "prompt": "When should you introduce a new component variant?",
        "options": [
          "Whenever a developer wants one",
          "For every color",
          "To avoid documentation",
          "When a distinct reusable need is not covered"
        ],
        "answer": 3,
        "why": "Variants should represent meaningful reusable differences.",
        "kind": "choice"
      },
      {
        "id": "components-8",
        "context": "Notification",
        "prompt": "Which message suits a reversible archive action?",
        "options": [
          "A modal with five pages",
          "Archived, with Undo",
          "No response",
          "An unrelated alert"
        ],
        "answer": 1,
        "why": "Undo supports low-friction reversible actions.",
        "kind": "choice"
      },
      {
        "id": "components-9",
        "context": "Upload",
        "prompt": "Which state belongs in a resilient file uploader?",
        "options": [
          "Only success",
          "Only initial view",
          "Progress, error, retry and cancellation",
          "Spinner without end"
        ],
        "answer": 2,
        "why": "Complete state coverage supports interruption and recovery.",
        "kind": "choice"
      },
      {
        "id": "components-10",
        "context": "Navigation",
        "prompt": "Which component indicates the current location in a hierarchy?",
        "options": [
          "Breadcrumb",
          "Slider",
          "Text field",
          "Avatar"
        ],
        "answer": 0,
        "why": "Breadcrumbs communicate hierarchical location.",
        "kind": "choice"
      }
    ]
  },
  {
    "id": "motion",
    "title": "Interaction & motion",
    "cases": [
      {
        "id": "motion-1",
        "context": "Finance dashboard",
        "prompt": "Try each Save interaction. Which confirms success without interrupting editing?",
        "options": [
          "Bounce only",
          "Saving… then Saved ✓",
          "Saving… then no result",
          "Success modal"
        ],
        "answer": 1,
        "why": "Show ongoing work and confirmed success without blocking the next task.",
        "kind": "save"
      },
      {
        "id": "motion-2",
        "context": "Photo upload",
        "prompt": "Which feedback fits a known upload percentage?",
        "options": [
          "Blank button",
          "Celebration before upload",
          "Progress with cancellation",
          "Infinite decorative animation"
        ],
        "answer": 2,
        "why": "Known progress helps users understand and control waiting.",
        "kind": "upload"
      },
      {
        "id": "motion-3",
        "context": "Music player",
        "prompt": "Which animation fits a play/pause transition?",
        "options": [
          "Short icon transition with state change",
          "Long unrelated spin",
          "Fullscreen confetti",
          "No visible state change"
        ],
        "answer": 0,
        "why": "Motion should clarify the changed control state.",
        "kind": "play"
      },
      {
        "id": "motion-4",
        "context": "Search results",
        "prompt": "What should happen when reduced motion is requested?",
        "options": [
          "Disable search",
          "Force animation",
          "Hide results",
          "Use immediate or subtle state changes"
        ],
        "answer": 3,
        "why": "Reduced motion must preserve the task.",
        "kind": "choice"
      },
      {
        "id": "motion-5",
        "context": "Chat app",
        "prompt": "When should an incoming message animate?",
        "options": [
          "Forever",
          "Briefly to acknowledge arrival",
          "Every second",
          "Only after leaving chat"
        ],
        "answer": 1,
        "why": "Brief motion can communicate a new item without distraction.",
        "kind": "choice"
      },
      {
        "id": "motion-6",
        "context": "Tab navigation",
        "prompt": "Which motion best communicates switching between tabs?",
        "options": [
          "Random rotation",
          "Full-screen flash",
          "Indicator moves to selected tab",
          "Confetti"
        ],
        "answer": 2,
        "why": "Spatial continuity clarifies the selected tab.",
        "kind": "tabs"
      },
      {
        "id": "motion-7",
        "context": "Preferences",
        "prompt": "Adjust the duration of a subtle save confirmation to a short readable transition.",
        "options": [],
        "answer": 0,
        "why": "Short transitions acknowledge change without delaying work.",
        "kind": "duration"
      },
      {
        "id": "motion-8",
        "context": "Checkout",
        "prompt": "Why not animate success before the server confirms payment?",
        "options": [
          "It can misrepresent the outcome",
          "It saves no CSS",
          "All animations are bad",
          "It is too colorful"
        ],
        "answer": 0,
        "why": "Visual feedback must reflect actual state.",
        "kind": "choice"
      },
      {
        "id": "motion-9",
        "context": "Card reorder",
        "prompt": "What should happen if a drag is cancelled?",
        "options": [
          "Delete the card",
          "Open a modal",
          "Randomize order",
          "Return to original position"
        ],
        "answer": 3,
        "why": "A cancelled gesture must preserve the prior state.",
        "kind": "choice"
      },
      {
        "id": "motion-10",
        "context": "Menu",
        "prompt": "Which transition is most useful for a menu opening from a button?",
        "options": [
          "Unrelated page rotation",
          "A brief reveal from the button",
          "Persistent bounce",
          "A long delay"
        ],
        "answer": 1,
        "why": "Motion can connect the trigger and resulting surface.",
        "kind": "choice"
      }
    ]
  },
  {
    "id": "accessibility",
    "title": "Accessibility & responsive design",
    "cases": [
      {
        "id": "accessibility-1",
        "context": "Mobile toolbar",
        "prompt": "Which touch target is easiest to activate accurately?",
        "options": [
          "Tiny icon with no padding",
          "Tiny icon beside another",
          "Spacious labeled target",
          "A decorative image"
        ],
        "answer": 2,
        "why": "Adequate target size and spacing reduce accidental taps.",
        "kind": "target"
      },
      {
        "id": "accessibility-2",
        "context": "Reading app",
        "prompt": "Which body text is easiest to read against a white background?",
        "options": [
          "Very light gray",
          "Dark gray",
          "White",
          "Pale yellow"
        ],
        "answer": 1,
        "why": "Sufficient contrast makes text perceivable.",
        "kind": "contrast"
      },
      {
        "id": "accessibility-3",
        "context": "Dialog",
        "prompt": "After closing a dialog, where should keyboard focus normally go?",
        "options": [
          "Back to the opener",
          "Nowhere",
          "Random footer link",
          "Browser address bar"
        ],
        "answer": 0,
        "why": "Restore context to the control that opened the dialog.",
        "kind": "choice"
      },
      {
        "id": "accessibility-4",
        "context": "Form",
        "prompt": "Which field label works with assistive technology?",
        "options": [
          "Placeholder only",
          "Icon without name",
          "Visual decoration",
          "An associated persistent label"
        ],
        "answer": 3,
        "why": "Labels communicate a field's purpose to all users.",
        "kind": "choice"
      },
      {
        "id": "accessibility-5",
        "context": "Mobile checkout",
        "prompt": "What should happen if a virtual keyboard opens?",
        "options": [
          "Cover the active input",
          "Keep focused input and action reachable",
          "Disable typing",
          "Force landscape"
        ],
        "answer": 1,
        "why": "The layout must adapt to reduced usable height.",
        "kind": "choice"
      },
      {
        "id": "accessibility-6",
        "context": "Gallery",
        "prompt": "How can a drag-only reorder be made accessible?",
        "options": [
          "Remove list",
          "Make drag faster",
          "Add move up/down controls",
          "Add color only"
        ],
        "answer": 2,
        "why": "Provide a non-drag way to perform the same task.",
        "kind": "choice"
      },
      {
        "id": "accessibility-7",
        "context": "Dashboard",
        "prompt": "What is a useful narrow-screen test?",
        "options": [
          "Long content and a 320px viewport",
          "Only a large monitor",
          "Only screenshots",
          "Disable all fonts"
        ],
        "answer": 0,
        "why": "Narrow widths and real content expose overflow.",
        "kind": "choice"
      },
      {
        "id": "accessibility-8",
        "context": "Chart",
        "prompt": "How can color-coded data be made more accessible?",
        "options": [
          "Use more hues",
          "Hide the legend",
          "Remove values",
          "Labels or patterns plus data access"
        ],
        "answer": 3,
        "why": "Avoid requiring color perception to understand data.",
        "kind": "choice"
      },
      {
        "id": "accessibility-9",
        "context": "Article",
        "prompt": "What should happen at increased text size?",
        "options": [
          "Crop text",
          "Allow wrapping and reflow",
          "Hide headings",
          "Make text smaller"
        ],
        "answer": 1,
        "why": "Text enlargement should not remove content.",
        "kind": "choice"
      },
      {
        "id": "accessibility-10",
        "context": "Status",
        "prompt": "Which is a useful accessible error message?",
        "options": [
          "Red border only",
          "Vibration only",
          "Text describing error and recovery",
          "Empty icon"
        ],
        "answer": 2,
        "why": "Error meaning must be available without color.",
        "kind": "choice"
      }
    ]
  },
  {
    "id": "flows",
    "title": "User flows & usability",
    "cases": [
      {
        "id": "flows-1",
        "context": "Account creation",
        "prompt": "Arrange a simple signup flow in a sensible order.",
        "options": [],
        "answer": 0,
        "why": "Collect required input, validate it, confirm submission, then show success.",
        "kind": "order"
      },
      {
        "id": "flows-2",
        "context": "Checkout",
        "prompt": "When should shipping costs be visible?",
        "options": [
          "Before payment confirmation",
          "After payment only",
          "Never",
          "Only in marketing copy"
        ],
        "answer": 0,
        "why": "Reveal relevant costs before a commitment.",
        "kind": "choice"
      },
      {
        "id": "flows-3",
        "context": "Offline notes",
        "prompt": "A save fails offline. Which recovery helps?",
        "options": [
          "Erase note",
          "Pretend saved",
          "Keep draft and allow retry",
          "Close app"
        ],
        "answer": 2,
        "why": "Preserve user work and communicate recovery.",
        "kind": "choice"
      },
      {
        "id": "flows-4",
        "context": "Search",
        "prompt": "Users want to modify filters after viewing a result. What should Back do?",
        "options": [
          "Reset everything",
          "Restore query and filters",
          "Delete favorites",
          "Log out"
        ],
        "answer": 1,
        "why": "Preserve task context during navigation.",
        "kind": "choice"
      },
      {
        "id": "flows-5",
        "context": "Onboarding",
        "prompt": "Which information should be requested first?",
        "options": [
          "All optional demographics",
          "Payment before purpose",
          "Unrelated preferences",
          "Only what's needed to start"
        ],
        "answer": 3,
        "why": "Minimize friction and defer unnecessary collection.",
        "kind": "choice"
      },
      {
        "id": "flows-6",
        "context": "Interview",
        "prompt": "What question avoids leading a research participant?",
        "options": [
          "Tell me how you completed the task",
          "You loved the design, right?",
          "Wasn't it easy?",
          "Do you agree blue is better?"
        ],
        "answer": 0,
        "why": "Open neutral questions elicit actual experience.",
        "kind": "choice"
      },
      {
        "id": "flows-7",
        "context": "Usability test",
        "prompt": "A participant struggles with a button. What is a good next step?",
        "options": [
          "Tell them the answer immediately",
          "Change the topic",
          "Observe and ask what they expected",
          "Blame the participant"
        ],
        "answer": 2,
        "why": "Understand expectations and barriers before redesign.",
        "kind": "choice"
      },
      {
        "id": "flows-8",
        "context": "Booking",
        "prompt": "Which is best after a network timeout?",
        "options": [
          "Repeat payment automatically",
          "Show uncertain status and a safe check/retry",
          "Claim success",
          "Clear all fields"
        ],
        "answer": 1,
        "why": "Avoid duplicate actions and represent uncertain outcomes.",
        "kind": "choice"
      },
      {
        "id": "flows-9",
        "context": "Research synthesis",
        "prompt": "What supports a finding from interviews?",
        "options": [
          "Designer preference",
          "One imagined quote",
          "A colorful board",
          "Observed patterns with evidence"
        ],
        "answer": 3,
        "why": "Findings should be grounded in collected evidence.",
        "kind": "choice"
      },
      {
        "id": "flows-10",
        "context": "Product iteration",
        "prompt": "Which result supports a redesign?",
        "options": [
          "More users complete task without extra errors",
          "A bigger logo",
          "More animations",
          "More clicks regardless of outcome"
        ],
        "answer": 0,
        "why": "Measure task success and tradeoffs.",
        "kind": "choice"
      }
    ]
  }
];
export const courseProgram = [{id:'foundations',title:'UI/UX Foundations',level:'Beginner',available:true},{id:'ui-design',title:'UI Design & Design Systems',level:'Intermediate',available:false},{id:'motion-design',title:'Interaction & Motion Design',level:'Intermediate',available:false},{id:'product-design',title:'UX Research & Product Design',level:'Advanced',available:false}];
