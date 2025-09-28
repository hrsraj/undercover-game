// Simple pair bank; replace/expand with a large JSON later.
// Keep India-friendly common pairs.
export const DEFAULT_PAIRS: { civilian: string; undercover: string }[] = [
  { civilian: "Mango", undercover: "Guava" },
  { civilian: "Apple", undercover: "Pear" },
  { civilian: "Strawberry", undercover: "Cherry" },
  { civilian: "Cloud", undercover: "Fog" },
  { civilian: "Tea", undercover: "Coffee" },
  { civilian: "Train", undercover: "Metro" },
  { civilian: "Taxi", undercover: "Auto" },
  { civilian: "Chair", undercover: "Stool" },
  { civilian: "Burger", undercover: "Pizza" },
  { civilian: "River", undercover: "Stream" },
  { civilian: "Cat", undercover: "Dog" },
  { civilian: "Sun", undercover: "Moon" },
  { civilian: "Pen", undercover: "Pencil" },
  { civilian: "Rice", undercover: "Roti" },
  { civilian: "Lassi", undercover: "Buttermilk" },
  // add more pairs...
];

export function generatePairWords() {
  const idx = Math.floor(Math.random() * DEFAULT_PAIRS.length);
  return DEFAULT_PAIRS[idx];
}
