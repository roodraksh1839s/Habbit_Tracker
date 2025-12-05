class Solution():
    def kidsWithCandies(self, candies: list[int], extraCandies: int) -> list[bool]:
        maxCandies = max(candies)
        ans = []
        
        for i in candies:
            if (i+extraCandies)>=maxCandies:
                ans.append(True)
            else:
                ans.append(False)
        return ans
    
 # Second Approach
def second(candies: list[int], extraCandies: int): 
    maxCandies = max(candies) 
    return [(i+extraCandies)>=maxCandies for i in candies]

print(second([4,2,3,8,1],5))