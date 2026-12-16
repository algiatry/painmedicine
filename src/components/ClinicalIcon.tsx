const paths = {
  medicines: "M4 12l8-8a5.66 5.66 0 0 1 8 8l-8 8a5.66 5.66 0 0 1-8-8ZM8 8l8 8",
  surgery: "M8 3h8v4H8zM8 5H4v16h16V5h-4M12 10v8m-4-4h8",
  atlas: "M21 10q0 5-9 12Q3 15 3 10a9 9 0 1 1 18 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  compare: "M3 7h17l-4-4m5 14H4l4 4M12 4v16",
  plan: "M8 5H5v16h14V5h-3M8 3h8v4H8zM8 14l3 3 5-6",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  visit: "M2 12h5l3-9 4 18 3-9h5",
  care: "M12 2l9 4v5q0 7-9 11-9-4-9-11V6z M12 8v7m-3.5-3.5h7",
  progress: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0",
  sleep: "M21 14A9 9 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12",
  expand: "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",
  save: "M5 21V4q0-1 1-1h12q1 0 1 1v17l-7-5z",
  layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
};

export default function ClinicalIcon({
  name,
  filled = false,
  className = "size-5",
}: {
  name: keyof typeof paths;
  filled?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={filled ? "currentColor" : "none"}
    >
      <path d={paths[name]} />
    </svg>
  );
}
