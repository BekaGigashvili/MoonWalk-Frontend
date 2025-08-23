for i in range(1,51):
    s = str(i)
    if i < 10:
        s = "0" + str(i)
    print("/render/00" + s + ".png")