import { mapDots } from "./map-dots";

type Point = readonly [number, number];

const valencia: Point = [183.7, 436.2];
const kosice: Point = [468, 266.4];
/** Bratislava, Prague, Vienna and Budapest */
const otherCities: Point[] = [
  [413.4, 277.7],
  [378.1, 238.9],
  [403.7, 276.5],
  [438.8, 290.4],
];

function arc([x1, y1]: Point, [x2, y2]: Point, height: number) {
  const middleX = (x1 + x2) / 2;
  const middleY = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * height;
  return `M${x1} ${y1} Q${middleX.toFixed(1)} ${middleY.toFixed(1)} ${x2} ${y2}`;
}

export function EcosystemMap({ label }: { label: string }) {
  return (
    <div className="map" role="img" aria-label={label}>
      <svg viewBox="52 6 472 503" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <marker
            id="map-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="4"
            markerHeight="4"
            orient="auto-start-reverse"
          >
            <path
              d="M1 1L9 5L1 9"
              fill="none"
              stroke="var(--clay)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>
        <g className="dots">
          <path className="d" d={mapDots.land} />
          <path className="es" d={mapDots.spain} />
          <path className="sk" d={mapDots.slovakia} />
        </g>
        <g>
          {otherCities.map((city) => (
            <path key={city[0]} className="arc" d={arc(valencia, city, 0.22)} />
          ))}
          <path
            className="arc main"
            d={arc(valencia, kosice, 0.32)}
            markerStart="url(#map-arrow)"
            markerEnd="url(#map-arrow)"
          />
        </g>
        {otherCities.map(([x, y]) => (
          <circle key={x} className="city" cx={x} cy={y} r="3" />
        ))}
        <circle
          className="pulse"
          cx={valencia[0]}
          cy={valencia[1]}
          r="7"
          style={{ transformOrigin: `${valencia[0]}px ${valencia[1]}px` }}
        />
        <circle className="city" cx={valencia[0]} cy={valencia[1]} r="5.5" />
        <text x={valencia[0] + 13} y={valencia[1] + 20}>
          Valencia
        </text>
        <circle className="city" cx={kosice[0]} cy={kosice[1]} r="5.5" />
        <text x={kosice[0]} y={kosice[1] - 16} textAnchor="middle">
          Košice
        </text>
      </svg>
    </div>
  );
}
