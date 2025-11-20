import pandas as pd
import matplotlib.pyplot as plt
import numpy as np
from mpl_toolkits.mplot3d import Axes3D

# Загружаем данные
data = pd.read_csv('C:\\Users\\Полина\\Desktop\\python\\pogoda_iyun_oktyabr_2025.csv')

# Преобразуем дату в формат datetime
data["Дата"] = pd.to_datetime(data["Дата"], dayfirst=True)


print("Столбцы таблицы:", data.columns.tolist())

def build_graphs(df, axis='vertical'):
    
    if axis == 'horizontal':
        october_data = df[df["Дата"].dt.month == 10]  # фильтруем октябрь
        october_first_5 = october_data.head(5)  # берем первые 5 дней
        df = october_first_5
   

    # Вычисляем базовую статистику
    avr = df["Средняя"].mean()
    med = df["Средняя"].median()
    std = df["Средняя"].std()

    #  График зависимости (plot)

    plt.figure(figsize=(8, 5))
    if axis == 'vertical':
        plt.plot(df["Дата"], df["Средняя"], color='blue', label='Средняя температура')
        plt.axhline(y=avr, color='red', linestyle='--', label=f'Среднее = {avr:.1f}°C')
        plt.xlabel("Дата")
        plt.ylabel("Температура (°C)")
        plt.title("1. Вертикальный: Изменение средней температуры")
    else:
        plt.plot(df["Средняя"], df["Дата"], color='blue', label='Средняя температура')
        plt.axvline(x=avr, color='red', linestyle='--', label=f'Среднее = {avr:.1f}°C')
        plt.xlabel("Температура (°C)")
        plt.ylabel("Дата")
        plt.title("1. Горизонтальный: Изменение температуры")
        
    plt.legend()
    plt.grid(True)
    plt.show()

    #  График разброса (scatter)
   
    plt.figure(figsize=(8, 5))
    if axis == 'vertical':
        plt.scatter(df["Дата"], df["Средняя"], c='r', alpha=0.6)
        plt.xlabel("Дата")
        plt.ylabel("Температура (°C)")
        plt.title("2️. Вертикальный: разброс средней температуры")
    else:
        plt.scatter(df["Средняя"], df["Осадки, мм"], c='purple', alpha=0.6)
        plt.xlabel("Температура (°C)")
        plt.ylabel("Осадки (мм)")
        plt.title("2️. Горизонтальный: разброс осадков от температуры")
    plt.legend()
    plt.grid(True)
    plt.show()


    #  Гистограмма (hist)

    plt.figure(figsize=(8, 5))
    if axis == 'vertical':
        plt.hist(df["Средняя"], bins=20, color='skyblue', edgecolor='black')
        plt.xlabel("Температура (°C)")
        plt.ylabel("Количество дней")
        plt.title(" 3. Вертикальный: распределение средней температуры")
    else:
        plt.hist(df["Осадки, мм"], bins=20, color='lightgreen', edgecolor='black', orientation='horizontal')
        plt.xlabel("Количество дней")
        plt.ylabel("Осадки (мм)")
        plt.title(" 3. Горизонтальный: распределение осадков")
    plt.legend()
    plt.grid(True)
    plt.show()


    #  3D-график (plot_trisurf)

    fig = plt.figure(figsize=(8, 6))
    ax = fig.add_subplot(111, projection='3d')
    if axis == 'vertical':
        ax.plot_trisurf(df["Минимум"], df["Максимум"], df["Средняя"], cmap='viridis')
        ax.set_title("4. Вертикальный: связь мин, макс и средней температуры")
        ax.set_xlabel("Минимум (°C)")
        ax.set_ylabel("Максимум (°C)")
        ax.set_zlabel("Средняя (°C)")
    else:
        ax.plot_trisurf(df["Средняя"], df["Минимум"], df["Максимум"], cmap='coolwarm')
        ax.set_title("4. Горизонтальный: взаимосвязь температур (3D)")
        ax.set_xlabel("Средняя (°C)")
        ax.set_ylabel("Минимум (°C)")
        ax.set_zlabel("Максимум (°C)")
    ax.legend()
    plt.show()



build_graphs(data, axis='vertical')     # 4 вертикальных графика
build_graphs(data, axis='horizontal')   # 4 горизонтальных графика