import threading
import time

def compute():
    # Perform a CPU-intensive task: summing squares of numbers
    result = 0
    t1= time.time()
    for i in range(10_000_000):
        result += i * i
    print("Computed result:", result)
    print(f"One loop time :{time.time()-t1}")

threads = []
num_threads = 3

start_time = time.time()

for i in range(num_threads):
    t = threading.Thread(target=compute)
    threads.append(t)
    t.start()

for t in threads:
    t.join()

end_time = time.time()
print("All threads have completed.")
print(f"Total time taken: {end_time - start_time} seconds")

start_time2 = time.time()

for i in range(num_threads):
    compute()



end_time2 = time.time()
print(f"Total time taken: {end_time2 - start_time2} seconds")
