/**
 * Unit Test — UT-05: DateRangeFilter
 * Memverifikasi bahwa pemilihan rentang tanggal memicu onRangeChange.
 */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import DateRangeFilter from "../../src/presentation/molecules/DateRangeFilter.jsx";

describe("UT-05: DateRangeFilter", () => {
  test("render dua input tanggal", () => {
    const { container } = render(
      <DateRangeFilter
        dateFrom="2026-01-01"
        dateTo="2026-01-31"
        onRangeChange={() => {}}
      />
    );
    const dateInputs = container.querySelectorAll('input[type="date"]');
    expect(dateInputs.length).toBe(2);
  });

  test("perubahan dateFrom memicu onRangeChange", () => {
    const mockOnRangeChange = jest.fn();
    const { container } = render(
      <DateRangeFilter
        dateFrom="2026-01-01"
        dateTo="2026-01-31"
        onRangeChange={mockOnRangeChange}
      />
    );
    const dateInputs = container.querySelectorAll('input[type="date"]');
    fireEvent.change(dateInputs[0], { target: { value: "2026-02-01" } });
    expect(mockOnRangeChange).toHaveBeenCalledWith({
      dateFrom: "2026-02-01",
      dateTo: "2026-01-31",
    });
  });

  test("perubahan dateTo memicu onRangeChange", () => {
    const mockOnRangeChange = jest.fn();
    const { container } = render(
      <DateRangeFilter
        dateFrom="2026-01-01"
        dateTo="2026-01-31"
        onRangeChange={mockOnRangeChange}
      />
    );
    const dateInputs = container.querySelectorAll('input[type="date"]');
    fireEvent.change(dateInputs[1], { target: { value: "2026-02-28" } });
    expect(mockOnRangeChange).toHaveBeenCalledWith({
      dateFrom: "2026-01-01",
      dateTo: "2026-02-28",
    });
  });

  test("disabled state — input non-aktif", () => {
    const { container } = render(
      <DateRangeFilter
        dateFrom="2026-01-01"
        dateTo="2026-01-31"
        onRangeChange={() => {}}
        disabled={true}
      />
    );
    const dateInputs = container.querySelectorAll('input[type="date"]');
    expect(dateInputs[0].disabled).toBe(true);
    expect(dateInputs[1].disabled).toBe(true);
  });
});
