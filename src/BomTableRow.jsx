
import {
  TableRow,
  TableCell,
  TextField,
  IconButton,
  Box,
} from "@mui/material";
import AddIcon from "@mui/icons-material/AddCircleOutline";  // For child
// import AddBoxIcon from "@mui/icons-material/AddBox";  // For sibling if added
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const cellSx = { py: 0.3, px: 1 };
const inputSx = {
  "& .MuiInputBase-root": {
    height: 25,
    fontSize: 13,
  },
  "& .MuiInputBase-input": {
    padding: "4px 8px",
  },
};

const BomTableRow = ({
  node,
  level,
  number,
  onAddChild,
  onAddSibling,  // Passed but optional
  onDelete,
  onToggle,
  onChange,
}) => (
  <TableRow>
    <TableCell sx={cellSx} width={60}>{number}</TableCell>

    <TableCell sx={cellSx}>
      <Box sx={{ pl: level * 2, display: "flex", alignItems: "center", gap: 0.5 }}>
        {node.children && node.children.length > 0 && (
          <IconButton size="small" onClick={() => onToggle(node.id)}>
            {node.expanded ? <ExpandMoreIcon /> : <ChevronRightIcon />}
          </IconButton>
        )}
        <TextField
          size="small"
          sx={inputSx}
          value={node.item_code}
          onChange={(e) => onChange(node.id, "item_code", e.target.value)}
        />
      </Box>
    </TableCell>

    <TableCell sx={cellSx}>
      <TextField
        size="small"
        sx={inputSx}
        value={node.item_name}
        onChange={(e) => onChange(node.id, "item_name", e.target.value)}
      />
    </TableCell>

    <TableCell sx={cellSx} width={80}>
      <TextField
        size="small"
        sx={inputSx}
        value={node.qty}
        onChange={(e) => onChange(node.id, "qty", e.target.value)}
      />
    </TableCell>

    <TableCell sx={cellSx} width={20}>
      <IconButton size="small" onClick={() => onAddChild(node.id)}>
        <AddIcon color="primary" />
      </IconButton>
      {/* Optional: Add sibling button after this row
      <IconButton size="small" onClick={() => onAddSibling(node.id)}>
        <AddBoxIcon color="success" />
      </IconButton> */}
    </TableCell>

    <TableCell sx={cellSx} width={20}>
      <IconButton size="small" onClick={() => onDelete(node.id)}>
        <CloseIcon color="error" />
      </IconButton>
    </TableCell>
  </TableRow>
);

export default BomTableRow;