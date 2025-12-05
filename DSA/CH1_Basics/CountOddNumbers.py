class Solution:
    def countOdds(self, low:int,high:int) -> int:
        return (high+1)//2 - (low//2)
    
sln = Solution()

print(sln.countOdds(6,100))
