// The data
const data = [
  { name: "A", value: 1 },
  { name: "B", value: 5 },
  { name: "C", value: 8 },
  { name: "D", value: 10 },
];

// The drawing area
const width = 600;
const height = 360;
const margin = { top: 20, right: 20, bottom: 40, left: 40 };

// Places SVG inside of the 'chart' div
const svg = d3
  .select("#chart")
  .append("svg")
  .attr("viewBox", `0 0 ${width} ${height}`) // Positions SVG on the drawing area corner
  .attr("role", "img") // role and aria-label are for screen readers
  .attr("aria-label", "Bar chart of values for categories A to D");

// Places data labels (names) on X pixel positions
const x = d3
  .scaleBand()
  .domain(data.map((d) => d.name))
  .range([margin.left, width - margin.right]) // Spreads labels to drawing area
  .padding(0.3); // Gap between bars

// Maps data numerical values to Y heights (number to number)
const y = d3
  .scaleLinear()
  .domain([0, d3.max(data, (d) => d.value)]) // Runs from 0 to highest value in data
  .nice() // Rounds the axis
  .range([height - margin.bottom, margin.top]);

// X axis
svg
  .append("g")
  .attr("transform", `translate(0,${height - margin.bottom})`)
  .call(d3.axisBottom(x)); // Generates the ticks, labels, and lines on the X scale

// Y axis
svg
  .append("g")
  .attr("transform", `translate(${margin.left},0)`)
  .call(d3.axisLeft(y));

// The bars 
// * In SVG, rects are positioned by their top-left corner
svg
  .selectAll(".bar")
  .data(data)
  .join("rect") // Creates a <rect> for every item in the data
  .attr("class", "bar") // Assigns bar as class so that it can be styled by CSS
  .attr("x", (d) => x(d.name)) // The left edge ??
  .attr("y", (d) => y(d.value)) // The top edge ??
  .attr("width", x.bandwidth()) // Width from the X scale
  .attr("height", (d) => y(0) - y(d.value)) // Distance from baseline to top of bar
  .attr("rx", 3); // corner radius

  // The value labels on top of each bar
svg
  .selectAll(".label")
  .data(data)
  .join("text") // Similarly, creates <text> for every data item
  .attr("class", "label")
  .attr("x", (d) => x(d.name) + x.bandwidth() / 2) // Centers the label to each rect
  .attr("y", (d) => y(d.value) - 6)
  .text((d) => d.value);

