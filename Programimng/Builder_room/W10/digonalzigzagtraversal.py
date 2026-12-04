# Write your reference solution here
r, c = map(int, input().split())

m = []
row = 0
while row < r:
    m.append(list(map(int, input().split())))
    row += 1

d = 0
l=[]
while d<=r+c-2:
        if d%2==0:
            i = r-1
            while i >= 0:
                j = d-i
                if j>=0 and j<c:
                        l.append(m[i][j])
                i-=1
        else:
            i  = 0
            while i < r:
                j = d-i
                if j>=0 and j<c:
                        l.append(m[i][j])
                i+=1
        d+=1
print(" ".join(map(str,l)))