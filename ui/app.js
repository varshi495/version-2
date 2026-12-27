const translations = {
  en: {
    prototypeTag: "CNN LIVE",
    modelLoadingTag: "CONNECTING…",
    modelOfflineTag: "API OFFLINE",
    eyebrow: "YOUR FIELD, A LITTLE CLOSER",
    headline: 'A healthier harvest<br><span>starts with a leaf.</span>',
    introText: "Share a clear photo and screen for 22 crop leaf conditions in your language.",
    fieldNoteTitle: "Field note",
    fieldNoteText: "Good light helps reveal leaf details.",
    prototypeNoticeTitle: "22-class CNN connected (trained_model.keras).",
    prototypeNoticeText: "Upload a leaf photo to run local AI screening across Corn, Potato, Paddy, and Tomato. Predictions are screening guidance—confirm locally before treatment.",
    browserNoticeTitle: "22-class CNN running in your browser (WebAssembly).",
    browserNoticeText: "Leaf photos are analyzed right on your device using the 22-class CNN—nothing leaves your browser. Predictions are screening guidance; confirm locally before treatment.",
    modelOfflineTitle: "CNN inference server not reachable.",
    modelOfflineText: "Start the server with Python (server.py) or Node (server.js) to analyze leaf photos.",
    stepOne: "START A CHECK",
    checkTitle: "Set up your leaf check",
    cropLabel: "Which crop?",
    cropAuto: "Auto",
    cropHint: "Choose Auto or lock to one crop",
    cropFilteredNotice: "Filtered to {selectedCrop}. Overall 22-class top match was {globalCrop} · {globalCondition} ({pct}%).",
    photoLabel: "Add a leaf photo",
    photoHint: "JPG, PNG or WebP · up to 10 MB",
    uploadTitle: 'Drop a photo here, or <span>browse</span>',
    uploadSubtext: "Choose a close-up with one leaf in focus",
    scenarioLabel: "Or browse a condition guide",
    demoOnly: "REFERENCE",
    scenarioPlaceholder: "Choose a condition to preview…",
    scenarioHelp: "Selecting a condition here previews its guide directly; click Analyze below to run AI on your photo.",
    showAdvisory: "Analyze leaf photo",
    analyzing: "Analyzing leaf photo…",
    privacyNote: "Your photo is processed locally by the CNN server and is not sent to external sites.",
    stepTwo: "YOUR FIELD GUIDE",
    resultTitle: "Crop health guide",
    emptyTitle: "Your guide will grow here",
    emptyText: "Add a leaf photo and click Analyze leaf photo to run the 22-class CNN model.",
    emptyBadge: "READY WHEN YOU ARE",
    footerNote: "Field guidance is informational. Ask a local agriculture expert before treatment.",
    footerBrand: "Made for thoughtful farming",
    footerCrops: "Corn · Potato · Paddy · Tomato",
    backToCropHealth: "Crop health",
    schemeNavigatorLink: "Government schemes",
    invalidType: "Choose a JPG, PNG or WebP image.",
    tooLarge: "This image is over 10 MB. Choose a smaller photo.",
    needPhoto: "Add a leaf photo to analyze.",
    needCondition: "Choose a condition first.",
    analysisFailed: "Could not analyze the photo right now. Check that the CNN server is running and try again.",
    sampleLabel: "REFERENCE GUIDE · MANUAL PREVIEW",
    predictionLabel: "CNN MODEL PREDICTION",
    conditionLabel: "Predicted condition",
    sampleConditionLabel: "Reference condition",
    confidenceLabel: "Confidence",
    topPredictionsTitle: "Top model matches",
    cropAutoSwitched: "Model detected {detectedCrop} ({pct}%) and updated the crop selection from {previousCrop}.",
    symptoms: "What to look for",
    prevention: "Prevention",
    management: "What you can do",
    treatmentTitle: "Treatment guidance for this condition",
    treatmentNote: "Use these condition-specific steps as general guidance only. Confirm the diagnosis locally and check the official label for the exact crop and target before using any pesticide.",
    pesticideSuggestionTitle: "Pesticide names in the official use list",
    pesticideSuggestionNote: "These generic active ingredients and formulations are listed for this crop and target in the national CIB&RC use table. They are not a diagnosis or a local prescription. Check the current product label and restrictions; no dose or brand is provided.",
    pesticideMatchLabel: "Official use listed for",
    pesticideNoMatch: "No exact crop-and-target match was verified in the official use table for this condition. Do not infer a product from a similar disease.",
    severityLabel: "Estimate symptom severity (manual)",
    severityLow: "Low — a few spots on one or two leaves",
    severityMedium: "Moderate — symptoms on several leaves",
    severityHigh: "High — symptoms widespread across the plant",
    severityDemoNote: "Optional note on symptom spread for your own log; not measured from the photo.",
    severityResult: "Self-reported severity",
    severityNotApplicable: "Not applicable",
    severityLowShort: "Limited",
    severityMediumShort: "Moderate",
    severityHighShort: "Widespread",
    historyLabel: "ON THIS DEVICE",
    historyTitle: "Detection history",
    historyClear: "Clear history",
    historyEmpty: "No detections saved on this device yet.",
    historyStorageError: "History storage is unavailable or invalid in this browser.",
    historySaveError: "Could not save this detection to history in this browser.",
    historyClearError: "Could not clear the saved history.",
    historySample: "Manual preview",
    historyModelBadge: "CNN detection",
    expertNote: "Check more than one plant and compare symptoms with a local agriculture expert before taking action.",
    healthyNote: "The CNN model predicts a healthy leaf, with no obvious disease pattern detected. Keep monitoring the crop as it grows.",
    healthySampleNote: "This is a healthy-leaf reference guide. Keep monitoring the crop as it grows.",
    resourceLabel: "OFFICIAL RESOURCES",
    pesticideTitle: "Pesticide list and label check",
    pesticideNotice: "Any generic names shown in the treatment panel are entries in the national official use table, not a diagnosis or local prescription. Check the exact crop and target on the current label.",
    pesticideMupLink: "CIB&RC approved fungicide uses by crop and target (updated 30 Sep 2026)",
    pesticideRegisterLink: "Check registered products and restrictions",
    pesticideSafetyNote: "Follow the product label and consult your local KVK or agriculture officer before treatment.",
    storeLabel: "LOCAL SEARCH",
    storeTitle: "Nearby pesticide and agri-input stores",
    storeNotice: "Nearby shops are found using your device location. Listings may be incomplete; verify licensing and stock before visiting.",
    storePrivacyNote: "Allow the browser's location prompt to continue. If approved, your precise coordinates are sent to Google Maps. Location requires HTTPS or localhost.",
    storeQuery: "Pesticide and agricultural supply stores near",
    storeLocationError: "Location is unavailable or permission was denied. Allow location access and reload to try again.",
    storeSecureContextError: "Automatic location needs HTTPS (or localhost). Open this site securely and reload.",
    storeLocating: "Requesting your device location…",
    openMapLink: "Open results in Google Maps",
    chooseCrop: "Choose crop",
    selectedPhoto: "Photo selected",
    removePhoto: "Remove photo",
    weatherLabel: "SPRAY & MICROCLIMATE",
    weatherTitle: "Weather & spray-window advisory",
    weatherNotice: "Live Open-Meteo forecast for spray timing (wind & rain) and fungal humidity risk.",
    weatherLocationLabel: "Location",
    weatherUseGps: "Use device GPS (or pick a hub)",
    weatherLoading: "Loading live weather forecast…",
    weatherError: "Could not load weather right now. Pick a nearby hub or retry later.",
    weatherGpsFallback: "GPS unavailable — showing Bengaluru hub. Choose your nearest hub above.",
    weatherTemp: "Temp",
    weatherHumidity: "Humidity",
    weatherWind: "Wind",
    weatherRainProb: "Rain chance",
    sprayGood: "Good spray window",
    sprayCaution: "Caution (wind/rain)",
    sprayAvoid: "Avoid spraying",
    weatherHighHumidityRisk: "High humidity ({humidity}%) increases fungal blight, blast, and mold spread. Inspect lower leaves.",
    weatherNormalHumidityNote: "Moderate humidity ({humidity}%). Spray during calm morning or late-afternoon hours.",
    mandiLabel: "MARKET & EXPERT HELP",
    mandiTitle: "Mandi prices & KVK helpline",
    mandiNotice: "Check official district mandi rates for Corn, Potato, Paddy, and Tomato, or call a government agronomist.",
    kccTitle: "Kisan Call Center (Toll-Free)",
    kccHours: "1800-180-1551 · Daily 6:00 AM – 10:00 PM",
    kccCallNow: "Call 1800-180-1551",
    agmarknetLink: "Agmarknet — Official daily Mandi prices by state & district",
    enamLink: "e-NAM — Live electronic Mandi trade dashboard",
    kvkDirectoryLink: "ICAR KVK Portal — Find your nearest Krishi Vigyan Kendra",
    soilLabLink: "Soil Health Card — Locate soil testing laboratories",
    mandiFootnote: "Verify local APMC rates and consult your district KVK before changing crop or treatment plans."
  },
  kn: {
    prototypeTag: "CNN ಸಕ್ರಿಯ",
    modelLoadingTag: "ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ…",
    modelOfflineTag: "API ಆಫ್‌ಲೈನ್",
    eyebrow: "ನಿಮ್ಮ ಹೊಲವನ್ನು ಇನ್ನಷ್ಟು ಹತ್ತಿರದಿಂದ ನೋಡಿ",
    headline: 'ಆರೋಗ್ಯಕರ ಫಸಲು<br><span>ಒಂದು ಎಲೆಯಿಂದ ಆರಂಭ.</span>',
    introText: "ಸ್ಪಷ್ಟವಾದ ಫೋಟೋ ಸೇರಿಸಿ, 22 ಬೆಳೆ ಎಲೆ ಸ್ಥಿತಿಗಳನ್ನು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.",
    fieldNoteTitle: "ಹೊಲದ ಸೂಚನೆ",
    fieldNoteText: "ಉತ್ತಮ ಬೆಳಕಿನಲ್ಲಿ ಎಲೆಯ ವಿವರಗಳು ಸ್ಪಷ್ಟವಾಗುತ್ತವೆ.",
    prototypeNoticeTitle: "22-ವರ್ಗದ CNN ಮಾದರಿ ಸಂಪರ್ಕಗೊಂಡಿದೆ (trained_model.keras).",
    prototypeNoticeText: "ಮೆಕ್ಕೆಜೋಳ, ಆಲೂಗಡ್ಡೆ, ಭತ್ತ ಮತ್ತು ಟೊಮೇಟೊ ಎಲೆಗಳ ಸ್ಥಳೀಯ AI ಪರಿಶೀಲನೆಗೆ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಚಿಕಿತ್ಸೆಗೆ ಮುನ್ನ ಸ್ಥಳೀಯ ತಜ್ಞರಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    browserNoticeTitle: "22-ವರ್ಗದ CNN ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಚಾಲನೆಯಲ್ಲಿದೆ (WebAssembly).",
    browserNoticeText: "ಎಲೆ ಫೋಟೋಗಳನ್ನು ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತದೆ; ಚಿತ್ರವು ಹೊರಗೆ ಕಳುಹಿಸಲ್ಪಡುವುದಿಲ್ಲ. ಚಿಕಿತ್ಸೆಗೆ ಮುನ್ನ ಸ್ಥಳೀಯ ತಜ್ಞರಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    modelOfflineTitle: "CNN ಸರ್ವರ್ ಸಂಪರ್ಕದಲ್ಲಿಲ್ಲ.",
    modelOfflineText: "ಎಲೆ ಫೋಟೋ ವಿಶ್ಲೇಷಿಸಲು Python (server.py) ಅಥವಾ Node (server.js) ಸರ್ವರ್ ಪ್ರಾರಂಭಿಸಿ.",
    stepOne: "ಪರಿಶೀಲನೆ ಆರಂಭಿಸಿ",
    checkTitle: "ಎಲೆ ಪರಿಶೀಲನೆ ಸಿದ್ಧಪಡಿಸಿ",
    cropLabel: "ಯಾವ ಬೆಳೆ?",
    cropAuto: "ಸ್ವಯಂ",
    cropHint: "ಸ್ವಯಂ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಒಂದು ಬೆಳೆ ಲಾಕ್ ಮಾಡಿ",
    cropFilteredNotice: "{selectedCrop} ಗೆ ಫಿಲ್ಟರ್ ಮಾಡಲಾಗಿದೆ. ಒಟ್ಟಾರೆ 22-ವರ್ಗದ ಮೊದಲ ಹೊಂದಾಣಿಕೆ {globalCrop} · {globalCondition} ({pct}%) ಆಗಿತ್ತು.",
    photoLabel: "ಎಲೆಯ ಫೋಟೋ ಸೇರಿಸಿ",
    photoHint: "JPG, PNG ಅಥವಾ WebP · ಗರಿಷ್ಠ 10 MB",
    uploadTitle: 'ಇಲ್ಲಿ ಫೋಟೋ ಬಿಡಿ ಅಥವಾ <span>ಆಯ್ಕೆಮಾಡಿ</span>',
    uploadSubtext: "ಒಂದು ಎಲೆ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುವ ಹತ್ತಿರದ ಚಿತ್ರವನ್ನು ಆರಿಸಿ",
    scenarioLabel: "ಅಥವಾ ಸ್ಥಿತಿ ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ",
    demoOnly: "ಉಲ್ಲೇಖ",
    scenarioPlaceholder: "ಪೂರ್ವವೀಕ್ಷಿಸಲು ಸ್ಥಿತಿ ಆಯ್ಕೆಮಾಡಿ…",
    scenarioHelp: "ಇಲ್ಲಿ ಆಯ್ಕೆಮಾಡಿದರೆ ಮಾರ್ಗದರ್ಶಿ ತೋರಿಸುತ್ತದೆ; ನಿಮ್ಮ ಫೋಟೋ ಪರಿಶೀಲಿಸಲು ಕೆಳಗಿನ ವಿಶ್ಲೇಷಿಸಿ ಬಟನ್ ಒತ್ತಿರಿ.",
    showAdvisory: "ಎಲೆ ಫೋಟೋ ವಿಶ್ಲೇಷಿಸಿ",
    analyzing: "ಎಲೆ ಫೋಟೋ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ…",
    privacyNote: "ನಿಮ್ಮ ಫೋಟೋ ಸ್ಥಳೀಯ CNN ಸರ್ವರ್‌ನಲ್ಲೇ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತದೆ; ಹೊರಗಿನ ಸೈಟ್‌ಗಳಿಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.",
    stepTwo: "ನಿಮ್ಮ ಹೊಲದ ಮಾರ್ಗದರ್ಶಿ",
    resultTitle: "ಬೆಳೆ ಆರೋಗ್ಯ ಮಾರ್ಗದರ್ಶಿ",
    emptyTitle: "ನಿಮ್ಮ ಮಾರ್ಗದರ್ಶಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ",
    emptyText: "ಎಲೆಯ ಫೋಟೋ ಸೇರಿಸಿ ಮತ್ತು 22-ವರ್ಗದ CNN ಮಾದರಿ ನಡೆಸಲು 'ಎಲೆ ಫೋಟೋ ವಿಶ್ಲೇಷಿಸಿ' ಒತ್ತಿರಿ.",
    emptyBadge: "ನೀವು ಸಿದ್ಧರಾದಾಗ ಸಿದ್ಧ",
    footerNote: "ಇದು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ. ಚಿಕಿತ್ಸೆಗೂ ಮುನ್ನ ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    footerBrand: "ಜವಾಬ್ದಾರಿಯುತ ಕೃಷಿಗಾಗಿ",
    footerCrops: "ಮೆಕ್ಕೆಜೋಳ · ಆಲೂಗಡ್ಡೆ · ಭತ್ತ · ಟೊಮೇಟೊ",
    backToCropHealth: "ಬೆಳೆ ಆರೋಗ್ಯ",
    schemeNavigatorLink: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
    invalidType: "JPG, PNG ಅಥವಾ WebP ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    tooLarge: "ಈ ಚಿತ್ರ 10 MB ಗಿಂತ ದೊಡ್ಡದಾಗಿದೆ. ಚಿಕ್ಕ ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ.",
    needPhoto: "ವಿಶ್ಲೇಷಿಸಲು ಎಲೆಯ ಫೋಟೋ ಸೇರಿಸಿ.",
    needCondition: "ಮೊದಲು ಸ್ಥಿತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    analysisFailed: "ಫೋಟೋ ವಿಶ್ಲೇಷಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. CNN ಸರ್ವರ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಪರಿಶೀಲಿಸಿ.",
    sampleLabel: "ಉಲ್ಲೇಖ ಮಾರ್ಗದರ್ಶಿ · ಕೈಯಾರೆ ಆಯ್ಕೆ",
    predictionLabel: "CNN ಮಾದರಿ ಮುನ್ಸೂಚನೆ",
    conditionLabel: "ಊಹಿಸಿದ ಸ್ಥಿತಿ",
    sampleConditionLabel: "ಉಲ್ಲೇಖ ಸ್ಥಿತಿ",
    confidenceLabel: "ವಿಶ್ವಾಸಾರ್ಹತೆ",
    topPredictionsTitle: "ಪ್ರಮುಖ ಮಾದರಿ ಹೊಂದಾಣಿಕೆಗಳು",
    cropAutoSwitched: "ಮಾದರಿಯು {detectedCrop} ({pct}%) ಗುರುತಿಸಿ {previousCrop} ನಿಂದ ಬೆಳೆ ಆಯ್ಕೆಯನ್ನು ನವೀಕರಿಸಿದೆ.",
    symptoms: "ಗಮನಿಸಬೇಕಾದ ಲಕ್ಷಣಗಳು",
    prevention: "ತಡೆಗಟ್ಟುವಿಕೆ",
    management: "ನೀವು ಏನು ಮಾಡಬಹುದು",
    treatmentTitle: "ಈ ಸ್ಥಿತಿಗೆ ಚಿಕಿತ್ಸಾ ಮಾರ್ಗದರ್ಶನ",
    treatmentNote: "ಈ ಸ್ಥಿತಿಗೆ ಸಂಬಂಧಿಸಿದ ಕ್ರಮಗಳು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ರೋಗವನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಖಚಿತಪಡಿಸಿ; ಕೀಟನಾಶಕ ಬಳಸುವ ಮೊದಲು ನಿಖರ ಬೆಳೆ ಮತ್ತು ಗುರಿಗೆ ಅಧಿಕೃತ ಲೇಬಲ್ ಪರಿಶೀಲಿಸಿ.",
    pesticideSuggestionTitle: "ಅಧಿಕೃತ ಬಳಕೆ ಪಟ್ಟಿಯಲ್ಲಿರುವ ಕೀಟನಾಶಕದ ಹೆಸರುಗಳು",
    pesticideSuggestionNote: "ಈ ಸಾಮಾನ್ಯ ಸಕ್ರಿಯ ಪದಾರ್ಥಗಳು ಮತ್ತು ರೂಪಗಳು ಈ ಬೆಳೆ ಮತ್ತು ಗುರಿಗಾಗಿ ರಾಷ್ಟ್ರೀಯ CIB&RC ಬಳಕೆ ಪಟ್ಟಿಯಲ್ಲಿ ಇವೆ. ಇವು ರೋಗನಿರ್ಣಯ ಅಥವಾ ಸ್ಥಳೀಯ ಶಿಫಾರಸು ಅಲ್ಲ. ಪ್ರಸ್ತುತ ಉತ್ಪನ್ನದ ಲೇಬಲ್ ಮತ್ತು ನಿರ್ಬಂಧಗಳನ್ನು ಪರಿಶೀಲಿಸಿ; ಪ್ರಮಾಣ ಅಥವಾ ಬ್ರ್ಯಾಂಡ್ ನೀಡಿಲ್ಲ.",
    pesticideMatchLabel: "ಅಧಿಕೃತ ಬಳಕೆ ಪಟ್ಟಿ ಹೊಂದಾಣಿಕೆ",
    pesticideNoMatch: "ಈ ಸ್ಥಿತಿಗಾಗಿ ಅಧಿಕೃತ ಬಳಕೆ ಪಟ್ಟಿಯಲ್ಲಿ ನಿಖರ ಬೆಳೆ-ಗುರಿ ಹೊಂದಾಣಿಕೆ ಪರಿಶೀಲಿಸಲಾಗಿಲ್ಲ. ಹೋಲುವ ರೋಗದಿಂದ ಉತ್ಪನ್ನವನ್ನು ಊಹಿಸಬೇಡಿ.",
    severityLabel: "ರೋಗದ ತೀವ್ರತೆಯನ್ನು ಅಂದಾಜಿಸಿ (ನೀವೇ)",
    severityLow: "ಕಡಿಮೆ — ಒಂದು ಅಥವಾ ಎರಡು ಎಲೆಗಳಲ್ಲಿ ಕೆಲವು ಕಲೆಗಳು",
    severityMedium: "ಮಧ್ಯಮ — ಹಲವು ಎಲೆಗಳಲ್ಲಿ ಲಕ್ಷಣಗಳು",
    severityHigh: "ಹೆಚ್ಚು — ಗಿಡದಾದ್ಯಂತ ಲಕ್ಷಣಗಳು",
    severityDemoNote: "ಇದು ನಿಮ್ಮ ಲಾಗ್‌ಗಾಗಿ ರೋಗ ಹರಡುವಿಕೆಯ ಸ್ವಂತ ಅಂದಾಜು; ಫೋಟೋದಿಂದ ಅಳೆದದ್ದಲ್ಲ.",
    severityResult: "ನೀವೇ ವರದಿ ಮಾಡಿದ ತೀವ್ರತೆ",
    severityNotApplicable: "ಅನ್ವಯಿಸುವುದಿಲ್ಲ",
    severityLowShort: "ಸೀಮಿತ",
    severityMediumShort: "ಮಧ್ಯಮ",
    severityHighShort: "ವ್ಯಾಪಕ",
    historyLabel: "ಈ ಸಾಧನದಲ್ಲಿ",
    historyTitle: "ಪತ್ತೆಹಚ್ಚಿದ ಇತಿಹಾಸ",
    historyClear: "ಇತಿಹಾಸ ಅಳಿಸಿ",
    historyEmpty: "ಈ ಸಾಧನದಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ಪತ್ತೆಗಳು ಉಳಿಸಿಲ್ಲ.",
    historyStorageError: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಇತಿಹಾಸ ಸಂಗ್ರಹ ಲಭ್ಯವಿಲ್ಲ ಅಥವಾ ಅಮಾನ್ಯವಾಗಿದೆ.",
    historySaveError: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಇತಿಹಾಸಕ್ಕೆ ಉಳಿಸಲಾಗಲಿಲ್ಲ.",
    historyClearError: "ಉಳಿಸಿದ ಇತಿಹಾಸ ಅಳಿಸಲಾಗಲಿಲ್ಲ.",
    historySample: "ಕೈಯಾರೆ ಪೂರ್ವವೀಕ್ಷಣೆ",
    historyModelBadge: "CNN ಪತ್ತೆ",
    expertNote: "ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಮೊದಲು ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಗಿಡಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರೊಂದಿಗೆ ಲಕ್ಷಣಗಳನ್ನು ಹೋಲಿಸಿ.",
    healthyNote: "CNN ಮಾದರಿಯು ಆರೋಗ್ಯಕರ ಎಲೆಯನ್ನು ಊಹಿಸಿದೆ; ಸ್ಪಷ್ಟ ರೋಗದ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಬೆಳೆ ಬೆಳೆಯುವಾಗ ಗಮನಿಸುತ್ತಿರಿ.",
    healthySampleNote: "ಇದು ಆರೋಗ್ಯಕರ ಎಲೆಯ ಉಲ್ಲೇಖ ಮಾರ್ಗದರ್ಶಿ. ಬೆಳೆ ಬೆಳೆಯುವಾಗ ಗಮನಿಸುತ್ತಿರಿ.",
    resourceLabel: "ಅಧಿಕೃತ ಮೂಲಗಳು",
    pesticideTitle: "ಕೀಟನಾಶಕ ಪಟ್ಟಿ ಮತ್ತು ಲೇಬಲ್ ಪರಿಶೀಲನೆ",
    pesticideNotice: "ಚಿಕಿತ್ಸಾ ವಿಭಾಗದಲ್ಲಿರುವ ಸಾಮಾನ್ಯ ಹೆಸರುಗಳು ರಾಷ್ಟ್ರೀಯ ಅಧಿಕೃತ ಬಳಕೆ ಪಟ್ಟಿಯ ದಾಖಲೆಗಳು ಮಾತ್ರ; ಇವು ರೋಗನಿರ್ಣಯ ಅಥವಾ ಸ್ಥಳೀಯ ಶಿಫಾರಸು ಅಲ್ಲ. ಪ್ರಸ್ತುತ ಲೇಬಲ್‌ನಲ್ಲಿ ನಿಖರ ಬೆಳೆ ಮತ್ತು ಗುರಿ ಬಳಕೆ ಪರಿಶೀಲಿಸಿ.",
    pesticideMupLink: "ಬೆಳೆ ಮತ್ತು ಗುರಿಗೆ CIB&RC ಅನುಮೋದಿತ ಶಿಲೀಂಧ್ರನಾಶಕ ಬಳಕೆಗಳು (30 ಸೆಪ್ಟೆಂಬರ್ 2026 ನವೀಕರಣ)",
    pesticideRegisterLink: "ನೋಂದಾಯಿತ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ನಿರ್ಬಂಧಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
    pesticideSafetyNote: "ಉತ್ಪನ್ನದ ಲೇಬಲ್ ಅನುಸರಿಸಿ; ಚಿಕಿತ್ಸೆಗೆ ಮೊದಲು ಸ್ಥಳೀಯ KVK ಅಥವಾ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    storeLabel: "ಸ್ಥಳೀಯ ಹುಡುಕಾಟ",
    storeTitle: "ಹತ್ತಿರದ ಕೀಟನಾಶಕ ಮತ್ತು ಕೃಷಿ-ಸಾಗಣೆ ಅಂಗಡಿಗಳು",
    storeNotice: "ನಿಮ್ಮ ಸಾಧನದ ಸ್ಥಳದ ಆಧಾರದಲ್ಲಿ ಹತ್ತಿರದ ಅಂಗಡಿಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತದೆ. ಪಟ್ಟಿ ಅಪೂರ್ಣವಾಗಿರಬಹುದು; ಭೇಟಿ ಮೊದಲು ಪರವಾನಗಿ ಮತ್ತು ದಾಸ್ತಾನು ಪರಿಶೀಲಿಸಿ.",
    storePrivacyNote: "ಮುಂದುವರಿಯಲು ಬ್ರೌಸರ್‌ನ ಸ್ಥಳ ಅನುಮತಿಯನ್ನು ನೀಡಿ. ಅನುಮತಿಸಿದರೆ, ನಿಮ್ಮ ನಿಖರ ಸ್ಥಳವನ್ನು Google Maps ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. HTTPS ಅಥವಾ localhost ಅಗತ್ಯ.",
    storeQuery: "ಇದರ ಹತ್ತಿರದ ಕೀಟನಾಶಕ ಮತ್ತು ಕೃಷಿ-ಸಾಗಣೆ ಅಂಗಡಿಗಳು:",
    storeLocationError: "ಸ್ಥಳ ಲಭ್ಯವಿಲ್ಲ ಅಥವಾ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಸ್ಥಳ ಅನುಮತಿಸಿ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ಪುಟವನ್ನು ಮರುಲೋಡ್ ಮಾಡಿ.",
    storeSecureContextError: "ಸ್ವಯಂ ಸ್ಥಳಕ್ಕಾಗಿ HTTPS (ಅಥವಾ localhost) ಅಗತ್ಯ. ಸುರಕ್ಷಿತ ಸಂಪರ್ಕದಲ್ಲಿ ಸೈಟ್ ತೆರೆಯಿರಿ ಮತ್ತು ಪುನಃ ಲೋಡ್ ಮಾಡಿ.",
    storeLocating: "ನಿಮ್ಮ ಸಾಧನದ ಸ್ಥಳ ಅನುಮತಿಯನ್ನು ಕೇಳಲಾಗುತ್ತಿದೆ…",
    openMapLink: "Google Maps ನಲ್ಲಿ ಫಲಿತಾಂಶಗಳನ್ನು ತೆರೆಯಿರಿ",
    chooseCrop: "ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ",
    selectedPhoto: "ಫೋಟೋ ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ",
    removePhoto: "ಫೋಟೋ ತೆಗೆದುಹಾಕಿ",
    weatherLabel: "ಸಿಂಪಡಣೆ ಮತ್ತು ಹವಾಮಾನ",
    weatherTitle: "ಹವಾಮಾನ ಮತ್ತು ಸಿಂಪಡಣೆ ಸಮಯ ಸಲಹೆ",
    weatherNotice: "ಗಾಳಿ, ಮಳೆ ಮತ್ತು ತೇವಾಂಶದ ಅಪಾಯವನ್ನು ಪರಿಶೀಲಿಸಲು ಲೈವ್ Open-Meteo ಮುನ್ಸೂಚನೆ.",
    weatherLocationLabel: "ಸ್ಥಳ",
    weatherUseGps: "ಸಾಧನದ GPS ಬಳಸಿ (ಅಥವಾ ಕೇಂದ್ರ ಆಯ್ಕೆಮಾಡಿ)",
    weatherLoading: "ಲೈವ್ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ…",
    weatherError: "ಈಗ ಹವಾಮಾನ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಹತ್ತಿರದ ಕೇಂದ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    weatherGpsFallback: "GPS ಲಭ್ಯವಿಲ್ಲ — ಬೆಂಗಳೂರು ಕೇಂದ್ರ ತೋರಿಸಲಾಗುತ್ತಿದೆ. ಮೇಲಿನ ಪಟ್ಟಿಯಿಂದ ನಿಮ್ಮ ಹತ್ತಿರದ ಕೇಂದ್ರ ಆಯ್ಕೆಮಾಡಿ.",
    weatherTemp: "ತಾಪಮಾನ",
    weatherHumidity: "ತೇವಾಂಶ",
    weatherWind: "ಗಾಳಿ",
    weatherRainProb: "ಮಳೆ ಸಾಧ್ಯತೆ",
    sprayGood: "ಸಿಂಪಡಣೆಗೆ ಉತ್ತಮ ಸಮಯ",
    sprayCaution: "ಎಚ್ಚರಿಕೆ (ಗಾಳಿ/ಮಳೆ)",
    sprayAvoid: "ಸಿಂಪಡಣೆ ಬೇಡ",
    weatherHighHumidityRisk: "ಹೆಚ್ಚಿನ ತೇವಾಂಶ ({humidity}%) ಬ್ಲೈಟ್, ಬ್ಲಾಸ್ಟ್ ಮತ್ತು ಬೂಷ್ಟು ರೋಗ ಹರಡುವ ಅಪಾಯವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ. ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    weatherNormalHumidityNote: "ಸಾಧಾರಣ ತೇವಾಂಶ ({humidity}%). ಗಾಳಿ ಕಡಿಮೆ ಇರುವ ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಸಿಂಪಡಿಸಿ.",
    mandiLabel: "ಮಾರುಕಟ್ಟೆ ಮತ್ತು ತಜ್ಞರ ನೆರವು",
    mandiTitle: "ಮಂಡಿ ದರಗಳು ಮತ್ತು KVK ಸಹಾಯವಾಣಿ",
    mandiNotice: "ಮೆಕ್ಕೆಜೋಳ, ಆಲೂಗಡ್ಡೆ, ಭತ್ತ ಮತ್ತು ಟೊಮೇಟೊಗೆ ಅಧಿಕೃತ ಜಿಲ್ಲಾ ಮಂಡಿ ದರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಕೃಷಿ ತಜ್ಞರಿಗೆ ಕರೆ ಮಾಡಿ.",
    kccTitle: "ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್ (ಉಚಿತ ಕರೆ)",
    kccHours: "1800-180-1551 · ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 6:00 – ರಾತ್ರಿ 10:00",
    kccCallNow: "1800-180-1551 ಕರೆ ಮಾಡಿ",
    agmarknetLink: "Agmarknet — ರಾಜ್ಯ ಮತ್ತು ಜಿಲ್ಲಾವಾರು ಅಧಿಕೃತ ದೈನಂದಿನ ಮಂಡಿ ದರಗಳು",
    enamLink: "e-NAM — ಲೈವ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಮಂಡಿ ವ್ಯಾಪಾರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    kvkDirectoryLink: "ICAR KVK ಪೋರ್ಟಲ್ — ಹತ್ತಿರದ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರವನ್ನು ಹುಡುಕಿ",
    soilLabLink: "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ — ಮಣ್ಣು ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯಗಳನ್ನು ಹುಡುಕಿ",
    mandiFootnote: "ಬೆಳೆ ಅಥವಾ ಚಿಕಿತ್ಸೆ ಬದಲಾಯಿಸುವ ಮೊದಲು ಸ್ಥಳೀಯ APMC ದರಗಳು ಮತ್ತು ಜಿಲ್ಲಾ KVK ಸಲಹೆಯನ್ನು ದೃಢೀಕರಿಸಿ."
  },
  hi: {
    prototypeTag: "CNN लाइव",
    modelLoadingTag: "कनेक्ट हो रहा है…",
    modelOfflineTag: "API ऑफ़लाइन",
    eyebrow: "अपने खेत को थोड़ा और करीब से देखें",
    headline: 'बेहतर फसल की शुरुआत<br><span>एक पत्ती से होती है।</span>',
    introText: "साफ़ तस्वीर जोड़ें और अपनी भाषा में 22 फसल पत्ती स्थितियों की जाँच करें।",
    fieldNoteTitle: "खेत की सलाह",
    fieldNoteText: "अच्छी रोशनी में पत्ती के निशान साफ़ दिखते हैं।",
    prototypeNoticeTitle: "22-क्लास CNN मॉडल जुड़ा है (trained_model.keras)।",
    prototypeNoticeText: "मक्का, आलू, धान और टमाटर की स्थानीय AI जाँच के लिए पत्ती की तस्वीर अपलोड करें। उपचार से पहले स्थानीय विशेषज्ञ से पुष्टि करें।",
    browserNoticeTitle: "22-क्लास CNN आपके ब्राउज़र में चल रहा है (WebAssembly)।",
    browserNoticeText: "पत्ती की तस्वीर आपके डिवाइस पर ही जाँची जाती है और बाहर नहीं भेजी जाती। उपचार से पहले स्थानीय विशेषज्ञ से पुष्टि करें।",
    modelOfflineTitle: "CNN सर्वर उपलब्ध नहीं है।",
    modelOfflineText: "तस्वीर का विश्लेषण करने के लिए Python (server.py) या Node (server.js) सर्वर शुरू करें।",
    stepOne: "जाँच शुरू करें",
    checkTitle: "पत्ती की जाँच तैयार करें",
    cropLabel: "कौन-सी फसल?",
    cropAuto: "ऑटो",
    cropHint: "ऑटो चुनें या किसी एक फसल पर लॉक करें",
    cropFilteredNotice: "{selectedCrop} के लिए फ़िल्टर किया गया। सभी 22 वर्गों में शीर्ष मिलान {globalCrop} · {globalCondition} ({pct}%) था।",
    photoLabel: "पत्ती की तस्वीर जोड़ें",
    photoHint: "JPG, PNG या WebP · अधिकतम 10 MB",
    uploadTitle: 'तस्वीर यहाँ छोड़ें या <span>चुनें</span>',
    uploadSubtext: "एक पत्ती पर साफ़ फ़ोकस वाली पास की तस्वीर चुनें",
    scenarioLabel: "या स्थिति गाइड देखें",
    demoOnly: "संदर्भ",
    scenarioPlaceholder: "गाइड देखने के लिए स्थिति चुनें…",
    scenarioHelp: "यहाँ चुनने पर गाइड सीधे दिखती है; अपनी तस्वीर की AI जाँच के लिए नीचे विश्लेषण बटन दबाएँ।",
    showAdvisory: "पत्ती की तस्वीर जाँचें",
    analyzing: "पत्ती की तस्वीर का विश्लेषण हो रहा है…",
    privacyNote: "आपकी तस्वीर स्थानीय CNN सर्वर पर ही जाँची जाती है; बाहरी साइटों पर नहीं भेजी जाती।",
    stepTwo: "आपकी खेत मार्गदर्शिका",
    resultTitle: "फसल स्वास्थ्य मार्गदर्शिका",
    emptyTitle: "आपकी मार्गदर्शिका यहाँ दिखेगी",
    emptyText: "पत्ती की तस्वीर जोड़ें और 22-क्लास CNN मॉडल चलाने के लिए 'पत्ती की तस्वीर जाँचें' दबाएँ।",
    emptyBadge: "आप तैयार हों तो हम तैयार",
    footerNote: "यह सामान्य जानकारी है। उपचार से पहले स्थानीय कृषि विशेषज्ञ से सलाह लें।",
    footerBrand: "समझदारी से खेती के लिए",
    footerCrops: "मक्का · आलू · धान · टमाटर",
    backToCropHealth: "फसल स्वास्थ्य",
    schemeNavigatorLink: "सरकारी योजनाएँ",
    invalidType: "JPG, PNG या WebP तस्वीर चुनें।",
    tooLarge: "यह तस्वीर 10 MB से बड़ी है। छोटी तस्वीर चुनें।",
    needPhoto: "जाँचने के लिए पत्ती की तस्वीर जोड़ें।",
    needCondition: "पहले स्थिति चुनें।",
    analysisFailed: "तस्वीर का विश्लेषण नहीं हो सका। जाँचें कि CNN सर्वर चल रहा है या नहीं।",
    sampleLabel: "संदर्भ गाइड · मैन्युअल चयन",
    predictionLabel: "CNN मॉडल अनुमान",
    conditionLabel: "अनुमानित स्थिति",
    sampleConditionLabel: "संदर्भ स्थिति",
    confidenceLabel: "विश्वास",
    topPredictionsTitle: "शीर्ष मॉडल मिलान",
    cropAutoSwitched: "मॉडल ने {detectedCrop} ({pct}%) पहचाना और फसल चयन {previousCrop} से बदल दिया।",
    symptoms: "क्या देखें",
    prevention: "बचाव",
    management: "आप क्या कर सकते हैं",
    treatmentTitle: "इस स्थिति के लिए उपचार मार्गदर्शन",
    treatmentNote: "इस स्थिति के लिए दिए गए कदम केवल सामान्य मार्गदर्शन हैं। निदान की पुष्टि स्थानीय स्तर पर करें और किसी भी कीटनाशक से पहले सही फसल और लक्ष्य के लिए आधिकारिक लेबल जाँचें।",
    pesticideSuggestionTitle: "आधिकारिक उपयोग सूची में दिए गए कीटनाशक नाम",
    pesticideSuggestionNote: "ये सामान्य सक्रिय तत्व और फॉर्मुलेशन इस फसल और लक्ष्य के लिए राष्ट्रीय CIB&RC उपयोग तालिका में सूचीबद्ध हैं। यह निदान या स्थानीय नुस्खा नहीं है। वर्तमान उत्पाद लेबल और प्रतिबंध जाँचें; मात्रा या ब्रांड नहीं दिया गया है।",
    pesticideMatchLabel: "आधिकारिक उपयोग सूची में",
    pesticideNoMatch: "इस स्थिति के लिए आधिकारिक उपयोग तालिका में फसल और लक्ष्य का सटीक मिलान सत्यापित नहीं हुआ। मिलती-जुलती बीमारी के आधार पर उत्पाद न चुनें।",
    severityLabel: "रोग की गंभीरता का अनुमान (स्वयं)",
    severityLow: "कम — एक या दो पत्तियों पर कुछ धब्बे",
    severityMedium: "मध्यम — कई पत्तियों पर लक्षण",
    severityHigh: "अधिक — पूरे पौधे में लक्षण फैले हुए",
    severityDemoNote: "यह आपके लॉग के लिए आपका अपना अनुमान है, तस्वीर से मापी गई गंभीरता नहीं।",
    severityResult: "स्वयं बताई गई गंभीरता",
    severityNotApplicable: "लागू नहीं",
    severityLowShort: "सीमित",
    severityMediumShort: "मध्यम",
    severityHighShort: "फैला हुआ",
    historyLabel: "इस डिवाइस पर",
    historyTitle: "पहचान का इतिहास",
    historyClear: "इतिहास मिटाएँ",
    historyEmpty: "इस डिवाइस पर अभी तक कोई पहचान सेव नहीं है।",
    historyStorageError: "इस ब्राउज़र में इतिहास स्टोरेज उपलब्ध नहीं है या डेटा अमान्य है।",
    historySaveError: "इस ब्राउज़र में इतिहास सेव नहीं हो सका।",
    historyClearError: "सेव किया गया इतिहास मिटाया नहीं जा सका।",
    historySample: "मैन्युअल पूर्वावलोकन",
    historyModelBadge: "CNN पहचान",
    expertNote: "कार्रवाई से पहले एक से अधिक पौधों को देखें और लक्षणों की पुष्टि स्थानीय कृषि विशेषज्ञ से करें।",
    healthyNote: "CNN मॉडल स्वस्थ पत्ती का अनुमान लगाता है; कोई स्पष्ट रोग लक्षण नहीं दिखे। फसल की नियमित निगरानी करते रहें।",
    healthySampleNote: "यह स्वस्थ पत्ती की संदर्भ गाइड है। फसल की नियमित निगरानी करते रहें।",
    resourceLabel: "आधिकारिक स्रोत",
    pesticideTitle: "कीटनाशक सूची और लेबल जाँच",
    pesticideNotice: "उपचार पैनल में दिए गए सामान्य नाम राष्ट्रीय आधिकारिक उपयोग सूची के रिकॉर्ड हैं, निदान या स्थानीय नुस्खा नहीं। वर्तमान लेबल पर सही फसल और लक्ष्य जाँचें।",
    pesticideMupLink: "फसल और लक्ष्य के अनुसार CIB&RC के स्वीकृत फफूंदनाशक उपयोग (30 सितंबर 2026 तक)",
    pesticideRegisterLink: "पंजीकृत उत्पाद और प्रतिबंध देखें",
    pesticideSafetyNote: "उत्पाद का लेबल मानें और उपचार से पहले स्थानीय KVK या कृषि अधिकारी से सलाह लें।",
    storeLabel: "स्थानीय खोज",
    storeTitle: "आस-पास कीटनाशक और कृषि-सामग्री की दुकानें",
    storeNotice: "आस-पास की दुकानें आपके डिवाइस की लोकेशन से खोजी जाएँगी। सूची अधूरी हो सकती है; जाने से पहले लाइसेंस और स्टॉक की पुष्टि करें।",
    storePrivacyNote: "आगे बढ़ने के लिए ब्राउज़र के लोकेशन अनुरोध को अनुमति दें। अनुमति मिलने पर आपके सटीक निर्देशांक Google Maps को भेजे जाएँगे। HTTPS या localhost आवश्यक है।",
    storeQuery: "इसके पास कीटनाशक और कृषि-सामग्री की दुकानें:",
    storeLocationError: "लोकेशन उपलब्ध नहीं है या अनुमति अस्वीकार की गई। लोकेशन की अनुमति दें और फिर से कोशिश करने के लिए पेज रीलोड करें।",
    storeSecureContextError: "अपने-आप लोकेशन के लिए HTTPS (या localhost) चाहिए। इस साइट को सुरक्षित कनेक्शन से खोलकर रीलोड करें।",
    storeLocating: "आपके डिवाइस की लोकेशन माँगी जा रही है…",
    openMapLink: "Google Maps में परिणाम खोलें",
    chooseCrop: "फसल चुनें",
    selectedPhoto: "तस्वीर चुनी गई",
    removePhoto: "तस्वीर हटाएँ",
    weatherLabel: "छिड़काव और मौसम",
    weatherTitle: "मौसम और छिड़काव समय सलाह",
    weatherNotice: "हवा, बारिश और फफूंद नमी जोखिम देखने के लिए लाइव Open-Meteo पूर्वानुमान।",
    weatherLocationLabel: "स्थान",
    weatherUseGps: "डिवाइस GPS उपयोग करें (या केंद्र चुनें)",
    weatherLoading: "लाइव मौसम पूर्वानुमान लोड हो रहा है…",
    weatherError: "अभी मौसम लोड नहीं हो सका। नज़दीकी केंद्र चुनें या बाद में प्रयास करें।",
    weatherGpsFallback: "GPS उपलब्ध नहीं — बेंगलुरु केंद्र दिखाया जा रहा है। ऊपर से अपना नज़दीकी केंद्र चुनें।",
    weatherTemp: "तापमान",
    weatherHumidity: "नमी",
    weatherWind: "हवा",
    weatherRainProb: "बारिश की संभावना",
    sprayGood: "छिड़काव के लिए अच्छा समय",
    sprayCaution: "सावधानी (हवा/बारिश)",
    sprayAvoid: "छिड़काव न करें",
    weatherHighHumidityRisk: "अधिक नमी ({humidity}%) झुलसा, ब्लास्ट और फफूंद रोग फैला सकती है। निचली पत्तियाँ जाँचें।",
    weatherNormalHumidityNote: "सामान्य नमी ({humidity}%)। शांत सुबह या देर शाम के समय छिड़काव करें।",
    mandiLabel: "बाज़ार और विशेषज्ञ मदद",
    mandiTitle: "मंडी भाव और KVK हेल्पलाइन",
    mandiNotice: "मक्का, आलू, धान और टमाटर के आधिकारिक ज़िला मंडी भाव देखें या सरकारी कृषि विशेषज्ञ से बात करें।",
    kccTitle: "किसान कॉल सेंटर (टोल-फ़्री)",
    kccHours: "1800-180-1551 · रोज़ाना सुबह 6:00 – रात 10:00",
    kccCallNow: "1800-180-1551 पर कॉल करें",
    agmarknetLink: "Agmarknet — राज्य और ज़िलावार आधिकारिक दैनिक मंडी भाव",
    enamLink: "e-NAM — लाइव इलेक्ट्रॉनिक मंडी व्यापार डैशबोर्ड",
    kvkDirectoryLink: "ICAR KVK पोर्टल — अपना नज़दीकी कृषि विज्ञान केंद्र खोजें",
    soilLabLink: "मृदा स्वास्थ्य कार्ड — मिट्टी जाँच प्रयोगशालाएँ खोजें",
    mandiFootnote: "फसल या उपचार योजना बदलने से पहले स्थानीय APMC दरें और ज़िला KVK सलाह सत्यापित करें।"
  }
};

const crops = {
  corn: {
    en: "Corn", kn: "ಮೆಕ್ಕೆಜೋಳ", hi: "मक्का",
    diseases: ["common_rust", "northern_leaf_blight", "gray_leaf_spot", "healthy"]
  },
  potato: {
    en: "Potato", kn: "ಆಲೂಗಡ್ಡೆ", hi: "आलू",
    diseases: ["early_blight", "late_blight", "healthy"]
  },
  paddy: {
    en: "Paddy", kn: "ಭತ್ತ", hi: "धान",
    diseases: ["bacterial_leaf_blight", "rice_blast", "brown_spot", "tungro", "healthy"]
  },
  tomato: {
    en: "Tomato", kn: "ಟೊಮೇಟೊ", hi: "टमाटर",
    diseases: [
      "bacterial_spot",
      "early_blight",
      "late_blight",
      "leaf_mold",
      "septoria_leaf_spot",
      "spider_mites",
      "target_spot",
      "yellow_leaf_curl_virus",
      "tomato_mosaic_virus",
      "healthy"
    ]
  }
};

const conditions = {
  common_rust: {
    name: { en: "Common rust", kn: "ಸಾಮಾನ್ಯ ತುಕ್ಕು ರೋಗ", hi: "सामान्य रतुआ" },
    description: {
      en: "A fungal disease that can form rust-colored raised pustules on corn leaves.",
      kn: "ಮೆಕ್ಕೆಜೋಳದ ಎಲೆಗಳ ಮೇಲೆ ತುಕ್ಕು ಬಣ್ಣದ ಉಬ್ಬಿದ ಕಲೆಗಳನ್ನು ಉಂಟುಮಾಡುವ ಶಿಲೀಂಧ್ರ ರೋಗ.",
      hi: "यह फफूंद रोग मक्का की पत्तियों पर जंग जैसे उभरे हुए दाने बना सकता है।"
    },
    symptoms: {
      en: ["Small cinnamon-brown to rust-colored pustules on leaves.", "Pustules may appear on both sides of the leaf."],
      kn: ["ಎಲೆಗಳ ಮೇಲೆ ಸಣ್ಣ ದಾಲ್ಚಿನ್ನಿ ಅಥವಾ ತುಕ್ಕು ಬಣ್ಣದ ಉಬ್ಬಿದ ಕಲೆಗಳು.", "ಕಲೆಗಳು ಎಲೆಯ ಎರಡೂ ಬದಿಗಳಲ್ಲಿ ಕಾಣಿಸಬಹುದು."],
      hi: ["पत्तियों पर छोटे दालचीनी-भूरे या जंग जैसे उभरे दाने।", "दाने पत्ती की दोनों सतहों पर दिख सकते हैं।"]
    },
    prevention: {
      en: ["Choose locally recommended resistant hybrids.", "Keep scouting during humid weather and avoid excess nitrogen."],
      kn: ["ಸ್ಥಳೀಯವಾಗಿ ಶಿಫಾರಸು ಮಾಡಿದ ರೋಗನಿರೋಧಕ ತಳಿಗಳನ್ನು ಆರಿಸಿ.", "ತೇವಾಂಶದ ವಾತಾವರಣದಲ್ಲಿ ಹೊಲ ಪರಿಶೀಲಿಸಿ; ಅತಿಯಾದ ಸಾರಜನಕ ಬಳಕೆ ತಪ್ಪಿಸಿ."],
      hi: ["स्थानीय रूप से सुझाई गई रोग-रोधी किस्में चुनें।", "नमी के मौसम में निगरानी करें और अतिरिक्त नाइट्रोजन से बचें।"]
    },
    management: {
      en: ["Confirm the symptoms with an agriculture specialist.", "If disease is spreading, ask about locally approved control options."],
      kn: ["ಕೃಷಿ ತಜ್ಞರಿಂದ ಲಕ್ಷಣಗಳನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.", "ರೋಗ ಹರಡುತ್ತಿದ್ದರೆ ಸ್ಥಳೀಯವಾಗಿ ಅನುಮೋದಿತ ನಿಯಂತ್ರಣ ಕ್ರಮಗಳ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ."],
      hi: ["कृषि विशेषज्ञ से लक्षणों की पुष्टि करें।", "रोग फैल रहा हो तो स्थानीय रूप से स्वीकृत नियंत्रण उपाय पूछें।"]
    }
  },
  northern_leaf_blight: {
    name: { en: "Northern leaf blight", kn: "ಉತ್ತರ ಎಲೆ ಅಂಗಮಾರಿ", hi: "उत्तरी पत्ती झुलसा" },
    description: {
      en: "A fungal disease often associated with long, cigar-shaped gray-green lesions on corn leaves.",
      kn: "ಮೆಕ್ಕೆಜೋಳದ ಎಲೆಗಳಲ್ಲಿ ಉದ್ದವಾದ ಸಿಗಾರ್ ಆಕಾರದ ಬೂದು-ಹಸಿರು ಗಾಯಗಳನ್ನು ಉಂಟುಮಾಡುವ ಶಿಲೀಂಧ್ರ ರೋಗ.",
      hi: "यह फफूंद रोग मक्का की पत्तियों पर लंबे, सिगार जैसे धूसर-हरे धब्बे बना सकता है।"
    },
    symptoms: {
      en: ["Long elliptical gray-green lesions that may turn tan.", "Lesions can join together on severely affected leaves."],
      kn: ["ಉದ್ದವಾದ ಅಂಡಾಕಾರದ ಬೂದು-ಹಸಿರು ಗಾಯಗಳು ನಂತರ ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಬಹುದು.", "ತೀವ್ರವಾಗಿ ಬಾಧಿತ ಎಲೆಗಳಲ್ಲಿ ಗಾಯಗಳು ಒಂದಕ್ಕೊಂದು ಸೇರಬಹುದು."],
      hi: ["लंबे अंडाकार धूसर-हरे धब्बे बाद में भूरे हो सकते हैं।", "अधिक प्रभावित पत्तियों पर धब्बे आपस में मिल सकते हैं।"]
    },
    prevention: {
      en: ["Use resistant varieties where available.", "Rotate crops and manage infected residue as locally advised."],
      kn: ["ಲಭ್ಯವಿದ್ದರೆ ರೋಗನಿರೋಧಕ ತಳಿಗಳನ್ನು ಬಳಸಿ.", "ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ; ಸೋಂಕಿತ ಅವಶೇಷಗಳನ್ನು ಸ್ಥಳೀಯ ಸಲಹೆಯಂತೆ ನಿರ್ವಹಿಸಿ."],
      hi: ["उपलब्ध होने पर रोग-रोधी किस्में अपनाएँ।", "फसल चक्र अपनाएँ और संक्रमित अवशेषों का स्थानीय सलाह से प्रबंधन करें।"]
    },
    management: {
      en: ["Check several plants and note how quickly lesions are spreading.", "Consult an extension worker before applying any treatment."],
      kn: ["ಹಲವು ಗಿಡಗಳನ್ನು ಪರಿಶೀಲಿಸಿ; ಗಾಯಗಳು ಎಷ್ಟು ವೇಗವಾಗಿ ಹರಡುತ್ತಿವೆ ಗಮನಿಸಿ.", "ಯಾವುದೇ ಚಿಕಿತ್ಸೆ ನೀಡುವ ಮೊದಲು ಕೃಷಿ ವಿಸ್ತರಣಾ ಕಾರ್ಯಕರ್ತರನ್ನು ಸಂಪರ್ಕಿಸಿ."],
      hi: ["कई पौधों की जाँच करें और धब्बों के फैलने की गति देखें।", "कोई उपचार करने से पहले कृषि विस्तार अधिकारी से सलाह लें।"]
    }
  },
  gray_leaf_spot: {
    name: { en: "Gray leaf spot", kn: "ಬೂದು ಎಲೆ ಚುಕ್ಕೆ", hi: "धूसर पत्ती धब्बा" },
    description: {
      en: "A fungal disease that may cause narrow, rectangular gray or tan lesions on corn leaves.",
      kn: "ಮೆಕ್ಕೆಜೋಳದ ಎಲೆಗಳಲ್ಲಿ ಕಿರಿದಾದ ಆಯತಾಕಾರದ ಬೂದು ಅಥವಾ ಕಂದು ಗಾಯಗಳನ್ನು ಉಂಟುಮಾಡುವ ಶಿಲೀಂಧ್ರ ರೋಗ.",
      hi: "यह फफूंद रोग मक्का की पत्तियों पर संकरे, आयताकार धूसर या भूरे धब्बे बना सकता है।"
    },
    symptoms: {
      en: ["Small tan spots that lengthen into rectangular lesions.", "Lesions may be limited by leaf veins and become gray."],
      kn: ["ಸಣ್ಣ ಕಂದು ಚುಕ್ಕೆಗಳು ಉದ್ದವಾಗಿ ಆಯತಾಕಾರದ ಗಾಯಗಳಾಗುತ್ತವೆ.", "ಗಾಯಗಳು ಎಲೆಯ ನರಗಳಿಂದ ಸೀಮಿತವಾಗಿ ಬೂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಬಹುದು."],
      hi: ["छोटे भूरे धब्बे बढ़कर आयताकार घाव बन सकते हैं।", "धब्बे पत्ती की नसों से सीमित रहकर धूसर हो सकते हैं।"]
    },
    prevention: {
      en: ["Improve airflow and avoid planting too densely.", "Rotate crops and manage residue using local recommendations."],
      kn: ["ಗಾಳಿಯ ಸಂಚಾರಕ್ಕೆ ಅವಕಾಶ ನೀಡಿ; ಅತಿಯಾಗಿ ದಟ್ಟವಾಗಿ ನೆಡುವುದನ್ನು ತಪ್ಪಿಸಿ.", "ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ; ಸ್ಥಳೀಯ ಶಿಫಾರಸಿನಂತೆ ಅವಶೇಷ ನಿರ್ವಹಿಸಿ."],
      hi: ["हवा का अच्छा आवागमन रखें और बहुत घनी बुवाई से बचें।", "फसल चक्र अपनाएँ और स्थानीय सलाह से अवशेष प्रबंधन करें।"]
    },
    management: {
      en: ["Monitor lower leaves and check whether symptoms are spreading upward.", "Ask a local specialist to confirm the cause before treatment."],
      kn: ["ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ಗಮನಿಸಿ; ಲಕ್ಷಣಗಳು ಮೇಲಕ್ಕೆ ಹರಡುತ್ತಿವೆಯೇ ನೋಡಿ.", "ಚಿಕಿತ್ಸೆಗೆ ಮೊದಲು ಸ್ಥಳೀಯ ತಜ್ಞರಿಂದ ಕಾರಣ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."],
      hi: ["नीचे की पत्तियों पर नज़र रखें और देखें कि लक्षण ऊपर फैल रहे हैं या नहीं।", "उपचार से पहले स्थानीय विशेषज्ञ से कारण की पुष्टि करें।"]
    }
  },
  early_blight: {
    name: { en: "Early blight", kn: "ಆರಂಭಿಕ ಅಂಗಮಾರಿ", hi: "अगेती झुलसा" },
    description: {
      en: "A fungal disease that commonly affects potato and tomato foliage, often forming target-like rings.",
      kn: "ಆಲೂಗಡ್ಡೆ ಮತ್ತು ಟೊಮೇಟೊ ಎಲೆಗಳಿಗೆ ಬಾಧಿಸುವ ಶಿಲೀಂಧ್ರ ರೋಗ; ಗುರಿಯಂತೆ ವೃತ್ತಾಕಾರದ ಗೆರೆಗಳು ಕಾಣಿಸಬಹುದು.",
      hi: "यह फफूंद रोग आलू और टमाटर की पत्तियों को प्रभावित करता है; धब्बों में गोल छल्ले दिख सकते हैं।"
    },
    symptoms: {
      en: ["Brown spots, often with concentric rings, on older leaves.", "Yellowing may develop around spots; lower leaves are often affected first."],
      kn: ["ಹಳೆಯ ಎಲೆಗಳ ಮೇಲೆ ಕೇಂದ್ರೀಕೃತ ವೃತ್ತಗಳಿರುವ ಕಂದು ಚುಕ್ಕೆಗಳು.", "ಚುಕ್ಕೆಗಳ ಸುತ್ತ ಹಳದಿ ಬಣ್ಣ ಕಾಣಬಹುದು; ಮೊದಲು ಕೆಳಗಿನ ಎಲೆಗಳು ಬಾಧಿತವಾಗಬಹುದು."],
      hi: ["पुरानी पत्तियों पर गोल छल्लों वाले भूरे धब्बे।", "धब्बों के आसपास पीलापन हो सकता है; नीचे की पत्तियाँ पहले प्रभावित होती हैं।"]
    },
    prevention: {
      en: ["Avoid wetting foliage when watering and allow good airflow.", "Rotate crops and remove diseased plant debris as locally advised."],
      kn: ["ನೀರು ಹಾಕುವಾಗ ಎಲೆಗಳನ್ನು ತೇವಗೊಳಿಸಬೇಡಿ; ಗಾಳಿಯ ಸಂಚಾರ ಇರಲಿ.", "ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ; ಸ್ಥಳೀಯ ಸಲಹೆಯಂತೆ ರೋಗಪೀಡಿತ ಅವಶೇಷಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."],
      hi: ["सिंचाई में पत्तियों को भिगोने से बचें और हवा का आवागमन रखें।", "फसल चक्र अपनाएँ और स्थानीय सलाह से रोगग्रस्त अवशेष हटाएँ।"]
    },
    management: {
      en: ["Check nearby plants and monitor whether new leaves are affected.", "Confirm the diagnosis locally before choosing any treatment."],
      kn: ["ಪಕ್ಕದ ಗಿಡಗಳನ್ನು ಪರಿಶೀಲಿಸಿ; ಹೊಸ ಎಲೆಗಳೂ ಬಾಧಿತವಾಗಿವೆಯೇ ಗಮನಿಸಿ.", "ಚಿಕಿತ್ಸೆ ಆಯ್ಕೆಮಾಡುವ ಮೊದಲು ಸ್ಥಳೀಯವಾಗಿ ರೋಗವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."],
      hi: ["आसपास के पौधों को देखें और जाँचें कि नई पत्तियाँ भी प्रभावित हैं या नहीं।", "उपचार चुनने से पहले स्थानीय स्तर पर रोग की पुष्टि करें।"]
    }
  },
  late_blight: {
    name: { en: "Late blight", kn: "ತಡ ಅಂಗಮಾರಿ", hi: "पछेती झुलसा" },
    description: {
      en: "A serious disease of potato and tomato that can spread rapidly in cool, wet conditions.",
      kn: "ತಂಪು ಮತ್ತು ತೇವಾಂಶದ ವಾತಾವರಣದಲ್ಲಿ ವೇಗವಾಗಿ ಹರಡಬಹುದಾದ ಆಲೂಗಡ್ಡೆ ಮತ್ತು ಟೊಮೇಟೊದ ಗಂಭೀರ ರೋಗ.",
      hi: "आलू और टमाटर का यह गंभीर रोग ठंडे और नम मौसम में तेज़ी से फैल सकता है।"
    },
    symptoms: {
      en: ["Irregular water-soaked dark patches on leaves.", "In humid weather, pale growth may appear on the underside near lesions."],
      kn: ["ಎಲೆಗಳ ಮೇಲೆ ಅಸಮ ಆಕಾರದ ನೀರು ತೇವಗೊಂಡಂತೆ ಕಾಣುವ ಕಪ್ಪು ಕಲೆಗಳು.", "ತೇವಾಂಶದಲ್ಲಿ ಗಾಯಗಳ ಕೆಳಭಾಗದ ಬಳಿ ಬಿಳಿಚಿದ ಬೆಳವಣಿಗೆ ಕಾಣಬಹುದು."],
      hi: ["पत्तियों पर अनियमित, पानी से भीगे जैसे गहरे धब्बे।", "नम मौसम में धब्बों के पास पत्ती की निचली सतह पर हल्की परत दिख सकती है।"]
    },
    prevention: {
      en: ["Use healthy planting material and avoid prolonged leaf wetness.", "Scout frequently during cool, wet weather."],
      kn: ["ಆರೋಗ್ಯಕರ ನೆಡುವ ವಸ್ತು ಬಳಸಿ; ಎಲೆಗಳು ದೀರ್ಘಕಾಲ ತೇವವಾಗಿರುವುದನ್ನು ತಪ್ಪಿಸಿ.", "ತಂಪು ಮತ್ತು ತೇವಾಂಶದ ಹವಾಮಾನದಲ್ಲಿ ಆಗಾಗ್ಗೆ ಪರಿಶೀಲಿಸಿ."],
      hi: ["स्वस्थ रोपण सामग्री लें और पत्तियों को लंबे समय तक गीला न रहने दें।", "ठंडे और नम मौसम में बार-बार निगरानी करें।"]
    },
    management: {
      en: ["Seek local agricultural advice promptly if you suspect late blight.", "Do not move potentially infected plants or tubers without guidance."],
      kn: ["ತಡ ಅಂಗಮಾರಿ ಶಂಕೆಯಿದ್ದರೆ ತಕ್ಷಣ ಸ್ಥಳೀಯ ಕೃಷಿ ಸಲಹೆ ಪಡೆಯಿರಿ.", "ಸಲಹೆಯಿಲ್ಲದೆ ಸೋಂಕಿತವಾಗಿರಬಹುದಾದ ಗಿಡಗಳು ಅಥವಾ ಗೆಡ್ಡೆಗಳನ್ನು ಸಾಗಿಸಬೇಡಿ."],
      hi: ["पछेती झुलसा का संदेह हो तो तुरंत स्थानीय कृषि सलाह लें।", "सलाह के बिना संभावित संक्रमित पौधों या कंदों को न ले जाएँ।"]
    }
  },
  rice_blast: {
    name: { en: "Rice blast", kn: "ಭತ್ತದ ಅಂಗಮಾರಿ", hi: "धान का ब्लास्ट" },
    description: {
      en: "A fungal disease of rice that may produce spindle-shaped lesions with pale centers and darker edges.",
      kn: "ಭತ್ತದಲ್ಲಿ ಮಧ್ಯಭಾಗ ತಿಳಿ ಮತ್ತು ಅಂಚು ಗಾಢವಾಗಿರುವ ನೂಲುವ ಆಕಾರದ ಗಾಯಗಳನ್ನು ಉಂಟುಮಾಡಬಹುದಾದ ಶಿಲೀಂಧ್ರ ರೋಗ.",
      hi: "धान का यह फफूंद रोग बीच में हल्के और किनारों पर गहरे, नाव जैसे धब्बे बना सकता है।"
    },
    symptoms: {
      en: ["Spindle-shaped leaf spots with gray or whitish centers.", "Dark or reddish-brown margins may surround the lesions."],
      kn: ["ಬೂದು ಅಥವಾ ಬಿಳಿಚಿದ ಮಧ್ಯಭಾಗವಿರುವ ನೂಲುವ ಆಕಾರದ ಎಲೆ ಚುಕ್ಕೆಗಳು.", "ಗಾಯಗಳ ಸುತ್ತ ಗಾಢ ಅಥವಾ ಕೆಂಪು-ಕಂದು ಅಂಚು ಇರಬಹುದು."],
      hi: ["धूसर या सफ़ेद बीच वाले नाव जैसे पत्ती के धब्बे।", "धब्बों के किनारे गहरे या लाल-भूरे हो सकते हैं।"]
    },
    prevention: {
      en: ["Use locally recommended varieties and balanced nutrient management.", "Avoid excess nitrogen and monitor the crop regularly."],
      kn: ["ಸ್ಥಳೀಯವಾಗಿ ಶಿಫಾರಸು ಮಾಡಿದ ತಳಿಗಳು ಮತ್ತು ಸಮತೋಲನ ಪೋಷಕಾಂಶ ನಿರ್ವಹಣೆ ಅನುಸರಿಸಿ.", "ಅತಿಯಾದ ಸಾರಜನಕ ತಪ್ಪಿಸಿ; ಬೆಳೆಯನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ."],
      hi: ["स्थानीय रूप से सुझाई किस्में और संतुलित पोषण प्रबंधन अपनाएँ।", "अतिरिक्त नाइट्रोजन से बचें और फसल की नियमित निगरानी करें।"]
    },
    management: {
      en: ["Check multiple plants and note whether lesions are increasing.", "Ask an agriculture specialist about locally suitable actions."],
      kn: ["ಹಲವು ಗಿಡಗಳನ್ನು ಪರಿಶೀಲಿಸಿ; ಗಾಯಗಳು ಹೆಚ್ಚುತ್ತಿವೆಯೇ ಗಮನಿಸಿ.", "ಸ್ಥಳೀಯವಾಗಿ ಸೂಕ್ತ ಕ್ರಮಗಳ ಬಗ್ಗೆ ಕೃಷಿ ತಜ್ಞರನ್ನು ಕೇಳಿ."],
      hi: ["कई पौधों की जाँच करें और देखें कि धब्बे बढ़ रहे हैं या नहीं।", "स्थानीय रूप से उपयुक्त उपायों के लिए कृषि विशेषज्ञ से पूछें।"]
    }
  },
  brown_spot: {
    name: { en: "Brown spot", kn: "ಕಂದು ಚುಕ್ಕೆ ರೋಗ", hi: "भूरा धब्बा" },
    description: {
      en: "A fungal rice disease that can cause oval brown spots on leaves and may be associated with crop stress.",
      kn: "ಭತ್ತದ ಎಲೆಗಳಲ್ಲಿ ಅಂಡಾಕಾರದ ಕಂದು ಚುಕ್ಕೆಗಳನ್ನು ಉಂಟುಮಾಡಬಹುದಾದ ಶಿಲೀಂಧ್ರ ರೋಗ; ಬೆಳೆ ಒತ್ತಡವೂ ಸಂಬಂಧಿಸಿರಬಹುದು.",
      hi: "धान का यह फफूंद रोग पत्तियों पर अंडाकार भूरे धब्बे बना सकता है और फसल तनाव से भी जुड़ा हो सकता है।"
    },
    symptoms: {
      en: ["Oval brown spots, sometimes with a yellow halo.", "Spots may occur on leaves, and in some cases on grain parts."],
      kn: ["ಕೆಲವೊಮ್ಮೆ ಹಳದಿ ವಲಯವಿರುವ ಅಂಡಾಕಾರದ ಕಂದು ಚುಕ್ಕೆಗಳು.", "ಚುಕ್ಕೆಗಳು ಎಲೆಗಳ ಮೇಲೆ, ಕೆಲವೊಮ್ಮೆ ಕಾಳಿನ ಭಾಗಗಳಲ್ಲೂ ಕಾಣಿಸಬಹುದು."],
      hi: ["कभी-कभी पीले घेरे वाले अंडाकार भूरे धब्बे।", "धब्बे पत्तियों और कभी-कभी दानों के हिस्सों पर भी दिख सकते हैं।"]
    },
    prevention: {
      en: ["Maintain balanced soil fertility and use clean seed where possible.", "Choose suitable varieties and follow local crop rotation guidance."],
      kn: ["ಮಣ್ಣಿನ ಪೋಷಕಾಂಶ ಸಮತೋಲನ ಕಾಪಾಡಿ; ಸಾಧ್ಯವಾದರೆ ಸ್ವಚ್ಛ ಬೀಜ ಬಳಸಿ.", "ಸೂಕ್ತ ತಳಿಗಳನ್ನು ಆರಿಸಿ; ಸ್ಥಳೀಯ ಬೆಳೆ ಪರಿವರ್ತನೆ ಸಲಹೆ ಅನುಸರಿಸಿ."],
      hi: ["मिट्टी की उर्वरता संतुलित रखें और संभव हो तो साफ़ बीज लें।", "उपयुक्त किस्में चुनें और स्थानीय फसल चक्र सलाह अपनाएँ।"]
    },
    management: {
      en: ["Check soil and crop conditions with a local extension worker.", "Avoid applying nutrients or treatments without a confirmed need."],
      kn: ["ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಸ್ತರಣಾ ಕಾರ್ಯಕರ್ತರೊಂದಿಗೆ ಮಣ್ಣು ಮತ್ತು ಬೆಳೆಯ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.", "ಅಗತ್ಯ ಖಚಿತವಾಗದೆ ಪೋಷಕಾಂಶ ಅಥವಾ ಚಿಕಿತ್ಸೆ ನೀಡಬೇಡಿ."],
      hi: ["स्थानीय कृषि विस्तार अधिकारी से मिट्टी और फसल की स्थिति जाँचें।", "ज़रूरत की पुष्टि बिना पोषक तत्व या उपचार न दें।"]
    }
  },
  bacterial_leaf_blight: {
    name: { en: "Bacterial leaf blight", kn: "ಬ್ಯಾಕ್ಟೀರಿಯಾ ಎಲೆ ಅಂಗಮಾರಿ", hi: "जीवाणु पत्ती झुलसा" },
    description: {
      en: "A bacterial rice disease that may cause yellowing and drying along leaf edges.",
      kn: "ಭತ್ತದ ಎಲೆಗಳ ಅಂಚಿನಲ್ಲಿ ಹಳದಿ ಬಣ್ಣ ಮತ್ತು ಒಣಗುವಿಕೆಯನ್ನು ಉಂಟುಮಾಡಬಹುದಾದ ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗ.",
      hi: "धान का यह जीवाणु रोग पत्ती के किनारों पर पीलापन और सूखना पैदा कर सकता है।"
    },
    symptoms: {
      en: ["Yellow to straw-colored areas that may begin at leaf tips or edges.", "Affected areas can dry and progress along the leaf."],
      kn: ["ಎಲೆಯ ತುದಿ ಅಥವಾ ಅಂಚಿನಿಂದ ಆರಂಭವಾಗುವ ಹಳದಿ ಅಥವಾ ಹುಲ್ಲಿನ ಬಣ್ಣದ ಭಾಗಗಳು.", "ಬಾಧಿತ ಭಾಗಗಳು ಒಣಗಿ ಎಲೆಯುದ್ದಕ್ಕೂ ಮುಂದುವರಿಯಬಹುದು."],
      hi: ["पत्ती के सिरे या किनारे से शुरू होने वाले पीले या भूसे जैसे हिस्से।", "प्रभावित हिस्से सूखकर पत्ती में आगे बढ़ सकते हैं।"]
    },
    prevention: {
      en: ["Use clean seed and varieties recommended for your area.", "Avoid excessive nitrogen and manage water according to local advice."],
      kn: ["ಸ್ವಚ್ಛ ಬೀಜ ಮತ್ತು ನಿಮ್ಮ ಪ್ರದೇಶಕ್ಕೆ ಶಿಫಾರಸು ಮಾಡಿದ ತಳಿಗಳನ್ನು ಬಳಸಿ.", "ಅತಿಯಾದ ಸಾರಜನಕ ತಪ್ಪಿಸಿ; ಸ್ಥಳೀಯ ಸಲಹೆಯಂತೆ ನೀರು ನಿರ್ವಹಿಸಿ."],
      hi: ["साफ़ बीज और अपने क्षेत्र के लिए सुझाई किस्में अपनाएँ।", "अतिरिक्त नाइट्रोजन से बचें और स्थानीय सलाह से पानी का प्रबंधन करें।"]
    },
    management: {
      en: ["Avoid handling wet plants and seek local confirmation.", "Ask an extension specialist about field-specific water and crop management."],
      kn: ["ತೇವವಾದ ಗಿಡಗಳನ್ನು ಮುಟ್ಟುವುದನ್ನು ತಪ್ಪಿಸಿ; ಸ್ಥಳೀಯವಾಗಿ ರೋಗ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.", "ಹೊಲಕ್ಕೆ ಸೂಕ್ತ ನೀರು ಮತ್ತು ಬೆಳೆ ನಿರ್ವಹಣೆಗಾಗಿ ವಿಸ್ತರಣಾ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ."],
      hi: ["गीले पौधों को छूने से बचें और स्थानीय स्तर पर रोग की पुष्टि करें।", "खेत के अनुसार पानी और फसल प्रबंधन के लिए विशेषज्ञ से सलाह लें।"]
    }
  },
  leaf_mold: {
    name: { en: "Leaf mold", kn: "ಎಲೆ ಬೂಷ್ಟು", hi: "पत्ती फफूंद" },
    description: {
      en: "A tomato disease favored by humid conditions that often affects leaves first.",
      kn: "ತೇವಾಂಶದ ವಾತಾವರಣದಲ್ಲಿ ಹೆಚ್ಚಾಗುವ ಟೊಮೇಟೊ ರೋಗ; ಸಾಮಾನ್ಯವಾಗಿ ಮೊದಲು ಎಲೆಗಳಿಗೆ ಬಾಧಿಸುತ್ತದೆ.",
      hi: "नम वातावरण में बढ़ने वाला टमाटर रोग, जो अक्सर पहले पत्तियों को प्रभावित करता है।"
    },
    symptoms: {
      en: ["Pale green to yellow patches on the upper leaf surface.", "Olive or grayish growth may develop on the underside in humid conditions."],
      kn: ["ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ತಿಳಿಹಸಿರು ಅಥವಾ ಹಳದಿ ಕಲೆಗಳು.", "ತೇವಾಂಶದಲ್ಲಿ ಕೆಳಭಾಗದಲ್ಲಿ ಆಲಿವ್ ಅಥವಾ ಬೂದು ಬಣ್ಣದ ಬೆಳವಣಿಗೆ ಕಾಣಬಹುದು."],
      hi: ["पत्ती की ऊपरी सतह पर हल्के हरे या पीले धब्बे।", "नमी में निचली सतह पर जैतूनी या धूसर परत बन सकती है।"]
    },
    prevention: {
      en: ["Improve ventilation and avoid overhead watering when possible.", "Remove affected plant debris and monitor humidity."],
      kn: ["ಗಾಳಿಯ ಸಂಚಾರ ಹೆಚ್ಚಿಸಿ; ಸಾಧ್ಯವಾದರೆ ಮೇಲಿನಿಂದ ನೀರು ಹಾಕಬೇಡಿ.", "ಬಾಧಿತ ಅವಶೇಷಗಳನ್ನು ತೆಗೆದುಹಾಕಿ; ತೇವಾಂಶ ಗಮನಿಸಿ."],
      hi: ["हवा का आवागमन बढ़ाएँ और संभव हो तो ऊपर से सिंचाई न करें।", "प्रभावित अवशेष हटाएँ और नमी पर नज़र रखें।"]
    },
    management: {
      en: ["Check both leaf surfaces and compare with other possible causes.", "Seek local advice before applying a treatment."],
      kn: ["ಎಲೆಯ ಎರಡೂ ಬದಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ; ಬೇರೆ ಕಾರಣಗಳೊಂದಿಗೂ ಹೋಲಿಸಿ.", "ಚಿಕಿತ್ಸೆ ನೀಡುವ ಮೊದಲು ಸ್ಥಳೀಯ ಸಲಹೆ ಪಡೆಯಿರಿ."],
      hi: ["पत्ती की दोनों सतहें देखें और दूसरे संभावित कारणों से तुलना करें।", "उपचार से पहले स्थानीय सलाह लें।"]
    }
  },
  septoria_leaf_spot: {
    name: { en: "Septoria leaf spot", kn: "ಸೆಪ್ಟೋರಿಯಾ ಎಲೆ ಚುಕ್ಕೆ", hi: "सेप्टोरिया पत्ती धब्बा" },
    description: {
      en: "A fungal tomato disease that commonly produces many small spots on lower leaves.",
      kn: "ಟೊಮೇಟೊದ ಕೆಳಗಿನ ಎಲೆಗಳ ಮೇಲೆ ಅನೇಕ ಸಣ್ಣ ಚುಕ್ಕೆಗಳನ್ನು ಉಂಟುಮಾಡುವ ಸಾಮಾನ್ಯ ಶಿಲೀಂಧ್ರ ರೋಗ.",
      hi: "टमाटर का यह फफूंद रोग अक्सर नीचे की पत्तियों पर कई छोटे धब्बे बनाता है।"
    },
    symptoms: {
      en: ["Small circular spots with pale centers and darker borders.", "Tiny dark specks may be visible within spots; lower leaves often show first."],
      kn: ["ತಿಳಿ ಮಧ್ಯಭಾಗ ಮತ್ತು ಗಾಢ ಅಂಚುಗಳಿರುವ ಸಣ್ಣ ವೃತ್ತಾಕಾರದ ಚುಕ್ಕೆಗಳು.", "ಚುಕ್ಕೆಗಳಲ್ಲಿ ಸಣ್ಣ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು ಕಾಣಬಹುದು; ಕೆಳಗಿನ ಎಲೆಗಳಲ್ಲಿ ಮೊದಲು ಕಾಣಬಹುದು."],
      hi: ["हल्के बीच और गहरे किनारों वाले छोटे गोल धब्बे।", "धब्बों में छोटे काले बिंदु दिख सकते हैं; नीचे की पत्तियाँ पहले प्रभावित हो सकती हैं।"]
    },
    prevention: {
      en: ["Keep foliage dry where practical and avoid crowding plants.", "Rotate crops and remove infected debris as locally advised."],
      kn: ["ಸಾಧ್ಯವಾದಷ್ಟು ಎಲೆಗಳು ಒಣಗಿರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ; ಗಿಡಗಳನ್ನು ಅತಿಯಾಗಿ ದಟ್ಟಗೊಳಿಸಬೇಡಿ.", "ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ; ಸ್ಥಳೀಯ ಸಲಹೆಯಂತೆ ಸೋಂಕಿತ ಅವಶೇಷ ತೆಗೆಯಿರಿ."],
      hi: ["जहाँ संभव हो पत्तियों को सूखा रखें और पौधों को बहुत पास न लगाएँ।", "फसल चक्र अपनाएँ और स्थानीय सलाह से संक्रमित अवशेष हटाएँ।"]
    },
    management: {
      en: ["Monitor whether new spots appear on upper leaves.", "Confirm the diagnosis with a local agriculture specialist."],
      kn: ["ಮೇಲಿನ ಹೊಸ ಎಲೆಗಳಲ್ಲಿ ಚುಕ್ಕೆಗಳು ಕಾಣುತ್ತಿವೆಯೇ ಗಮನಿಸಿ.", "ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರಿಂದ ರೋಗವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."],
      hi: ["ऊपरी नई पत्तियों पर नए धब्बों की निगरानी करें।", "स्थानीय कृषि विशेषज्ञ से रोग की पुष्टि करें।"]
    }
  },
  tungro: {
    name: { en: "Rice tungro", kn: "ಭತ್ತದ ಟುಂಗ್ರೋ ರೋಗ", hi: "धान का टुंगरो रोग" },
    description: {
      en: "A viral disease of rice transmitted by green leafhoppers that causes yellow-orange leaf discoloration and stunted growth.",
      kn: "ಹಸಿರು ಎಲೆ ಜಿಗಿತಗಳಿಂದ ಹರಡುವ ಭತ್ತದ ವೈರಸ್ ರೋಗ; ಎಲೆಗಳು ಹಳದಿ-ಕಿತ್ತಳೆ ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗುತ್ತದೆ.",
      hi: "हरे फुदके (लीफहॉपर) से फैलने वाला धान का विषाणु रोग, जिससे पत्तियाँ पीली-नारंगी होकर पौधा बौना रह जाता है।"
    },
    symptoms: {
      en: ["Yellow to yellow-orange discoloration starting from leaf tips.", "Stunted plants with reduced tillering and slightly twisted young leaves."],
      kn: ["ಎಲೆಯ ತುದಿಯಿಂದ ಆರಂಭವಾಗುವ ಹಳದಿ ಅಥವಾ ಹಳದಿ-ಕಿತ್ತಳೆ ಬಣ್ಣ.", "ಗಿಡಗಳ ಬೆಳವಣಿಗೆ ಕುಂಠಿತಗೊಂಡು ಕವಲುಗಳು ಕಡಿಮೆಯಾಗುವುದು."],
      hi: ["पत्ती के सिरे से शुरू होने वाला पीला या पीला-नारंगी रंग।", "पौधे छोटे रह जाना, कल्ले कम निकलना और नई पत्तियाँ मुड़ना।"]
    },
    prevention: {
      en: ["Plant tungro-resistant varieties where recommended.", "Synchronize planting in the area and control weed hosts and stubbles."],
      kn: ["ಶಿಫಾರಸು ಮಾಡಿದ ಟುಂಗ್ರೋ ನಿರೋಧಕ ತಳಿಗಳನ್ನು ಬೆಳೆಯಿರಿ.", "ಪ್ರದೇಶದಲ್ಲಿ ಒಂದೇ ಸಮಯಕ್ಕೆ ನಾಟಿ ಮಾಡಿ ಕಳೆ ಮತ್ತು ಕೂಳೆ ನಿರ್ವಹಿಸಿ."],
      hi: ["सुझाई गई टुंगरो-रोधी किस्में लगाएँ।", "एक साथ बुवाई/रोपाई करें और खरपतवार व अवशेष हटाएँ।"]
    },
    management: {
      en: ["Remove and destroy severely affected early-infected plants if advised locally.", "Consult an agriculture officer about managing green leafhopper vectors."],
      kn: ["ಸ್ಥಳೀಯ ಸಲಹೆಯಂತೆ ಆರಂಭದಲ್ಲೇ ತೀವ್ರ ಸೋಂಕಿತ ಗಿಡಗಳನ್ನು ತೆಗೆದು ನಾಶಪಡಿಸಿ.", "ಹಸಿರು ಎಲೆ ಜಿಗಿತಗಳ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ."],
      hi: ["स्थानीय सलाह से शुरुआती संक्रमित पौधों को उखाड़कर नष्ट करें।", "हरे फुदके के नियंत्रण के लिए कृषि अधिकारी से सलाह लें।"]
    }
  },
  bacterial_spot: {
    name: { en: "Bacterial spot", kn: "ಬ್ಯಾಕ್ಟೀರಿಯಾ ಚುಕ್ಕೆ ರೋಗ", hi: "जीवाणु धब्बा रोग" },
    description: {
      en: "A bacterial disease of tomato causing small dark water-soaked spots on leaves, stems, and fruit.",
      kn: "ಟೊಮೇಟೊ ಎಲೆ, ಕಾಂಡ ಮತ್ತು ಹಣ್ಣುಗಳ ಮೇಲೆ ಸಣ್ಣ ಕಪ್ಪು ನೀರು ತೇವಗೊಂಡ ಚುಕ್ಕೆಗಳನ್ನು ಉಂಟುಮಾಡುವ ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗ.",
      hi: "टमाटर का यह जीवाणु रोग पत्तियों, तनों और फलों पर छोटे गहरे पानी से भीगे धब्बे बनाता है।"
    },
    symptoms: {
      en: ["Small dark brown to black water-soaked spots on leaves.", "Surrounding tissue may turn yellow and leaves can drop prematurely."],
      kn: ["ಎಲೆಗಳ ಮೇಲೆ ಸಣ್ಣ ಗಾಢ ಕಂದು ಅಥವಾ ಕಪ್ಪು ನೀರು ತೇವಗೊಂಡ ಚುಕ್ಕೆಗಳು.", "ಚುಕ್ಕೆಗಳ ಸುತ್ತ ಹಳದಿ ಬಣ್ಣ ಬಂದು ಎಲೆಗಳು ಬೇಗ ಉದುರಬಹುದು."],
      hi: ["पत्तियों पर छोटे गहरे भूरे या काले पानी से भीगे धब्बे।", "धब्बों के आसपास पीलापन और पत्तियों का समय से पहले गिरना।"]
    },
    prevention: {
      en: ["Use disease-free seed and healthy transplants.", "Avoid working in wet foliage and rotate away from tomato and pepper."],
      kn: ["ರೋಗಮುಕ್ತ ಬೀಜ ಮತ್ತು ಆರೋಗ್ಯಕರ ಸಸಿಗಳನ್ನು ಬಳಸಿ.", "ಎಲೆಗಳು ಒದ್ದೆಯಾಗಿರುವಾಗ ಹೊಲದಲ್ಲಿ ಕೆಲಸ ಮಾಡಬೇಡಿ; ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ."],
      hi: ["रोग-मुक्त बीज और स्वस्थ पौध लें।", "गीली पत्तियों में काम करने से बचें और टमाटर/मिर्च से फसल चक्र अपनाएँ।"]
    },
    management: {
      en: ["Remove heavily affected lower leaves carefully when plants are dry.", "Ask a local specialist about locally approved copper or bactericide options."],
      kn: ["ಗಿಡಗಳು ಒಣಗಿರುವಾಗ ತೀವ್ರ ಬಾಧಿತ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ತೆಗೆಯಿರಿ.", "ಸ್ಥಳೀಯವಾಗಿ ಅನುಮೋದಿತ ನಿಯಂತ್ರಣ ಕ್ರಮಗಳಿಗಾಗಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ."],
      hi: ["पौधे सूखे होने पर अधिक प्रभावित निचली पत्तियाँ सावधानी से हटाएँ।", "स्थानीय रूप से स्वीकृत नियंत्रण उपायों के लिए विशेषज्ञ से पूछें।"]
    }
  },
  spider_mites: {
    name: { en: "Two-spotted spider mite", kn: "ಎರಡು-ಚುಕ್ಕೆ ಜೇಡ ನುಸಿ", hi: "दो-धब्बे वाला मकड़ी घुन" },
    description: {
      en: "A sap-feeding mite pest on tomato that causes fine pale stippling on leaves and webbing under hot, dry conditions.",
      kn: "ಬಿಸಿ ಮತ್ತು ಒಣ ಹವಾಮಾನದಲ್ಲಿ ಟೊಮೇಟೊ ಎಲೆಗಳ ರಸ ಹೀರಿ ಸಣ್ಣ ಬಿಳಿ ಚುಕ್ಕೆಗಳು ಮತ್ತು ಜೇಡರ ಬಲೆ ಉಂಟುಮಾಡುವ ನುಸಿ.",
      hi: "गर्म व सूखे मौसम में टमाटर की पत्तियों का रस चूसने वाला घुन, जिससे बारीक पीले धब्बे और जाला बनता है।"
    },
    symptoms: {
      en: ["Tiny yellow or white stippled dots on the upper leaf surface.", "Fine silk webbing and tiny moving mites on the leaf underside."],
      kn: ["ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸಣ್ಣ ಹಳದಿ ಅಥವಾ ಬಿಳಿ ಚುಕ್ಕೆಗಳು.", "ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಬಲೆ ಮತ್ತು ಚಲಿಸುವ ಸಣ್ಣ ನುಸಿಗಳು."],
      hi: ["पत्ती की ऊपरी सतह पर बारीक पीले या सफ़ेद बिंदु।", "निचली सतह पर हल्का जाला और चलते हुए छोटे घुन।"]
    },
    prevention: {
      en: ["Monitor leaf undersides regularly during warm, dry weather.", "Avoid drought stress and unnecessary broad-spectrum sprays that harm predators."],
      kn: ["ಬಿಸಿ ಮತ್ತು ಒಣ ಹವಾಮಾನದಲ್ಲಿ ಎಲೆಯ ಕೆಳಭಾಗವನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ.", "ನೀರಿನ ಕೊರತೆ ಮತ್ತು ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಹಾನಿಯಾಗುವ ಅನಗತ್ಯ ಸಿಂಪಡಣೆ ತಪ್ಪಿಸಿ."],
      hi: ["गर्म सूखे मौसम में पत्ती के नीचे नियमित जाँच करें।", "सूखे के तनाव और मित्र कीटों को नुकसान पहुँचाने वाले अनावश्यक छिड़काव से बचें।"]
    },
    management: {
      en: ["Confirm mite presence with a hand lens before choosing any spray.", "Ask your local KVK or extension worker about approved miticide options."],
      kn: ["ಸಿಂಪಡಣೆಗೂ ಮೊದಲು ಭೂತಕನ್ನಡಿಯಿಂದ ನುಸಿ ಇರುವಿಕೆಯನ್ನು ಖಚಿತಪಡಿಸಿ.", "ಅನುಮೋದಿತ ನುಸಿ ನಾಶಕಗಳ ಬಗ್ಗೆ ಸ್ಥಳೀಯ KVK ಅಥವಾ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಕೇಳಿ."],
      hi: ["छिड़काव से पहले लेंस से घुन की पुष्टि करें।", "स्वीकृत मकड़ीनाशी विकल्पों के लिए स्थानीय KVK या कृषि अधिकारी से पूछें।"]
    }
  },
  target_spot: {
    name: { en: "Target spot", kn: "ಟಾರ್ಗೆಟ್ ಚುಕ್ಕೆ ರೋಗ", hi: "टारगेट स्पॉट रोग" },
    description: {
      en: "A fungal disease of tomato causing brown necrotic leaf spots with concentric target-like rings.",
      kn: "ಟೊಮೇಟೊ ಎಲೆಗಳ ಮೇಲೆ ಗುರಿಯಂತೆ ವೃತ್ತಾಕಾರದ ಕಂದು ಕಲೆಗಳನ್ನು ಉಂಟುಮಾಡುವ ಶಿಲೀಂಧ್ರ ರೋಗ.",
      hi: "टमाटर का यह फफूंद रोग पत्तियों पर गोल छल्लों वाले भूरे धब्बे बनाता है।"
    },
    symptoms: {
      en: ["Small water-soaked spots that enlarge into brown lesions with concentric rings.", "Lesions may have yellow halos and cause yellowing or leaf drop."],
      kn: ["ಸಣ್ಣ ನೀರು ತೇವಗೊಂಡ ಚುಕ್ಕೆಗಳು ವೃತ್ತಾಕಾರದ ಕಂದು ಗಾಯಗಳಾಗಿ ಬೆಳೆಯುತ್ತವೆ.", "ಗಾಯಗಳ ಸುತ್ತ ಹಳದಿ ವಲಯ ಕಾಣಿಸಿ ಎಲೆಗಳು ಉದುರಬಹುದು."],
      hi: ["छोटे पानी से भीगे धब्बे बढ़कर गोल छल्लों वाले भूरे घाव बन जाते हैं।", "धब्बों के किनारे पीले हो सकते हैं और पत्तियाँ गिर सकती हैं।"]
    },
    prevention: {
      en: ["Space plants for good airflow and water at the base instead of overhead.", "Remove infected crop residue and rotate with non-host crops."],
      kn: ["ಗಾಳಿಯ ಸಂಚಾರಕ್ಕೆ ಅಂತರ ಬಿಟ್ಟು ನೆಡಿ; ಬುಡಕ್ಕೆ ನೀರು ಹಾಕಿ.", "ಸೋಂಕಿತ ಅವಶೇಷಗಳನ್ನು ತೆಗೆದು ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ."],
      hi: ["पौधों में हवा के लिए उचित दूरी रखें और जड़ के पास सिंचाई करें।", "संक्रमित अवशेष हटाएँ और गैर-मेज़बान फसलों से चक्र अपनाएँ।"]
    },
    management: {
      en: ["Inspect lower canopy and fruit for lesions.", "Confirm diagnosis locally before selecting any registered fungicide."],
      kn: ["ಕೆಳಗಿನ ಎಲೆಗಳು ಮತ್ತು ಹಣ್ಣುಗಳ ಮೇಲಿನ ಗಾಯಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.", "ನೋಂದಾಯಿತ ಶಿಲೀಂಧ್ರನಾಶಕ ಆಯ್ಕೆಗೂ ಮುನ್ನ ಸ್ಥಳೀಯವಾಗಿ ಖಚಿತಪಡಿಸಿ."],
      hi: ["नीचे की पत्तियों और फलों पर धब्बों की जाँच करें।", "कोई भी पंजीकृत फफूंदनाशक चुनने से पहले स्थानीय पुष्टि कराएँ।"]
    }
  },
  yellow_leaf_curl_virus: {
    name: { en: "Yellow leaf curl virus", kn: "ಹಳದಿ ಎಲೆ ಸುರುಳಿ ವೈರಸ್", hi: "पीला पत्ती मरोड़ विषाणु" },
    description: {
      en: "A severe viral disease of tomato spread by whiteflies that causes upward leaf curling, yellowing, and stunted plants.",
      kn: "ಬಿಳಿ ನೊಣಗಳಿಂದ ಹರಡುವ ಟೊಮೇಟೊದ ಗಂಭೀರ ವೈರಸ್ ರೋಗ; ಎಲೆಗಳು ಮೇಲ್ಮುಖವಾಗಿ ಸುರುಳಿಯಾಗಿ ಹಳದಿ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುತ್ತವೆ.",
      hi: "सफ़ेद मक्खी से फैलने वाला टमाटर का गंभीर विषाणु रोग, जिससे पत्तियाँ ऊपर मुड़कर पीली पड़ती हैं और पौधा बढ़ना रुक जाता है।"
    },
    symptoms: {
      en: ["Upward curling and cupping of young leaves with yellow margins.", "Severe stunting, shortened internodes, and heavy flower drop."],
      kn: ["ಹೊಸ ಎಲೆಗಳು ಹಳದಿ ಅಂಚಿನೊಂದಿಗೆ ಮೇಲ್ಮುಖವಾಗಿ ಸುರುಳಿಯಾಗುವುದು.", "ಗಿಡ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗಿ ಹೂವುಗಳು ಉದುರುವುದು."],
      hi: ["नई पत्तियों के किनारे पीले पड़कर ऊपर की ओर मुड़ना।", "पौधे की बढ़वार रुकना और फूल झड़ना।"]
    },
    prevention: {
      en: ["Use resistant tomato hybrids and raise seedlings under insect-proof nets.", "Control whiteflies early and remove nearby weed reservoirs."],
      kn: ["ರೋಗನಿರೋಧಕ ಟೊಮೇಟೊ ತಳಿಗಳನ್ನು ಬಳಸಿ; ಕೀಟನಿರೋಧಕ ಜಾಲರಿಯಲ್ಲಿ ಸಸಿ ಬೆಳೆಸಿ.", "ಬಿಳಿ ನೊಣಗಳನ್ನು ಆರಂಭದಲ್ಲೇ ನಿಯಂತ್ರಿಸಿ ಕಳೆಗಳನ್ನು ತೆಗೆಯಿರಿ."],
      hi: ["रोग-रोधी टमाटर किस्में चुनें और कीट-रोधी जाली में नर्सरी तैयार करें।", "शुरू से ही सफ़ेद मक्खी नियंत्रित करें और खरपतवार हटाएँ।"]
    },
    management: {
      en: ["Uproot and bury or destroy early-infected plants to limit whitefly spread.", "Consult your local agriculture officer for integrated whitefly management."],
      kn: ["ಬಿಳಿ ನೊಣದಿಂದ ಹರಡುವುದನ್ನು ತಡೆಯಲು ಆರಂಭದ ಸೋಂಕಿತ ಗಿಡಗಳನ್ನು ಕಿತ್ತು ನಾಶಪಡಿಸಿ.", "ಸಮಗ್ರ ಬಿಳಿ ನೊಣ ನಿರ್ವಹಣೆಗೆ ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ."],
      hi: ["फैलाव रोकने के लिए शुरुआती संक्रमित पौधों को उखाड़कर नष्ट करें।", "सफ़ेद मक्खी के समेकित प्रबंधन के लिए कृषि अधिकारी से सलाह लें।"]
    }
  },
  tomato_mosaic_virus: {
    name: { en: "Tomato mosaic virus", kn: "ಟೊಮೇಟೊ ಮೊಸಾಯಿಕ್ ವೈರಸ್", hi: "टमाटर मोज़ेक विषाणु" },
    description: {
      en: "A contagious viral disease of tomato spread by handling and tools, causing light-and-dark green mottling on leaves.",
      kn: "ಸ್ಪರ್ಶ ಮತ್ತು ಕೃಷಿ ಉಪಕರಣಗಳಿಂದ ಹರಡುವ ಟೊಮೇಟೊ ವೈರಸ್ ರೋಗ; ಎಲೆಗಳ ಮೇಲೆ ತಿಳಿ-ಗಾಢ ಹಸಿರು ಮಚ್ಚೆಗಳು ಕಾಣಿಸುತ್ತವೆ.",
      hi: "हाथों और औज़ारों से फैलने वाला टमाटर का संक्रामक विषाणु रोग, जिससे पत्तियों पर हल्के-गहरे हरे चकत्ते बनते हैं।"
    },
    symptoms: {
      en: ["Light and dark green mosaic mottling on leaves.", "Leaves may look narrowed, fern-like, or slightly curled with stunted growth."],
      kn: ["ಎಲೆಗಳ ಮೇಲೆ ತಿಳಿ ಮತ್ತು ಗಾಢ ಹಸಿರು ಬಣ್ಣದ ಮೊಸಾಯಿಕ್ ಮಚ್ಚೆಗಳು.", "ಎಲೆಗಳು ಕಿರಿದಾಗಿ ಅಥವಾ ಸುರುಳಿಯಾಗಿ ಗಿಡದ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗಬಹುದು."],
      hi: ["पत्तियों पर हल्के और गहरे हरे रंग के मोज़ेक धब्बे।", "पत्तियाँ संकरी या टेढ़ी-मेढ़ी दिख सकती हैं और बढ़वार रुक सकती है।"]
    },
    prevention: {
      en: ["Use certified virus-free seed and resistant cultivars.", "Wash hands with soap and disinfect pruning tools before handling healthy plants."],
      kn: ["ಪ್ರಮಾಣೀಕೃತ ವೈರಸ್-ಮುಕ್ತ ಬೀಜ ಮತ್ತು ನಿರೋಧಕ ತಳಿಗಳನ್ನು ಬಳಸಿ.", "ಆರೋಗ್ಯಕರ ಗಿಡಗಳನ್ನು ಮುಟ್ಟುವ ಮೊದಲು ಕೈ ತೊಳೆದು ಕತ್ತರಿ ಉಪಕರಣಗಳನ್ನು ಸೋಂಕುರಹಿತಗೊಳಿಸಿ."],
      hi: ["प्रमाणित विषाणु-मुक्त बीज और रोग-रोधी किस्में अपनाएँ।", "स्वस्थ पौधों को छूने से पहले साबुन से हाथ धोएँ और औज़ार साफ़ करें।"]
    },
    management: {
      en: ["Do not touch healthy plants after handling suspected infected plants.", "Remove symptomatic plants carefully and consult a local specialist."],
      kn: ["ಸೋಂಕಿತ ಗಿಡಗಳನ್ನು ಮುಟ್ಟಿದ ನಂತರ ಆರೋಗ್ಯಕರ ಗಿಡಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ.", "ಲಕ್ಷಣವಿರುವ ಗಿಡಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ತೆಗೆದು ಸ್ಥಳೀಯ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ."],
      hi: ["संदिग्ध संक्रमित पौधों को छूने के बाद स्वस्थ पौधों को न छुएँ।", "लक्षण वाले पौधों को सावधानी से हटाएँ और स्थानीय विशेषज्ञ से सलाह लें।"]
    }
  },
  healthy: {
    name: { en: "Healthy leaf example", kn: "ಆರೋಗ್ಯಕರ ಎಲೆಯ ಉದಾಹರಣೆ", hi: "स्वस्थ पत्ती का उदाहरण" },
    description: {
      en: "A sample healthy-leaf advisory for exploring the prototype.",
      kn: "ಈ ಮಾದರಿಯನ್ನು ಪರೀಕ್ಷಿಸಲು ಆರೋಗ್ಯಕರ ಎಲೆಯ ಮಾದರಿ ಸಲಹೆ.",
      hi: "प्रोटोटाइप देखने के लिए स्वस्थ पत्ती की नमूना सलाह।"
    },
    symptoms: {
      en: ["Even color and no obvious spreading lesions.", "Normal appearance can vary by crop and growth stage."],
      kn: ["ಸಮ ಬಣ್ಣ; ಸ್ಪಷ್ಟವಾಗಿ ಹರಡುವ ಗಾಯಗಳು ಕಾಣುವುದಿಲ್ಲ.", "ಬೆಳೆ ಮತ್ತು ಬೆಳವಣಿಗೆಯ ಹಂತದ ಪ್ರಕಾರ ಸಾಮಾನ್ಯ ರೂಪ ಬದಲಾಗಬಹುದು."],
      hi: ["रंग समान है और फैलते हुए स्पष्ट धब्बे नहीं दिखते।", "सामान्य रूप फसल और बढ़वार के चरण के अनुसार बदल सकता है।"]
    },
    prevention: {
      en: ["Keep checking leaves as the crop grows.", "Use balanced crop care and clean tools."],
      kn: ["ಬೆಳೆ ಬೆಳೆಯುವಾಗ ಎಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿರಿ.", "ಸಮತೋಲನದ ಬೆಳೆ ಆರೈಕೆ ಮಾಡಿ; ಉಪಕರಣಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ."],
      hi: ["फसल बढ़ने के साथ पत्तियों की जाँच करते रहें।", "संतुलित देखभाल करें और औज़ार साफ़ रखें।"]
    },
    management: {
      en: ["Continue routine field monitoring.", "If symptoms appear, compare several plants and seek local advice."],
      kn: ["ನಿಯಮಿತವಾಗಿ ಹೊಲ ಪರಿಶೀಲನೆ ಮುಂದುವರಿಸಿ.", "ಲಕ್ಷಣಗಳು ಕಂಡರೆ ಹಲವು ಗಿಡಗಳನ್ನು ಹೋಲಿಸಿ ಸ್ಥಳೀಯ ಸಲಹೆ ಪಡೆಯಿರಿ."],
      hi: ["नियमित खेत निगरानी जारी रखें।", "लक्षण दिखें तो कई पौधों की तुलना करें और स्थानीय सलाह लें।"]
    }
  }
};

const pesticideSuggestions = {
  "corn:common_rust": ["Fluxapyroxad 167 g/L + Pyraclostrobin 333 g/L SC"],
  "corn:northern_leaf_blight": ["Mefentrifluconazole 200 g/L + Pyraclostrobin 200 g/L SC"],
  "potato:early_blight": ["Captan 50% WG"],
  "potato:late_blight": ["Valifenalate 6% + Mancozeb 60% WG"],
  "paddy:rice_blast": ["Mancozeb 68% + Hexaconazole 4% w/w WG"],
  "paddy:brown_spot": ["Mancozeb 68% + Hexaconazole 4% w/w WG"],
  "paddy:bacterial_leaf_blight": ["Copper Sulphate Pentahydrate 6% SC"],
  "tomato:early_blight": ["Valifenalate 6% + Mancozeb 60% WG"],
  "tomato:late_blight": ["Valifenalate 6% + Mancozeb 60% WG"],
  "tomato:septoria_leaf_spot": ["Mefentrifluconazole 200 g/L + Pyraclostrobin 200 g/L SC"]
};

const state = {
  language: "en",
  crop: "auto",
  photoUrl: null,
  photoFile: null,
  hasPhoto: false,
  isPredicting: false,
  modelStatus: "loading",
  inferenceBackend: "checking",
  lastResult: null,
  storeStatusKey: null,
  weatherData: null,
  weatherStatusKey: null
};
const photoInput = document.querySelector("#leaf-photo");
const uploadZone = document.querySelector("#upload-zone");
const previewWrap = document.querySelector("#preview-wrap");
const photoPreview = document.querySelector("#photo-preview");
const fileMessage = document.querySelector("#file-message");
const showAdvisoryButton = document.querySelector("#show-advisory");
const showAdvisoryLabel = showAdvisoryButton.querySelector("span[data-i18n]");
const emptyState = document.querySelector("#empty-state");
const advisoryContent = document.querySelector("#advisory-content");
const removePhotoButton = document.querySelector("#remove-photo");
const historyList = document.querySelector("#history-list");
const historyStatus = document.querySelector("#history-status");
const historyStorageKey = "kisan-lens-detection-history";
let detectionHistory = [];
let historyErrorKey = null;
const storeStatus = document.querySelector("#store-status");
const storeMap = document.querySelector("#store-map");
const mapExternalLink = document.querySelector("#map-external-link");
const weatherHubSelect = document.querySelector("#weather-hub-select");
const weatherStatus = document.querySelector("#weather-status");
const weatherMetrics = document.querySelector("#weather-metrics");
const weatherForecast = document.querySelector("#weather-forecast");
const weatherRiskNote = document.querySelector("#weather-risk-note");
const sprayBadge = document.querySelector("#spray-badge");
const modelBanner = document.querySelector("#model-banner");
const modelStatusTag = document.querySelector("#model-status-tag");
const modelStatusText = document.querySelector("#model-status-text");
const modelBannerTitle = document.querySelector("#model-banner-title");
const modelBannerText = document.querySelector("#model-banner-text");

function text(key) {
  return translations[state.language][key];
}

function formatTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
}

function setStoreStatus(key) {
  state.storeStatusKey = key;
  storeStatus.textContent = key ? text(key) : "";
}

function renderModelStatus() {
  if (!modelStatusTag || !modelStatusText || !modelBannerTitle || !modelBannerText || !modelBanner) return;
  modelStatusTag.classList.toggle("is-offline", state.modelStatus === "offline");
  modelBanner.classList.toggle("is-offline", state.modelStatus === "offline");

  if (state.modelStatus === "offline") {
    modelStatusText.textContent = text("modelOfflineTag");
    modelBannerTitle.textContent = text("modelOfflineTitle");
    modelBannerText.textContent = text("modelOfflineText");
  } else if (state.modelStatus === "loading") {
    modelStatusText.textContent = text("modelLoadingTag");
    modelBannerTitle.textContent = text("prototypeNoticeTitle");
    modelBannerText.textContent = text("prototypeNoticeText");
  } else if (state.inferenceBackend === "browser") {
    modelStatusText.textContent = text("prototypeTag");
    modelBannerTitle.textContent = text("browserNoticeTitle");
    modelBannerText.textContent = text("browserNoticeText");
  } else {
    modelStatusText.textContent = text("prototypeTag");
    modelBannerTitle.textContent = text("prototypeNoticeTitle");
    modelBannerText.textContent = text("prototypeNoticeText");
  }
}

async function checkModelHealth() {
  state.modelStatus = "loading";
  renderModelStatus();

  const controller = typeof AbortController === "function" ? new AbortController() : null;
  const timer = controller ? window.setTimeout(() => controller.abort(), 1500) : null;
  try {
    const response = await fetch("/api/health", {
      cache: "no-store",
      signal: controller ? controller.signal : undefined
    });
    if (response.ok) {
      const data = await response.json();
      if (data && data.modelLoaded) {
        state.inferenceBackend = "server";
        state.modelStatus = "live";
        renderModelStatus();
        return;
      }
    }
  } catch {
    // No local Python/Node backend reachable; fall back to in-browser ONNX Runtime Web.
  } finally {
    if (timer) window.clearTimeout(timer);
  }

  if (window.KisanBrowserModel) {
    try {
      await window.KisanBrowserModel.warmup();
      state.inferenceBackend = "browser";
      state.modelStatus = "live";
      renderModelStatus();
      return;
    } catch (err) {
      console.error("Browser ONNX model warmup failed:", err);
    }
  }

  state.inferenceBackend = "offline";
  state.modelStatus = "offline";
  renderModelStatus();
}

function renderLanguage() {
  document.documentElement.lang = state.language === "kn" ? "kn" : state.language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[state.language][key]) {
      element.innerHTML = translations[state.language][key];
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = text(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-crop-name]").forEach((element) => {
    element.textContent = crops[element.dataset.cropName][state.language];
  });
  document.querySelector("#crop-picker").setAttribute("aria-label", text("cropLabel"));
  document.querySelectorAll(".language-button").forEach((button) => {
    const active = button.dataset.language === state.language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  removePhotoButton.setAttribute("aria-label", text("removePhoto"));
  renderModelStatus();
  updateButtonState();
  if (state.lastResult) renderAdvisory();
  if (state.storeStatusKey) setStoreStatus(state.storeStatusKey);
  if (state.weatherStatusKey) setWeatherStatus(state.weatherStatusKey);
  if (state.weatherData) renderWeatherAdvisory();
  renderDetectionHistory();
}

function setActiveCrop(cropId) {
  if (cropId !== "auto" && !crops[cropId]) return;
  state.crop = cropId;
  document.querySelectorAll(".crop-option").forEach((option) => {
    const selected = option.dataset.crop === cropId;
    option.classList.toggle("is-selected", selected);
    option.setAttribute("aria-pressed", String(selected));
  });
}

function updateButtonState() {
  showAdvisoryButton.disabled = !state.hasPhoto || state.isPredicting;
  showAdvisoryButton.classList.toggle("is-loading", state.isPredicting);
  if (showAdvisoryLabel) {
    showAdvisoryLabel.textContent = state.isPredicting ? text("analyzing") : text("showAdvisory");
  }
}

function clearAdvisory() {
  state.lastResult = null;
  advisoryContent.hidden = true;
  advisoryContent.replaceChildren();
  emptyState.hidden = false;
}

function handleFile(file) {
  fileMessage.textContent = "";
  if (!file) return;
  const validTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!validTypes.includes(file.type)) {
    fileMessage.textContent = text("invalidType");
    photoInput.value = "";
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    fileMessage.textContent = text("tooLarge");
    photoInput.value = "";
    return;
  }

  if (state.photoUrl) URL.revokeObjectURL(state.photoUrl);
  state.photoUrl = URL.createObjectURL(file);
  state.photoFile = file;
  state.hasPhoto = true;
  photoPreview.src = state.photoUrl;
  photoPreview.alt = `${text("selectedPhoto")}: ${file.name}`;
  previewWrap.hidden = false;
  updateButtonState();
}

function removePhoto() {
  if (state.photoUrl) URL.revokeObjectURL(state.photoUrl);
  state.photoUrl = null;
  state.photoFile = null;
  state.hasPhoto = false;
  photoInput.value = "";
  previewWrap.hidden = true;
  photoPreview.removeAttribute("src");
  fileMessage.textContent = "";
  if (state.lastResult && state.lastResult.mode === "model") {
    clearAdvisory();
  }
  updateButtonState();
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read selected image file."));
    reader.readAsDataURL(file);
  });
}

async function analyzeLeafPhoto() {
  if (!state.hasPhoto || !state.photoFile) {
    fileMessage.textContent = text("needPhoto");
    return;
  }

  const previousCrop = state.crop;
  fileMessage.textContent = "";
  state.isPredicting = true;
  updateButtonState();

  try {
    const selectedCrop = previousCrop === "auto" ? null : previousCrop;
    let payload;

    if (state.inferenceBackend === "server") {
      try {
        const dataUrl = await readFileAsDataUrl(state.photoFile);
        const response = await fetch("/api/predict", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: dataUrl, selectedCrop })
        });
        const body = await response.json().catch(() => ({}));
        if (!response.ok || !body.predicted) {
          throw new Error(body.error || text("analysisFailed"));
        }
        payload = body;
      } catch (serverErr) {
        if (serverErr instanceof TypeError && window.KisanBrowserModel) {
          payload = await window.KisanBrowserModel.predictFile(state.photoFile, selectedCrop);
          state.inferenceBackend = "browser";
        } else {
          throw serverErr;
        }
      }
    } else if (window.KisanBrowserModel) {
      payload = await window.KisanBrowserModel.predictFile(state.photoFile, selectedCrop);
      state.inferenceBackend = "browser";
    } else {
      throw new Error(text("analysisFailed"));
    }

    state.modelStatus = "live";
    renderModelStatus();

    const useCropFilter =
      previousCrop !== "auto" &&
      Array.isArray(payload.cropPredictions) &&
      payload.cropPredictions.length > 0;
    const activePred = useCropFilter ? payload.cropPredictions[0] : payload.predicted;
    const activeTop = useCropFilter
      ? payload.cropPredictions
      : Array.isArray(payload.topPredictions)
        ? payload.topPredictions
        : [];

    if (!crops[activePred.crop] || !conditions[activePred.condition]) {
      throw new Error(text("analysisFailed"));
    }

    state.lastResult = {
      mode: "model",
      crop: activePred.crop,
      condition: activePred.condition,
      confidence: activePred.confidence,
      predictedClass: activePred.className,
      topPredictions: activeTop,
      cropFilterNote:
        useCropFilter && payload.predicted.crop !== previousCrop
          ? {
              selectedCrop: previousCrop,
              globalCrop: payload.predicted.crop,
              globalCondition: payload.predicted.condition,
              confidence: payload.predicted.confidence
            }
          : null
    };

    saveDetectionToHistory({
      crop: activePred.crop,
      condition: activePred.condition,
      severity: null,
      confidence: activePred.confidence,
      source: "model"
    });
    renderAdvisory();
  } catch (error) {
    if (error instanceof TypeError) {
      state.modelStatus = "offline";
      renderModelStatus();
    }
    fileMessage.textContent = error && error.message ? error.message : text("analysisFailed");
  } finally {
    state.isPredicting = false;
    updateButtonState();
  }
}

function makeList(title, icon, items) {
  const section = document.createElement("section");
  section.className = "guidance-card";
  const heading = document.createElement("h4");
  const iconElement = document.createElement("span");
  iconElement.setAttribute("aria-hidden", "true");
  iconElement.textContent = icon;
  heading.append(iconElement, document.createTextNode(title));
  const list = document.createElement("ul");
  items.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    list.append(listItem);
  });
  section.append(heading, list);
  return section;
}

function makeTopPredictionsCard(topPredictions) {
  const section = document.createElement("section");
  section.className = "predictions-card";
  const heading = document.createElement("h4");
  heading.textContent = text("topPredictionsTitle");
  const list = document.createElement("ul");
  list.className = "prediction-bars";

  topPredictions.forEach((item) => {
    const cropLabel = crops[item.crop] ? crops[item.crop][state.language] : item.crop;
    const condLabel = conditions[item.condition] ? conditions[item.condition].name[state.language] : item.condition;
    const pct = Math.max(0, Math.min(100, item.confidence * 100));

    const li = document.createElement("li");
    li.className = "prediction-bar-item";
    const row = document.createElement("div");
    row.className = "prediction-bar-row";
    const name = document.createElement("span");
    name.textContent = `${cropLabel} · ${condLabel}`;
    const value = document.createElement("strong");
    value.textContent = `${pct.toFixed(1)}%`;
    row.append(name, value);

    const track = document.createElement("div");
    track.className = "prediction-bar-track";
    const fill = document.createElement("div");
    fill.className = "prediction-bar-fill";
    fill.style.width = `${pct.toFixed(1)}%`;
    track.append(fill);

    li.append(row, track);
    list.append(li);
  });

  section.append(heading, list);
  return section;
}

function makePesticideSuggestions(cropId, conditionId) {
  const section = document.createElement("section");
  section.className = "pesticide-suggestions";
  const heading = document.createElement("h4");
  heading.textContent = text("pesticideSuggestionTitle");
  const note = document.createElement("p");
  note.textContent = text("pesticideSuggestionNote");
  section.append(heading, note);

  const products = pesticideSuggestions[`${cropId}:${conditionId}`];
  if (!products) {
    const noMatch = document.createElement("p");
    noMatch.className = "pesticide-no-match";
    noMatch.textContent = text("pesticideNoMatch");
    section.append(noMatch);
    return section;
  }

  const list = document.createElement("ul");
  products.forEach((product) => {
    const item = document.createElement("li");
    const name = document.createElement("strong");
    name.textContent = product;
    const match = document.createElement("span");
    match.textContent = `${text("pesticideMatchLabel")}: ${crops[cropId][state.language]} · ${conditions[conditionId].name[state.language]}`;
    item.append(name, match);
    list.append(item);
  });
  section.append(list);
  return section;
}

function renderAdvisory() {
  const result = state.lastResult;
  if (!result || !crops[result.crop] || !conditions[result.condition]) return;
  const condition = conditions[result.condition];
  const isModel = result.mode === "model";
  advisoryContent.replaceChildren();

  const topline = document.createElement("div");
  topline.className = "advisory-topline";
  const modeLabel = document.createElement("span");
  modeLabel.className = isModel ? "prediction-label" : "sample-label";
  modeLabel.textContent = isModel ? text("predictionLabel") : text("sampleLabel");

  const metaChips = document.createElement("div");
  metaChips.className = "advisory-chips";
  if (isModel && typeof result.confidence === "number") {
    const confChip = document.createElement("span");
    confChip.className = "confidence-chip";
    confChip.textContent = `${text("confidenceLabel")}: ${(result.confidence * 100).toFixed(1)}%`;
    metaChips.append(confChip);
  }
  const cropChip = document.createElement("span");
  cropChip.className = "crop-chip";
  cropChip.textContent = crops[result.crop][state.language];
  metaChips.append(cropChip);
  topline.append(modeLabel, metaChips);

  const conditionCard = document.createElement("div");
  conditionCard.className = "condition-card";
  const kicker = document.createElement("div");
  kicker.className = "condition-kicker";
  kicker.textContent = isModel ? text("conditionLabel") : text("sampleConditionLabel");
  const title = document.createElement("h3");
  title.textContent = condition.name[state.language];
  const description = document.createElement("p");
  description.textContent = condition.description[state.language];
  conditionCard.append(kicker, title, description);

  advisoryContent.append(topline, conditionCard);

  if (isModel && result.cropFilterNote) {
    const filterNotice = document.createElement("div");
    filterNotice.className = "crop-switch-note";
    filterNotice.textContent = formatTemplate(text("cropFilteredNotice"), {
      selectedCrop: crops[result.cropFilterNote.selectedCrop][state.language],
      globalCrop: crops[result.cropFilterNote.globalCrop][state.language],
      globalCondition: conditions[result.cropFilterNote.globalCondition].name[state.language],
      pct: (result.cropFilterNote.confidence * 100).toFixed(1)
    });
    advisoryContent.append(filterNotice);
  }

  if (isModel && result.topPredictions && result.topPredictions.length > 0) {
    advisoryContent.append(makeTopPredictionsCard(result.topPredictions));
  }

  const guidance = document.createElement("div");
  guidance.className = "guidance-grid";
  guidance.append(
    makeList(text("symptoms"), "◉", condition.symptoms[state.language]),
    makeList(text("prevention"), "✳", condition.prevention[state.language])
  );
  if (result.condition === "healthy") {
    guidance.append(makeList(text("management"), "↗", condition.management[state.language]));
  }

  const note = document.createElement("div");
  note.className = "health-card";
  if (result.condition === "healthy") {
    const strong = document.createElement("strong");
    strong.textContent = isModel ? text("healthyNote") : text("healthySampleNote");
    note.append(strong);
  } else {
    note.textContent = text("expertNote");
  }

  advisoryContent.append(guidance, note);
  if (result.condition !== "healthy") {
    const treatmentCard = document.createElement("section");
    treatmentCard.className = "treatment-card";
    const treatmentHeading = document.createElement("h4");
    treatmentHeading.textContent = text("treatmentTitle");
    const treatmentNote = document.createElement("p");
    treatmentNote.textContent = text("treatmentNote");
    treatmentCard.append(
      treatmentHeading,
      treatmentNote,
      makePesticideSuggestions(result.crop, result.condition),
      makeList(text("management"), "↗", condition.management[state.language])
    );
    advisoryContent.append(treatmentCard);

    const pesticideReference = document.createElement("section");
    pesticideReference.className = "official-reference";
    const referenceTitle = document.createElement("h4");
    referenceTitle.textContent = text("pesticideTitle");
    const referenceNotice = document.createElement("p");
    referenceNotice.textContent = text("pesticideNotice");
    const links = document.createElement("ul");
    [
      ["pesticideMupLink", "https://ppqs.gov.in/node/94380"],
      ["pesticideRegisterLink", "https://ppqs.gov.in/divisions/cib-rc/registered-products"]
    ].forEach(([labelKey, href]) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = text(labelKey);
      item.append(link);
      links.append(item);
    });
    pesticideReference.append(referenceTitle, referenceNotice, links);
    advisoryContent.append(pesticideReference);
  }
  emptyState.hidden = true;
  advisoryContent.hidden = false;
}

function renderDetectionHistory() {
  historyList.replaceChildren();
  historyStatus.textContent = historyErrorKey ? text(historyErrorKey) : detectionHistory.length ? "" : text("historyEmpty");

  const locale = { en: "en-IN", kn: "kn-IN", hi: "hi-IN" }[state.language];
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short"
  });
  const fragment = document.createDocumentFragment();

  detectionHistory.forEach((entry) => {
    const item = document.createElement("li");
    item.className = "history-item";
    const heading = document.createElement("strong");
    heading.textContent = `${crops[entry.crop][state.language]} · ${conditions[entry.condition].name[state.language]}`;
    const date = document.createElement("time");
    date.dateTime = entry.createdAt;
    date.textContent = dateFormatter.format(new Date(entry.createdAt));
    const badge = document.createElement("span");
    if (entry.source === "model") {
      badge.className = "history-model-badge";
      const pct = typeof entry.confidence === "number" ? ` · ${(entry.confidence * 100).toFixed(1)}%` : "";
      badge.textContent = `${text("historyModelBadge")}${pct}`;
    } else {
      badge.className = "history-sample-badge";
      badge.textContent = text("historySample");
    }
    if (entry.severity) {
      const detail = document.createElement("span");
      const severityText = text(`severity${entry.severity[0].toUpperCase()}${entry.severity.slice(1)}Short`);
      detail.textContent = `${text("severityResult")}: ${severityText}`;
      item.append(heading, detail, date, badge);
    } else {
      item.append(heading, date, badge);
    }
    fragment.append(item);
  });
  historyList.append(fragment);
}

function loadDetectionHistory() {
  try {
    const savedHistory = localStorage.getItem(historyStorageKey);
    if (savedHistory) {
      const parsedHistory = JSON.parse(savedHistory);
      if (!Array.isArray(parsedHistory) || parsedHistory.some((entry) => {
        if (!entry || !crops[entry.crop] || !conditions[entry.condition]) return true;
        const validSeverity = entry.severity === null || ["low", "medium", "high"].includes(entry.severity);
        return !validSeverity || typeof entry.createdAt !== "string" || Number.isNaN(Date.parse(entry.createdAt));
      })) {
        throw new Error("Stored detection history has an invalid shape.");
      }
      detectionHistory = parsedHistory.slice(0, 20);
    }
  } catch (error) {
    historyErrorKey = "historyStorageError";
    renderDetectionHistory();
  }
}

function saveDetectionToHistory({ crop, condition, severity, confidence = null, source = "model" }) {
  const entry = {
    crop,
    condition,
    severity,
    confidence,
    source,
    createdAt: new Date().toISOString()
  };
  const updatedHistory = [entry, ...detectionHistory].slice(0, 20);
  try {
    localStorage.setItem(historyStorageKey, JSON.stringify(updatedHistory));
    detectionHistory = updatedHistory;
    historyErrorKey = null;
    renderDetectionHistory();
    return true;
  } catch (error) {
    historyErrorKey = "historySaveError";
    renderDetectionHistory();
    return false;
  }
}

document.querySelector("#clear-history").addEventListener("click", () => {
  try {
    localStorage.removeItem(historyStorageKey);
    detectionHistory = [];
    historyErrorKey = null;
    renderDetectionHistory();
  } catch (error) {
    historyErrorKey = "historyClearError";
    renderDetectionHistory();
  }
});

function setWeatherStatus(key) {
  state.weatherStatusKey = key;
  if (!weatherStatus) return;
  weatherStatus.textContent = key ? text(key) : "";
  weatherStatus.hidden = !key;
}

function renderWeatherAdvisory() {
  const data = state.weatherData;
  if (!data || !weatherMetrics || !weatherForecast || !sprayBadge || !weatherRiskNote) return;

  const cur = data.current || {};
  const daily = data.daily || {};
  const temp = typeof cur.temperature_2m === "number" ? Math.round(cur.temperature_2m) : "--";
  const humidity = typeof cur.relative_humidity_2m === "number" ? Math.round(cur.relative_humidity_2m) : 0;
  const wind = typeof cur.wind_speed_10m === "number" ? Math.round(cur.wind_speed_10m) : 0;
  const precipNow = typeof cur.precipitation === "number" ? cur.precipitation : 0;
  const todayRainProb = Array.isArray(daily.precipitation_probability_max)
    ? Number(daily.precipitation_probability_max[0] || 0)
    : 0;

  let sprayStatusKey = "sprayGood";
  let sprayClass = "is-good";
  if (precipNow > 0.2 || todayRainProb > 55 || wind > 22) {
    sprayStatusKey = "sprayAvoid";
    sprayClass = "is-avoid";
  } else if (todayRainProb >= 30 || wind >= 15) {
    sprayStatusKey = "sprayCaution";
    sprayClass = "is-caution";
  }

  sprayBadge.className = `spray-badge ${sprayClass}`;
  sprayBadge.textContent = text(sprayStatusKey);
  sprayBadge.hidden = false;

  const metricsFrag = document.createDocumentFragment();
  [
    [text("weatherTemp"), `${temp}°C`],
    [text("weatherHumidity"), `${humidity}%`],
    [text("weatherWind"), `${wind} km/h`],
    [text("weatherRainProb"), `${todayRainProb}%`]
  ].forEach(([label, value]) => {
    const box = document.createElement("div");
    box.className = "weather-metric";
    const span = document.createElement("span");
    span.textContent = label;
    const strong = document.createElement("strong");
    strong.textContent = value;
    box.append(span, strong);
    metricsFrag.append(box);
  });
  weatherMetrics.replaceChildren(metricsFrag);
  weatherMetrics.hidden = false;

  if (Array.isArray(daily.time) && daily.time.length) {
    const locale = { en: "en-IN", kn: "kn-IN", hi: "hi-IN" }[state.language];
    const dayFmt = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const fFrag = document.createDocumentFragment();
    daily.time.slice(0, 3).forEach((isoDate, idx) => {
      const dayEl = document.createElement("div");
      dayEl.className = "weather-day";
      const dLabel = document.createElement("span");
      dLabel.textContent = dayFmt.format(new Date(`${isoDate}T00:00:00`));
      const tMax = Math.round(daily.temperature_2m_max?.[idx] ?? 0);
      const tMin = Math.round(daily.temperature_2m_min?.[idx] ?? 0);
      const rProb = Math.round(daily.precipitation_probability_max?.[idx] ?? 0);
      const dVals = document.createElement("strong");
      dVals.textContent = `${tMin}–${tMax}°C · 💧${rProb}%`;
      dayEl.append(dLabel, dVals);
      fFrag.append(dayEl);
    });
    weatherForecast.replaceChildren(fFrag);
    weatherForecast.hidden = false;
  }

  weatherRiskNote.textContent = formatTemplate(
    text(humidity >= 80 ? "weatherHighHumidityRisk" : "weatherNormalHumidityNote"),
    { humidity: String(humidity) }
  );
  weatherRiskNote.hidden = false;
}

async function fetchWeatherAdvisory(lat, lon, fallbackStatusKey = null) {
  setWeatherStatus("weatherLoading");
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}` +
    `&longitude=${encodeURIComponent(lon)}` +
    "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation" +
    "&daily=precipitation_probability_max,temperature_2m_max,temperature_2m_min" +
    "&timezone=auto&forecast_days=3";

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.weatherData = await response.json();
    setWeatherStatus(fallbackStatusKey);
    renderWeatherAdvisory();
  } catch {
    setWeatherStatus("weatherError");
  }
}

if (weatherHubSelect) {
  weatherHubSelect.addEventListener("change", () => {
    const val = weatherHubSelect.value;
    if (val === "gps") {
      findNearbyStores();
      return;
    }
    const [lat, lon] = val.split(",").map(Number);
    if (Number.isFinite(lat) && Number.isFinite(lon)) {
      fetchWeatherAdvisory(lat, lon, null);
    }
  });
}

function showStoreMap(query) {
  const encodedQuery = encodeURIComponent(query);
  storeMap.src = `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
  storeMap.title = `${query} - Google Maps`;
  storeMap.hidden = false;
  mapExternalLink.href = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
  mapExternalLink.hidden = false;
  setStoreStatus(null);
}

function findNearbyStores() {
  if (!window.isSecureContext || !navigator.geolocation) {
    setStoreStatus("storeSecureContextError");
    fetchWeatherAdvisory(12.9716, 77.5946, "weatherGpsFallback");
    return;
  }
  setStoreStatus("storeLocating");
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      showStoreMap(`${text("storeQuery")} ${coords.latitude},${coords.longitude}`);
      fetchWeatherAdvisory(coords.latitude, coords.longitude, null);
    },
    () => {
      setStoreStatus("storeLocationError");
      fetchWeatherAdvisory(12.9716, 77.5946, "weatherGpsFallback");
    },
    { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 }
  );
}

document.querySelectorAll(".language-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.language = button.dataset.language;
    renderLanguage();
  });
});

document.querySelectorAll(".crop-option").forEach((button) => {
  button.addEventListener("click", () => {
    setActiveCrop(button.dataset.crop);
    if (!state.lastResult || state.lastResult.mode === "sample") {
      clearAdvisory();
    }
  });
});

photoInput.addEventListener("change", (event) => handleFile(event.target.files[0]));
showAdvisoryButton.addEventListener("click", () => {
  analyzeLeafPhoto();
});

uploadZone.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    photoInput.click();
  }
});
["dragenter", "dragover"].forEach((eventName) => {
  uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.add("is-dragging");
  });
});
["dragleave", "drop"].forEach((eventName) => {
  uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.remove("is-dragging");
  });
});
uploadZone.addEventListener("drop", (event) => handleFile(event.dataTransfer.files[0]));
removePhotoButton.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  removePhoto();
});
removePhotoButton.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    event.stopPropagation();
    removePhoto();
  }
});
window.addEventListener("beforeunload", () => {
  if (state.photoUrl) URL.revokeObjectURL(state.photoUrl);
});

renderLanguage();
loadDetectionHistory();
renderDetectionHistory();
checkModelHealth();
findNearbyStores();
