// ──────────────────────────────────────────────────
// Link        https://www.hackerrank.com/contests/web-design-javascript/challenges/remove-character-at-a-given-position/problem?isFullScreen=true
// Problem     Remove Character at a Given Position
// Difficulty  Easy
// Subdomain   N/A
// Platform    HackerRank
// Language    javascript
// Status      Accepted
// Submitted   2026-08-08, 09:07 a.m.
// Technique   string-slicing-with-index-offset
// Time        O(N)
// Space       O(N)
// Insight     The implementation incorrectly treats the input position as 1-based by adding one to the index, which shifts the target character removal by one position.
// Interview   Before: "I will use substring to remove the character at the given index." After: "The current implementation uses O(N) time and space, but it incorrectly offsets the index by one, failing the 0-based indexing requirement specified in the problem statement."
// Pitfalls    (1) The code incorrectly adds one to the input position, violating the 0-based indexing requirement.  (2) The logic fails to correctly identify the character to remove because it shifts the target index by one.  (3) The input parsing assumes the string and integer are on separate lines, which may fail if the input format varies.
// ──────────────────────────────────────────────────

function processData(input) {
    const lines = input.trim().split("\n");

    const str = lines[0];
    const pos = parseInt(lines[1], 10);

    // Convert 1-based position to 0-based index
    const index = pos + 1;

    if (index < 0 || index >= str.length) {
        console.log("Invalid position");
        return;
    }

    const result = str.substring(0, index) + str.substring(index + 1)

    console.log(result);

} 

process.stdin.resume();
process.stdin.setEncoding("ascii");
_input = "";
process.stdin.on("data", function (input) {
    _input += input;
});

process.stdin.on("end", function () {
   processData(_input);
});
