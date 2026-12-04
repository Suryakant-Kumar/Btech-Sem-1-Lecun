n = int(input())
i = 0
m = []
while i < n:
    m.append(list(map(int,input().split())))
    i+=1
print("------------")
# j = 0
# t = []
# while j < n:
#     i = n-1
#     row = []
#     while i >=0:
#         row.append(" ".join(str(m[i][j])))
#         i-=1
#     print(" ".join(row))
#     j+=1
# print(t)
i = n-1
while i >=0:
    j = n-1
    row = []
    while j >=0:
        row.append(" ".join(str(m[i][j])))
        j-=1
    print(" ".join(row))
    i-=1
