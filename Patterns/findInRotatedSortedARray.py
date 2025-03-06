class Soultion:
    def FindMin(self,nums,target):
        l = 0
        r = len(nums)-1
    
        while(l<=r): 
            mid = (l+r)//2
            
            # sorted cha left..
            if(nums[mid]==target): return mid
            if(nums[l]<=nums[mid]):
                if(nums[l]<=target<nums[mid]):
                    r = mid-1
                else :
                    l = mid +1
       
            else :
                if(nums[mid]<target<=nums[r]):
                    l = mid+1
                else:
                    r = mid-1
        return -1
                
s1= Soultion()
nums = [5,1,3]
for i in nums:
    print(i,s1.FindMin(nums,i))
    
