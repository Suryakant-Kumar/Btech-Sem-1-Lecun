with open("x.py","w") as f:
    f.write('''
try:
    with open("new.txt", "x") as f:
        f.write("hello")
except FileExistsError:
    print("File already exists, not overwriting!")
        ''')
print("done")