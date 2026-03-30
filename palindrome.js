/**
 * Checkpoint: Recursion — Is Palindrome
 *
 * A palindrome reads the same forwards and backwards.
 * Examples: gag, kayak, php, radar
 *
 * Approach (recursive):
 *   - Compare the first and last characters
 *   - If equal → recurse on the inner substring (strip both ends)
 *   - If not equal → not a palindrome
 *   - Base case: empty string or single character → is a palindrome
 */

/**
 * Recursively checks whether a word is a palindrome.
 *
 * @param {string} word - The word to test
 * @returns {boolean} - true if palindrome, false otherwise
 */
function isPalindrome(word) {
  // Base case: empty string or single character
  if (word.length <= 1) {
    return true;
  }

  // Compare the first and last characters
  const first = word[0];
  const last  = word[word.length - 1];

  if (first !== last) {
    // Characters differ — not a palindrome, stop recursion
    return false;
  }

  // Characters match — recurse on the inner substring
  const inner = word.slice(1, word.length - 1);
  return isPalindrome(inner);
}


// ─── Tests ────────────────────────────────────────────────────────────────────

const testCases = [
  // Palindromes from the spec
  { word: "gag",   expected: true  },
  { word: "kayak", expected: true  },
  { word: "php",   expected: true  },
  { word: "radar", expected: true  },
  // Edge cases
  { word: "a",     expected: true  },  // single character
  { word: "",      expected: true  },  // empty string
  { word: "level", expected: true  },
  { word: "madam", expected: true  },
  // Not palindromes
  { word: "hello", expected: false },
  { word: "world", expected: false },
  { word: "node",  expected: false },
];

console.log("Palindrome Checker — Recursive\n");
console.log("Word".padEnd(10), "Expected".padEnd(12), "Got".padEnd(10), "Status");
console.log("-".repeat(44));

let passed = 0;
for (const { word, expected } of testCases) {
  const result = isPalindrome(word);
  const status = result === expected ? "✅ PASS" : "❌ FAIL";
  if (result === expected) passed++;
  console.log(
    (word || '""').padEnd(10),
    String(expected).padEnd(12),
    String(result).padEnd(10),
    status
  );
}

console.log(`\n${passed}/${testCases.length} tests passed.`);

module.exports = { isPalindrome };
