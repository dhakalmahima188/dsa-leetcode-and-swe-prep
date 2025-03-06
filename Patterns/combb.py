def generate_combinations(s, index=0, current=""):
    # Base case: if we've reached the end of the string, print the current combination
    if index == len(s):
        # Optionally, skip printing the empty string if not needed
        if current:
            print(current)
        return
    
    # Recursive call without including the current character
    generate_combinations(s, index + 1, current)
    
    # Recursive call including the current character
    generate_combinations(s, index + 1, current + s[index])

# Example usage:
input_string = "abc"
generate_combinations(input_string)
