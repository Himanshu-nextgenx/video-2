import { Details } from "./Details";
import { clock } from "../utils/timing";
import { AbsoluteFill } from "remotion";
import type beats from "../../edit/beats.json";
const orange = "#E46D26";
export function Evidence({
  beat: b,
  frame,
}: {
  beat: (typeof beats)[number];
  frame: number;
}) {
  const id = b.id,
    c = b.cueFrames;
  const on = (n: number) => frame >= c[n];
  const rise = (n: number) =>
    1 - (1 - Math.min(1, Math.max(0, (frame - c[n]) / 32))) ** 3;
  const survey = "IGPC–PRICE  /  Annual Report 2023–24, pp. 45–46";
  const wgc =
    "World Gold Council  /  India Focus Q3 2026, Table 1  ·  3 Nov 2026";
  const bis = "BIS  /  Gold fineness  ·  Illustrative calculation";
  const rbi = "RBI  /  Gold and Silver Collateral Directions  ·  6 Jun 2025";
  const table: Record<string, string[]> = {
    "1.04": [
      "Indian bars and coins eventually made into jewellery",
      "Estimated share",
      "Metals Focus via World Gold Council  ·  Jul 2023",
    ],
    "2.06": ["Household gold purchases", "India   /   Survey sample", survey],
    "2.07": [
      "Households surveyed",
      on(2) ? "43,305" : "India",
      survey,
      on(3) ? "April 2022 – March 2023" : "",
    ],
    "2.08": [
      "Why buy gold?",
      "Jewellery buyers",
      survey,
      on(1) ? "Financial motives stood out among buyers surveyed." : "",
    ],
    "3.01": [
      "Bridal share of India’s gold jewellery market",
      "By weight",
      "World Gold Council  /  Jewellery demand and trade in India  ·  Jan 2023",
    ],
    "4.02": [
      "Estimated gold held by Indian households",
      "23,000–25,000 tonnes",
      "World Gold Council  /  Gold in the financial system  ·  Jul 2023",
    ],
    "6.03": [
      "22K916   /   Fineness",
      on(3) ? "916 of 1,000 parts gold" : "1,000 equal parts",
      bis,
    ],
    "6.04": [
      "Gold equivalent",
      on(2) ? "10 g × 0.916 = 9.16 g" : on(1) ? "10 g × 0.916" : "0.916",
      bis,
    ],
    "6.05": [
      "Sample bill   /   Bangle",
      "Hallmarked jewellery",
      "BIS  /  Common Consumer FAQ  ·  Hallmarked jewellery",
    ],
    "6.08": ["Collateral valuation   /   §18", "Eligible gold content", rbi],
    "6.09": [
      "Before signing",
      "Repayment + interest",
      rbi,
      on(3)
        ? "Default may lead to auction after notice."
        : on(2)
          ? "Check the repayment date."
          : "",
    ],
    "7.02": [
      "India   /   January–September, year on year",
      on(1) ? "Volume −12%     /     INR value +38%" : "Volume −12%",
      wgc,
    ],
    "7.03": ["India   /   January–September", "India Focus · 3 Nov 2026", wgc],
    "7.06": ["India   /   January–September", "Total demand in tonnes", wgc],
    "7.07": [
      "MCX spot benchmark",
      "Demand value ≠ investor return",
      wgc,
      on(1) ? "Market valuation   /   Not a retail receipt" : "",
    ],
    "7.08": ["India   /   January–September", "Selected categories", wgc],
    "8.01": [
      "MCX spot price in rupees   /   November 2026",
      on(2) ? "Monthly change   −14%" : "Opening index   100",
      "World Gold Council  /  India gold market update  ·  17 Dec 2026",
    ],
  };
  if (
    !table[id] ||
    (id === "2.06" && !on(2)) ||
    (id === "2.08" && on(3)) ||
    (id === "3.01" && on(4)) ||
    (id === "4.02" && on(1)) ||
    (id === "6.09" && on(4)) ||
    (id === "7.06" && !on(1))
  )
    return null;
  const [topic, value, source, sub] = table[id];
  function pair(name: string, a: number, d: number, n: number, unit: string) {
    return (
      <div style={{ marginBottom: 34, fontSize: 34 }}>
        {name}
        {[a, d].map((x, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 30,
              marginTop: 12,
            }}
          >
            {2025 + i}
            <div
              style={{
                width: 940,
                borderLeft: "3px solid",
                backgroundColor: "#1717170d",
              }}
            >
              <div
                style={{
                  height: 37,
                  width:
                    (100 / Math.max(a, d)) *
                      (id === "7.02" && i === 1
                        ? a + (d - a) * rise(n)
                        : x * rise(n)) +
                    "%",
                  backgroundColor: i ? orange : "#333",
                }}
              />
            </div>
            <b style={{ opacity: rise(n) }}>
              {x.toLocaleString("en-US")} {unit}
            </b>
          </div>
        ))}
      </div>
    );
  }
  const bridal = id === "3.01",
    low = bridal ? 50 : 40,
    high = bridal ? 55 : 50;
  const opening = id === "1.04";
  const elapsed = frame - c[0];
  const u = Math.max(0, Math.min(1, elapsed / 54));
  const ease = u * u * (3 - 2 * u);
  // Unroll a constant-length circular rim into the heading rule.
  const angle = Math.PI * (1 - ease);
  const rim = Array.from({ length: 161 }, (_, i) => {
    const t = i / 80 - 1;
    const radius = angle
      ? (800 + (Math.PI * 390 - 800) * (1 - ease)) / angle
      : 0;
    const x = 960 + (angle ? radius * Math.sin(t * angle) : 800 * t);
    const y = 120 + (1 - ease) * 30 + radius * (1 - Math.cos(t * angle));
    return x + "," + y;
  }).join(" ");
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F6EEDC",
        color: "#171717",
        padding: "120px 160px",
        fontSize: 42,
        overflow: "hidden",
      }}
    >
      {opening && (
        <svg
          width="1920"
          height="1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <polyline
            points={rim}
            stroke="#a36a20"
            strokeWidth={10 - 6 * ease}
            fill="none"
          />
          <path
            d="M160 210 H1320"
            stroke={orange}
            strokeWidth={5}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - rise(2)}
          />
        </svg>
      )}
      <div
        style={{
          borderTop: opening ? "none" : "3px solid",
          paddingTop: 26,
          opacity: opening ? rise(1) : 1,
        }}
      >
        {topic}
      </div>
      <b
        style={{
          fontSize: 74,
          transform:
            id === "2.07" ? "translateX(" + 30 * rise(1) + "px)" : undefined,
          opacity: opening ? rise(2) : 1,
          margin: "48px 0 56px",
        }}
      >
        {value}
      </b>
      {sub && <div>{sub}</div>}
      {(bridal || id === "1.04") && (
        <>
          <div
            style={{
              display: "flex",
              gap: 3,
              marginTop: 64,
              opacity: opening ? rise(2) : 1,
            }}
          >
            {Array.from({ length: 100 }, (_, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: 134,
                  background:
                    i < low * rise(bridal ? 2 : 3)
                      ? orange
                      : i >= low && i < high && on(bridal ? 2 : 4)
                        ? "repeating-linear-gradient(135deg,#222 0 3px,transparent 3px 8px)"
                        : "#ded7c8",
                }}
              />
            ))}
          </div>
          <b
            style={{
              marginTop: 40,
              fontSize: 70,
              opacity: rise(bridal ? 2 : 4),
            }}
          >
            {low}–{high}%
          </b>
        </>
      )}
      {id === "6.03" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(100,1fr)",
            gap: 3,
            opacity: rise(1),
          }}
        >
          {Array.from({ length: 1000 }, (_, i) => (
            <div
              key={i}
              style={{
                height: 14,
                opacity: rise(1),
                background:
                  i >= 1000 - Math.round(84 * rise(2)) ? "#343434" : "#cc9223",
              }}
            />
          ))}
        </div>
      )}
      {id === "6.08" &&
        ["Stone", "Workmanship"].map((s, i) => (
          <div key={s} style={{ opacity: 1 - rise(i + 1), marginBottom: 40 }}>
            {s}
          </div>
        ))}
      {["7.02", "7.06"].includes(id) &&
        pair("Total demand", 506.4, 443.9, id === "7.02" ? 0 : 2, "t")}
      {["7.02"].includes(id) &&
        pair("Demand value", 4816.5, 6667.2, id === "7.02" ? 1 : 3, "INR bn")}
      {id === "7.08" && (
        <>
          {pair("Bars and coins", 184.4, 167.5, 0, "t")}
          {on(2) && pair("ETF demand · gold equivalent", 19.7, 28.8, 2, "t")}
        </>
      )}
      {id === "8.01" && (
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ opacity: rise(1) }}>Start ● 100</div>
          <div style={{ marginTop: 146, opacity: rise(2) }}>● ≈86 End</div>
        </div>
      )}
      <Details time={clock(b, frame)} />
      <div
        style={{
          marginTop: "auto",
          opacity: opening ? rise(1) : 1,
          fontSize: 31,
          borderTop: "1px solid #aaa",
          paddingTop: 22,
        }}
      >
        {source}
      </div>
    </AbsoluteFill>
  );
}
