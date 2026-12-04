n = int(input())
i = 0
m = []
while i < n:
    m.append(list(map(int,input().split())))
    i+=1
# print(m)
print("-----------------------")
i = 0 
while i < n:
    k = 0
    while k < i:
        print(" ",end =" ")
        k+=1
    j = i
    while j < n:
        print(m[i][j],end=" ")
        j+=1
    print()
    i+=1