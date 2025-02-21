testObj ={
    id : "01"
}
print((id in testObj))

def LongestString(str):
    left = 0
    maxLength =0
    hashMap ={}
    for  right in range(0,len(str)):
        if(str[right] in hashMap):
            left= max(left,hashMap[str[right]]+1)
        hashMap[str[right]] =right
        maxLength = max(maxLength,right-left+1)
    return maxLength
print(LongestString("abcabcbb"))
        

