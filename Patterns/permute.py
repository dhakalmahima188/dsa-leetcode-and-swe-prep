
def getPerms(str,idx=0,result=[]):
        if( idx == len(str)): 
            result.append(str[:])
            print(result)
        for i in range(idx,len(str)):
            print(i,idx,str[i],str[idx])
            str[idx],str[i]=str[i],str[idx]
            getPerms(str,idx+1,result)
            str[i],str[idx]=str[idx],str[i]
        return result
    
print("RESULT",getPerms([1,2,3]))

def stringPerms(stringPerm,idx=0,result=[]):
        str = list(stringPerm)
        if( idx == len(str)): 
            result.append("".join(str[:]))
            print(result)
        for i in range(idx,len(str)):
            print(i,idx,str[i],str[idx])
            str[idx],str[i]=str[i],str[idx]
            stringPerms(str,idx+1,result)
            str[i],str[idx]=str[idx],str[i]
        return result
    
print("RESULT",stringPerms("abc"))