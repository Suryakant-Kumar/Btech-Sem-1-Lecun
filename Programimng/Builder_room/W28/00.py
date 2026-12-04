# import picture
L1 = [1,2,3]
L2 = L1
L1[0] = 99

print("L2 is now",L2)
print("L1 is L2  :",L1 is L2)
print("Same id :",id(L1)== id(L2))

import copy 
L3 = copy.deepcopy(L1)