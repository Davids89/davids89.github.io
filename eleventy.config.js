export default function () {
  // Only src/ is built, so docs/ and mockups/ never reach the output.
  return { dir: { input: "src", output: "_site" } };
}
