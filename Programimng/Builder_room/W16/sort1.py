data = [
    ["Anshika",99,4.7],
    ["Rahul",90,5.0],
    ["Rahul",24,4.9],
    ["Rachit",100,2.5],
    ["Harsh",88,4.9],
    ["Harshita",76,3.9]
]

def myfunc(n):
    return [n[1],n[2],n[0]]

s = sorted(data,key = myfunc)

print(s)



f = [8,1,7,3,10,6,9]

def func(n):
    if n%2==0:
        return [0,n]
    else :
        return [1,n * -1]
g = sorted(f,key=func)
print(g)