"""
    QUESTION 3: Remove Duplicates from Sorted Array
    Remove duplicates in-place, return new length.
    
    Example: [1,1,2] → 2, array becomes [1,2,_]
"""

def RemoveDuplicate(arr):
    left = 0
    right = len(arr)-1
    hashMap ={}
    while(left<=right) :
        try:
                    hashMap[arr[left]] = hashMap[arr[left]]+1
                    left+=1
           
        except:
               hashMap[arr[left]] =0
               left+=1
                
    return hashMap.keys()
print(RemoveDuplicate([1,1,2]))

def removeDuplicatFromSorted(arr):
    left= 0
    right =len(arr)-1
    finlength = 1
    while(left<right):
            if(arr[left+1]==arr[left]):
                    left+=1
            else:
                    finlength+=1
                    left+=1
    return finlength
print(removeDuplicatFromSorted([1,1,2,2,3]))


                     
                     
                     
              
        
    

   