import React from "react";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import { Grid } from "@mui/material";

function createData(type, numberGuest, price, choice, amount) {
  return { type, numberGuest, price, choice, amount };
}

const rows = [
  createData("Budget Double Room", "2", "2175", "Break fast", "0"),
  createData("Budget Double Room", "2", "2175", "Break fast", "0"),
  createData("Budget Double Room", "2", "2175", "Break fast", "0"),
  createData("Budget Double Room", "2", "2175", "Break fast", "0"),
  createData("Budget Double Room", "2", "2175", "Break fast", "0"),
];

const TableData = () => {
  return (
    <Grid container>
      <Grid item lg={12} xs={12}>
        <TableContainer component={Paper}>
          <Table aria-label="simple table">
            <TableHead
              sx={{
                background: "#47a0f1",
                borderColor: "#5bbaff",
                color: "#fff",
              }}
            >
              <TableRow>
                <TableCell sx={{ color: "white" }}>Room type</TableCell>
                <TableCell sx={{ color: "white" }} align="right">
                  Number of guests
                </TableCell>
                <TableCell sx={{ color: "white" }} align="right">
                  Today's price
                </TableCell>
                <TableCell sx={{ color: "white" }} align="right">
                  Your choices
                </TableCell>
                <TableCell sx={{ color: "white" }} align="right">
                  Select amount
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow
                  key={row.type}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {row.type}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#0c2c44" }}>
                    {row.numberGuest}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#0c2c44" }}>
                    {row.price}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#0c2c44" }}>
                    {row.choice}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#0c2c44" }}>
                    {row.amount}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );
};

export default TableData;
