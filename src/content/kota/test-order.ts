// Two of KOTA's test conversations, copied word for word from Retell's text playground on 2026-11-12,
// against the demo restaurant Golden Lotus Kitchen (synthetic menu; no real food is made). Lines are
// excerpts: the greeting and the tool calls are left out. Never edit a line by hand; copy again.

export type CallLine = { who: "caller" | "kota"; text: string };
export type TestCall = { language: "中文" | "English"; label: string; lines: CallLine[] };

export const testCalls: TestCall[] = [
  {
    language: "中文",
    label: "Test order · 中文 · demo restaurant · text playground",
    lines: [
      { who: "caller", text: "你好，我想点餐。有什么面或者饭？" },
      { who: "kota", text: "有牛肉炒面，$13.95；还有扬州炒饭，$12.95。您想要哪个？" },
      { who: "caller", text: "来一份扬州炒饭，再来两份猪肉饺子。" },
      { who: "kota", text: "扬州炒饭可以。猪肉饺子要蒸的还是煎的？" },
      { who: "caller", text: "煎的。就这些。" },
      { who: "kota", text: "一份扬州炒饭、两份煎猪肉饺子。税前共 $30.85。取餐姓名叫什么？" },
    ],
  },
  {
    language: "English",
    label: "Test order · English · demo restaurant · text playground",
    lines: [
      { who: "caller", text: "OK then, a lunch combo with mapo tofu, and two cokes." },
      { who: "kota", text: "What spice level would you like for the mapo tofu: mild, medium, or spicy?" },
      { who: "caller", text: "Medium." },
      { who: "kota", text: "Added the medium mapo tofu lunch combo and two Cokes. What else can I get you?" },
    ],
  },
];
