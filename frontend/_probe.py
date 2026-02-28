import urllib.request 
r=urllib.request.urlopen('http://localhost:3000/src/main.jsx') 
print(r.status) 
print(r.read(1200).decode('utf-8','ignore')) 
