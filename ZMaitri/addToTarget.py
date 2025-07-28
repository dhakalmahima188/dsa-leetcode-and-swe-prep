#     Given a sorted array and target, find two numbers that add up to target. opposing pponters
arr =[1,2,4,5,6,8]
target =8
def addToSum (arr,target):
    left = 0
    right = len(arr)-1
    while(left<right):
        if (arr[left]+arr[right]==target): return [left,right]
        elif(arr[left]+arr[right]>target) : right =right-1
        else: left = left+1
print(addToSum(arr,target))