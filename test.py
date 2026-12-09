import math

nr_deltagare = 999999999937
antal_kakor = 999999999989
kakor_ellinor = 1000000000000

min = 10000
min_deltagare = 1000
for i in range(nr_deltagare, 1, -1):
    kakor_till_ellinor = antal_kakor % i
    # 4
    if kakor_till_ellinor != 0:
        if math.ceil(kakor_ellinor // kakor_till_ellinor) < min:
            min = (nr_deltagare-i) + math.ceil(kakor_ellinor / kakor_till_ellinor)
            min_deltagare = i
            
    
print(min, min_deltagare)
