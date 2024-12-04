let arr = [1,2,3]
arr.forEach((a)=>{
    console.log(a+2)
})

for (const a of arr){
    console.log(a+3)
}

const newArr = arr.map((a)=>a+2)
console.log(newArr)

a=[]
const sum = a.reduce((sum,acc)=> sum+acc,0)
console.log(sum)