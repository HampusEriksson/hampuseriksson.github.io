

sum = 0


for i in range(1, 401000):
    
    if i**2 % 2 == 1:
        sum += i**2
        
print(sum)