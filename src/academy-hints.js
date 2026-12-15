const hints={
  "fundamentals": [
    "Think about the information needed before the train leaves.",
    "Investigate the point where people stop, before changing the look.",
    "Measure the task the patient came to do.",
    "What changes playback directly?",
    "Watch a learner attempt the next step.",
    "Which requirement can you actually test at a fixed width?",
    "Offer a way out of the empty result.",
    "Can a newcomer identify their language?",
    "Look for a measurable outcome rather than a preference.",
    "Give the room number priority."
  ],
  "hierarchy": [
    "Compare the title with secondary event details.",
    "Try following one line into the next.",
    "Which information confirms the payment outcome?",
    "Look for distinct, consistent roles.",
    "Compare the title with the 14px details.",
    "Focus on what the cook needs now.",
    "Compare the decimal positions.",
    "Make the cancellation hard to miss.",
    "Choose a label that describes the result of the action.",
    "Keep the optional status next to its field."
  ],
  "layout": [
    "Separate totals from related line items.",
    "Make the warning readable without color.",
    "Compare times using shared positions.",
    "Adjust the separation between groups.",
    "Look for the same column positions.",
    "Use space to communicate grouping.",
    "Consider how the role changes between light and dark.",
    "Keep each metric visible at small widths.",
    "Could a person identify selection in monochrome?",
    "Make equal-level rows look related."
  ],
  "components": [
    "Name the item and the consequence before deletion.",
    "An immediately applied preference has two states.",
    "Preserve the search and offer recovery.",
    "Name the payment amount before committing.",
    "Keep entered data and locate the problem.",
    "Explain unavailable choices without allowing them.",
    "A variant needs a distinct recurring purpose.",
    "Prefer reversible feedback to interruption.",
    "Try the interruption, not only completion.",
    "Show where the page belongs in a hierarchy."
  ],
  "motion": [
    "Wait for the simulated save to finish.",
    "Compare determinate progress and cancellation.",
    "State change matters more than decorative motion.",
    "Keep the same task possible without movement.",
    "A new item needs one acknowledgement, not continuous motion.",
    "Watch where the active indicator travels.",
    "Try a brief transition and compare longer durations.",
    "Avoid announcing success while the outcome is unknown.",
    "Return to the pre-drag position if cancelled.",
    "Reveal the menu from the control that opened it."
  ],
  "accessibility": [
    "Compare the actual activation area.",
    "Read the body text, not just its decoration.",
    "Return to the control the person used.",
    "Does the name survive typing?",
    "Keep both the active field and primary action visible.",
    "Provide an equivalent non-drag action.",
    "Try the hardest realistic narrow-screen content.",
    "Read the chart without distinguishing colors.",
    "Check whether every word can wrap and remain visible.",
    "Explain the problem and how to fix it."
  ],
  "flows": [
    "Start with input, then validation and confirmation.",
    "Show the complete cost before commitment.",
    "Protect unsynced work and offer retry.",
    "Return to the search with its filters.",
    "Ask only for information required at the current step.",
    "Use a question that leaves the participant's opinion open.",
    "Observe the difficulty before explaining the control.",
    "The outcome may be unknown; avoid accidental double action.",
    "Tie the finding to observed recurring evidence.",
    "Compare task completion and errors, not decorative changes."
  ]
};
export function caseHint(id){const [module,index]=String(id).split('-');return hints[module]?.[Number(index)-1]||'Compare the options against the user’s goal.';}
