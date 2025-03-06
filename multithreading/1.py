import threading
import time


def python_worker(i):
    print(f"starting Thread{i}")
    t1 =time.time() #gil release huncha yetibela
    time.sleep(2)
    t2= time.time()
    print(f"Completed thread {i} in {t2-t1}")
   
 
    
print("START")
t1=threading.Thread(target=python_worker,args=[1])
t2=threading.Thread(target=python_worker,args=[2])
t3=threading.Thread(target=python_worker,args=[3])
t1.start()
t2.start()
t3.start()

t1.join()
t2.join()
t3.join()


print("END")


    