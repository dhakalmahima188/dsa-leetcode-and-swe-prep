class Soultion:
    def FindMin(self,nums):
        l = 0
        r = len(nums)-1
    
        while(l<r):  
            if(nums[l]<nums[r]): 
                return nums[l]
            mid = (l+r)//2
            if(nums[r]>nums[mid]):
                r = mid     
            else:
                l=mid+1   
            print({l,r,mid})
        return nums[l]
s1= Soultion()
print(s1.FindMin([5,6,7,8,2,3,4]))