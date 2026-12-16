// Mirror the page contours around the book's spine. The illustration is decorative.
const pages = "/hero-book.svg#pages";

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
      <use href={pages} />
      <use href={pages} transform="translate(480 0) scale(-1 1)" />
    </svg>
  );
}
