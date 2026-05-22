/**
 * Unit Test — UT-04: SearchBar
 * Memverifikasi bahwa input pencarian memicu callback onSearch.
 */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SearchBar from "../../src/presentation/molecules/SearchBar.jsx";

describe("UT-04: SearchBar", () => {
  test("render komponen dengan placeholder default", () => {
    render(<SearchBar />);
    expect(screen.getByPlaceholderText("Search...")).toBeTruthy();
  });

  test("render dengan custom placeholder", () => {
    render(<SearchBar placeholder="Cari data..." />);
    expect(screen.getByPlaceholderText("Cari data...")).toBeTruthy();
  });

  test("input pencarian memicu callback onSearch", () => {
    const mockOnSearch = jest.fn();
    render(<SearchBar onSearch={mockOnSearch} />);
    const input = screen.getByPlaceholderText("Search...");
    fireEvent.change(input, { target: { value: "test query" } });
    expect(mockOnSearch).toHaveBeenCalledWith("test query");
  });

  test("input pencarian memicu callback onChange", () => {
    const mockOnChange = jest.fn();
    render(<SearchBar onChange={mockOnChange} />);
    const input = screen.getByPlaceholderText("Search...");
    fireEvent.change(input, { target: { value: "hello" } });
    expect(mockOnChange).toHaveBeenCalledWith("hello");
  });

  test("controlled mode — value dari props", () => {
    render(<SearchBar value="controlled value" />);
    const input = screen.getByDisplayValue("controlled value");
    expect(input).toBeTruthy();
  });
});
