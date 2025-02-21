def generators (start,end):
    current = start
    while current <= end :
        yield current
        current+=1
    
gen1 = generators(1,6)
print(next(gen1))
for i in gen1:
    print(i)
    

