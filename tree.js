/** TreeNode: node for a general tree. */

class TreeNode {
  constructor(val, children = []) {
    this.val = val;
    this.children = children;
  }
}

class Tree {
  constructor(root = null) {
    this.root = root;
  }

  /** sumValues(): add up all of the values in the tree. */

  sumValues() {
    if (!this.root) return 0;

    let sum = this.root.val;

    function sumHelp(node) {
      for (let child of node.children) {
        sum += child.val;

        if (child.children.length > 0) {
          sumHelp(child);
        }
      }
    }
    sumHelp(this.root);
    return sum;
  }

  /** countEvens(): count all of the nodes in the tree with even values. */

  countEvens() {
    if (!this.root) return 0;

    let total = 0;

    function evensHelp(node) {
      if (node.val % 2 === 0) {
        total++;
      }

      for (let child of node.children) {
        evensHelp(child);
      }
    }
    evensHelp(this.root);
    return total;
  }

  /** numGreater(lowerBound): return a count of the number of nodes
   * whose value is greater than lowerBound. */

  numGreater(lowerBound) {
    if (!this.root) return 0;

    let total = 0;

    function greaterHelp(node) {
      if (node.val > lowerBound) {
        total++;
      }

      for (let child of node.children) {
        greaterHelp(child);
      }
    }
    greaterHelp(this.root);
    return total;
  }
}

module.exports = { Tree, TreeNode };
