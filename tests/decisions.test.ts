import { describe, it, expect } from "vitest";
import { DECISION_RETIRED_MESSAGE } from "../src/core/decisions.ts";

describe("decision_save 停用", () => {
  it("返回归属说明，不再提「知识库」也不承诺记录", () => {
    expect(DECISION_RETIRED_MESSAGE).toContain("agent-mobile/memx");
    expect(DECISION_RETIRED_MESSAGE).not.toContain("知识库");
  });
});
