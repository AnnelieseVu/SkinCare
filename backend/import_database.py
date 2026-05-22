import mysql.connector
import pandas as pd

db = mysql.connector.connect(
    host="localhost",
    user="root",
    passwd="qYv7k~43gQ*c",
    database="testdatabase"
)

mycursor = db.cursor()

csv_file = r'C:\Users\tsamy\skincare-app\SkinCare\database\skincare_products_clean.csv'
data = pd.read_csv(csv_file)

#for x, row in data.iterrows():
#    mycursor.execute("INSERT INTO products (product_name, product_url, product_type, clean_ingreds, price) VALUES (%s, %s, %s, %s, %s)", (row['product_name'], row['product_url'], row['product_type'], row['clean_ingreds'], row['price']))

#db.commit()

#mycursor.execute("INSERT INTO products (name, brand) VALUES (%s,%s)", ("Relief Sun: Rice + Probiotics", "Beauty of Joseon"))
#db.commit()

#mycursor.execute("SELECT * FROM products")

#Q1 = "CREATE TABLE products (product_id INT AUTO_INCREMENT PRIMARY KEY, product_name VARCHAR(255) NOT NULL, product_url TEXT, product_type VARCHAR(100), clean_ingreds TEXT, price VARCHAR(50))"
#mycursor.execute(Q1)
#db.commit()

mycursor.execute("SELECT * FROM products LIMIT 10;")
for x in mycursor:
    print(x)