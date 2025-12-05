""" 
Greatest Common Divisor (GCD) of two numbers using recursion.
OR
Highest Common Factor (HCF) of two numers using recursion
"""

def gcd(a, b):
    # Base Case
     if b == 0:
         return a
     return gcd(b, a%b)
 
def lcm(a, b):
    return (a*b)//gcd(a,b)