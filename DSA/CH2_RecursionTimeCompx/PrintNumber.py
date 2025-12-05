def printNumber(i,n):
    # Base Case
    if i > n:
        return
    
    #Recursive Case
    print(i, end=" ")
    printNumber(i+1, n)

printNumber(1, 10)