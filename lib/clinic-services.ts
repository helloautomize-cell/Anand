export type ClinicService = {
  id: string;
  name: string;
  short: string;
  detail: string;
  schemaType: "MedicalProcedure" | "MedicalTest";
};

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: "consultation",
    name: "Consultation",
    short: "A full consultation with Dr. Anand Yadav.",
    detail:
      "Your history, symptoms and earlier reports are reviewed first. The examination and the discussion happen in one unhurried visit, with time for your family's questions.",
    schemaType: "MedicalProcedure",
  },
  {
    id: "lab-tests",
    name: "Lab and blood tests",
    short: "Routine blood tests arranged at the clinic.",
    detail:
      "Common blood tests needed before or after treatment can be arranged at the clinic, so you do not need a separate trip for routine samples.",
    schemaType: "MedicalTest",
  },
  {
    id: "ecg",
    name: "ECG",
    short: "A recording of the heart's electrical activity.",
    detail:
      "An ECG records the heart's rhythm and electrical activity in a few minutes. It helps assess palpitations, chest pain and some effects on the heart muscle.",
    schemaType: "MedicalTest",
  },
  {
    id: "echo",
    name: "Echo",
    short: "An ultrasound scan of the heart.",
    detail:
      "An echocardiogram uses ultrasound to show the heart muscle, chambers and valves while they work. It is painless and does not use radiation.",
    schemaType: "MedicalTest",
  },
  {
    id: "tmt",
    name: "TMT",
    short: "A treadmill test of the heart under exercise.",
    detail:
      "A treadmill test records the heart while you walk with gradually increasing effort. It can help assess exercise tolerance and reduced blood flow to the heart.",
    schemaType: "MedicalTest",
  },
  {
    id: "radiology",
    name: "Radiology",
    short: "Imaging support when a scan is needed.",
    detail:
      "Radiology support is available for imaging that forms part of your assessment, so the results can be reviewed with the rest of your reports.",
    schemaType: "MedicalTest",
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    short: "Medicines close to the consultation rooms.",
    detail:
      "The pharmacy makes it easier to collect prescribed medicines after the consultation and ask practical questions before you go home.",
    schemaType: "MedicalProcedure",
  },
];
