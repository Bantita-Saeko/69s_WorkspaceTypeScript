// Test 01

interface RawDefect{
    bugCode: string,
    isBlocking: boolean
};

interface DefectCard {
    code: string,
    severityLabel: string
};

const toDefectCards = (defects: RawDefect[]): DefectCard[] =>
    defects.map((defect: RawDefect): DefectCard => ({
        code: defect.bugCode,
        severityLabel: defect.isBlocking ? "Blocker" : "Normal" 
    }));

const sampletoDefectCard: DefectCard[] = [
    { code: "0123", severityLabel: "22" },
]