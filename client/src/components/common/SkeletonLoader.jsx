import React from 'react';
import {
  Skeleton,
  Box,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

export const CardSkeleton = ({ height = 200, count = 1 }) => {
  return (
    <Box display="flex" flexDirection="column" gap={2}>
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index}>
          <CardContent>
            <Skeleton variant="rectangular" height={height} />
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export const TableSkeleton = ({ rows = 5, columns = 4 }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            {Array.from({ length: columns }).map((_, index) => (
              <TableCell key={index}>
                <Skeleton variant="text" />
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <TableRow key={rowIndex}>
              {Array.from({ length: columns }).map((_, colIndex) => (
                <TableCell key={colIndex}>
                  <Skeleton variant="text" />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export const FormSkeleton = ({ fields = 4 }) => {
  return (
    <Box display="flex" flexDirection="column" gap={2}>
      {Array.from({ length: fields }).map((_, index) => (
        <Box key={index}>
          <Skeleton variant="text" width="30%" sx={{ mb: 1 }} />
          <Skeleton variant="rectangular" height={56} />
        </Box>
      ))}
      <Box display="flex" gap={2} mt={2}>
        <Skeleton variant="rectangular" width={120} height={40} />
        <Skeleton variant="rectangular" width={120} height={40} />
      </Box>
    </Box>
  );
};

export const DashboardSkeleton = () => {
  return (
    <Box display="flex" flexDirection="column" gap={3}>
      {/* Stats Cards */}
      <Box
        display="grid"
        gridTemplateColumns="repeat(auto-fit, minmax(250px, 1fr))"
        gap={2}
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index}>
            <CardContent>
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="40%" height={40} />
              <Skeleton variant="text" width="80%" />
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Recent Activity */}
      <Card>
        <CardContent>
          <Skeleton variant="text" width="30%" sx={{ mb: 2 }} />
          <TableSkeleton rows={3} columns={4} />
        </CardContent>
      </Card>
    </Box>
  );
};

export default SkeletonLoader;
