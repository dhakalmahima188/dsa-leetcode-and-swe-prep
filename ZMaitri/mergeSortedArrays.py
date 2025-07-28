"""
    QUESTION 4: Merge Sorted Array
    Merge nums2 into nums1 in-place (nums1 has enough space).
    
    Example: nums1 = [1,2,3,0,0,0], nums2 = [2,5,6] → [1,2,2,3,5,6]
"""

def mergeSorted(a1,a2):
    left_a2=0
    right_a1= len(a1)
    right_a2=len(a2)+right_a1
    while(right_a1<right_a2):
        a1.append(a2[left_a2])
        left_a2+=1
        right_a1+=1
    return a1
print(mergeSorted(a1= [1,2,3,0,0,0], a2 = [2,5,6] ))

def mergesort(nums1,nums2):
  i=0
  j=0
  k=0

  finalLength = len(nums1)
  while(k<finalLength):
        if(nums1[i]>nums2[j]):
            nums1[k]=nums2[j]
            print("j",nums2[j],j,nums1[i],nums1)
            j+=1
        else:
            nums1[k]=nums1[i]
            print("i",nums1[i],i,nums1[i],nums1)
            i+=1
        
        k+=1
  return nums1
print(mergesort(nums1 = [1,2,3,0,0,0], nums2 = [1,5,6] ))

