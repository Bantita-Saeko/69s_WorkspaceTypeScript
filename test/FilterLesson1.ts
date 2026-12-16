// Example 01
interface PencilItem {
  model: string;
  remaining: number;
}

const getLowStockPencils = (pencils: PencilItem[]): PencilItem[] =>
  pencils.filter((pencil: PencilItem): boolean => pencil.remaining <= 10);

const pencilStock: PencilItem[] = [
  { model: "2B Standard", remaining: 25 },
  { model: "HB Draft", remaining: 6 },
  { model: "4B Sketch", remaining: 10 },
];

console.log(getLowStockPencils(pencilStock));
// [{ model: "HB Draft", remaining: 6 }, { model: "4B Sketch", remaining: 10 }]

// Test 1
interface TaskItem {
    taskTitle: string,
    minute: number
};

const getShortTask = (tasks: TaskItem[]): TaskItem[] =>
    tasks.filter((tasks: TaskItem): boolean => tasks.minute <= 20);

const sampleShortTask: TaskItem[] = [
  { taskTitle: "Take a rest", minute: 30},
  { taskTitle: "Take a shower", minute: 10},
  { taskTitle: "Take a execise", minute: 30}
]

console.log(getShortTask(sampleShortTask));