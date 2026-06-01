/**
 * Unit Test — UT-05: DateRangeFilter
 * Memverifikasi bahwa komponen DateRangeFilter (berbasis dropdown select)
 * merender dengan benar dan memicu onRangeChange saat nilai berubah.
 *
 * Catatan: Komponen menggunakan dropdown select (day/month/year) sebagai
 * pengganti input[type="date"] native untuk mencegah crash akibat input
 * tahun tidak valid secara parsial.
 */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import DateRangeFilter from "../../src/presentation/molecules/DateRangeFilter.jsx";

describe("UT-05: DateRangeFilter", () => {
  test("render komponen dengan label From dan To", () => {
    render(
      <DateRangeFilter
        dateFrom="2026-01-01"
        dateTo="2026-01-31"
        onRangeChange={() => {}}
        labelFrom="From"
        labelTo="To"
      />
    );
    expect(screen.getByText("From")).toBeTruthy();
    expect(screen.getByText("To")).toBeTruthy();
  });

  test("render dropdown select untuk day, month, year (dateFrom)", () => {
    const { container } = render(
      <DateRangeFilter
        dateFrom="2026-03-15"
        dateTo="2026-03-31"
        onRangeChange={() => {}}
      />
    );
    // Komponen merender 6 select (day/month/year × 2 picker)
    const selects = container.querySelectorAll("select");
    expect(selects.length).toBe(6);
  });

  test("perubahan bulan dateFrom memicu onRangeChange dengan format YYYY-MM-DD", () => {
    const mockOnRangeChange = jest.fn();
    const { container } = render(
      <DateRangeFilter
        dateFrom="2026-01-15"
        dateTo="2026-01-31"
        onRangeChange={mockOnRangeChange}
        labelFrom="From"
        labelTo="To"
      />
    );
    // Select ke-2 dari picker pertama adalah month selector
    const selects = container.querySelectorAll("select");
    // selects[0]=day, selects[1]=month, selects[2]=year (dateFrom)
    fireEvent.change(selects[1], { target: { value: "3" } }); // Maret
    expect(mockOnRangeChange).toHaveBeenCalledWith(
      expect.objectContaining({ dateFrom: expect.stringMatching(/^2026-03-/) })
    );
  });

  test("perubahan tahun dateTo memicu onRangeChange", () => {
    const mockOnRangeChange = jest.fn();
    const { container } = render(
      <DateRangeFilter
        dateFrom="2026-01-01"
        dateTo="2026-01-31"
        onRangeChange={mockOnRangeChange}
        labelFrom="From"
        labelTo="To"
      />
    );
    // selects[3]=day, selects[4]=month, selects[5]=year (dateTo)
    const selects = container.querySelectorAll("select");
    fireEvent.change(selects[5], { target: { value: "2025" } });
    expect(mockOnRangeChange).toHaveBeenCalledWith(
      expect.objectContaining({ dateTo: expect.stringMatching(/^2025-/) })
    );
  });

  test("disabled state — semua select non-aktif", () => {
    const { container } = render(
      <DateRangeFilter
        dateFrom="2026-01-01"
        dateTo="2026-01-31"
        onRangeChange={() => {}}
        disabled={true}
      />
    );
    const selects = container.querySelectorAll("select");
    expect(selects.length).toBe(6);
    selects.forEach((select) => {
      expect(select.disabled).toBe(true);
    });
  });
});
