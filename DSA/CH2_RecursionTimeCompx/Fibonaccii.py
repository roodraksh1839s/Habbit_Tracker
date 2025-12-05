class Solution():    
    def fib(self, n: int) -> int:
        # Base Case
        if n ==0 or n==1:
            return n
        #Recursive Case
        return self.fib(n-1)+self.fib(n-2)
# sln = Solution()
# print(sln.fib(5))

def Trifib(n):
        # Base Case
        if n ==0 or n==1:
            return n
        #Recursive Case
        return Trifib(n-1)+Trifib(n-2)+Trifib(n-3)
print(Trifib(5))