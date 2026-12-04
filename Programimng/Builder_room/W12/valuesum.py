n = int(input())
d = {}
for i in range(n):
    k,v = map(str,input().split())
    d[k]=int(v)
print(d)

m = -199
s = 0
for v in d.values():
    if m < v:
        m = v
    s+=v
print("Total marks",s)
print("Highest marks",m)