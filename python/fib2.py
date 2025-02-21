def fib (n):
    a=0
    b=1
    i=0
    while i<n:
        a,b=b,a+b
        i+=1
        print(a)
fib(5)

def genfib (n):
    a=0
    b=1
    i=0
    while i<n:
        a,b=b,a+b
        yield a
        i+=1
     
f1=genfib(5)
for i in f1 :
    print(i)