import { describe, it, expect } from "vitest";
import {
  buildKbSearchUrl,
  buildIdeaBody,
  buildIdeaUrl,
  describeIdeaHttpFailure,
  formatKbHits,
  formatSavedIdea,
} from "../src/core/ideas.ts";

const CONFIG = { bffBase: "http://127.0.0.1:19234/", token: "t" };

describe("ideas 纯函数", () => {
  it("URL 拼接（去尾斜杠，查询参数编码）", () => {
    expect(buildIdeaUrl(CONFIG)).toBe("http://127.0.0.1:19234/api/internal/ideas");
    expect(buildIdeaUrl({ bffBase: "http://127.0.0.1:19234", token: "t" })).toBe(
      "http://127.0.0.1:19234/api/internal/ideas",
    );
    expect(buildKbSearchUrl(CONFIG, "手机 组件")).toContain("q=%E6%89%8B%E6%9C%BA+%E7%BB%84%E4%BB%B6");
  });

  it("请求体：字段与 /api/internal/ideas 契约一致，sourceRef 有则带、无则不带", () => {
    expect(buildIdeaBody({ title: "手机小组件", content: "以后也许做", sourceRef: "ses_1" })).toEqual({
      title: "手机小组件",
      content: "以后也许做",
      source: "user-instruction",
      sourceRef: "ses_1",
    });
    expect(buildIdeaBody({ title: "x", content: "y" })).toEqual({
      title: "x",
      content: "y",
      source: "user-instruction",
    });
    expect(buildIdeaBody({ title: undefined, content: undefined })).toMatchObject({ title: "", content: "" });
  });

  it("保存回执：成功说清「暂时不用做事」，无回执如实说", () => {
    expect(formatSavedIdea({ id: "01J", ref: "idea/01J", title: "手机小组件" })).toContain("暂时不需要你做什么");
    expect(formatSavedIdea({})).toContain("没回执");
  });

  it("检索结果：空 / 未配置 / 多条截断", () => {
    expect(formatKbHits({ configured: false, hits: [] })).toContain("没配置");
    expect(formatKbHits({ configured: true, hits: [] })).toContain("没找到");
    const hits = Array.from({ length: 5 }, (_, i) => ({ title: `想法${i}`, snippet: "内容" }));
    const text = formatKbHits({ configured: true, hits });
    expect(text).toContain("找到 5 条");
    expect(text).toContain("另有 2 条未列出");
  });

  it("错误文案：503 解释为服务端暂不可用，其余带状态码", () => {
    expect(describeIdeaHttpFailure("想法", 503)).toContain("暂时不可用");
    expect(describeIdeaHttpFailure("想法", 500)).toContain("500");
  });
});
