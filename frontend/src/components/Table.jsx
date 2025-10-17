import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
} from "@mui/material";

export default function TableDemo() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const rows = [
    { name: "Aaliyah Cruz", role: "Project Manager" },
    { name: "Ethan Dela Rosa", role: "Frontend Developer" },
    { name: "Sofia Manalo", role: "Backend Developer" },
    { name: "Caleb Pangilinan", role: "UI/UX Designer" },
    { name: "Isabella Reyes", role: "Quality Assurance" },
    { name: "Jacob Santiago", role: "Database Administrator" },
    { name: "Mia Valencia", role: "Content Writer" },
    { name: "Noah Villanueva", role: "DevOps Engineer" },
    { name: "Olivia Zamora", role: "System Analyst" },
    { name: "Daniel Yuson", role: "Support Specialist" }
  ];

  const handleChangePage = (e, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  return (
    <Paper>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Role</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, i) => (
                <TableRow key={i} sx={{
                  cursor: "pointer",
                  "&:hover": {
                    backgroundColor: "#f5f5f5"
                  }
                }}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.role}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={rows.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
