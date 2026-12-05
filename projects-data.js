/* Shared project catalog for index.html and project.html */
window.VIRTUAL_HUB_CONFIG = {
  whatsappNumber: "919032606211",
  instructablesUrl: "https://www.instructables.com/member/BhaskarP6/instructables",
  demoEmail: "ameershaik0719@gmail.com"
};

window.PROJECT_ICONS = {
  robot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="13" r="1.2"/><circle cx="15" cy="13" r="1.2"/><path d="M9.5 16.5h5M3 12v3M21 12v3"/>',
  iot: '<circle cx="12" cy="18" r="1.5"/><path d="M8.5 14.5a5 5 0 0 1 7 0M5.5 11.5a9 9 0 0 1 13 0M2.5 8.5a13 13 0 0 1 19 0"/>',
  code: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18M9 12l-2 2 2 2M15 12l2 2-2 2M13 11l-2 6"/>',
  brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h1V4H9zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h-1V4h1z"/><path d="M10 9H8M14 9h2M10 15H8M14 15h2"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7z"/><path d="M9 14h6M12 11v6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  leaf: '<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19l7-7M3 21l2-2"/>',
  drone: '<circle cx="5" cy="5" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><rect x="9" y="9" width="6" height="6" rx="1.5"/><path d="M7 7l2 2M17 7l-2 2M7 17l2-2M17 17l-2-2"/>',
  web: '<rect x="2" y="4" width="14" height="11" rx="2"/><path d="M6 19h6M9 15v4"/><rect x="17" y="8" width="5" height="12" rx="1.2"/><path d="M19 17.5h1"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5L2 9z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'
};

window.PROJECTS = [
  {
    slug: "obstacle-avoiding-robot",
    title: "Obstacle-Avoiding Robot",
    desc: "Arduino ultrasonic bot built hands-on in our Degree College Internships so students gain real working knowledge.",
    tag: "Robotics",
    icon: "robot",
    src: "Assets/Obstacle Avoidance1.jpeg",
    srcPos: "50% 58%",
    photos: [
      { src: "Assets/Obstacle Avoidance1.jpeg", pos: "50% 58%", caption: "Assembled Arduino bot with servo-mounted ultrasonic sensor" },
      { src: "Assets/Obstacle Avoidance2.jpeg", pos: "50% 64%", caption: "Degree college internship workshop — students testing robots live" }
    ],
    level: "Degree College Internship · Mini / Major Project",
    duration: "1–2 Weeks",
    overview: "An autonomous wheeled robot powered by Arduino and an HC-SR04 ultrasonic sensor. Offered both as a project build and a hands-on Degree College Internship program, students assemble the hardware, wire motor drivers and sensors, write the embedded C++ logic, and test live obstacle avoidance on the floor to gain practical working knowledge.",
    tech: ["Arduino Uno", "HC-SR04 Ultrasonic", "L298N Motor Driver", "SG90 Servo", "DC Geared Motors", "Embedded C++"],
    features: [
      "Hands-on Degree College Internship training with live floor testing",
      "Real-time distance scanning with ultrasonic sensor & servo sweep",
      "Smooth motor speed and autonomous turn control via L298N driver",
      "Step-by-step wiring and code explanation for practical working knowledge"
    ],
    deliverables: ["Working Robot Kit / Hardware", "Degree College Internship Training", "Circuit Diagrams & Source Code", "Project Report, PPT & Viva Prep"]
  },
  {
    slug: "smart-home-automation",
    title: "Smart Home Automation",
    desc: "Control lights and fans from your phone using ESP32 and the cloud.",
    tag: "IoT",
    icon: "iot",
    src: "",
    level: "Mini / Major Project",
    duration: "1–2 Weeks",
    overview: "A Wi-Fi connected home automation system built on ESP32 that lets users switch appliances on or off remotely from a mobile app or web dashboard while keeping manual wall-switch safety and live status sync.",
    tech: ["ESP32 Wi-Fi", "4-Channel Relay Module", "DHT11 Sensor", "MQTT / Firebase", "Web & Mobile Dashboard", "Arduino IDE"],
    features: [
      "Real-time appliance control over Wi-Fi from anywhere",
      "Live room temperature and humidity monitoring",
      "Timer schedules and energy-saving automation rules",
      "Opto-isolated relay protection for AC loads"
    ],
    deliverables: ["Assembled IoT Hardware", "Cloud Dashboard Setup", "Firmware & Wiring Guide", "Project Report, PPT & Viva Prep"]
  },
  {
    slug: "face-recognition-attendance",
    title: "Face Recognition Attendance",
    desc: "OpenCV and Python mark attendance automatically from a camera feed.",
    tag: "AI / ML",
    icon: "brain",
    src: "",
    level: "Final Year / Major Project",
    duration: "2–3 Weeks",
    overview: "A computer-vision attendance system that detects and recognizes student faces from a live webcam or IP camera stream, automatically logging timestamps and exporting clean CSV/Excel attendance reports without proxy entries.",
    tech: ["Python", "OpenCV", "Face Recognition / dlib", "NumPy & Pandas", "SQLite / CSV Export", "Tkinter / Web UI"],
    features: [
      "Real-time multi-face detection and identity matching",
      "Duplicate-entry prevention within the same class session",
      "One-click student enrollment with live camera capture",
      "Automated daily and monthly CSV/Excel attendance sheets"
    ],
    deliverables: ["Complete Python Source Code", "Trained Model & Sample Dataset", "Setup & Demo Walkthrough", "IEEE-Style Report, PPT & Viva Prep"]
  },
  {
    slug: "auto-irrigation-system",
    title: "Auto Irrigation System",
    desc: "Soil moisture sensors water crops only when they need it.",
    tag: "Agriculture",
    icon: "leaf",
    src: "",
    level: "Mini / Major Project",
    duration: "1–2 Weeks",
    overview: "An automated smart-farming system that reads soil moisture, temperature, and water-tank levels to turn the irrigation pump on only when crops actually need water — reducing water waste and manual monitoring.",
    tech: ["ESP32 / Arduino", "Capacitive Soil Moisture Sensor", "5V Water Pump & Relay", "16x2 I2C LCD", "IoT Alerts", "C / C++"],
    features: [
      "Automatic pump activation based on calibrated moisture thresholds",
      "Live moisture percentage and pump state shown on LCD / dashboard",
      "Dry-run tank protection and optional cloud alerts",
      "Corrosion-resistant capacitive soil sensing"
    ],
    deliverables: ["Working Demo Setup", "Circuit Schematic & Code", "Calibration Guide", "Project Report, PPT & Viva Prep"]
  },
  {
    slug: "surveillance-drone",
    title: "Surveillance Drone",
    desc: "A custom quadcopter with live camera streaming.",
    tag: "Drones",
    icon: "drone",
    src: "",
    level: "Final Year / Major Project",
    duration: "3–4 Weeks",
    overview: "A custom-built quadcopter tuned for stable flight and live wireless video telemetry. Students learn frame assembly, ESC calibration, PID flight-controller tuning, battery safety, and FPV camera streaming.",
    tech: ["Flight Controller (Pixhawk / KK)", "Brushless Motors & ESCs", "LiPo Power System", "FPV / Wi-Fi Camera", "2.4GHz Transmitter", "PID Tuning"],
    features: [
      "Stable quadcopter flight with calibrated IMU and ESCs",
      "Live wireless video feed to phone or ground monitor",
      "Fail-safe return / low-battery warning configuration",
      "Hands-on assembly, balancing, and flight testing training"
    ],
    deliverables: ["Custom Quadcopter Build", "Flight Controller Configuration", "Safety & Tuning Manual", "Project Report, PPT & Viva Prep"]
  },
  {
    slug: "college-event-app",
    title: "College Event App",
    desc: "A Flutter app for event registrations, schedules and alerts.",
    tag: "App Dev",
    icon: "web",
    src: "",
    level: "Mini / Major Project",
    duration: "2–3 Weeks",
    overview: "A cross-platform mobile app built with Flutter and Firebase for campus fests, hackathons, and club events — featuring instant event discovery, seat registration, QR check-ins, and push notifications.",
    tech: ["Flutter & Dart", "Firebase Auth", "Cloud Firestore", "Push Notifications", "QR Pass Check-In", "Material UI"],
    features: [
      "Student login and one-tap event registration",
      "Live schedule updates and push reminders",
      "Digital QR pass generation for fast venue check-in",
      "Admin dashboard to manage events and participant lists"
    ],
    deliverables: ["Full Flutter Project & APK", "Firebase Backend Setup", "Architecture & ER Diagrams", "Project Report, PPT & Viva Prep"]
  }
];
