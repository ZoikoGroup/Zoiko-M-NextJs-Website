/** x and y are positions on the 665 x 198 dotted map in lib/worldMap.ts. */
export const headquarters = [
  { city: "Sacramento", role: "Global Headquarters", place: "California, United States", x: 85, y: 48 },
  { city: "London", role: "European Headquarters (UK)", place: "United Kingdom", x: 314, y: 22 },
  { city: "Bengaluru", role: "Pan-Asian Headquarters", place: "India", x: 463, y: 97 },
  { city: "Johannesburg", role: "Pan-African Headquarters", place: "South Africa", x: 369, y: 172 },
];

/** Routes start in London. `city` is the headquarters at the other end. */
export const routes = [
  { city: "Sacramento", path: "M314 22Q200 3 85 48" },
  { city: "Bengaluru", path: "M314 22Q395 18 463 97" },
  { city: "Johannesburg", path: "M314 22Q352 62 369 172" },
];
