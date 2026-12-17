export const urgentHref = "/conditions#urgent-care";

export const choices = [
  {
    "title": "I need relief now",
    "subtitle": "Explore self-care options",
    "shortTitle": "Relief now",
    "icon": "progress" as const,
    "intro": "Start with one topic that feels manageable. For new or worsening pain, check when to seek care first.",
    "guides": [
      {
        "title": "When to get urgent care",
        "href": urgentHref
      },
      {
        "title": "Pacing everyday activities",
        "href": "/treatments/pacing-for-pain"
      },
      {
        "title": "Physical and behavioral therapies",
        "href": "/treatments/physical-and-behavioral-therapies"
      }
    ]
  },
  {
    "title": "I’m having a flare",
    "subtitle": "Plan around a difficult day",
    "shortTitle": "A flare",
    "icon": "visit" as const,
    "intro": "If this feels different from your usual pain, start with the urgent care guide. For a familiar flare, explore pacing or put what’s changed into words.",
    "guides": [
      {
        "title": "When to get urgent care",
        "href": urgentHref
      },
      {
        "title": "Pacing for pain",
        "href": "/treatments/pacing-for-pain"
      },
      {
        "title": "Describe changes in pain",
        "href": "/understanding-pain/measuring-pain"
      }
    ]
  },
  {
    "title": "I need sleep",
    "subtitle": "Find support for tonight",
    "shortTitle": "Sleep",
    "icon": "sleep" as const,
    "intro": "Read about the connection between sleep and pain, or choose questions for your next appointment.",
    "guides": [
      {
        "title": "Pain and sleep",
        "href": "/understanding-pain/pain-and-sleep"
      },
      {
        "title": "Choose visit questions",
        "href": "/pain-relief-by-situation"
      }
    ]
  },
  {
    "title": "Do I need care?",
    "subtitle": "Know when to get help",
    "shortTitle": "Seeking care",
    "icon": "care" as const,
    "intro": "If this is a medical emergency in the US, call 911 now. This page cannot assess symptoms.",
    "guides": [
      {
        "title": "When to get urgent care",
        "href": urgentHref
      },
      {
        "title": "Find a pain specialist",
        "href": "/find-help#certified"
      },
      {
        "title": "Prepare for a visit",
        "href": "/visit-checklist"
      }
    ]
  }
];
