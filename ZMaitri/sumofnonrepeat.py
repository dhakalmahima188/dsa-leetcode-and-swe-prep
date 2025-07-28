str =[1,1,1,3,4,1,1,2]
def longestSubstring(str):
    left = 0
    right =0
    hashMap={}
    maxLength=0
    maxSubstring = 0
    while(right<len(str)):
        print(maxLength,maxSubstring,left,right,hashMap)
        if(str[right] in hashMap):
            left =max(left,hashMap[str[right]]+1)
        hashMap[str[right]] = right
        if(maxLength<(right-left+1)):
         maxLength = right-left+1
         maxSubstring=sum(str[left:right+1])
        right+=1
    return {maxLength,maxSubstring}
print(longestSubstring(str))