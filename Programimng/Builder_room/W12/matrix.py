# n = int(input())
# for i in range(n):
#     s = 0
#     s=sum(list(map(int,input().split())))
#     print(s, end = " ")
# print()



n = int(input())
s = 0
m = []
for i in range(n):
    row = list(map(int,input().split()))
    m.append(row)

print("-----------------")
for i in m:
    s = 0
    for j in i[::-1]:
        print(j,end=" ")
    print()
