/**
 * Unit Test — UT-01: StatCard
 * Memverifikasi bahwa komponen StatCard dapat dirender dengan benar
 * termasuk pada kondisi nilai null atau undefined.
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import StatCard from "../../src/presentation/molecules/StatCard.jsx";

describe("UT-01: StatCard", () => {
  test("render komponen dengan props lengkap", () => {
    const { container } = render(
      <StatCard
        label="Total Booking"
        value={42}
        icon="TrendingUp"
        format="number"
      />
    );
    expect(container).toBeTruthy();
    expect(screen.getByText("42")).toBeTruthy();
    expect(screen.getByText("Total Booking")).toBeTruthy();
  });

  test("render komponen dengan nilai null — tetap tampil tanpa crash", () => {
    const { container } = render(
      <StatCard label="Metric" value={null} format="number" />
    );
    expect(container).toBeTruthy();
    expect(screen.getByText("0")).toBeTruthy();
  });

  test("render komponen dengan nilai undefined — tetap tampil tanpa crash", () => {
    const { container } = render(
      <StatCard label="Revenue" value={undefined} format="currency" />
    );
    expect(container).toBeTruthy();
    expect(screen.getByText("Rp 0")).toBeTruthy();
  });

  test("render format percent", () => {
    render(<StatCard label="Conversion" value={85} format="percent" />);
    expect(screen.getByText("85%")).toBeTruthy();
  });

  test("render format currency", () => {
    render(<StatCard label="Revenue" value={1500000} format="currency" />);
    // formatIDR should format with Indonesian locale
    expect(screen.getByText(/Rp/)).toBeTruthy();
  });

  test("render trend indicator up", () => {
    const { container } = render(
      <StatCard label="Sales" value={100} trend="up" />
    );
    expect(container).toBeTruthy();
  });

  test("render trend indicator down", () => {
    const { container } = render(
      <StatCard label="Sales" value={50} trend="down" />
    );
    expect(container).toBeTruthy();
  });
});
