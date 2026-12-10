const beneficiaries = [
  "Academic institutions",
  "Independent researchers",
  "Non-profit organizations",
  "Business owners",
  "Government agencies",
];

const Row = ({ hidden }) => (
  <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
    {beneficiaries.map((name) => (
      <li
        key={name}
        className="flex items-center whitespace-nowrap font-display text-lg font-medium text-ink sm:text-xl"
      >
        <span className="px-6 sm:px-9">{name}</span>
        <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-primary" />
      </li>
    ))}
  </ul>
);

const BrandsLogo = () => {
  return (
    <section
      aria-labelledby="beneficiaries-title"
      className="border-y border-line py-8"
    >
      <h2
        id="beneficiaries-title"
        className="container mb-5 font-sans text-sm font-normal text-muted"
      >
        Who we work with
      </h2>
      <div className="marquee overflow-hidden">
        <div className="marquee-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
};

export default BrandsLogo;
