def positiveNegative(num):
    
    n = len(num)
    positive = []
    negative = []
    
    for i in range(n):
        if num[i] >= 0:
            positive.append(num[i])
        else:
            negative.append(num[i])
    return positive, negative

print(positiveNegative([2, -3, 4, -1, 0, -5, 6]))