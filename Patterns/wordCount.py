paragraph ="""
Its me mahima dhakal"""
hashMap = {}

def ParaGraphCount(para):
    for i in para :
        if( i in hashMap):
            hashMap[i]+=1
        else:
            hashMap[i] = 1
        
    return hashMap
print(ParaGraphCount(paragraph))

def ReadFromFile(filename):
   with open(filename,'w+') as f :
    f.writelines(["Hey QUEUE !!","UFF"])
    f.seek(0)
    content = f.read()
   return content

print(ReadFromFile('text.txt'))
        
    
    