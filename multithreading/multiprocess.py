import multiprocessing
import time

def compute():
    # Perform a CPU-intensive task: summing squares of numbers
    result = 0
    t1= time.time()
    for i in range(10_000_000):
        result += i * i
    print("Computed result:", result)
    print(f"One loop time :{time.time()-t1}")

if __name__ == '__main__':
    threads = []
    num_threads = 3

    start_time = time.time()

    for i in range(num_threads):
        t = multiprocessing.Process(target=compute)
        threads.append(t)
        t.start()

    for t in threads:
        t.join()

    end_time = time.time()
    print("All threads have completed.")
    print(f"Total time taken: {end_time - start_time} seconds")


