import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Autocomplete from "../components/UI/Autocomplete";

global.fetch = jest.fn();

describe("Autocomplete", () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  it("renders suggestions based on input", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { id: 1, name: "Engineering" },
        { id: 2, name: "Operations" },
      ],
    });

    render(<Autocomplete fetchUrl="/api/departments" onSelect={() => {}} />);

    const input = screen.getByPlaceholderText("type to search...");
    await userEvent.type(input, "Eng");

    await waitFor(() => expect(fetch).toHaveBeenCalled());
    await waitFor(() => screen.getByText("Engineering"));
    expect(screen.getByText("Engineering")).toBeInTheDocument();
  });
});
