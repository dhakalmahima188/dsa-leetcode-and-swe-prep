def generate_combinations_iterative(s):
    result = []
    # Each stack element is a tuple: (start_index, current_combination)
    stack = [(0, "")]
    
    while stack:
        index, path = stack.pop()
        print("index",index,path)
        # Add the current combination if it's not empty.
        if path:
            # print("path",path)
            result.append(path)
        # For each possible next character, push a new state onto the stack.
        for i in range(index, len(s)):
            print(stack,(i + 1, path + s[i]),result,len(result))
            stack.append((i + 1, path + s[i]))
    
    return result

# Example usage:
combinations = generate_combinations_iterative("abc")
print("All combinations:", combinations)
