# n = int(input())
# total = 0
# for i in range(1,n+1,2):
#     total+=i
# print(total)
# n = int(input())
# total = 0
# for i in range(0,n+1,2):
#     total+=i
# print(total)

# n = int(input())
# i = 1
# while i < n+1:
#     print(i,end=" ")
#     i+=2

# n = int(input())
# i = 2
# while i < n+1:
#     if i > 2:
#         print(" ",end="")
#     print(i,end="")
#     i+=2

# r = int(input())
# c = int(input())
# m = 1
# for i in range(1,r+1):
#     for j in range(1,c+1):
#         if j > 1:
#             print(" ",end="")
#         print(m,end="")
#         m+=1
#     print()

# n = int(input())
# prices = list(map(int,input().split()))
# a = []
# b = 0
# c = 0

# for i in range(n):
#     if prices[i]>100:
#         a.append(prices[i])
#     if prices[i]<=50:
#         b+=1
#     c += prices[i]
# if len(a)==0:
#     a.append(None)
# print(*a)
# print(b)
# print(c)
# dp = c
# if c > 1000:
#     dp = c- (c*0.1)
# print(f"{dp:.2f}")

