import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MeetHomePage } from "@/routes/index";

describe("Meet homepage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("enables Join after text is entered and safely opens the meeting link", () => {
    const openWindow = vi.spyOn(window, "open").mockReturnValue(null);
    render(<MeetHomePage />);

    const joinButton = screen.getByRole("button", { name: "Join" });
    expect(joinButton).toBeDisabled();

    fireEvent.change(screen.getByRole("textbox", { name: "Enter a code or link" }), {
      target: { value: "abc-123" },
    });
    expect(joinButton).toBeEnabled();

    fireEvent.click(joinButton);
    expect(openWindow).toHaveBeenCalledWith(
      "https://translate.google.com/?hl=bn&sl=en&tl=bn&op=translate",
      "_blank",
      "noopener,noreferrer",
    );
    expect(screen.getByRole("status")).toHaveTextContent("Loading");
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