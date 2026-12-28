/**
 * Verified computer science and software engineering facts for the `random` command.
 */
export const DEV_FACTS = [
  'The first computer programmer is widely credited to be Ada Lovelace, who wrote an algorithm for Charles Babbage’s Analytical Engine in 1843.',
  'The term "bug" became popularized in computing in 1947 after engineers taped a real moth out of a relay inside the Harvard Mark II.',
  'Git was created by Linus Torvalds in 2005 over the course of roughly two weeks to manage Linux kernel development.',
  'The Unix epoch begins on January 1, 1970 at 00:00:00 UTC.',
  'HTTP status code 418 ("I’m a teapot") was defined in RFC 2324 as an April Fools’ joke in 1998 and remains widely recognized by developers.',
  'The first computer mouse prototype was built in 1964 by Douglas Engelbart and Bill English out of wood with two metal wheels.',
  'The QWERTY keyboard layout dates back to the 1870s for Sholes and Glidden mechanical typewriters, long before electronic computers.',
  'The Apollo 11 guidance computer had roughly 72 KB of read-only memory (core rope memory) and about 4 KB of erasable RAM.',
  'Grace Hopper led the team behind the first compiler (A-0) in the early 1950s, turning human-readable code into machine instructions.',
  'UTF-8 is backwards-compatible with ASCII, so any valid ASCII text is automatically valid UTF-8.',
  'Bjarne Stroustrup began developing C++ in 1979 as "C with Classes" at Bell Labs.',
  'The concept of "rubber duck debugging" comes from the 1999 book The Pragmatic Programmer: explaining code line-by-line often reveals the flaw.',
];

export function getRandomDevFact(previousFact = null) {
  if (DEV_FACTS.length <= 1) return DEV_FACTS[0] ?? '';

  const candidates = previousFact
    ? DEV_FACTS.filter((fact) => fact !== previousFact)
    : DEV_FACTS;

  return candidates[Math.floor(Math.random() * candidates.length)];
}
