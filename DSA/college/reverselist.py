# def reverse(list):
    
#     n = len(list)
#     reversed_list = []
    
#     for i in range(n):
        
#         # reversed_list = list[i] + reversed_list
#         print(list[i])
        
#     return reversed_list
# print(reverse([1, 2, 3, 8, 5]))


num = [1,2,3,4]

rev = []

for i in num:
    rev = [i] +rev
print(rev)    