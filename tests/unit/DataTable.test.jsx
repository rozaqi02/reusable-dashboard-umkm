/**
 * Unit Test — UT-02: DataTable
 * Memverifikasi bahwa komponen DataTable dapat menampilkan empty state
 * dan berfungsi dengan fitur pencarian, pengurutan, dan paginasi.
 */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import DataTable from "../../src/presentation/organisms/DataTable.jsx";

const TEST_COLUMNS = [
  { id: "name", label: "Name", accessor: "name" },
  { id: "total", label: "Total", accessor: "total", type: "currency" },
  { id: "status", label: "Status", accessor: "statusLabel", type: "statusBadge", statusAccessor: "status" },
];

const TEST_DATA = [
  { id: "1", name: "Alice", total: 100000, status: "confirmed", statusLabel: "Confirmed" },
  { id: "2", name: "Bob", total: 200000, status: "pending", statusLabel: "Pending" },
  { id: "3", name: "Charlie", total: 300000, status: "confirmed", statusLabel: "Confirmed" },
];

const TEST_LABELS = {
  Name: "Name",
  Total: "Total",
  Status: "Status",
};

describe("UT-02: DataTable", () => {
  test("render tabel dengan data kosong — menampilkan empty state", () => {
    render(
      <DataTable
        columns={TEST_COLUMNS}
        data={[]}
        labels={TEST_LABELS}
        emptyLabel="No data available"
      />
    );
    expect(screen.getByText("No data available")).toBeTruthy();
  });

  test("render tabel dengan data valid", () => {
    render(
      <DataTable
        columns={TEST_COLUMNS}
        data={TEST_DATA}
        labels={TEST_LABELS}
      />
    );
    expect(screen.getByText("Alice")).toBeTruthy();
    expect(screen.getByText("Bob")).toBeTruthy();
    expect(screen.getByText("Charlie")).toBeTruthy();
  });

  test("fitur pencarian — memfilter baris berdasarkan query", () => {
    render(
      <DataTable
        columns={TEST_COLUMNS}
        data={TEST_DATA}
        labels={TEST_LABELS}
        searchable={true}
      />
    );
    const searchInput = screen.getByPlaceholderText("Search...");
    fireEvent.change(searchInput, { target: { value: "Alice" } });
    expect(screen.getByText("Alice")).toBeTruthy();
    expect(screen.queryByText("Bob")).toBeNull();
  });

  test("fitur pengurutan — klik header kolom mengubah urutan", () => {
    render(
      <DataTable
        columns={TEST_COLUMNS}
        data={TEST_DATA}
        labels={TEST_LABELS}
        sortable={true}
      />
    );
    // Click on "Name" header to sort
    const nameHeader = screen.getByText("Name");
    fireEvent.click(nameHeader);
    // Data should be sorted alphabetically
    const cells = screen.getAllByRole("cell");
    // First data cell should be "Alice" (asc)
    expect(cells[0].textContent).toBe("Alice");
  });

  test("fitur paginasi — menampilkan halaman pertama", () => {
    const manyRows = Array.from({ length: 25 }, (_, i) => ({
      id: String(i),
      name: `User ${i}`,
      total: i * 1000,
      status: "confirmed",
      statusLabel: "Confirmed",
    }));
    render(
      <DataTable
        columns={TEST_COLUMNS}
        data={manyRows}
        labels={TEST_LABELS}
        pageSize={10}
      />
    );
    // Should show pagination info
    expect(screen.getByText(/1–10 of 25/)).toBeTruthy();
  });

  test("render dengan data null/undefined — tidak crash", () => {
    const { container } = render(
      <DataTable
        columns={TEST_COLUMNS}
        data={undefined}
        labels={TEST_LABELS}
        emptyLabel="Empty"
      />
    );
    expect(container).toBeTruthy();
    expect(screen.getByText("Empty")).toBeTruthy();
  });

  test("enforce minimum 5 and maximum 50 for pageSize", () => {
    const manyRows = Array.from({ length: 100 }, (_, i) => ({
      id: String(i),
      name: `User ${i}`,
      total: i * 1000,
      status: "confirmed",
      statusLabel: "Confirmed",
    }));

    // Test with pageSize too small (e.g., 2)
    const { rerender } = render(
      <DataTable
        columns={TEST_COLUMNS}
        data={manyRows}
        labels={TEST_LABELS}
        pageSize={2}
      />
    );
    // Should enforce minimum of 5
    expect(screen.getByText(/1–5 of 100/)).toBeTruthy();

    // Test with pageSize too large (e.g., 100)
    rerender(
      <DataTable
        columns={TEST_COLUMNS}
        data={manyRows}
        labels={TEST_LABELS}
        pageSize={100}
      />
    );
    // Should enforce maximum of 50
    expect(screen.getByText(/1–50 of 100/)).toBeTruthy();
  });
});
