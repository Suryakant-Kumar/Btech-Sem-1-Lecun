try:
    with open("new.txt", "x") as f:
        f.write("hello")
except FileExistsError:
    print("File already exists, not overwriting!")
        