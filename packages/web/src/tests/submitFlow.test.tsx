import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Step2Details from "../app/wizard/components/Step2Details";
import { useFormStore } from "../stores/formStore";

global.fetch = jest.fn();

describe("Submit flow", () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
    // set a minimal basic info in store
    useFormStore.setState({
      basicInfo: {
        fullName: "Test User",
        email: "test@example.com",
        departmentName: "Engineering",
        employeeId: "ENG-001",
        photoBase64: null,
        notes: "",
      },
    });
  });

  it("handles sequential POST + logs", async () => {
    // first POST (basicInfo) then second POST (details)
    (fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({}),
    });

    render(<Step2Details />);

    const btn = screen.getByText("Submit");
    userEvent.click(btn);

    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2), {
      timeout: 8000,
    });
    await waitFor(() => screen.getByText(" basicInfo saved!"), {
      timeout: 8000,
    });
    await waitFor(() => screen.getByText(" details saved!"), {
      timeout: 8000,
    });
  });
});
