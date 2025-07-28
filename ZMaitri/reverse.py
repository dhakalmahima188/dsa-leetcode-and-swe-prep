def reverse(demo):
    left= 0
    right = len(demo)-1
    target=''
    while(left<=right):
        target+=demo[right]
        right-=1

    return target


print(reverse('demo'))