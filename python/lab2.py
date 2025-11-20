import pandas as pd # библиотека для рабо
import matplotlib.pyplot as plt
import numpy as np
data = pd.read_csv('C:\\Users\\Полина\\Desktop\\python\\student-por.csv', sep=';')
avr=sum(data['G1'])/len(data['G1'])
med=data['G1'].median()
std=data['G1'].std()
print(data[['G1', 'G2', 'G3']])
plt.plot(data['G1'],'.')
plt.axhline(avr, c='red')
plt.axhline(med, c='red', linestyle='-.')
plt.axhline(avr-std, c='red', linestyle='--')
plt.axhline(avr+std, c='red', linestyle='--')


plt.show()
#f(x) = x + 1
'''
def f(x):
    return x**2 +1 
def f2(x):
    return x*2 +10
x = np.arange(-10, 10.5, 0.1)
y = []
y2=[]
for xi in x:
    y.append(f(xi))
    y2.append(f2(xi))
    
plt.plot(x, y, 's', c='red', label='x**2+1') #

plt.title('наш график')# дает имя 
plt.xlabel('ось х')
plt.ylabel('ось y')
plt.xlim(-100,100)
plt.ylim(-100,100)
plt.grid(True)# сетку на графике делает 
plt.legend()
plt.show() # отображает
plt.plot(x, y2,linestyle='-.', label='2x+10') #
plt.show() # отображает
'''

