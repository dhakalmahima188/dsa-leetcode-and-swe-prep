def subs(str):
    n= len(str)
    subs =[]
    for i in range(n):
        for j in range(i+1,n+1):
            print(str[i:j])
            subs.append(str[i:j])
           
    return subs
print(subs("abc"))








            