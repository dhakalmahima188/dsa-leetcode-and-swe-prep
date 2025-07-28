# check palindrome opposing pointers
str = "ababXXbaba"
def checkPalindrome(str):
    left = 0
    right =len(str)-1
    while(left<right):
        if(str[left]==str[right]) :
            left+=1
            right-=1
        else:
            return False
    return True
    
print(checkPalindrome(str))


