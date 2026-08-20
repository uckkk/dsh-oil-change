import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "换油周期";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "oil_change",
    description: "换油周期：按参数精确计算，返回明确建议。",
    parameters: {"type":{"type":"string","description":"机油类型：矿物油/半合成/全合成，默认全合成"},"months":{"type":"number","description":"距上次换油月数"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "全合成";
  const km = { "矿物油": 5000, "半合成": 7500, "全合成": 10000 }[type] || 10000;
  const months = Number(a.months || 6);
  return { output: { oil_type: type, interval_km: km, time_months: months, note: "换油周期：矿物油5000km、半合成7500、全合成10000km；时间上限约6个月-1年（先到为准）。暴力驾驶/短途多可提前。" } };
})(args),
  }));
}

export { apply, inject, name };
