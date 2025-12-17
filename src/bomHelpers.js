
let uid = 1;
export const getId = () => uid++;

export const createNode = () => ({
  id: getId(),
  item_code: "",
  item_name: "",
  qty: "",
  expanded: true,
  children: [],
});

// Add CHILD (recursive, safe)
export const addChildNode = (nodes, parentId) =>
  nodes.map((n) =>
    n.id === parentId
      ? { ...n, children: [...(n.children || []), createNode()] }
      : { ...n, children: addChildNode(n.children || [], parentId) }
  );

// Add SIBLING (non-recursive, adds at current level - update if needed for deep levels)
export const addSiblingNode = (nodes, targetId) => {
  const result = [];
  for (let n of nodes) {
    result.push(n);
    if (n.id === targetId) result.push(createNode());
  }
  return result;
};

// Update field (recursive, safe)
export const updateNodeField = (nodes, id, field, value) =>
  nodes.map((n) =>
    n.id === id
      ? { ...n, [field]: value }
      : { ...n, children: updateNodeField(n.children || [], id, field, value) }
  );

// Delete node (recursive, safe - removes whole subtree)
export const deleteNode = (nodes, id) =>
  nodes
    .filter((n) => n.id !== id)
    .map((n) => ({ ...n, children: deleteNode(n.children || [], id) }));

// Toggle expand (recursive, safe)
export const toggleExpand = (nodes, id) =>
  nodes.map((n) =>
    n.id === id
      ? { ...n, expanded: !n.expanded }
      : { ...n, children: toggleExpand(n.children || [], id) }
  );