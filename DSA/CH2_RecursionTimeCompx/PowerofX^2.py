""" 
2^10 = (2^5)^2
2^5 = (2^2)^2 * 2
2^2 = (2^1)^2
2^1 = (2^0)^2 * 2
2^0 = 1
"""

""" 
X^n = if n is even => (X^(n/2))^2
     if n is odd  => (X^(n//2))^2 * X
"""

def findPow(x ,n):
    #Base Case
    if n == 0:
        return 1
    #Recursive Case
    a = findPow(x, n//2)
    if n%2 == 0:
        return a*a
    else:
        return a*a*x
    
print(findPow(2,10))