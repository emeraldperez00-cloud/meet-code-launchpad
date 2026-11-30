import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MeetHomePage } from "@/routes/index";

describe("Meet homepage", () => {
  it("enables Join after text is entered and shows the demo notice", () => {
    render(<MeetHomePage />);

    const joinButton = screen.getByRole("button", { name: "Join" });
    expect(joinButton).toBeDisabled();

    fireEvent.change(screen.getByRole("textbox", { name: "Enter a code or link" }), {
      target: { value: "abc-123" },
    });
    expect(joinButton).toBeEnabled();

    fireEvent.click(joinButton);
    expect(screen.getByRole("status")).toHaveTextContent("Demo only");
  });

  it("opens the three demo meeting options", () => {
    render(<MeetHomePage />);

    fireEvent.keyDown(screen.getByRole("button", { name: "Meeting options" }), { key: "Enter" });

    expect(screen.getByRole("menuitem", { name: /Start an instant meeting/ })).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /Create a meeting for later/ })).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /Schedule in calendar/ })).toBeInTheDocument();
  });

  it("opens the same meeting options from the New button", () => {
    render(<MeetHomePage />);

    fireEvent.keyDown(screen.getByRole("button", { name: "New meeting options" }), {
      key: "Enter",
    });

    expect(screen.getAllByRole("menuitem")).toHaveLength(3);
    expect(screen.getByRole("menuitem", { name: /Start an instant meeting/ })).toBeInTheDocument();
  });
});