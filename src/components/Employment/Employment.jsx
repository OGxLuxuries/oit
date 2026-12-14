import { useState } from 'react';
import {
  Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow,
} from '@mui/material';
import useApiData from '../../utils/useApiData.js';

const coOpColumns = [
  { key: 'term', label: 'Year', format: (value) => String(value ?? '').slice(0, 4) },
  { key: 'employer', label: 'Employer' },
  { key: 'degree', label: 'Degree' },
  { key: 'city', label: 'City' },
];
const employmentColumns = [
  ...coOpColumns.slice(1),
  { key: 'title', label: 'Title' },
  { key: 'startDate', label: 'Start Date' },
];

function OutcomesTable({ title, rows, columns }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  return (
    <Paper sx={{ flex: '1 1 24rem', minWidth: 0 }}>
      <h2>{title}</h2>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label={title}>
          <TableHead>
            <TableRow>
              {columns.map(({ key, label }) => <TableCell key={key}>{label}</TableCell>)}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.slice(page * rowsPerPage, (page + 1) * rowsPerPage).map((row, index) => (
              <TableRow hover key={page * rowsPerPage + index}>
                {columns.map(({ key, format }) => (
                  <TableCell key={key}>{format ? format(row[key]) : row[key]}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(_, next) => setPage(next)}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(Number(event.target.value));
          setPage(0);
        }}
      />
    </Paper>
  );
}

import PropTypes from 'prop-types';
OutcomesTable.propTypes = {
  title: PropTypes.string.isRequired,
  rows: PropTypes.arrayOf(PropTypes.object).isRequired,
  columns: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    format: PropTypes.func,
  })).isRequired,
};

export default function Employment() {
  const { data, error } = useApiData('employment/');
  if (error) return <p role="alert">Employment outcomes are temporarily unavailable.</p>;
  if (!data) return <p role="status">Loading employment outcomes…</p>;

  return (
    <div className="full-screen-width" style={{ flexWrap: 'wrap', gap: '1rem' }}>
      <OutcomesTable title="Co-op outcomes" rows={data.coopTable?.coopInformation ?? []} columns={coOpColumns} />
      <OutcomesTable title="Professional employment" rows={data.employmentTable?.professionalEmploymentInformation ?? []} columns={employmentColumns} />
    </div>
  );
}
