/**
 * Unit Test — Atoms
 * Memverifikasi bahwa setiap komponen atom dapat dirender tanpa error.
 */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Button from "../../src/presentation/atoms/Button.jsx";
import Input from "../../src/presentation/atoms/Input.jsx";
import Icon from "../../src/presentation/atoms/Icon.jsx";
import Typography from "../../src/presentation/atoms/Typography.jsx";
import Badge from "../../src/presentation/atoms/Badge.jsx";
import SkeletonLoader from "../../src/presentation/atoms/SkeletonLoader.jsx";

describe("Atoms — Button", () => {
  test("render varian primary", () => {
    render(<Button variant="primary">Click me</Button>);
    expect(screen.getByText("Click me")).toBeTruthy();
  });

  test("render varian secondary", () => {
    render(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByText("Secondary")).toBeTruthy();
  });

  test("render varian ghost", () => {
    render(<Button variant="ghost">Ghost</Button>);
    expect(screen.getByText("Ghost")).toBeTruthy();
  });

  test("onClick callback dipanggil", () => {
    const mockClick = jest.fn();
    render(<Button onClick={mockClick}>Click</Button>);
    fireEvent.click(screen.getByText("Click"));
    expect(mockClick).toHaveBeenCalledTimes(1);
  });

  test("disabled state", () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByText("Disabled").closest("button").disabled).toBe(true);
  });
});

describe("Atoms — Input", () => {
  test("render input text", () => {
    const { container } = render(<Input type="text" placeholder="Enter text" />);
    expect(screen.getByPlaceholderText("Enter text")).toBeTruthy();
  });

  test("render dengan label", () => {
    render(<Input label="Username" placeholder="Enter" />);
    expect(screen.getByText("Username")).toBeTruthy();
  });

  test("onChange callback dipanggil", () => {
    const mockChange = jest.fn();
    render(<Input onChange={mockChange} placeholder="Test" />);
    fireEvent.change(screen.getByPlaceholderText("Test"), { target: { value: "hello" } });
    expect(mockChange).toHaveBeenCalled();
  });
});

describe("Atoms — Icon", () => {
  test("render ikon berdasarkan nama", () => {
    const { container } = render(<Icon name="TrendingUp" size={24} />);
    expect(container.querySelector("svg")).toBeTruthy();
  });

  test("render fallback untuk ikon tidak dikenal", () => {
    const { container } = render(<Icon name="UnknownIcon" />);
    // Should render default icon (BarChart3) without crash
    expect(container.querySelector("svg")).toBeTruthy();
  });
});

describe("Atoms — Typography", () => {
  test("render varian h1", () => {
    render(<Typography variant="h1">Heading</Typography>);
    const element = screen.getByText("Heading");
    expect(element.tagName).toBe("H1");
  });

  test("render varian body (default)", () => {
    render(<Typography>Body text</Typography>);
    const element = screen.getByText("Body text");
    expect(element.tagName).toBe("P");
  });

  test("render varian metric", () => {
    render(<Typography variant="metric">1234</Typography>);
    const element = screen.getByText("1234");
    expect(element.tagName).toBe("SPAN");
  });
});

describe("Atoms — Badge", () => {
  test("render badge confirmed", () => {
    render(<Badge status="confirmed">Confirmed</Badge>);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });

  test("render badge pending", () => {
    render(<Badge status="pending">Pending</Badge>);
    expect(screen.getByText("Pending")).toBeTruthy();
  });

  test("render badge default status", () => {
    render(<Badge>Unknown</Badge>);
    expect(screen.getByText("Unknown")).toBeTruthy();
  });
});

describe("Atoms — SkeletonLoader", () => {
  test("render skeleton dengan className", () => {
    const { container } = render(<SkeletonLoader className="h-28" />);
    expect(container.querySelector('[role="status"]')).toBeTruthy();
  });

  test("render skeleton tanpa className", () => {
    const { container } = render(<SkeletonLoader />);
    expect(container.firstChild).toBeTruthy();
  });
});
