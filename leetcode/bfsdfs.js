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
  if (!root) return [];
  let queue = [root],
    result = [];
  console.log({ queue });
  while (queue.length > 0) {
    console.log({ queue, result }, queue.length);
    queue, (depth = queue);
    let currentNode = queue.shift();
    result.push(currentNode.val);
    if (currentNode.left) queue.push(currentNode.left);
    if (currentNode.right) queue.push(currentNode.right);
  }

  return result;
}
function dfs(root) {
  if (!root) return [];
  let stack = [[root, 1]],
    result = [];
  while (stack.length > 0) {
    [curr, depth] = stack.pop();
    result.push(curr.val);

    if (curr.left) stack.push([curr.left, depth + 1]);
    if (curr.right) stack.push([curr.right, depth + 1]);
  }
  return result;
}

function maxLength(root) {
  if (!root) return 0;
  left_depth = maxLength(root.left);
  right_depth = maxLength(root.right);
  return 1 + Math.max(left_depth, right_depth);
}

let tree = new TreeNode(1);
tree.left = new TreeNode(2);
tree.right = new TreeNode(3);
tree.left.left = new TreeNode(4);
tree.left.right = new TreeNode(5);
tree.right.right = new TreeNode(6);

// console.log("BFS:", bfs(tree)); // Expected Output: [1, 2, 3, 4, 5, 6]
console.log("DFS:", dfs(tree)); // Expected Output: [1, 2, 4, 5, 3, 6]
console.log("DEPTS", maxLength(tree));
