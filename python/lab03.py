import pandas as pd # библиотека для рабо
import matplotlib.pyplot as plt
import numpy as np
from random import randrange 
data = pd.read_csv('C:\\Users\\Полина\\Desktop\\python\\student-por.csv', sep=';')

datax=data[['famrel', 'freetime', 'goout', 'Dalc', 'Walc', 'health']]
datay=data['G3']
class Func:
    def _init_(self, coefs):
        self.coefs =coefs.copy()
    def result(self, xs):
        r=0
        for i in range(len(xs)):
            r+=xs[] *self.coefs[i]
        return r>0
    def child(self, delta):
        f=Funk()
f0=Func([0, 0, 0, 0, 0, 0])
count=true=0
for i, row in datax.iterrows():
    result= f0.result(list(row))
    if result==(datay[i]>12):
        true+=1
    count+=1


print(true/count)
    
            