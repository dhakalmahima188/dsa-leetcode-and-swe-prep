def my_generator():
    print("Starting")
    yield 1  # Pause here after yielding 1
    print("Resumed")
    yield 2  # Pause again after yielding 2
    
gen = my_generator()
print(next(gen))  # Outputs "Starting" then 1
# print(next(gen))  # Outputs "Resumed" then 2
import asyncio

@asyncio.coroutine
def my_coroutine():
    print("Before sleep")
    # Yield from the asyncio.sleep coroutine to suspend execution.
    yield from asyncio.sleep(1)
    print("After sleep")

# Running the coroutine
loop = asyncio.get_event_loop()
loop.run_until_complete(my_coroutine())
loop.close()
