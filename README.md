# Recursion — Is Palindrome

A recursive function that checks whether a word is a palindrome.

## Definition

A word is a palindrome if it reads the same forwards and backwards.  
Examples: `gag`, `kayak`, `php`, `radar`, `level`, `madam`

## Recursive Logic

```
isPalindrome(word):
  if word.length <= 1  → true          (base case)
  if first ≠ last      → false         (stop)
  else                 → isPalindrome(word[1..-2])  (recurse on inner)
```

### Trace: `"radar"`
```
isPalindrome("radar")
  r == r → isPalindrome("ada")
    a == a → isPalindrome("d")
      length 1 → true ✅
```

### Trace: `"hello"`
```
isPalindrome("hello")
  h ≠ o → false ❌
```

## Run

```bash
node palindrome.js
```
