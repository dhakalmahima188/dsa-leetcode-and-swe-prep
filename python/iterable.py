class MyIter :
    def __init__(self,start,end):
        self.start = start
        self.end = end
        
    def __next__(self):
        if  self.start>=self.end:
            raise StopIteration
        current = self.start
        self.start+=1
        return current

    def __iter__(self):
        return self
            
    
c1= MyIter(1,10)

for i in c1:
    print(i)
    try:
     print(c1.__next__())
    except StopIteration :
        pass

nums = [1,2]
print(dir(nums))
print(nums.__iter__())

nums =[2,3,4]
iter1 = iter(nums)
print(dir(iter1))
print(next(iter1))