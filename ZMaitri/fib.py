

def genf(n):
    i=0
    a=0
    b=1
    while(i<n):
        c=a+b
        yield c
        a,b=b,c
        i+=1
f1 = genf(10)
for x in range(0,5):
    print(next(f1))
