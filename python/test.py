def my_function():
    x = 1
    def nested_function():
        y = 2
        print(x)  
        print(y)  
    nested_function()
    print(y) 

my_function()