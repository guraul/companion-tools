// companion-tools · Decision 停用说明（homebase#204）
//
// 决策/ADR 归属 agent-mobile/memx：homebase 的 /api/internal/decisions 已返回 410，
// 不再把决策写进 llm-wiki，也不新建 decision 表。本工具保留注册（避免模型去找不存在的工具），
// 但不发任何网络请求，直接说明归属。

export const DECISION_RETIRED_MESSAGE =
  "决策不再记在 homebase：项目内的决策由 agent-mobile/memx 负责，这里就不记了。";
