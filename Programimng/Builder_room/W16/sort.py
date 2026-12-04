l = [3,1,9,2,0,7]
# L = sorted(l)
L = sorted(l,reverse=True)
print(L)
print(l) # yeh change nhi ho rha but sorted(l) clone bana ke return kr deta hai 
m = l[:]

m.sort() # yeh existing list ko he sort kr deta hai aka -- Inplace Sorting 


# print("abcd" < "abe")4
print({1,2,3}<{3,2})


def myfunc(n):
    duration = n[1]-n[0]
    return [duration,n[0]]


l = [[2,5],[6,7],[6,8],[2,4],[5,7],[10,12]]
L = sorted(l,key = myfunc)
print(L)