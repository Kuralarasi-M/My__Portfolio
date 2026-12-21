import "./stars.css";

const STARS = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  x: Math.random(),
  y: Math.random(),
  delay: `${(Math.random() * 4).toFixed(2)}s`,
  scale: (Math.random() * 0.6 + 0.7).toFixed(2),
}));

export default function Stars() {
  return (
    <div className="stars-wrapper" aria-hidden="true">
      {STARS.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            ["--x" as string]: star.x,
            ["--y" as string]: star.y,
            animationDelay: star.delay,
            transform: `scale(${star.scale})`,
          }}
        />
      ))}
    </div>
  );
}
