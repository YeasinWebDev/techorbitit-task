
const TrustedIcon= ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 70 70"
      className={className}
      fill="none"
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M11.9 48.2L28.4 38.3M41.6 31.7L58.1 21.8M35 11.9V28.4M35 41.6V58.1M11.9 21.8L28.4 31.7M41.6 38.3L58.1 48.2"/>
        <path d="M63.05 25.1V43.25M39.95 63.05L58.1 53.15M10.25 53.15L30.05 63.05M6.95 44.9V25.1M10.25 16.85L30.05 6.95M59.75 16.85L39.95 6.95"/>
        <circle cx="35" cy="7" r="5" />
        <circle cx="35" cy="63.05" r="5" />
        <circle cx="7" cy="20.15" r="5" />
        <circle cx="63.05" cy="20.15" r="5" />
        <circle cx="63.05" cy="49.85" r="5" />
        <circle cx="7" cy="49.85" r="5" />
        <polygon points="35,27.575 41.6,31.287 41.6,38.712 35,42.425 28.4,38.712 28.4,31.287" />
      </g>
    </svg>
  );
};

export default TrustedIcon;
