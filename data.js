// [title, lesson, example, quiz, options, answer, task, solution]
const L=[
["Print & Basics","print() screen meeda output chupisthundi. # tho comment raasthaam.",`print("Hello Python")`,"Comment symbol edi?",["//","#","--"],1,"Mee peru print cheyandi.",`print("Ravi")`],
["Variables","Variable ante value ni daache peru. Type cheppanavasaram ledu.",`age = 20
print(age)`,"Valid variable name?",["2a","my-a","my_a"],2,"a=5, b=7 sum print cheyandi.",`a, b = 5, 7
print(a + b)`],
["Data Types","int, float, str, bool mukhyamaina types. type() tho check cheyochu.",`print(type(3.5))`,"type('5') enti?",["str","int","float"],0,"'25' ni int ga marchi 5 add cheyandi.",`print(int("25") + 5)`],
["Input","input() user nundi text teesukuntundi (eppudu string).",`n = input("Name: ")
print("Hi", n)`,"input() return type?",["int","str","bool"],1,"Number teesukoni double print cheyandi.",`n = int(input("n: "))
print(n * 2)`],
["Operators","+ - * / // % ** . // ante floor division, % ante remainder.",`print(7 // 2, 7 % 2, 2 ** 3)`,"10 % 3 = ?",["3","1","0"],1,"17 even aa odd aa check cheyandi.",`print("even" if 17 % 2 == 0 else "odd")`],
["If Else","Condition True aithe oka block run avuthundi. Indentation compulsory.",`m = 40
if m >= 35:
    print("Pass")
else:
    print("Fail")`,"else if ki Python lo?",["elseif","elif","else if"],1,"a=9, b=4 lo pedda number print cheyandi.",`a, b = 9, 4
if a > b:
    print(a)
else:
    print(b)`],
["Loops","for, while loops pani repeat chesthaayi.",`for i in range(1, 4):
    print(i)`,"range(3) values?",["1,2,3","0,1,2","0,1,2,3"],1,"5 table print cheyandi.",`for i in range(1, 11):
    print(5, "x", i, "=", 5 * i)`],
["Strings","String ante characters sequence. Slicing, upper(), split() vaadochu.",`s = "python"
print(s[0:3], s.upper())`,"'abc'[-1] = ?",["a","c","error"],1,"'level' palindrome aa check cheyandi.",`s = "level"
print(s == s[::-1])`],
["Lists","List lo chaala values; marchochu (mutable).",`a = [1, 2]
a.append(3)
print(a)`,"List brackets?",["()","{}","[]"],2,"[4,9,2] lo max print cheyandi.",`print(max([4, 9, 2]))`],
["Tuples & Sets","Tuple marchalem. Set lo duplicates undavu.",`print((1, 2), {1, 1, 2})`,"len({2,2,3})?",["2","3","1"],0,"[1,1,2,3,3] duplicates teeseyandi.",`print(set([1, 1, 2, 3, 3]))`],
["Dictionaries","key:value pairs store chesthundi.",`m = {"ravi": 80}
m["sita"] = 90
print(m)`,"Keys eppudu?",["duplicate","unique","numbers only"],1,"'banana' lo letters count cheyandi.",`d = {}
for c in "banana":
    d[c] = d.get(c, 0) + 1
print(d)`],
["Functions","def tho reusable code block raasthaam; return value isthundi.",`def add(a, b):
    return a + b
print(add(2, 3))`,"Function keyword?",["fun","def","function"],1,"Factorial function raayandi (5).",`def f(n):
    return 1 if n < 2 else n * f(n - 1)
print(f(5))`],
["Comprehension & Lambda","Okka line lo list, chinna function.",`print([x*x for x in range(5)])
sq = lambda x: x*x
print(sq(4))`,"lambda ante?",["loop","chinna anonymous function","class"],1,"1-10 even numbers list cheyandi.",`print([x for x in range(1, 11) if x % 2 == 0])`],
["Modules","import tho ready-made code vaadukuntaam.",`import math
print(math.sqrt(16))`,"Module techche keyword?",["include","using","import"],2,"random 1-6 dice print cheyandi.",`import random
print(random.randint(1, 6))`],
["Exceptions","try/except errors vachina program aagakunda chusthundi.",`try:
    print(1/0)
except ZeroDivisionError:
    print("0 tho divide cheyalem")`,"Eppudu run avuthundi 'finally'?",["error unte","eppudu","error lekapothe"],1,"int('abc') error handle cheyandi.",`try:
    int("abc")
except ValueError:
    print("Number kaadu")`],
["File Handling","open() tho files read, write chesthaam.",`with open("a.txt","w") as f:
    f.write("hi")
print(open("a.txt").read())`,"Append mode?",["r","a","w"],1,"File lo mee peru raasi chadavandi.",`with open("n.txt","w") as f:
    f.write("Ravi")
print(open("n.txt").read())`],
["OOP","Class blueprint, object daani instance. __init__ constructor.",`class Student:
    def __init__(self, name):
        self.name = name
print(Student("Ravi").name)`,"self ante?",["current object","class peru","module"],0,"Rectangle class lo area() raayandi.",`class Rect:
    def __init__(s, w, h):
        s.w, s.h = w, h
    def area(s):
        return s.w * s.h
print(Rect(3, 4).area())`],
["Iterators & Generators","yield values ni okkokkati isthundi; memory save.",`def gen():
    yield 1
    yield 2
print(list(gen()))`,"Generator keyword?",["return","yield","next"],1,"n varaku squares generator raayandi.",`def sq(n):
    for i in range(1, n+1):
        yield i*i
print(list(sq(5)))`]];
const P={Beginner:["Calculator","Number Guessing Game","To-Do List"],Intermediate:["Student Marks Manager","Quiz App (file save)","Expense Tracker"],Advanced:["Library Management (OOP)","Weather App (API)","Flask Blog"]};

// Updated English content: Concept 1 - Print & Basics

L[0][1] = `Definition:
The print() function displays information on the screen.

Explanation:
In Python, print() is used to display text, numbers, variables, and calculation results.

Syntax:
print(value)

Example:
print("Hello Python")
print(10 + 20)

Output:
Hello Python
30

Important Points:
1. Use print() to display output.
2. Text must be written inside quotation marks.
3. Use # to write comments.
4. Python executes statements from top to bottom.`;

L[0][2] = `print("Hello Python")
print(10 + 20)
# This is a comment`;

L[0][3] = "Which function displays output in Python?";
L[0][4] = ["input()", "print()", "type()"];
L[0][5] = 1;
L[0][6] = "Write a Python program to display your name, age, and college name.";
L[0][7] = `print("My name is Ravi")
print("Age: 20")
print("College: ABC College")`;

L[0][8] = [
  ["Which function displays output in Python?", ["input()", "print()", "type()"], 1],
  ["Which symbol is used to write a comment?", ["//", "#", "--"], 1],
  ["What is the output of print(5)?", ["5", "Error", "None"], 0],
  ["Which statement displays Hello?", ['print("Hello")', 'input("Hello")', 'type("Hello")'], 0],
  ["What is the output of print(10 + 5)?", ["105", "15", "10 + 5"], 1],
  ["Which brackets are used with print()?", ["()", "[]", "{}"], 0],
  ["Are quotation marks required around text?", ["Yes", "No", "Only for numbers"], 0],
  ["What does print(2 * 3) display?", ["5", "6", "23"], 1],
  ["Can print() display a variable?", ["Yes", "No", "Only strings"], 0],
  ["What happens when Python runs a comment?", ["It executes it", "It ignores it", "It displays it"], 1]
];
