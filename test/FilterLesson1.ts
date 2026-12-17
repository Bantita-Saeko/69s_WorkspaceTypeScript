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

// Test 02
interface FileAssets {
  fileName: string,
  sizeMb: number
};

const getSmallFiles = (files: FileAssets[]): FileAssets[] => 
    files.filter((file: FileAssets): boolean => file.sizeMb <= 25);

const sampleFileAssets: FileAssets[] = [
  { fileName: "Video01", sizeMb: 100 },
  { fileName: "Video02", sizeMb: 15 },
  { fileName: "Video03", sizeMb: 10 },
];

console.log(getSmallFiles(sampleFileAssets));

//Test 03
interface StudySession {
  topic: string,
  durationMins: number
};

const getShortSessions = (sessions: StudySession[]): StudySession[] =>
  sessions.filter((session: StudySession): boolean => session.durationMins === 30);

const sampleShortSession: StudySession[] = [
  { topic: "History", durationMins: 30 },
  { topic: "Language", durationMins: 30 },
  { topic: "Physics", durationMins: 10 }, 
  { topic: "Biology", durationMins: 100 } 
];

console.log(getShortSessions(sampleShortSession));

//Test 04

interface ColorSwatch {
  swatchName: string,
  constratScore: number
};

const getHighConstrastSwatches = (swatches: ColorSwatch[]): ColorSwatch[] =>
  swatches.filter((swatche: ColorSwatch): boolean => swatche.constratScore >= 4.5);

const sampleHighConstratSwatches: ColorSwatch[] = [
  { swatchName: "Movie1", constratScore: 5 },
  { swatchName: "Movie2", constratScore: 4.5 },
  { swatchName: "Movie3", constratScore: 3 },
  { swatchName: "Movie4", constratScore: 6 }
];

console.log(getHighConstrastSwatches(sampleHighConstratSwatches));

//Test 05

interface DeviceBattery {
  deviceName: string,
  batteryLevel: number
};

const getChargedDevices = (devices: DeviceBattery[]): DeviceBattery[] =>
  devices.filter((device: DeviceBattery): boolean => device.batteryLevel >= 50);

const sampleChargeDevices: DeviceBattery[] = [
  { deviceName: "Apple", batteryLevel: 20 },
  { deviceName: "Samsung", batteryLevel: 100 },
  { deviceName: "Huawei", batteryLevel: 80 }
];

console.log(getChargedDevices(sampleChargeDevices));

//Test 06

interface DrinkOrder {
  drinkName: string,
  sugarGrams: number
};

const getLowSugarDrinks = (drinks: DrinkOrder[]): DrinkOrder[] =>
  drinks.filter((drink: DrinkOrder): boolean => drink.sugarGrams <= 20);

const sampleLowSugarDrinks: DrinkOrder[] = [
  { drinkName: "Coffee", sugarGrams: 20 },
  { drinkName: "Juice", sugarGrams: 25 },
  { drinkName: "Tea", sugarGrams: 10 }
];

console.log(getLowSugarDrinks(sampleLowSugarDrinks));