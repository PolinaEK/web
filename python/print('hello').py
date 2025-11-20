import pandas as pd # библиотека для работы с табличками (импортируем пандас как пд)

data = pd.read_csv('student-por.csv', sep=';')

print(sum(data['Walc']) / len(data['Walc']))

good_rel = good_count = 0 
bad_rel = bad_count = 0 
for i, row in data.iterrows():
    if row['famrel'] < 3: # если студнеент так оценивает свои отношения
        bad_rel += row['Walc'] + row['Dalc']  # по будням  и выходным
        bad_count += 1
    else:
        good_rel += row['Walc'] + row['Dalc']
        good_count += 1

print('Bad rel', bad_rel / bad_count)
print('Good rel', good_rel / good_count)