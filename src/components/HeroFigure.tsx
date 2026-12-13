// Mirror the page contours around the book's spine. The illustration is decorative.
export default function HeroFigure() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 390"
      className="mx-auto block h-auto w-full max-w-[18rem] text-brand lg:max-w-[30rem]"
    >
      <circle cx="240" cy="195" r="181" className="fill-[#e4f1eb] dark:fill-[#143736]" />
      <circle cx="240" cy="195" r="160" fill="none" stroke="#86b8ad" strokeDasharray="2 7" />
      <circle cx="240" cy="96" r="31" fill="#e5a459" />
      <defs>
        <g id="book-pages" stroke="currentColor" fill="none">
          {Array.from({ length: 24 }, (_, i) => (
            <path
              key={i}
              d={`M${10 + i * 2} ${92 + i * 5} C${178 - i * 3} ${146 + i * 5} ${215 - i * 2} ${155 + i * 6} 240 ${345 - i * 2}`}
              strokeWidth={i === 0 || i === 23 ? 3 : 1.5}
              opacity={1 - i * 0.018}
            />
          ))}
        </g>
      </defs>
      <use href="#book-pages" />
      <use href="#book-pages" transform="translate(480 0) scale(-1 1)" />
    </svg>
  );
}
