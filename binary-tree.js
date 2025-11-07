/** BinaryTreeNode: node for a general tree. */

class BinaryTreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

class BinaryTree {
  constructor(root = null) {
    this.root = root;
  }

  /** minDepth(): return the minimum depth of the tree -- that is,
   * the length of the shortest path from the root to a leaf. */

  minDepth() {
    if (!this.root) return 0;

    function depthHelp(node) {
      if (node.left === null && node.right === null) return 1;
      if (node.left === null) return 1 + depthHelp(node.left);
      if (node.right === null) return 1 + depthHelp(node.right);

      return 1 + Math.min(depthHelp(node.left), depthHelp(node.right));
    }

    return depthHelp(this.root);
  }

  /** maxDepth(): return the maximum depth of the tree -- that is,
   * the length of the longest path from the root to a leaf. */

  maxDepth() {
    if (!this.root) return 0;

    function depthHelp(node) {
      if (node.left === null && node.right === null) return 1;
      if (node.left === null) return 1 + depthHelp(node.left);
      if (node.right === null) return 1 + depthHelp(node.right);

      return 1 + Math.max(depthHelp(node.left), depthHelp(node.right));
    }

    return depthHelp(this.root);
  }

  /** maxSum(): return the maximum sum you can obtain by traveling along a path in the tree.
   * The path doesn't need to start at the root, but you can't visit a node more than once. */

  maxSum() {
    let result = 0;

    function sumHelp(node) {
      if (node === null) return 0;

      const left = Math.max(0, sumHelp(node.left));
      const right = Math.max(0, sumHelp(node.right));

      const currSum = node.val + left + right;

      result = Math.max(result, currSum);

      return node.val + Math.max(left, right);
    }

    sumHelp(this.root);
    return result;
  }

  /** nextLarger(lowerBound): return the smallest value in the tree
   * which is larger than lowerBound. Return null if no such value exists. */

  nextLarger(lowerBound) {
    if (!this.root) return null;
    let curr = null;

    function traverse(node) {
      if (node.val > lowerBound && (curr === null || node.val < curr))
        curr = node.val;
      if (node.left) traverse(node.left);
      if (node.right) traverse(node.right);
    }

    traverse(this.root);
    return curr;
  }

  /** Further study!
   * areCousins(node1, node2): determine whether two nodes are cousins
   * (i.e. are at the same level but have different parents. ) */

  areCousins(node1, node2) {
    if (node1 === this.root || node2 === this.root) return false;
    function find(
      findNode,
      currentNode,
      level = 0,
      info = { level: 0, parent: null }
    ) {
      if (info.parent) return info;
      if (currentNode.left === findNode || currentNode.right === findNode) {
        info.level = level + 1;
        info.parent = currentNode;
        return info;
      }

      if (currentNode.left) find(findNode, currentNode.left, level + 1, info);

      if (currentNode.right) find(findNode, currentNode.right, level + 1, info);

      return info;
    }

    const node1Info = find(node1, this.root);
    const node2Info = find(node2, this.root);

    if (
      node1Info.level === node2Info.level &&
      node2Info.parent !== node1Info.parent
    )
      return true;
    else return false;
  }

  /** Further study!
   * serialize(tree): serialize the BinaryTree object tree into a string. */

  static serialize(tree) {
    if (!tree.root) return null;
    let string = "";

    function traverse(node) {
      if (node) {
        string += String(node.val) + " ";
        traverse(node.left);
        traverse(node.right);
      } else {
        string += "# ";
      }
    }

    traverse(tree.root);
    return string;
  }

  /** Further study!
   * deserialize(stringTree): deserialize stringTree into a BinaryTree object. */

  static deserialize(string) {
    if (!string) return null;

    const values = string.split(" ");

    function makeTree() {
      if (values.length) {
        let current = values.shift();
        if (current === "#") return null;

        let currentNode = new BinaryTreeNode(Number(current));
        currentNode.left = makeTree();
        currentNode.right = makeTree();

        return currentNode;
      }
    }
    const root = makeTree();
    return new BinaryTree(root);
  }

  /** Further study!
   * lowestCommonAncestor(node1, node2): find the lowest common ancestor
   * of two nodes in a binary tree. */

  lowestCommonAncestor(node1, node2, current = this.root) {
    if (current === null) return null;
    if (current === node1 || current === node2) return current;

    const left = this.lowestCommonAncestor(node1, node2, current.left);
    const right = this.lowestCommonAncestor(node1, node2, current.right);

    if (left !== null && right !== null) return current;

    if (left !== null || right !== null) return left || right;

    if (left === null && right === null) return null;
  }
}

module.exports = { BinaryTree, BinaryTreeNode };
