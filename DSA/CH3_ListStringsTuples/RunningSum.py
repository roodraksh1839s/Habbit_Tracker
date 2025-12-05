# Prefix sum OR Running Sum

def runningSum(num):
    n = len(num)
    
    ans = []
    ans.append(num[0])
    
    for i in range(1,n):
        x = ans[i-1] + num[i]
        ans.append(x)
    return ans

print(runningSum([2,1,3,4,5]))