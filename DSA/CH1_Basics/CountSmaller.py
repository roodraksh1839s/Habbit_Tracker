'''How many numbers are smaller than the current number'''
class Solution():
    def CountSmallerThanCurrent(self, nums) -> int:
        ans =[]
        for i in nums:
            c = 0
            for j in nums:
                if j<i:
                    c+=1
            ans.append(c)
        return ans
            
sln = Solution()
print(sln.CountSmallerThanCurrent([4,88,53,5,45,32,19,0,22]))