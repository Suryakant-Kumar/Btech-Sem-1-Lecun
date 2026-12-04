student = {}
saved = open("roster.txt")
for line in saved:
    roll,name = line.strip().split(",")
    student[roll]=name
saved.close()

while True:
    roll = input("Roll Number (blank to stop): ")
    if roll == "":
        break
    student[roll] = input("Name: ")

saved = open("roster.txt","w")
for roll in student:
    saved.write(f"{roll},{student[roll]}\n")

print(student)
print("on roster:",len(student))