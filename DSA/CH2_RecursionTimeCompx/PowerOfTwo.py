def IsPowerOfTwo(n):
    #Base Case
    if n <= 0:
        return False
    if n == 1:
        return True
    if n % 2 != 0:
        return False
    
    #Recursion Case
    return IsPowerOfTwo(n//2)

# print(IsPowerOfTwo(5))

def IsPowerOfThree(n):
    #Base Case
    if n <= 0:
        return False
    if n == 1:
        return True
    if n % 3 != 0:
        return False
    
    #Recursion Case
    return IsPowerOfThree(n//2)

print(IsPowerOfThree(35))

""" 
Using simple Loop
"""

def IsPowerOfTwo_loop(n):
    
    if n <= 0:
        return False
    while n % 2 == 0:
        n//=2
    return n == 1