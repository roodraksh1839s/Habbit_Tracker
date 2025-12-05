'''121
15651
5005
'''
def isPalindrome(x):
    temp = x
    rev = 0
    
    while temp >0:
        r = temp%10
        temp//=10
        rev = rev*10 + r
        
    return x == rev
print(isPalindrome(122221))