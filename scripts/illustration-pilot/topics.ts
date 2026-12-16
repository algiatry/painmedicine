type Marker = [
  label: string,
  explanation: string,
  coordinates: [
    buttonX: number,
    buttonY: number,
    targetX: number,
    targetY: number,
  ],
  shortLabel?: string,
];
type Topic = {
  name: string;
  title: string;
  label: string;
  side: string;
  hint: string;
  legend?: string;
  items: Marker[];
};
// Positions in the 800 by 520 SVG coordinate system. Validation is pending.
export const topics: Topic[] = [
  {
    name: "Spinal anatomy",
    title: "What can hurt in the lower back?",
    label: "Anatomy",
    side: "Explore the lower back",
    hint: "Select a number or a structure to locate it.",
    legend: "Simplified view of the lower spine and pelvis",
    items: [
      [
        "Muscles & ligaments",
        "Deep layers of muscle move the lumbar spine. Ligaments help hold its parts together. A muscle strain after unfamiliar lifting is one possible source of pain.",
        [107, 116, 300, 184],
        "Muscles & ligaments",
      ],
      [
        "Disc",
        "Discs cushion the five vertebrae of the lumbar spine. A disc bulge can press near a nerve root.",
        [685, 219, 496, 216],
      ],
      [
        "Facet joint",
        "Small facet joints link the vertebrae. An irritated facet joint can cause low back pain.",
        [101, 267, 423, 282],
      ],
      [
        "Nerve root",
        "Nerve roots pass through the lower back on their way to the legs. Irritation of a nerve root can contribute to back pain.",
        [686, 77, 470, 155],
      ],
      [
        "Sacroiliac joint",
        "The sacroiliac joints anchor the spine to the pelvis. Arthritis in one of these joints can cause low back pain.",
        [690, 390, 481, 407],
        "Sacroiliac joint",
      ],
    ],
  },
  {
    name: "Migraine mechanisms",
    title: "The trigeminal nerve in migraine",
    label: "Pain mechanisms",
    side: "Explore migraine",
    hint: "Select a pain location or follow the nerve branches.",
    items: [
      [
        "Temple",
        "Migraine pain is often felt at the temple. It is classically one-sided and throbbing.",
        [108, 86, 360, 160],
      ],
      [
        "Behind the eye",
        "Another common place to feel migraine pain is behind the eye. The amber markers show both locations.",
        [101, 244, 303, 215],
      ],
      [
        "Trigeminal nerve",
        "The teal lines trace branches toward the eye, temple and jaw. The trigeminal nerve activates during a migraine attack and releases CGRP.",
        [689, 300, 415, 249],
        "Trigeminal nerve",
      ],
    ],
  },
  {
    name: "Nerve signaling",
    title: "How a pain signal travels",
    label: "Pain science",
    side: "Follow the signal",
    hint: "Step through the pathway from tissue to brain.",
    legend: "Simplified pathway · Not drawn to scale",
    items: [
      [
        "Nociceptors",
        "Specialized nerve endings detect possible threats such as intense heat, cold or pressure. This first signal is not yet pain.",
        [118, 124, 144, 316],
      ],
      [
        "Peripheral nerve",
        "Nerve fibers carry the signal toward the spinal cord. A-delta fibers carry the fast message and C fibers carry a slower one.",
        [356, 255, 363, 385],
        "Peripheral nerve",
      ],
      [
        "Spinal gate",
        "The spinal cord filters the signal. Other nerve activity can change how much of the message continues up to the brain.",
        [697, 412, 552, 365],
      ],
      [
        "Brain",
        "The brain weighs the signal alongside expectations, memories and context. It builds the experience of pain.",
        [344, 60, 559, 121],
      ],
    ],
  },
];
