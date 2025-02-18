// Constructing a sample tree
//        1
//       / \
//      2   3
//     / \   \
//    4   5   6


class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
function bfs(root) {
  if (!root) return []; // Edge case: empty tree

  let queue = [root]; // Initialize queue with root
  let result = []; // Store traversal order

  while (queue.length > 0) {
    let node = queue.shift(); // Remove first element
    result.push(node.val);

    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }

  return result;
}
function dfs(root) {
  if (!root) return []; // Edge case: empty tree

  let stack = [root]; // Stack initialized with root
  let result = [];

  while (stack.length > 0) {
    let node = stack.pop(); // Get last added node (LIFO)
    result.push(node.val);

    if (node.right) stack.push(node.right); // Push right first (so left is processed first)
    if (node.left) stack.push(node.left);
  }

  return result;
}


let tree = new TreeNode(1);
tree.left = new TreeNode(2);
tree.right = new TreeNode(3);
tree.left.left = new TreeNode(4);
tree.left.right = new TreeNode(5);
tree.right.right = new TreeNode(6);

console.log("BFS:", bfs(tree)); // Expected Output: [1, 2, 3, 4, 5, 6]
console.log("DFS:", dfs(tree)); // Expected Output: [1, 2, 4, 5, 3, 6]
