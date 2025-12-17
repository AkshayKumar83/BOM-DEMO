
import { useState } from "react";
import {
  Table, TableHead, TableRow, TableCell,
  TableBody, Paper, Button, Dialog,
  DialogTitle, DialogContent, DialogActions,
} from "@mui/material";

import BomTableRow from "./BomTableRow";
import { INITIAL_BOM } from './bomConstants'
import {
  addChildNode,
  addSiblingNode,
  updateNodeField,
  deleteNode,
  toggleExpand,
  createNode,
} from "./bomHelpers";
import AddBoxIcon from "@mui/icons-material/AddBox";
import { IconButton } from "@mui/material";

const renderRows = (nodes, level, parentNo, handlers) =>
  nodes.flatMap((node, i) => {
    const no = parentNo ? `${parentNo}.${i + 1}` : `${i + 1}`;
    const rows = [
      <BomTableRow
        key={node.id}
        node={node}
        level={level}
        number={no}
        {...handlers}
      />,
    ];
    if (node.expanded)
      rows.push(...renderRows(node.children || [], level + 1, no, handlers));  // Safe || []
    return rows;
  });

const BomDemo = () => {
  const [bom, setBom] = useState(INITIAL_BOM);
  const [open, setOpen] = useState(false);

  const handlers = {
    onAddChild: (id) => setBom((p) => addChildNode(p, id)),
    onAddSibling: (id) => setBom((p) => addSiblingNode(p, id)),
    onDelete: (id) => setBom((p) => deleteNode(p, id)),
    onToggle: (id) => setBom((p) => toggleExpand(p, id)),
    onChange: (id, f, v) =>
      setBom((p) => updateNodeField(p, id, f, v)),
  };

  return (
    <Paper sx={{ m: 2, p: 2, maxWidth: 800, mx: 'auto' }}>
      <Button variant="contained" sx={{ mb: 1 }} onClick={() => setOpen(true)}>
        Save BOM
      </Button>

      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>No</TableCell>
            <TableCell>Item Code</TableCell>
            <TableCell>Item Name</TableCell>
            <TableCell>Qty</TableCell>

            {/* HEADER ADD PARENT (ROOT) */}
            <TableCell align="center">
              <IconButton
                size="small"
                onClick={() => setBom((p) => [...p, createNode()])}
              >
                <AddBoxIcon sx={{ color: "green" }} />
              </IconButton>
            </TableCell>

            <TableCell></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>{renderRows(bom, 0, "", handlers)}</TableBody>
      </Table>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>BOM JSON</DialogTitle>
        <DialogContent>
          <pre>{JSON.stringify(bom, null, 2)}</pre>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default BomDemo;