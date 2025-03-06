class Employee:
    raise_value = 1.5
    def __init__(self,name,pay):
        self.name = name
        self.pay=pay
    def apply_raise(self):
        self.pay = self.pay*self.raise_value
        return self.pay
    def display(self):
        return f"Employee {self.name} has payment {self.pay} "
class Developer(Employee):
    raise_value =2
    def __init__(self,name,pay,depart):
        super().__init__(name,pay)
        self.depart =depart
    def display(self):
        return f"Developer {self.name} of depart {self.depart} has pay {self.pay}"
class Manager(Employee):
    raise_value =3 
    def __init__(self,name,pay,employees=None):
        super().__init__(name,pay)
        if employees is None :
            self.employees = []
        else:
            self.employees = employees
        
    def addEmps(self,  employee):
        if  isinstance(employee,Employee):
            self.employees.append(employee)
            return self.employees
    
    def display(self):
        managerinfo = super().display()
        empInfo = [ i.display() for i in self.employees]
        
     
        return managerinfo,empInfo
e1 = Employee("JOHN",1000)
d1=Developer("DOE",1000,'python')
m1 = Manager("HITLER",1000,[d1])


print(e1.display())
print(d1.display())
print(m1.display())
m1.addEmps(e1)
print(m1.display())

class WebDeveloper(Developer):
    def __init__(self,name,pay,depart,stack):
        super().__init__(name,pay,depart)
        self.stack = stack
    def display(self):
        return f"Hey WEB DEV  with pay {self.pay} and stack {self.stack}"

wd1 = WebDeveloper("Harry",2000,"frontend","react")
wd1.display()




    
        
   
            
        
    
    
        