d = {101: "Surya",102: "Devang"}
d[103] = "Shubham"

print(d.items())

for k,v in d.items():
    print(k, "==>" , v)
print(d.keys())
print(d.values())

for i in d.keys():
    print(i)

for i in d.values():
    print(i)