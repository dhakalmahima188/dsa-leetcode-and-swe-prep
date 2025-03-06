def generate_permutations(s, left, right, results):
    # Base case: if the left index equals the right index,
    # we have a complete permutation.
    if left == right:
        results.append(''.join(s))
    else:
        for i in range(left, right):
            # Swap the current element with the element at the left index.
            s[left], s[i] = s[i], s[left]
            # Recursively generate permutations with the next index.
            generate_permutations(s, left + 1, right, results)
            # Backtrack: Swap back to restore the original configuration.
            s[left], s[i] = s[i], s[left]

# Example usage:
input_string = "abc"
results = []
# Convert the string to a list for easy swapping.
generate_permutations(list(input_string), 0, len(input_string), results)
print(results)
