import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Header } from "@/components/tenderbase/header";
import { navigationMenus } from "@/components/tenderbase/navigation-data";

const navOrder = (container: HTMLElement) =>
  Array.from(container.querySelectorAll(".tb-header-nav > .tb-button")).map((node) =>
    (node.textContent ?? "").trim(),
  );

describe("Header navigation rules", () => {
  it("puts Search Tenders ahead of the Platform menu", () => {
    const { container } = render(<Header />);
    const order = navOrder(container);

    expect(order[0]).toBe("Search Tenders");
    expect(order.indexOf("Search Tenders")).toBeLessThan(order.indexOf("Platform"));

    const searchTenders = screen.getByRole("link", { name: "Search Tenders" });
    expect(searchTenders.getAttribute("href")).toBe("/search-tenders");
  });

  it("keeps only one Solutions group and never labels it", () => {
    const solutions = navigationMenus.find((menu) => menu.label === "Solutions");
    expect(solutions?.groups.map((group) => group.label)).toEqual(["By customer type"]);
    expect(
      navigationMenus.some((menu) =>
        menu.groups.some((group) => group.label === "By business goal"),
      ),
    ).toBe(false);

    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Solutions" }));

    const menu = screen.getByLabelText("Solutions menu");
    expect(menu.textContent).not.toContain("By customer type");
    expect(menu.textContent).not.toContain("By business goal");
    expect(screen.getByRole("link", { name: /Solutions for bid managers/ })).toBeTruthy();
  });

  it("wires the phone drawer to the menu toggle and gives it its own close control", () => {
    render(<Header />);

    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle.getAttribute("aria-controls")).toBe("tb-mobile-nav");

    const drawer = document.getElementById("tb-mobile-nav");
    expect(drawer).toBeTruthy();
    expect(drawer?.querySelector(".tb-drawer-head")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Close menu" })).toBeTruthy();
  });
});
