arr =[2, 1, 5, 1, 3, 2]
k = 3

def slidingWindow(arr,k):
    win_sum = sum(arr[:k])
    max_sum = win_sum
    for  i in range(k,len(arr)):
        win_sum += arr[i] - arr[i-k]
        max_sum = max(win_sum,max_sum)
    return max_sum

print(slidingWindow(arr,k))
    

