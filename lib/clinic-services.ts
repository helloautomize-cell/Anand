export type ClinicService = {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  listNote: string;
  short: string;
  detail: string;
  tagline: string;
  what: string;
  who: string;
  prep: string;
  time: string;
  related: { href: string; label: string };
  whatsapp: string;
  schemaType: "MedicalProcedure" | "MedicalTest";
};

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: "consultation",
    slug: "consultation",
    name: "Consultation",
    shortLabel: "Consultation",
    listNote: "Meet the surgeon",
    short: "A full consultation with Dr. Anand Yadav.",
    detail:
      "Your history, symptoms and earlier reports are reviewed first. The examination and the discussion happen in one unhurried visit, with time for your family's questions.",
    tagline: "An unhurried conversation, with your reports on the table.",
    what:
      "Dr. Yadav listens to your story, goes through your earlier reports, examines you, and explains your options in plain words. Sometimes the answer is surgery. Often it is medicines, a test or simply watching closely.",
    who:
      "Chest pain, breathlessness, palpitations, leg pain on walking, a child with a heart condition, or anyone told they may need heart, lung or vascular surgery and wanting a second opinion.",
    prep:
      "Bring every earlier report, your medicine strips or a list, and a family member if you like. Write your questions down.",
    time:
      "Book ahead so you are seen close to your time. Walk-ins are welcome during OPD hours.",
    related: {
      href: "/treatments/check-ups-second-opinion/",
      label: "Check-ups and second opinion",
    },
    whatsapp:
      "Hello, I would like to book a consultation with Dr. Anand Yadav at Anand Heart Center.",
    schemaType: "MedicalProcedure",
  },
  {
    id: "lab-tests",
    slug: "lab",
    name: "Lab and blood tests",
    shortLabel: "Lab",
    listNote: "Blood and urine tests",
    short: "Routine blood tests arranged at the clinic.",
    detail:
      "Common blood tests needed before or after treatment can be arranged at the clinic, so you do not need a separate trip for routine samples.",
    tagline: "Samples taken here, so you do not have to go across town.",
    what:
      "Blood and urine tests that heart and vascular care depends on: sugar and HbA1c, cholesterol, kidney and liver function, blood counts, and clotting tests before a procedure.",
    who:
      "Anyone the doctor asks to test, people with diabetes, high BP or high cholesterol, and patients preparing for surgery or on blood thinners.",
    prep:
      "Some tests need 8 to 12 hours of fasting. Plain water is fine. Ask when you book which of your tests need it.",
    time: "A sample takes a few minutes. Report times depend on the test.",
    related: { href: "/treatments/follow-up-care/", label: "Follow-up care" },
    whatsapp: "Hello, I would like to book a lab test at Anand Heart Center.",
    schemaType: "MedicalTest",
  },
  {
    id: "ecg",
    slug: "ecg",
    name: "ECG",
    shortLabel: "ECG",
    listNote: "Your heart's rhythm",
    short: "A recording of the heart's electrical activity.",
    detail:
      "An ECG records the heart's rhythm and electrical activity in a few minutes. It helps assess palpitations, chest pain and some effects on the heart muscle.",
    tagline: "A quick, painless recording of your heart's electrical rhythm.",
    what:
      "Small sticky pads are placed on your chest, arms and legs. They record the heart's electrical signals as a tracing. Nothing goes into your body and you feel nothing.",
    who:
      "Chest pain, palpitations, dizziness or fainting, breathlessness, high BP, diabetes, and as a routine check before surgery.",
    prep: "No preparation. Wear a top that is easy to open at the front.",
    time: "Usually about 5 to 10 minutes.",
    related: { href: "/treatments/angioplasty/", label: "Angioplasty and stents" },
    whatsapp: "Hello, I would like to book an ECG at Anand Heart Center.",
    schemaType: "MedicalTest",
  },
  {
    id: "echo",
    slug: "echo",
    name: "Echo",
    shortLabel: "Echo",
    listNote: "An ultrasound of the heart",
    short: "An ultrasound scan of the heart.",
    detail:
      "An echocardiogram uses ultrasound to show the heart muscle, chambers and valves while they work. It is painless and does not use radiation.",
    tagline: "See how your heart pumps and how its valves open and close.",
    what:
      "An ultrasound scan of the heart. A probe with a little gel is moved over your chest to show the heart's chambers, its pumping strength, the valves, and holes or other conditions present from birth.",
    who:
      "Breathlessness, a heart murmur, swelling of the feet, known valve disease, children with heart conditions, and before and after heart surgery.",
    prep: "No fasting and no preparation. Bring any earlier echo reports to compare.",
    time: "Usually about 20 to 40 minutes.",
    related: { href: "/treatments/valve-surgery/", label: "Valve repair and replacement" },
    whatsapp: "Hello, I would like to book an echo at Anand Heart Center.",
    schemaType: "MedicalTest",
  },
  {
    id: "tmt",
    slug: "tmt",
    name: "TMT",
    shortLabel: "TMT",
    listNote: "Your heart under effort",
    short: "A treadmill test of the heart under exercise.",
    detail:
      "A treadmill test records the heart while you walk with gradually increasing effort. It can help assess exercise tolerance and reduced blood flow to the heart.",
    tagline: "Shows whether your heart gets enough blood when it works harder.",
    what:
      "You walk on a treadmill while the speed and slope slowly increase. Your ECG and blood pressure are watched the whole time, and the test stops as soon as needed. The doctor decides first whether it is safe for you.",
    who:
      "Chest discomfort on walking or climbing stairs, checking for blocked heart arteries, and checking fitness after treatment.",
    prep:
      "A light meal 2 to 3 hours before, comfortable shoes and clothes. Ask whether to pause any of your medicines.",
    time: "About 30 to 45 minutes in all. The walking part is usually under 15 minutes.",
    related: { href: "/treatments/bypass-surgery/", label: "Bypass surgery" },
    whatsapp: "Hello, I would like to book a TMT at Anand Heart Center.",
    schemaType: "MedicalTest",
  },
  {
    id: "radiology",
    slug: "radiology",
    name: "Radiology",
    shortLabel: "Radiology",
    listNote: "X-ray and imaging",
    short: "Imaging support when a scan is needed.",
    detail:
      "Radiology support is available for imaging that forms part of your assessment, so the results can be reviewed with the rest of your reports.",
    tagline: "Pictures of the chest, lungs and heart, taken in the same building.",
    what:
      "Imaging such as a chest X-ray shows the lungs, the size of the heart and the chest wall. It helps with lung and chest problems and is used before and after surgery.",
    who:
      "Cough or breathlessness, lung and chest conditions, and patients before or after heart, lung or vascular surgery.",
    prep: "Remove metal jewellery. Tell the staff if you are or may be pregnant.",
    time: "A chest X-ray takes only a few minutes.",
    related: { href: "/treatments/lung-and-chest-surgery/", label: "Lung and chest surgery" },
    whatsapp: "Hello, I would like to book an X-ray or imaging at Anand Heart Center.",
    schemaType: "MedicalTest",
  },
  {
    id: "pharmacy",
    slug: "pharmacy",
    name: "Pharmacy",
    shortLabel: "Pharmacy",
    listNote: "Medicines before you leave",
    short: "Medicines close to the consultation rooms.",
    detail:
      "The pharmacy makes it easier to collect prescribed medicines after the consultation and ask practical questions before you go home.",
    tagline: "Collect your medicines on the way out, explained clearly.",
    what:
      "The medicines Dr. Yadav prescribes, available at the clinic. The team explains how and when to take each one, especially blood thinners after a stent, bypass or valve surgery.",
    who:
      "Every patient leaving with a prescription, and patients on long-term heart medicines who need a refill.",
    prep: "Bring the strips of the medicines you take now, so nothing is doubled or missed.",
    time: "Before you leave the clinic.",
    related: { href: "/treatments/follow-up-care/", label: "Follow-up care" },
    whatsapp:
      "Hello, I would like to book medicines from the pharmacy at Anand Heart Center.",
    schemaType: "MedicalProcedure",
  },
];
