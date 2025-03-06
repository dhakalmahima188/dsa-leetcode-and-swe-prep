import asyncio
async def example():
    await asyncio.sleep(2)
    print("Hello from example")
    return "Hello"

asyncio.run(example())



async def async_coroutine():
    print("Coroutine started")
    await asyncio.sleep(1)  # Simulate asynchronous work
    print("Resuming coroutine after sleep")
    return "Done"

async def main():
    result = await async_coroutine()
    print(result)

asyncio.run(main())

import asyncio

async def task(name, delay):
    print(f"{name} started, will sleep for {delay} seconds.")
    await asyncio.sleep(delay)  # Coroutine suspends here without blocking the event loop.
    print(f"{name} resumed after sleeping for {delay} seconds.")
    return f"{name} done"

async def main():
    # Create three tasks that sleep for different durations.
    t1 = asyncio.create_task(task("Task1", 2))
    t2 = asyncio.create_task(task("Task2", 1))
    t3 = asyncio.create_task(task("Task3", 3))
    
    print("All tasks scheduled. The event loop is free to run other tasks while waiting.")
    
    # Await all tasks concurrently. The event loop switches among them as each awaits.
    results = await asyncio.gather(t1, t2, t3)
    print("Results:", results)

# Run the main coroutine, which starts the event loop.
asyncio.run(main())


