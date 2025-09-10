import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, TablePagination, TextField, Typography
} from '@mui/material';

const StockTable = () => {
  const [stockData, setStockData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    fetch('/orders/stock')
      .then((res) => res.json())
      .then((data) => {
        // Backend returns an array like: [{ productId, availableQty, reservedQty }]
        setStockData(Array.isArray(data) ? data : []);
      })
      .catch(() => console.error('❌ Failed to fetch stock data'));
  }, []);

  const filteredData = stockData.filter((item) =>
    (item.productId || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Paper sx={{ padding: 2 }}>
      <Typography variant="h5" gutterBottom>
        📦 Current Stock Overview
      </Typography>
      <TextField
        label="Search by Product ID"
        variant="outlined"
        fullWidth
        margin="normal"
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Product ID</strong></TableCell>
              <TableCell><strong>Available Qty</strong></TableCell>
              <TableCell><strong>Reserved Qty</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map(({ productId, availableQty, reservedQty }) => (
                <TableRow key={productId}>
                  <TableCell>{productId}</TableCell>
                  <TableCell>{availableQty}</TableCell>
                  <TableCell>{reservedQty}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredData.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
      />
    </Paper>
  );
};

export default StockTable;
