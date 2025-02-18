class TreeNode {
  constructor(val, left, right) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
}

// Constructing a sample tree
//        1
//       / \
//      2   3
//     / \   \
//    4   5   6

//height balanced -> reach to the node -> calculate height ; go to next subree -> calculate the height -> if difference <=1 next,else break

var isBalanced = function (root) {
  function height(node) {
    if (!node) return 0; // Base case: empty tree has height 0

    let leftHeight = height(node.left);
    let rightHeight = height(node.right);

    if (
      leftHeight === -1 ||
      rightHeight === -1 ||
      Math.abs(leftHeight - rightHeight) > 1
    ) {
      return -1; // Mark as unbalanced
    }

    return Math.max(leftHeight, rightHeight) + 1;
  }

  return height(root) !== -1;
};

var isBalancedrec = function (root) {
  if (!root) return true;

  let nodeMap = new Map(); // Store node heights
  let stack = [root]; // DFS Stack (LIFO)

  while (stack.length) {
    let node = stack.pop();
    if (!node) continue;

    if (node.left && !nodeMap.has(node.left)) {
      stack.push(node);
      stack.push(node.left);
      continue;
    }
    if (node.right && !nodeMap.has(node.right)) {
      stack.push(node);
      stack.push(node.right);
      continue;
    }

    let leftHeight = node.left ? nodeMap.get(node.left) + 1 : 0;
    let rightHeight = node.right ? nodeMap.get(node.right) + 1 : 0;

    if (Math.abs(leftHeight - rightHeight) > 1) return false;

    nodeMap.set(node, Math.max(leftHeight, rightHeight)); // Store node height
  }

  return true;
};


let tree = new TreeNode(1);
tree.left = new TreeNode(2);
tree.right = new TreeNode(3);
tree.left.left = new TreeNode(4);
tree.left.right = new TreeNode(5);
tree.right.right = new TreeNode(6);
console.log(isBalanced(tree));
console.log(isBalancedrec(tree));
