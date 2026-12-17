interface TestCaseItem {
  caseCode: string;
  isPassed: boolean;
}

const formatTestBadges = (cases: TestCaseItem[]): string[] =>
  cases.map((testCase: TestCaseItem): string =>
      `${testCase.caseCode} - ${testCase.isPassed ? "PASS" : "FAIL"}`
  );

const sampleCases: TestCaseItem[] = [
  { caseCode: "TC-01", isPassed: true },
  { caseCode: "TC-02", isPassed: false },
  { caseCode: "TC-03", isPassed: true },
];

console.log(formatTestBadges(sampleCases));
// ["TC-01 - PASS", "TC-02 - FAIL", "TC-03 - PASS"]

// Test 01
console.log("Test 01: Map with Interface");

interface OrderSummary {
    orderId: string,
    totalAmount: number
};

const formatOrderSummaries = (orders: OrderSummary[]): string[] =>
    orders.map((order: OrderSummary): string => `Order ${order.orderId}: ${order.totalAmount} THB`);

const sampleFormatOrder: OrderSummary[] = [
    { orderId: "O-01", totalAmount: 199 },
    { orderId: "O-02", totalAmount: 299  },
    { orderId: "O-03", totalAmount: 399  }
];

console.log(formatOrderSummaries(sampleFormatOrder));

//Test 02
console.log("Test 02: Map with Interface");

interface PracticeLog {
    topicName: string,
    minute: number
};

const formatPracticeLogs = (logs: PracticeLog[]): string[] =>
    logs.map((log: PracticeLog): string => `${log.topicName}: ${log.minute} mins`);

const sampleFormatPractice: PracticeLog[] = [
    { topicName: "Execercise01", minute: 20 },
    { topicName: "Execercise02", minute: 30 },
    { topicName: "Execercise03", minute: 40 }
];

console.log(formatPracticeLogs(sampleFormatPractice));

// Test 03
console.log("Test 03: Map with Interface")

interface BuildItem {
    buildId: string,
    durationSec: number
};

const formatBuildLabels = (builds: BuildItem[]): string[] =>
    builds.map((build: BuildItem): string => `Build ${build.buildId} (${build.durationSec}s)`);

const sampleForBuildLabels: BuildItem[] = [
    { buildId: "B-01", durationSec: 15 },
    { buildId: "B-02", durationSec: 20 },
    { buildId: "B-03", durationSec: 25 }
];

console.log(formatBuildLabels(sampleForBuildLabels));

// Test 04

console.log("Test 04: Map with Interface")

interface LineItem {
    unitPrice: number,
    quantity: number
};

const calculateItemTotals = (items: LineItem[]): number[] =>
    items.map((item: LineItem): number => item.quantity * item.unitPrice);

const sampleCalculate: LineItem[] = [
    { unitPrice: 20, quantity: 1 },
    { unitPrice: 30, quantity: 2 },
    { unitPrice: 40, quantity: 3 }
];

console.log(calculateItemTotals(sampleCalculate));
