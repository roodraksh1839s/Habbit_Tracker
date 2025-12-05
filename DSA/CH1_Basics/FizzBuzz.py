'''
We have to write a code to traverse a given list containing the n no. of elemnets 
print Fizz if element is divisible by 3
print Buzz if element is divisible by 5
print FizzBuzz if the number is divisible by 3 and 5 both
print str(element) if it's not divisible by any of the number
'''

class Solution():
    def FizzBuzz(self, n):
        ans =[]
        for i in range(1,n+1):
            if i%3==0 and i%5==0:
                ans.append("FizzBuzz")
            elif i%3 == 0 :
                ans.append("Fizz")
            elif i%5 == 0:
                ans.append("Buzz")
            else:
                ans.append(str(i))
        return ans

sln = Solution()

answer = sln.FizzBuzz(25)
print(answer)