class ListNode {
  constructor(l1, next = null) {
    this.value = l1;
    this.next = next;
  }
}
const getNodeall = (list1) => {
  const head = new ListNode(0);
  let current = head;
  for (i = 0; i < list1.length; i++) {
    temp = new ListNode(list1[i]);
    current.next = temp;
    current = current.next;
  }
  return head.next;
};

// [2,4,3]+[5,6,4]=[7,0,8]

 var addTwoNumbers = (l1, l2) => {
   let total, sum, carry;
   let head = new ListNode(0);
   currentNode = head;
   while (l1 || l2 || carry) {
     total = (l1 ? l1.value : 0) + (l2 ? l2.value : 0) + (carry ? carry : 0);
     sum = total % 10;
     carry = Math.floor(total / 10);
     currentNode.next = new ListNode(sum);
     currentNode = currentNode.next;
     l1 = l1 ? l1.next : null;
     l2 = l2 ? l2.next : null;
   }
   return head.next;
 };

const listfirst = getNodeall([1, 6, 3, 4]);
const listsecond = getNodeall([4, 5, 4]);
// console.log(listfirst.next)

// console.log("lists", listfirst, listsecond);
console.log(addTwoNumbers(listfirst, listsecond));
