registry = []

def register(func):
    print(f'running register({func})')
    registry.append(func)
    return func


