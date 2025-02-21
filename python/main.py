import register

@register.register
def f1():
    print('running f1()')
@register.register
def f2():
    print('running f2()')
def f3():
    print('running f3()')
def main():
    print('running main()')
    print('registry ->', register.registry)
    f1()
    f2()
    f3()
    print(register.registry)
main()