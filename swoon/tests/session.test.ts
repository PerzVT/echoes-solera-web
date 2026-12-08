import { describe, expect, it } from "vitest";
import { parseViewer, viewerFromEmail } from "@/lib/session";

describe("mock session", () => {
  it("reads a stored viewer and rejects anything else", () => {
    expect(parseViewer(JSON.stringify({ name: "Mara", email: "mara@example.com" }))).toEqual({
      name: "Mara",
      email: "mara@example.com",
    });
    expect(parseViewer(null)).toBeNull();
    expect(parseViewer("not json")).toBeNull();
    expect(parseViewer(JSON.stringify({ name: "", email: "x@example.com" }))).toBeNull();
    expect(parseViewer(JSON.stringify({ name: "Mara" }))).toBeNull();
  });

  it("names a viewer from the email address", () => {
    expect(viewerFromEmail("mara.lind@example.com")).toEqual({ name: "Mara lind", email: "mara.lind@example.com" });
    expect(viewerFromEmail("@example.com").name).toBe("Viewer");
  });
});
