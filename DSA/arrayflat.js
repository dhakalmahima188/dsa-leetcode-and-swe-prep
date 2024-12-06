//flatten([1, [2, [3, 4], 5], 6]); // [1, 2, 3, 4, 5, 6]

let arr = [1, [2, [3, 4], 5], 6],
flatenArray = []



const flattenArray = (arr) =>{
    if Array.isArray(arr) {
      return arr[0]
    }
    else
    {
    return flattenArray(arr[0])
    }

}
