def reverse(num):
    # l = []
    while num>0:
        r = num%10
        print(r, end=" ")
        num//=10
    
print(reverse(2005))