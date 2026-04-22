import { useState, useEffect, useCallback } from 'react';

const FONT_LINK =
  'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=Noto+Sans+Georgian:wght@300;400;500;600&display=swap';

const CSS = `
  @import url('${FONT_LINK}');
  :root {
    --ink:#1a1520; --paper:#faf8f5; --mist:#f0ecf7; --lavender:#c8b8e8;
    --violet:#7c5cbf; --rose:#e07b8a; --sage:#6aab8e; --amber:#e8a050;
    --steel:#7a8ba0; --card:#ffffff; --border:#e2ddf0; --shadow:rgba(124,92,191,0.10);
  }
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'DM Sans','Noto Sans Georgian',sans-serif;background:var(--paper);color:var(--ink);}
  .lang-ka{font-family:'Noto Sans Georgian',sans-serif;}
  .app{min-height:100vh;display:flex;flex-direction:column;}
  .header{background:var(--ink);color:#fff;padding:16px 22px;display:flex;align-items:center;gap:14px;}
  .header h1{font-family:'DM Serif Display',serif;font-size:1.35rem;letter-spacing:.02em;}
  .header-sub{font-size:.76rem;opacity:.55;margin-top:2px;font-weight:300;}
  .lang-toggle{margin-left:auto;display:flex;gap:2px;background:rgba(255,255,255,.12);border-radius:8px;padding:3px;}
  .lang-btn{padding:5px 13px;border:none;border-radius:6px;cursor:pointer;font-size:.78rem;font-weight:700;background:transparent;color:rgba(255,255,255,.6);transition:all .2s;letter-spacing:.04em;}
  .lang-btn.active{background:#fff;color:var(--violet);}
  .nav{background:var(--card);border-bottom:1px solid var(--border);display:flex;overflow-x:auto;gap:2px;padding:0 12px;}
  .nav-btn{padding:12px 16px;font-family:'DM Sans','Noto Sans Georgian',sans-serif;font-size:.78rem;font-weight:500;border:none;background:transparent;cursor:pointer;color:var(--steel);border-bottom:2px solid transparent;transition:all .2s;white-space:nowrap;}
  .nav-btn.active{color:var(--violet);border-bottom-color:var(--violet);}
  .nav-btn:hover:not(.active){color:var(--ink);background:var(--mist);}
  .main{flex:1;padding:24px;max-width:920px;margin:0 auto;width:100%;}
  .card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:22px;margin-bottom:18px;box-shadow:0 2px 12px var(--shadow);}
  .card-title{font-family:'DM Serif Display',serif;font-size:1.05rem;margin-bottom:16px;display:flex;align-items:center;gap:8px;}
  .lang-ka .card-title{font-family:'Noto Sans Georgian',sans-serif;font-size:.95rem;}
  label{display:block;font-size:.75rem;font-weight:600;color:var(--steel);text-transform:uppercase;letter-spacing:.05em;margin-bottom:5px;}
  .lang-ka label{text-transform:none;letter-spacing:0;font-size:.78rem;}
  input[type=text],input[type=number],input[type=time],input[type=date],select,textarea{width:100%;padding:9px 13px;border:1.5px solid var(--border);border-radius:8px;font-family:'DM Sans','Noto Sans Georgian',sans-serif;font-size:.88rem;background:var(--paper);color:var(--ink);transition:border .2s;outline:none;}
  input:focus,select:focus,textarea:focus{border-color:var(--violet);background:#fff;}
  textarea{resize:vertical;min-height:70px;}
  .field{margin-bottom:14px;}
  .row{display:grid;gap:14px;}
  .row-2{grid-template-columns:1fr 1fr;}
  .row-3{grid-template-columns:1fr 1fr 1fr;}
  @media(max-width:600px){.row-2,.row-3{grid-template-columns:1fr;}}
  .btn{padding:9px 20px;border-radius:9px;border:none;font-family:'DM Sans','Noto Sans Georgian',sans-serif;font-weight:600;font-size:.84rem;cursor:pointer;transition:all .15s;}
  .btn-primary{background:var(--violet);color:#fff;}
  .btn-primary:hover{background:#6648aa;transform:translateY(-1px);box-shadow:0 4px 14px rgba(124,92,191,.35);}
  .btn-secondary{background:var(--mist);color:var(--violet);border:1.5px solid var(--lavender);}
  .btn-secondary:hover{background:var(--lavender);}
  .btn-danger{background:#fde8eb;color:#c0394a;border:1.5px solid #f0b8c0;}
  .btn-danger:hover{background:#f0b8c0;}
  .btn-sm{padding:5px 13px;font-size:.76rem;}
  .chips{display:flex;flex-wrap:wrap;gap:6px;}
  .chip{padding:5px 11px;border-radius:20px;font-size:.76rem;font-weight:500;border:1.5px solid var(--border);background:var(--paper);cursor:pointer;transition:all .15s;}
  .chip.selected{background:var(--violet);color:#fff;border-color:var(--violet);}
  .chip.selected-rose{background:var(--rose);color:#fff;border-color:var(--rose);}
  .chip.selected-sage{background:var(--sage);color:#fff;border-color:var(--sage);}
  .chip.selected-amber{background:var(--amber);color:#fff;border-color:var(--amber);}
  .chip:hover:not(.selected):not(.selected-rose):not(.selected-sage):not(.selected-amber){border-color:var(--lavender);background:var(--mist);}
  .slider-wrap{position:relative;}
  .pain-slider{-webkit-appearance:none;width:100%;height:6px;border-radius:3px;outline:none;}
  .pain-slider::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:var(--violet);cursor:pointer;box-shadow:0 2px 6px rgba(124,92,191,.4);}
  .slider-labels{display:flex;justify-content:space-between;font-size:.7rem;color:var(--steel);margin-top:4px;}
  .pain-badge{display:inline-block;padding:3px 12px;border-radius:12px;font-weight:700;font-size:.88rem;margin-left:10px;}
  .log-item{background:var(--mist);border-radius:10px;padding:14px 16px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;}
  .log-item-main{flex:1;}
  .log-item-date{font-size:.72rem;color:var(--steel);font-weight:600;text-transform:uppercase;letter-spacing:.05em;}
  .log-item-title{font-family:'DM Serif Display',serif;font-size:1rem;margin:3px 0;}
  .lang-ka .log-item-title{font-family:'Noto Sans Georgian',sans-serif;font-size:.9rem;}
  .log-item-meta{font-size:.76rem;color:var(--steel);display:flex;flex-wrap:wrap;gap:8px;margin-top:4px;}
  .badge{padding:2px 9px;border-radius:9px;font-size:.71rem;font-weight:600;}
  .badge-violet{background:#ede6ff;color:var(--violet);}
  .badge-rose{background:#fde8eb;color:#c0394a;}
  .badge-sage{background:#e3f5ec;color:#3a8a62;}
  .badge-amber{background:#fdf0e0;color:#b07020;}
  .badge-steel{background:#edf2f7;color:var(--steel);}
  .stat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:14px;}
  .stat-box{background:var(--mist);border-radius:12px;padding:16px;text-align:center;}
  .stat-num{font-family:'DM Serif Display',serif;font-size:2rem;color:var(--violet);}
  .stat-label{font-size:.72rem;color:var(--steel);font-weight:600;text-transform:uppercase;letter-spacing:.04em;margin-top:3px;}
  .lang-ka .stat-label{text-transform:none;letter-spacing:0;font-size:.74rem;}
  .section-title{font-family:'DM Serif Display',serif;font-size:.95rem;color:var(--violet);margin:18px 0 10px;border-bottom:1px solid var(--border);padding-bottom:6px;}
  .lang-ka .section-title{font-family:'Noto Sans Georgian',sans-serif;font-size:.88rem;}
  .toggle-row{display:flex;align-items:center;gap:12px;margin-bottom:10px;}
  .toggle{position:relative;width:42px;height:24px;}
  .toggle input{opacity:0;width:0;height:0;}
  .toggle-slider{position:absolute;cursor:pointer;inset:0;background:#ddd;border-radius:24px;transition:.3s;}
  .toggle-slider:before{content:'';position:absolute;width:18px;height:18px;left:3px;bottom:3px;background:#fff;border-radius:50%;transition:.3s;}
  .toggle input:checked+.toggle-slider{background:var(--violet);}
  .toggle input:checked+.toggle-slider:before{transform:translateX(18px);}
  .toggle-label{font-size:.84rem;font-weight:500;}
  .empty{text-align:center;padding:48px 24px;color:var(--steel);}
  .empty-icon{font-size:2.5rem;margin-bottom:12px;}
  .empty p{font-size:.88rem;}
  .warning-box{background:#fff8e6;border:1.5px solid #f0c070;border-radius:10px;padding:12px 16px;font-size:.82rem;color:#8a5a00;margin-top:10px;display:flex;gap:8px;align-items:flex-start;}
  @media print{
    .nav,.lang-toggle,.btn,.no-print{display:none!important;}
    .card{break-inside:avoid;box-shadow:none;border:1px solid #ccc;}
    .main{padding:0;max-width:100%;}
    body{background:#fff;}
  }
`;

// ─── Translations ─────────────────────────────────────────────────────────────
const T = {
  en: {
    appTitle: '🧠 Migraine Diary',
    appSub: 'Track · Understand · Manage',
    attacksLogged: (n) => `${n} attack${n !== 1 ? 's' : ''} logged`,
    tabs: {
      log: '➕ Log Attack',
      diary: '📋 My Diary',
      wellness: '🌿 Wellness',
      meds: '💊 Medications',
      stats: '📊 Insights',
      print: '🖨️ Print Report',
    },
    attackDetails: '🗓️ Attack Details',
    date: 'Date',
    startTime: 'Start Time',
    endTime: 'End Time (if over)',
    typeLabel: 'Type',
    types: ['Migraine', 'Headache', 'Cluster', 'Tension', 'Silent Migraine'],
    onsetLabel: 'Onset Type',
    onsets: ['Sudden', 'Gradual', 'On waking', 'During sleep'],
    painIntensity: 'Pain intensity',
    painLabels: [
      '—',
      'Minimal',
      'Mild',
      'Mild+',
      'Moderate',
      'Moderate',
      'Significant',
      'Severe',
      'Severe',
      'Very Severe',
      'Worst',
    ],
    sliderNone: '0 None',
    sliderMid: '5 Moderate',
    sliderWorst: '10 Worst',
    locationTitle: '📍 Pain Location & Type',
    locationSec: 'Location',
    painCharSec: 'Pain Character',
    locations: [
      'Forehead',
      'Left side',
      'Right side',
      'Behind eye (left)',
      'Behind eye (right)',
      'Back of head',
      'Neck',
      'Crown',
      'Both sides',
      'Full head',
    ],
    painTypes: [
      'Throbbing',
      'Stabbing',
      'Pressure',
      'Burning',
      'Squeezing',
      'Dull ache',
      'Sharp',
    ],
    auraTitle: '✨ Aura',
    auraToggle: 'I had aura before/during this attack',
    auraSec: 'Aura Types',
    auraTypes: [
      'Visual (zigzag lines)',
      'Blind spots',
      'Flashing lights',
      'Tingling',
      'Numbness',
      'Speech difficulty',
      'Weakness',
      'Confusion',
    ],
    symptomsTitle: '🤕 Symptoms',
    symptoms: [
      'Nausea',
      'Vomiting',
      'Light sensitivity',
      'Sound sensitivity',
      'Smell sensitivity',
      'Dizziness',
      'Vertigo',
      'Brain fog',
      'Speech difficulty',
      'Tingling',
      'Numbness',
      'Neck stiffness',
      'Fatigue',
      'Mood changes',
      'Blurred vision',
      'Yawning',
      'Food cravings',
      'Irritability',
      'Increased urination',
    ],
    triggersTitle: '⚡ Triggers',
    triggersLifestyle: 'Lifestyle',
    triggersFood: 'Food & Drink',
    triggersEnv: 'Environmental',
    triggersHormonal: 'Hormonal',
    tLifestyle: [
      'Lack of sleep',
      'Oversleeping',
      'Stress',
      'Dehydration',
      'Skipping meals',
      'Screen time',
      'Overexertion',
      'Travel/jet lag',
      'Alcohol withdrawal',
      'Caffeine change',
    ],
    tFood: [
      'Alcohol (wine)',
      'Beer',
      'Caffeine increase',
      'Caffeine decrease',
      'Chocolate',
      'Aged cheese',
      'Processed meat',
      'MSG',
      'Artificial sweeteners',
      'Citrus',
      'Nuts',
      'Fermented foods',
    ],
    tEnv: [
      'Weather pressure drop',
      'Heat/humidity',
      'Strong smells',
      'Bright lights',
      'Loud noise',
      'Smoke',
      'Cold air',
      'High altitude',
    ],
    tHormonal: [
      'Menstrual (before)',
      'Menstrual (during)',
      'Ovulation',
      'Pregnancy',
      'Hormonal contraception',
      'Hormone therapy',
    ],
    menstrualPhaseLabel: 'Menstrual Phase (optional)',
    menstrualNone: '— not tracking —',
    menstrualPhases: [
      'Day 1 (Period start)',
      'Day 2',
      'Day 3',
      'Day 4',
      'Day 5+',
      'Follicular phase',
      'Ovulation (~day 14)',
      'Luteal phase',
      'PMS phase',
      'Post-period',
    ],
    medsTitle: '💊 Medications Taken',
    medLabel: (i) => `Medication ${i + 1}`,
    medName: 'Name',
    medDose: 'Dose',
    medRoute: 'Route',
    medTime: 'Time Taken',
    medEffect: 'Effectiveness',
    medSide: 'Side effects',
    medPlaceholder: 'e.g. Sumatriptan',
    medDosePlaceholder: 'e.g. 50mg',
    medSidePlaceholder: 'e.g. drowsiness',
    routes: [
      'Tablet/Capsule',
      'Dispersible tablet',
      'Nasal spray',
      'Injection',
      'Suppository',
      'Patch',
      'IV/Infusion',
    ],
    effectiveness: [
      '—',
      'Complete relief',
      'Good relief',
      'Partial relief',
      'No effect',
      'Made it worse',
    ],
    addMed: '+ Add Medication',
    removeMed: 'Remove',
    mohWarning: (n) =>
      `⚠️ You've logged ${n} medications for this attack. Frequent use (10–15+ days/month) can cause Medication Overuse Headache (MOH). Please consult your doctor.`,
    disabilityTitle: '📉 Disability & Impact',
    missedWork: 'Missed work/school',
    stayedInBed: 'Stayed in bed',
    darkRoom: 'Needed dark room',
    cancelledPlans: 'Cancelled plans',
    functionLabel: (n) => `Ability to function: ${n}%`,
    funcBedridden: '0% Bedridden',
    funcNormal: '100% Normal',
    notesTitle: '📝 Notes',
    notesPlaceholder: 'Anything else you want to remember about this attack...',
    saveAttack: 'Save Attack',
    savedMsg: '✓ Saved!',
    reset: 'Reset',
    diaryEmpty:
      'No attacks logged yet.\nUse the "Log Attack" tab to get started.',
    attackCount: (n) => `${n} attack${n !== 1 ? 's' : ''} recorded`,
    deleteConfirm: 'Delete this entry?',
    painWord: 'Pain',
    auraWord: 'Aura',
    wellnessTitle: '🌿 Daily Check-in',
    wellnessDate: 'Date',
    wellnessSleep: 'Hours of sleep',
    sleepQuality: 'Sleep quality',
    hydration: 'Hydration',
    stressLevel: 'Stress level',
    mood: 'Mood',
    exercise: 'Exercise',
    caffeine: 'Caffeine (cups)',
    meals: 'Meals eaten',
    wellnessNotes: 'Notes',
    wellnessNotesPlaceholder: 'How are you feeling today?',
    saveWellness: 'Save Daily Log',
    exerciseOptions: [
      'None',
      'Light walk',
      'Moderate',
      'Intense',
      'Yoga/stretch',
    ],
    scaleLabels: {
      sleepQuality: ['Poor', 'Fair', 'OK', 'Good', 'Excellent'],
      hydration: ['Very poor', 'Low', 'OK', 'Good', 'Excellent'],
      stressLevel: ['Very low', 'Low', 'Moderate', 'High', 'Extreme'],
      mood: ['Very low', 'Low', 'Neutral', 'Good', 'Great'],
    },
    recentWellness: '📅 Recent Wellness (Last 7 Days)',
    medTabTitle: '💊 Medication History',
    medTabEmpty: 'No medications logged yet. Add them when logging an attack.',
    medUses: (n) => `${n} use${n !== 1 ? 's' : ''}`,
    medEffective: (n) => `✅ ${n}% effective`,
    medLastUsed: 'Last used',
    medOveruseTitle: '⚠️ Medication Overuse Warning',
    medOveruseText: (n) =>
      `You've taken pain medications on ${n} days this month. Using acute medications on 10+ days/month can cause Medication Overuse Headache (MOH). Please speak with your neurologist.`,
    preventiveTitle: '🛡️ Preventive Medication Tracker',
    preventiveNote:
      'Common preventives: Propranolol, Amitriptyline, Topiramate, Valproate, CGRP antibodies (monthly), Botox (every 3 months), Magnesium, Riboflavin (B2), CoQ10.',
    statsEmpty: 'Log at least a few attacks to see your insights and patterns.',
    summaryTitle: '📊 Summary',
    totalAttacks: 'Total attacks',
    thisMonth: 'This month',
    lastMonth: 'Last month',
    avgPain: 'Avg pain',
    avgDur: 'Avg duration',
    highImpact: 'High-impact attacks',
    topTriggersTitle: '⚡ Top Triggers',
    topSymptomsTitle: '🤕 Most Common Symptoms',
    medEffTitle: '💊 Medication Effectiveness',
    attackTypeTitle: '🗓️ Attack Type Breakdown',
    printTitle: '🖨️ Doctor Visit Report',
    printDesc:
      "Generate a printable summary to bring to your neurologist or doctor. Use your browser's Print function (Ctrl+P / Cmd+P).",
    printPeriod: 'Report period',
    printPeriods: [
      'Last 14 days',
      'Last 30 days',
      'Last 3 months',
      'Last 6 months',
      'Last 12 months',
    ],
    printPeriodValues: [14, 30, 90, 180, 365],
    printBtn: '🖨️ Print / Save PDF',
    reportTitle: 'Migraine Diary Report',
    reportPeriod: (n) => `Last ${n} days`,
    reportGenerated: 'Generated',
    reportNoAttacks: 'No attacks in this period.',
    reportDisclaimer:
      'This report was generated by a personal migraine diary. For medical decisions, always consult your healthcare provider.',
    statTotalAttacks: 'Total attacks',
    statAvgPain: 'Avg pain',
    statHighImpact: 'High-impact days',
    statWithAura: 'With aura',
    rptLocation: 'Location',
    rptSymptoms: 'Symptoms',
    rptTriggers: 'Triggers',
    rptMeds: 'Medications',
    rptImpact: 'Impact',
    rptMissedWork: 'Missed work',
    rptBedRest: 'Bed rest',
    rptCancelled: 'Cancelled plans',
    rptNote: 'Note',
    attackLogHeading: 'Attack Log',
  },
  ka: {
    appTitle: '🧠 შაკიკის დღიური',
    appSub: 'აღრიცხვა · ანალიზი · მართვა',
    attacksLogged: (n) => `${n} შეტევა ჩაწერილია`,
    tabs: {
      log: '➕ შეტევის ჩაწერა',
      diary: '📋 ჩემი დღიური',
      wellness: '🌿 თვითშეგრძნება', // "Wellness" is best as "How I feel/Self-perception"
      meds: '💊 მედიკამენტები',
      stats: '📊 სტატისტიკა',
      print: '🖨️ ანგარიში',
    },
    attackDetails: '🗓️ შეტევის დეტალები',
    date: 'თარიღი',
    startTime: 'დაწყების დრო',
    endTime: 'დასრულების დრო',
    typeLabel: 'ტიპი',
    types: ['შაკიკი', 'თავის ტკივილი', 'კლასტერული', 'დაძაბულობის ტიპის', 'ჩუმი შაკიკი'], 
    onsetLabel: 'დაწყების ხასიათი',
    onsets: ['უეცარი', 'თანდათანობითი', 'გაღვიძებისას', 'ძილში'],
    painIntensity: 'ტკივილის ინტენსივობა',
    painLabels: [
      '—',
      'უმნიშვნელო',
      'მსუბუქი',
      'მსუბუქი+',
      'ზომიერი',
      'ზომიერი+',
      'ძლიერი',
      'მწვავე',
      'მწვავე+',
      'ძალიან მწვავე',
      'გაუსაძლისი',
    ],
    sliderNone: '0 არ არის',
    sliderMid: '5 ზომიერი',
    sliderWorst: '10 გაუსაძლისი',
    locationTitle: '📍 ტკივილის ადგილი და ხასიათი',
    locationSec: 'ლოკაცია',
    painCharSec: 'ტკივილის ხასიათი',
    locations: [
      'შუბლი',
      'მარცხენა მხარე',
      'მარჯვენა მხარე',
      'თვალის უკან (მარცხ.)',
      'თვალის უკან (მარჯვ.)',
      'კეფა',
      'კისერი',
      'თხემი', 
      'ორივე მხარე',
      'მთელი თავი',
    ],
    painTypes: [
      'პულსირებადი',
      'მჩხვლეტი',
      'ზეწოლის შეგრძნება', 
      'მწველი', 
      'მომჭერი', 
      'ყრუ', 
      'მჭრელი', 
    ],
    auraTitle: '✨ აურა',
    auraToggle: 'შეტევამდე ან შეტევის დროს მქონდა აურა',
    auraSec: 'აურის ტიპები',
    auraTypes: [
      'ვიზუალური (ზიგზაგები)',
      'ბრმა ლაქები',
      'ციმციმი',
      'ჩხვლეტის შეგრძნება',
      'გაბუჟება',
      'მეტყველების გაძნელება',
      'სისუსტე',
      'დაბნეულობა',
    ],
    symptomsTitle: '🤕 სიმპტომები',
    symptoms: [
      'გულისრევა',
      'ღებინება',
      'სინათლის აუტანლობა', // Medical term for light sensitivity
      'ხმაურის აუტანლობა',
      'სუნის აუტანლობა',
      'თავბრუსხვევა',
      'ვერტიგო',
      'გონების დაბინდვა', // Brain fog
      'მეტყველების გაძნელება',
      'ჩხვლეტა',
      'გაბუჟება',
      'კისრის დაჭიმულობა',
      'დაღლილობა',
      'განწყობის ცვალებადობა',
      'ბუნდოვანი მხედველობა',
      'მთქნარება', 
      'საკვების მიმართ ლტოლვა', 
      'გაღიზიანებადობა',
      'ხშირი შარდვა',
    ],
    triggersTitle: '⚡ ტრიგერები',
    triggersLifestyle: 'ცხოვრების წესი',
    triggersFood: 'საკვები და სასმელი',
    triggersEnv: 'გარემო პირობები',
    triggersHormonal: 'ჰორმონალური',
    tLifestyle: [
      'ძილის ნაკლებობა',
      'ჭარბი ძილი',
      'სტრესი',
      'დეჰიდრატაცია',
      'კვების გამოტოვება',
      'ეკრანთან გატარებული დრო',
      'ზედმეტი დატვირთვა',
      'მგზავრობა',
      'ალკოჰოლის მიტოვება',
      'კოფეინის დოზის ცვლილება',
    ],
    tFood: [
      'ალკოჰოლი (ღვინო)',
      'ლუდი',
      'კოფეინის მატება',
      'კოფეინის კლება',
      'შოკოლადი',
      'დაძველებული ყველი',
      'გადამუშავებული ხორცი',
      'MSG (გემოს გამაძლიერებელი)',
      'ხელოვნური დამატკბობლები',
      'ციტრუსი',
      'თხილი',
      'ფერმენტირებული საკვები',
    ],
    tEnv: [
      'ატმოსფერული წნევის ვარდნა',
      'სიცხე/ტენიანობა',
      'მძაფრი სუნი',
      'კაშკაშა სინათლე',
      'ხმაური',
      'კვამლი',
      'ცივი ჰაერი',
      'მაღალმთიანი ადგილი',
    ],
    tHormonal: [
      'მენსტრუაციამდე',
      'მენსტრუაციის დროს',
      'ოვულაცია',
      'ორსულობა',
      'კონტრაცეფცია',
      'ჰორმონალური თერაპია',
    ],
    menstrualPhaseLabel: 'მენსტრუალური ფაზა (სურვილისამებრ)',
    menstrualNone: '— არ აღვრიცხავ —',
    menstrualPhases: [
      'დღე 1 (ციკლის დასაწყისი)',
      'დღე 2',
      'დღე 3',
      'დღე 4',
      'დღე 5+',
      'ფოლიკულური ფაზა',
      'ოვულაცია (~მე-14 დღე)',
      'ლუტეალური ფაზა',
      'PMS ფაზა',
      'ციკლის შემდგომი პერიოდი',
    ],
    medsTitle: '💊 მიღებული მედიკამენტები',
    medLabel: (i) => `მედიკამენტი ${i + 1}`,
    medName: 'დასახელება',
    medDose: 'დოზა',
    medRoute: 'მიღების ფორმა', // "By way of..."
    medTime: 'მიღების დრო',
    medEffect: 'ეფექტურობა',
    medSide: 'გვერდითი მოვლენები',
    medPlaceholder: 'მაგ. სუმატრიპტანი',
    medDosePlaceholder: 'მაგ. 50მგ',
    medSidePlaceholder: 'მაგ. ძილიანობა',
    routes: [
      'ტაბლეტი/კაფსულა',
      'წყალში ხსნადი საშეტი',
      'ცხვირის სპრეი',
      'ინექცია',
      'სანთელი',
      'პლასტირი',
      'ინფუზია (გადასხმა)',
    ],
    effectiveness: [
      '—',
      'სრული შვება',
      'კარგი ეფექტი',
      'ნაწილობრივი შვება',
      'ეფექტი არ ჰქონია',
      'მდგომარეობა გააუარესა',
    ],
    addMed: '+ მედიკამენტის დამატება',
    removeMed: 'წაშლა',
    mohWarning: (n) =>
      `⚠️ ამ შეტევისთვის ჩაწერეთ ${n} მედიკამენტი. ხშირმა გამოყენებამ (თვეში 10–15+ დღე) შეიძლება გამოიწვიოს მედიკამენტური თავის ტკივილი (MOH). მიმართეთ ექიმს.`,
    disabilityTitle: '📉 გავლენა ყოველდღიურობაზე',
    missedWork: 'სამსახურის/სკოლის გაცდენა',
    stayedInBed: 'წოლითი რეჟიმი',
    darkRoom: 'ბნელ ოთახში ყოფნა',
    cancelledPlans: 'გეგმების გაუქმება',
    functionLabel: (n) => `შრომისუნარიანობა: ${n}%`,
    funcBedridden: '0% ლოგინად ჩავარდნილი',
    funcNormal: '100% ნორმალური',
    notesTitle: '📝 შენიშვნები',
    notesPlaceholder: 'სხვა დეტალები ამ შეტევის შესახებ...',
    saveAttack: 'შენახვა',
    savedMsg: '✓ შენახულია!',
    reset: 'გასუფთავება',
    diaryEmpty: 'ჩანაწერები არ არის.\nგამოიყენეთ "შეტევის ჩაწერა".',
    attackCount: (n) => `${n} შეტევა დაფიქსირდა`,
    deleteConfirm: 'წავშალოთ ჩანაწერი?',
    painWord: 'ტკივილი',
    auraWord: 'აურა',
    wellnessTitle: '🌿 ყოველდღიური კონტროლი',
    wellnessDate: 'თარიღი',
    wellnessSleep: 'ძილის ხანგრძლივობა',
    sleepQuality: 'ძილის ხარისხი',
    hydration: 'წყლის მიღება',
    stressLevel: 'სტრესის დონე',
    mood: 'განწყობა',
    exercise: 'ვარჯიში',
    caffeine: 'კოფეინი (ჭიქა)',
    meals: 'კვება (ჯერადობა)',
    wellnessNotes: 'შენიშვნები',
    wellnessNotesPlaceholder: 'როგორ გრძნობთ თავს დღეს?',
    saveWellness: 'შენახვა',
    exerciseOptions: [
      'არა',
      'მსუბუქი სეირნობა',
      'ზომიერი',
      'ინტენსიური',
      'იოგა/გაწელვა',
    ],
    scaleLabels: {
      sleepQuality: ['ცუდი', 'საშუალო', 'ნორმალური', 'კარგი', 'შესანიშნავი'],
      hydration: ['ძალიან ცოტა', 'ცოტა', 'ნორმალური', 'კარგი', 'შესანიშნავი'],
      stressLevel: ['ძალიან დაბალი', 'დაბალი', 'ზომიერი', 'მაღალი', 'უკიდურესი'],
      mood: ['ძალიან დათრგუნული', 'დაბალი', 'ნეიტრალური', 'კარგი', 'შესანიშნავი'],
    },
    recentWellness: '📅 ბოლო 7 დღის მიმოხილვა',
    medTabTitle: '💊 მედიკამენტების ისტორია',
    medTabEmpty: 'ისტორია ცარიელია. მედიკამენტები დაამატეთ შეტევის აღრიცხვისას.',
    medUses: (n) => `${n} გამოყენება`,
    medEffective: (n) => `✅ ${n}% ეფექტურობა`,
    medLastUsed: 'ბოლო გამოყენება',
    medOveruseTitle: '⚠️ გაფრთხილება მედიკამენტების ჭარბ გამოყენებაზე',
    medOveruseText: (n) =>
      `ამ თვეში ${n} დღის განმავლობაში მიიღეთ მედიკამენტები. თვეში 10–15+ დღე გამოყენებამ შეიძლება გამოიწვიოს ტკივილის რეციდივი (MOH). მიმართეთ ნევროლოგს.`,
    preventiveTitle: '🛡️ პრევენციული მკურნალობა',
    preventiveNote:
      'ხშირი საშუალებები: პროპრანოლოლი, ამიტრიპტილინი, ტოპირამატი, ვალპროატი, CGRP ანტისხეულები, ბოტოქსი, მაგნიუმი, B2, CoQ10.',
    statsEmpty: 'სტატისტიკისთვის საჭიროა რამდენიმე შეტევის ჩაწერა.',
    summaryTitle: '📊 შეჯამება',
    totalAttacks: 'სულ შეტევა',
    thisMonth: 'ამ თვეში',
    lastMonth: 'გასულ თვეში',
    avgPain: 'საშ. ტკივილი',
    avgDur: 'საშ. ხანგრძლივობა',
    highImpact: 'მწვავე შეტევები',
    topTriggersTitle: '⚡ ძირითადი ტრიგერები',
    topSymptomsTitle: '🤕 ხშირი სიმპტომები',
    medEffTitle: '💊 მედიკამენტების ეფექტურობა',
    attackTypeTitle: '🗓️ შეტევების ტიპები',
    printTitle: '🖨️ ანგარიში ექიმთან ვიზიტისთვის',
    printDesc: 'მოამზადეთ ანგარიში ნევროლოგისთვის წარსადგენად. გამოიყენეთ Ctrl+P / Cmd+P.',
    printPeriod: 'პერიოდი',
    printPeriods: [
      'ბოლო 14 დღე',
      'ბოლო 30 დღე',
      'ბოლო 3 თვე',
      'ბოლო 6 თვე',
      'ბოლო 12 თვე',
    ],
    printPeriodValues: [14, 30, 90, 180, 365],
    printBtn: '🖨️ ბეჭდვა / PDF',
    reportTitle: 'შაკიკის დღიურის ანგარიში',
    reportPeriod: (n) => `ბოლო ${n} დღე`,
    reportGenerated: 'შედგენილია',
    reportNoAttacks: 'მოცემულ პერიოდში შეტევები არ დაფიქსირებულა.',
    reportDisclaimer:
      'ანგარიში შედგენილია პირადი დღიურის საფუძველზე. სამედიცინო დანიშნულებისთვის მიმართეთ სპეციალისტს.',
    statTotalAttacks: 'სულ შეტევა',
    statAvgPain: 'საშ. ტკივილი',
    statHighImpact: 'მწვავე დღეები',
    statWithAura: 'აურით',
    rptLocation: 'ლოკაცია',
    rptSymptoms: 'სიმპტომები',
    rptTriggers: 'ტრიგერები',
    rptMeds: 'მედიკამენტები',
    rptImpact: 'გავლენა',
    rptMissedWork: 'გაცდენა',
    rptBedRest: 'წოლა',
    rptCancelled: 'გაუქმება',
    rptNote: 'შენიშვნა',
    attackLogHeading: 'შეტევების ჟურნალი',
  },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const today = () => new Date().toISOString().split('T')[0];
const now = () => new Date().toTimeString().slice(0, 5);
const uid = () => Math.random().toString(36).slice(2, 9);
const painColor = (v) => (v <= 3 ? '#6aab8e' : v <= 6 ? '#e8a050' : '#e07b8a');
const STORAGE_KEY = 'migraine_diary_v3';
const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  } catch {
    return null;
  }
};
const save = (d) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
  } catch {}
};
const INIT = { attacks: [], wellness: [], settings: { name: '' } };
const MEDICATIONS_COMMON = [
  'Ibuprofen',
  'Naproxen',
  'Aspirin',
  'Paracetamol',
  'Sumatriptan',
  'Rizatriptan',
  'Eletriptan',
  'Zolmitriptan',
  'Ergotamine',
  'Metoclopramide',
  'Domperidone',
  'Erenumab (Aimovig)',
  'Fremanezumab (Ajovy)',
  'Galcanezumab (Emgality)',
  'Propranolol',
  'Amitriptyline',
  'Topiramate',
  'Valproate',
  'Magnesium',
  'Riboflavin (B2)',
  'CoQ10',
  'Botox injection',
];

// ─── Shared UI ────────────────────────────────────────────────────────────────
function PainSlider({ value, onChange, t }) {
  return (
    <div className="slider-wrap">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          marginBottom: 6,
        }}
      >
        <span style={{ fontSize: '.82rem', color: 'var(--steel)' }}>
          {t.painIntensity}:
        </span>
        <span
          className="pain-badge"
          style={{
            background: painColor(value) + '22',
            color: painColor(value),
          }}
        >
          {value}/10 — {t.painLabels[value]}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={10}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="pain-slider"
        style={{
          background: `linear-gradient(to right,${painColor(value)} ${
            value * 10
          }%,#e0d8f0 ${value * 10}%)`,
        }}
      />
      <div className="slider-labels">
        <span>{t.sliderNone}</span>
        <span>{t.sliderMid}</span>
        <span>{t.sliderWorst}</span>
      </div>
    </div>
  );
}
function ChipGroup({ options, selected, onToggle, colorClass = 'selected' }) {
  return (
    <div className="chips">
      {options.map((o) => (
        <span
          key={o}
          className={`chip ${selected.includes(o) ? colorClass : ''}`}
          onClick={() => onToggle(o)}
        >
          {o}
        </span>
      ))}
    </div>
  );
}
function Toggle({ checked, onChange, label }) {
  return (
    <div className="toggle-row">
      <label className="toggle">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="toggle-slider" />
      </label>
      <span className="toggle-label">{label}</span>
    </div>
  );
}
function Scale({ label, value, onChange, labels = [] }) {
  return (
    <div className="field">
      <label>
        {label}:{' '}
        <strong style={{ color: 'var(--violet)' }}>
          {value}
          {labels[value - 1] ? ' — ' + labels[value - 1] : ''}
        </strong>
      </label>
      <input
        type="range"
        min={1}
        max={5}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        style={{ width: '100%', marginTop: 4 }}
      />
      {labels.length > 0 && (
        <div className="slider-labels">
          <span>{labels[0]}</span>
          <span>{labels[2]}</span>
          <span>{labels[4]}</span>
        </div>
      )}
    </div>
  );
}

// ─── LOG ATTACK ───────────────────────────────────────────────────────────────
function LogAttackTab({ onSave, t, lang }) {
  const blank = {
    id: uid(),
    date: today(),
    startTime: now(),
    endTime: '',
    type: t.types[0],
    intensity: 5,
    locations: [],
    painTypes: [],
    onsetType: t.onsets[1],
    aura: false,
    auraTypes: [],
    symptoms: [],
    triggers: [],
    notes: '',
    disability: {
      missedWork: false,
      stayedInBed: false,
      functionPct: 100,
      darkRoom: false,
      cancelledPlans: false,
    },
    menstrualPhase: '',
    meds: [],
  };
  const [f, setF] = useState(blank);
  const [saved, setSaved] = useState(false);
  const tog = (key, val) =>
    setF((p) => ({
      ...p,
      [key]: p[key].includes(val)
        ? p[key].filter((x) => x !== val)
        : [...p[key], val],
    }));
  const addMed = () =>
    setF((p) => ({
      ...p,
      meds: [
        ...p.meds,
        {
          id: uid(),
          name: '',
          dose: '',
          route: t.routes[0],
          time: now(),
          worked: '',
          sideEffect: '',
        },
      ],
    }));
  const updMed = (id, k, v) =>
    setF((p) => ({
      ...p,
      meds: p.meds.map((m) => (m.id === id ? { ...m, [k]: v } : m)),
    }));
  const delMed = (id) =>
    setF((p) => ({ ...p, meds: p.meds.filter((m) => m.id !== id) }));
  const handleSave = () => {
    if (!f.date) return;
    onSave({ ...f, savedAt: new Date().toISOString() });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setF({ ...blank, id: uid() });
    }, 1800);
  };
  return (
    <div className={lang === 'ka' ? 'lang-ka' : ''}>
      <div className="card">
        <div className="card-title">{t.attackDetails}</div>
        <div className="row row-3">
          <div className="field">
            <label>{t.date}</label>
            <input
              type="date"
              value={f.date}
              onChange={(e) => setF((p) => ({ ...p, date: e.target.value }))}
            />
          </div>
          <div className="field">
            <label>{t.startTime}</label>
            <input
              type="time"
              value={f.startTime}
              onChange={(e) =>
                setF((p) => ({ ...p, startTime: e.target.value }))
              }
            />
          </div>
          <div className="field">
            <label>{t.endTime}</label>
            <input
              type="time"
              value={f.endTime}
              onChange={(e) => setF((p) => ({ ...p, endTime: e.target.value }))}
            />
          </div>
        </div>
        <div className="field">
          <label>{t.typeLabel}</label>
          <div className="chips" style={{ marginTop: 4 }}>
            {t.types.map((tp, i) => (
              <span
                key={i}
                className={`chip ${f.type === tp ? 'selected' : ''}`}
                onClick={() => setF((p) => ({ ...p, type: tp }))}
              >
                {tp}
              </span>
            ))}
          </div>
        </div>
        <div className="field" style={{ marginTop: 10 }}>
          <PainSlider
            value={f.intensity}
            onChange={(v) => setF((p) => ({ ...p, intensity: v }))}
            t={t}
          />
        </div>
        <div className="field">
          <label>{t.onsetLabel}</label>
          <div className="chips" style={{ marginTop: 4 }}>
            {t.onsets.map((o, i) => (
              <span
                key={i}
                className={`chip ${f.onsetType === o ? 'selected' : ''}`}
                onClick={() => setF((p) => ({ ...p, onsetType: o }))}
              >
                {o}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="card">
        <div className="card-title">{t.locationTitle}</div>
        <div className="section-title">{t.locationSec}</div>
        <ChipGroup
          options={t.locations}
          selected={f.locations}
          onToggle={(v) => tog('locations', v)}
        />
        <div className="section-title" style={{ marginTop: 14 }}>
          {t.painCharSec}
        </div>
        <ChipGroup
          options={t.painTypes}
          selected={f.painTypes}
          onToggle={(v) => tog('painTypes', v)}
          colorClass="selected-rose"
        />
      </div>
      <div className="card">
        <div className="card-title">{t.auraTitle}</div>
        <Toggle
          checked={f.aura}
          onChange={(v) => setF((p) => ({ ...p, aura: v }))}
          label={t.auraToggle}
        />
        {f.aura && (
          <>
            <div className="section-title">{t.auraSec}</div>
            <ChipGroup
              options={t.auraTypes}
              selected={f.auraTypes}
              onToggle={(v) => tog('auraTypes', v)}
              colorClass="selected-amber"
            />
          </>
        )}
      </div>
      <div className="card">
        <div className="card-title">{t.symptomsTitle}</div>
        <ChipGroup
          options={t.symptoms}
          selected={f.symptoms}
          onToggle={(v) => tog('symptoms', v)}
          colorClass="selected-rose"
        />
      </div>
      <div className="card">
        <div className="card-title">{t.triggersTitle}</div>
        <div className="section-title">{t.triggersLifestyle}</div>
        <ChipGroup
          options={t.tLifestyle}
          selected={f.triggers}
          onToggle={(v) => tog('triggers', v)}
        />
        <div className="section-title">{t.triggersFood}</div>
        <ChipGroup
          options={t.tFood}
          selected={f.triggers}
          onToggle={(v) => tog('triggers', v)}
          colorClass="selected-amber"
        />
        <div className="section-title">{t.triggersEnv}</div>
        <ChipGroup
          options={t.tEnv}
          selected={f.triggers}
          onToggle={(v) => tog('triggers', v)}
          colorClass="selected-sage"
        />
        <div className="section-title">{t.triggersHormonal}</div>
        <ChipGroup
          options={t.tHormonal}
          selected={f.triggers}
          onToggle={(v) => tog('triggers', v)}
          colorClass="selected-rose"
        />
        <div className="field" style={{ marginTop: 12 }}>
          <label>{t.menstrualPhaseLabel}</label>
          <select
            value={f.menstrualPhase}
            onChange={(e) =>
              setF((p) => ({ ...p, menstrualPhase: e.target.value }))
            }
          >
            <option value="">{t.menstrualNone}</option>
            {t.menstrualPhases.map((m, i) => (
              <option key={i}>{m}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="card">
        <div className="card-title">{t.medsTitle}</div>
        {f.meds.map((m, i) => (
          <div
            key={m.id}
            style={{
              background: 'var(--mist)',
              borderRadius: 10,
              padding: 12,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 8,
              }}
            >
              <strong style={{ fontSize: '.82rem', color: 'var(--violet)' }}>
                {t.medLabel(i)}
              </strong>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => delMed(m.id)}
              >
                {t.removeMed}
              </button>
            </div>
            <div className="row row-2">
              <div className="field">
                <label>{t.medName}</label>
                <input
                  type="text"
                  list={`ml-${m.id}`}
                  value={m.name}
                  onChange={(e) => updMed(m.id, 'name', e.target.value)}
                  placeholder={t.medPlaceholder}
                />
                <datalist id={`ml-${m.id}`}>
                  {MEDICATIONS_COMMON.map((n) => (
                    <option key={n} value={n} />
                  ))}
                </datalist>
              </div>
              <div className="field">
                <label>{t.medDose}</label>
                <input
                  type="text"
                  value={m.dose}
                  onChange={(e) => updMed(m.id, 'dose', e.target.value)}
                  placeholder={t.medDosePlaceholder}
                />
              </div>
            </div>
            <div className="row row-3">
              <div className="field">
                <label>{t.medRoute}</label>
                <select
                  value={m.route}
                  onChange={(e) => updMed(m.id, 'route', e.target.value)}
                >
                  {t.routes.map((r, i) => (
                    <option key={i}>{r}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>{t.medTime}</label>
                <input
                  type="time"
                  value={m.time}
                  onChange={(e) => updMed(m.id, 'time', e.target.value)}
                />
              </div>
              <div className="field">
                <label>{t.medEffect}</label>
                <select
                  value={m.worked}
                  onChange={(e) => updMed(m.id, 'worked', e.target.value)}
                >
                  {t.effectiveness.map((e, i) => (
                    <option key={i}>{e}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label>{t.medSide}</label>
              <input
                type="text"
                value={m.sideEffect}
                onChange={(e) => updMed(m.id, 'sideEffect', e.target.value)}
                placeholder={t.medSidePlaceholder}
              />
            </div>
          </div>
        ))}
        {f.meds.length >= 3 && (
          <div className="warning-box">
            ⚠️ <span>{t.mohWarning(f.meds.length)}</span>
          </div>
        )}
        <button
          className="btn btn-secondary btn-sm"
          onClick={addMed}
          style={{ marginTop: 8 }}
        >
          {t.addMed}
        </button>
      </div>
      <div className="card">
        <div className="card-title">{t.disabilityTitle}</div>
        <div className="row row-2">
          <div>
            <Toggle
              checked={f.disability.missedWork}
              onChange={(v) =>
                setF((p) => ({
                  ...p,
                  disability: { ...p.disability, missedWork: v },
                }))
              }
              label={t.missedWork}
            />
            <Toggle
              checked={f.disability.stayedInBed}
              onChange={(v) =>
                setF((p) => ({
                  ...p,
                  disability: { ...p.disability, stayedInBed: v },
                }))
              }
              label={t.stayedInBed}
            />
            <Toggle
              checked={f.disability.darkRoom}
              onChange={(v) =>
                setF((p) => ({
                  ...p,
                  disability: { ...p.disability, darkRoom: v },
                }))
              }
              label={t.darkRoom}
            />
            <Toggle
              checked={f.disability.cancelledPlans}
              onChange={(v) =>
                setF((p) => ({
                  ...p,
                  disability: { ...p.disability, cancelledPlans: v },
                }))
              }
              label={t.cancelledPlans}
            />
          </div>
          <div className="field">
            <label>{t.functionLabel(f.disability.functionPct)}</label>
            <input
              type="range"
              min={0}
              max={100}
              value={f.disability.functionPct}
              onChange={(e) =>
                setF((p) => ({
                  ...p,
                  disability: { ...p.disability, functionPct: +e.target.value },
                }))
              }
              style={{ width: '100%', marginTop: 8 }}
            />
            <div className="slider-labels">
              <span>{t.funcBedridden}</span>
              <span>{t.funcNormal}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="card">
        <div className="card-title">{t.notesTitle}</div>
        <div className="field">
          <textarea
            value={f.notes}
            onChange={(e) => setF((p) => ({ ...p, notes: e.target.value }))}
            placeholder={t.notesPlaceholder}
          />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 32 }}>
        <button
          className="btn btn-primary"
          onClick={handleSave}
          style={{ minWidth: 160 }}
        >
          {saved ? t.savedMsg : t.saveAttack}
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => setF({ ...blank, id: uid() })}
        >
          {t.reset}
        </button>
      </div>
    </div>
  );
}

// ─── DIARY ────────────────────────────────────────────────────────────────────
function DiaryTab({ attacks, onDelete, t, lang }) {
  const sorted = [...attacks].sort((a, b) => b.date.localeCompare(a.date));
  if (!sorted.length)
    return (
      <div className={`empty ${lang === 'ka' ? 'lang-ka' : ''}`}>
        <div className="empty-icon">📖</div>
        <p>
          {t.diaryEmpty.split('\n').map((l, i) => (
            <span key={i}>
              {l}
              <br />
            </span>
          ))}
        </p>
      </div>
    );
  return (
    <div className={lang === 'ka' ? 'lang-ka' : ''}>
      <div
        style={{ marginBottom: 14, fontSize: '.85rem', color: 'var(--steel)' }}
      >
        {t.attackCount(attacks.length)}
      </div>
      {sorted.map((a) => {
        const dur =
          a.startTime && a.endTime
            ? (() => {
                const [sh, sm] = a.startTime.split(':').map(Number);
                const [eh, em] = a.endTime.split(':').map(Number);
                const mins = eh * 60 + em - (sh * 60 + sm);
                if (mins <= 0) return '';
                return mins >= 60
                  ? `${Math.floor(mins / 60)}h ${mins % 60}m`
                  : `${mins}m`;
              })()
            : '';
        return (
          <div key={a.id} className="log-item">
            <div className="log-item-main">
              <div className="log-item-date">
                {a.date}
                {a.startTime && ` · ${a.startTime}`}
                {dur && ` · ${dur}`}
              </div>
              <div className="log-item-title">
                {a.type} — {t.painWord} {a.intensity}/10
              </div>
              <div className="log-item-meta">
                {a.locations.slice(0, 2).map((l) => (
                  <span key={l} className="badge badge-violet">
                    {l}
                  </span>
                ))}
                {a.symptoms.slice(0, 3).map((s) => (
                  <span key={s} className="badge badge-steel">
                    {s}
                  </span>
                ))}
                {a.triggers.slice(0, 2).map((tr) => (
                  <span key={tr} className="badge badge-amber">
                    {tr}
                  </span>
                ))}
                {a.aura && (
                  <span className="badge badge-rose">{t.auraWord}</span>
                )}
                {a.disability?.missedWork && (
                  <span className="badge badge-rose">{t.missedWork}</span>
                )}
                {dur && <span className="badge badge-sage">⏱ {dur}</span>}
              </div>
              {a.meds.length > 0 && (
                <div
                  style={{
                    marginTop: 6,
                    fontSize: '.75rem',
                    color: 'var(--steel)',
                  }}
                >
                  💊 {a.meds.map((m) => m.name || '?').join(', ')}
                </div>
              )}
              {a.notes && (
                <div
                  style={{
                    marginTop: 6,
                    fontSize: '.78rem',
                    color: '#555',
                    fontStyle: 'italic',
                  }}
                >
                  "{a.notes.slice(0, 80)}
                  {a.notes.length > 80 ? '…' : ''}"
                </div>
              )}
            </div>
            <button
              className="btn btn-danger btn-sm no-print"
              onClick={() => {
                if (window.confirm(t.deleteConfirm)) onDelete(a.id);
              }}
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
}

// ─── WELLNESS ─────────────────────────────────────────────────────────────────
function WellnessTab({ entries, onSave, t, lang }) {
  const blank = {
    id: uid(),
    date: today(),
    sleep: 7,
    sleepQuality: 3,
    hydration: 3,
    stress: 3,
    exercise: t.exerciseOptions[0],
    caffeine: 1,
    meals: 3,
    mood: 3,
    notes: '',
  };
  const [f, setF] = useState(blank);
  const [saved, setSaved] = useState(false);
  const handleSave = () => {
    onSave({ ...f, savedAt: new Date().toISOString() });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setF({ ...blank, id: uid() });
    }, 1500);
  };
  const sorted = [...entries]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 7);
  return (
    <div className={lang === 'ka' ? 'lang-ka' : ''}>
      <div className="card">
        <div className="card-title">
          {t.wellnessTitle} — {f.date}
        </div>
        <div className="row row-2">
          <div className="field">
            <label>{t.wellnessDate}</label>
            <input
              type="date"
              value={f.date}
              onChange={(e) => setF((p) => ({ ...p, date: e.target.value }))}
            />
          </div>
          <div className="field">
            <label>{t.wellnessSleep}</label>
            <input
              type="number"
              min={0}
              max={24}
              step={0.5}
              value={f.sleep}
              onChange={(e) => setF((p) => ({ ...p, sleep: +e.target.value }))}
            />
          </div>
        </div>
        <Scale
          label={t.sleepQuality}
          value={f.sleepQuality}
          onChange={(v) => setF((p) => ({ ...p, sleepQuality: v }))}
          labels={t.scaleLabels.sleepQuality}
        />
        <Scale
          label={t.hydration}
          value={f.hydration}
          onChange={(v) => setF((p) => ({ ...p, hydration: v }))}
          labels={t.scaleLabels.hydration}
        />
        <Scale
          label={t.stressLevel}
          value={f.stress}
          onChange={(v) => setF((p) => ({ ...p, stress: v }))}
          labels={t.scaleLabels.stressLevel}
        />
        <Scale
          label={t.mood}
          value={f.mood}
          onChange={(v) => setF((p) => ({ ...p, mood: v }))}
          labels={t.scaleLabels.mood}
        />
        <div className="row row-3">
          <div className="field">
            <label>{t.exercise}</label>
            <select
              value={f.exercise}
              onChange={(e) =>
                setF((p) => ({ ...p, exercise: e.target.value }))
              }
            >
              {t.exerciseOptions.map((o, i) => (
                <option key={i}>{o}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>{t.caffeine}</label>
            <input
              type="number"
              min={0}
              max={20}
              value={f.caffeine}
              onChange={(e) =>
                setF((p) => ({ ...p, caffeine: +e.target.value }))
              }
            />
          </div>
          <div className="field">
            <label>{t.meals}</label>
            <input
              type="number"
              min={0}
              max={8}
              value={f.meals}
              onChange={(e) => setF((p) => ({ ...p, meals: +e.target.value }))}
            />
          </div>
        </div>
        <div className="field">
          <label>{t.wellnessNotes}</label>
          <textarea
            value={f.notes}
            onChange={(e) => setF((p) => ({ ...p, notes: e.target.value }))}
            placeholder={t.wellnessNotesPlaceholder}
          />
        </div>
        <button className="btn btn-primary" onClick={handleSave}>
          {saved ? t.savedMsg : t.saveWellness}
        </button>
      </div>
      {sorted.length > 0 && (
        <div className="card">
          <div className="card-title">{t.recentWellness}</div>
          {sorted.map((e) => (
            <div key={e.id} className="log-item">
              <div className="log-item-main">
                <div className="log-item-date">{e.date}</div>
                <div className="log-item-meta">
                  <span className="badge badge-steel">😴 {e.sleep}h</span>
                  <span className="badge badge-sage">💧 {e.hydration}/5</span>
                  <span className="badge badge-amber">😤 {e.stress}/5</span>
                  <span className="badge badge-violet">😊 {e.mood}/5</span>
                  {e.caffeine > 0 && (
                    <span className="badge badge-steel">☕ {e.caffeine}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── MEDICATIONS ──────────────────────────────────────────────────────────────
function MedicationsTab({ attacks, t, lang }) {
  const allMeds = attacks.flatMap((a) =>
    a.meds.map((m) => ({ ...m, attackDate: a.date }))
  );
  const medNames = [...new Set(allMeds.map((m) => m.name).filter(Boolean))];
  const daysThisMonth = () => {
    const tm = today().slice(0, 7);
    return new Set(
      allMeds
        .filter((m) => m.attackDate?.startsWith(tm))
        .map((m) => m.attackDate)
    ).size;
  };
  const moh = daysThisMonth() >= 10;
  return (
    <div className={lang === 'ka' ? 'lang-ka' : ''}>
      {moh && (
        <div className="warning-box" style={{ marginBottom: 14 }}>
          ⚠️{' '}
          <div>
            <strong>{t.medOveruseTitle}:</strong>{' '}
            {t.medOveruseText(daysThisMonth())}
          </div>
        </div>
      )}
      <div className="card">
        <div className="card-title">{t.medTabTitle}</div>
        {medNames.length === 0 ? (
          <div className="empty" style={{ padding: '24px 0' }}>
            <p>{t.medTabEmpty}</p>
          </div>
        ) : (
          medNames.map((name) => {
            const uses = allMeds.filter((m) => m.name === name);
            const worked = uses.filter((m) =>
              [
                'Complete relief',
                'Good relief',
                t.effectiveness[1],
                t.effectiveness[2],
              ].includes(m.worked)
            ).length;
            const eff = uses.length
              ? Math.round((worked / uses.length) * 100)
              : 0;
            return (
              <div
                key={name}
                className="log-item"
                style={{ flexDirection: 'column', gap: 6 }}
              >
                <div
                  style={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <strong>{name}</strong>
                  <span className="badge badge-violet">
                    {t.medUses(uses.length)}
                  </span>
                </div>
                <div className="log-item-meta">
                  <span className="badge badge-sage">
                    {t.medEffective(eff)}
                  </span>
                  {uses[0]?.dose && (
                    <span className="badge badge-steel">{uses[0].dose}</span>
                  )}
                </div>
                <div style={{ fontSize: '.75rem', color: 'var(--steel)' }}>
                  {t.medLastUsed}:{' '}
                  {
                    uses.sort((a, b) =>
                      b.attackDate.localeCompare(a.attackDate)
                    )[0]?.attackDate
                  }
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className="card">
        <div className="card-title">{t.preventiveTitle}</div>
        <div className="warning-box" style={{ marginBottom: 0 }}>
          💡 <span>{t.preventiveNote}</span>
        </div>
      </div>
    </div>
  );
}

// ─── STATS ────────────────────────────────────────────────────────────────────
function StatsTab({ attacks, t, lang }) {
  if (!attacks.length)
    return (
      <div className={`empty ${lang === 'ka' ? 'lang-ka' : ''}`}>
        <div className="empty-icon">📊</div>
        <p>{t.statsEmpty}</p>
      </div>
    );
  const tm = today().slice(0, 7);
  const lm = (() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return d.toISOString().slice(0, 7);
  })();
  const avgPain = (
    attacks.reduce((s, a) => s + a.intensity, 0) / attacks.length
  ).toFixed(1);
  const avgDur = (() => {
    const w = attacks.filter((a) => a.startTime && a.endTime);
    if (!w.length) return '—';
    const avg =
      w.reduce((s, a) => {
        const [sh, sm] = a.startTime.split(':').map(Number);
        const [eh, em] = a.endTime.split(':').map(Number);
        return s + (eh * 60 + em - sh * 60 - sm);
      }, 0) / w.length;
    return avg >= 60
      ? `${Math.floor(avg / 60)}h ${Math.round(avg % 60)}m`
      : `${Math.round(avg)}m`;
  })();
  const top = (arr, key) => {
    const map = {};
    arr.forEach((a) =>
      a[key].forEach((v) => {
        map[v] = (map[v] || 0) + 1;
      })
    );
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
  };
  const medStats = (() => {
    const map = {};
    attacks
      .flatMap((a) => a.meds)
      .forEach((m) => {
        if (!m.name) return;
        if (!map[m.name]) map[m.name] = { used: 0, worked: 0 };
        map[m.name].used++;
        if (
          [
            'Complete relief',
            'Good relief',
            t.effectiveness[1],
            t.effectiveness[2],
          ].includes(m.worked)
        )
          map[m.name].worked++;
      });
    return Object.entries(map).sort((a, b) => b[1].used - a[1].used);
  })();
  return (
    <div className={lang === 'ka' ? 'lang-ka' : ''}>
      <div className="card">
        <div className="card-title">{t.summaryTitle}</div>
        <div className="stat-grid">
          <div className="stat-box">
            <div className="stat-num">{attacks.length}</div>
            <div className="stat-label">{t.totalAttacks}</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">
              {attacks.filter((a) => a.date.startsWith(tm)).length}
            </div>
            <div className="stat-label">{t.thisMonth}</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">
              {attacks.filter((a) => a.date.startsWith(lm)).length}
            </div>
            <div className="stat-label">{t.lastMonth}</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">{avgPain}</div>
            <div className="stat-label">{t.avgPain}</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">{avgDur}</div>
            <div className="stat-label">{t.avgDur}</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">
              {
                attacks.filter(
                  (a) => a.disability?.missedWork || a.disability?.stayedInBed
                ).length
              }
            </div>
            <div className="stat-label">{t.highImpact}</div>
          </div>
        </div>
      </div>
      {top(attacks, 'triggers').length > 0 && (
        <div className="card">
          <div className="card-title">{t.topTriggersTitle}</div>
          {top(attacks, 'triggers').map(([tr, c]) => (
            <div
              key={tr}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 8,
              }}
            >
              <div style={{ flex: 1, fontSize: '.85rem' }}>{tr}</div>
              <div
                style={{
                  width: `${Math.round((c / attacks.length) * 100)}%`,
                  minWidth: 20,
                  maxWidth: '50%',
                  height: 8,
                  background: 'var(--amber)',
                  borderRadius: 4,
                }}
              />
              <div
                style={{
                  fontSize: '.78rem',
                  color: 'var(--steel)',
                  minWidth: 28,
                }}
              >
                {c}×
              </div>
            </div>
          ))}
        </div>
      )}
      {top(attacks, 'symptoms').length > 0 && (
        <div className="card">
          <div className="card-title">{t.topSymptomsTitle}</div>
          <div className="chips">
            {top(attacks, 'symptoms').map(([s, c]) => (
              <span
                key={s}
                className="chip selected"
                style={{ cursor: 'default' }}
              >
                {s} ×{c}
              </span>
            ))}
          </div>
        </div>
      )}
      {medStats.length > 0 && (
        <div className="card">
          <div className="card-title">{t.medEffTitle}</div>
          {medStats.map(([name, { used, worked }]) => (
            <div
              key={name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 8,
              }}
            >
              <div style={{ flex: 1, fontSize: '.85rem' }}>
                {name}{' '}
                <span style={{ color: 'var(--steel)', fontSize: '.75rem' }}>
                  ({used}×)
                </span>
              </div>
              <div
                style={{
                  width: `${Math.round((worked / used) * 100)}%`,
                  minWidth: 8,
                  maxWidth: '40%',
                  height: 8,
                  background: 'var(--sage)',
                  borderRadius: 4,
                }}
              />
              <div
                style={{
                  fontSize: '.78rem',
                  color: 'var(--steel)',
                  minWidth: 36,
                }}
              >
                {Math.round((worked / used) * 100)}%
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="card">
        <div className="card-title">{t.attackTypeTitle}</div>
        <div className="chips">
          {[...new Set(attacks.map((a) => a.type))].map((tp) => {
            const n = attacks.filter((a) => a.type === tp).length;
            return (
              <span
                key={tp}
                className="chip selected-sage"
                style={{ cursor: 'default' }}
              >
                {tp}: <strong>{n}</strong>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── PRINT ────────────────────────────────────────────────────────────────────
function PrintTab({ attacks, settings, t, lang }) {
  const [ri, setRi] = useState(1);
  const range = t.printPeriodValues[ri];
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - range);
  const filtered = attacks
    .filter((a) => new Date(a.date) >= cutoff)
    .sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className={lang === 'ka' ? 'lang-ka' : ''}>
      <div className="card no-print">
        <div className="card-title">{t.printTitle}</div>
        <p
          style={{
            fontSize: '.85rem',
            color: 'var(--steel)',
            marginBottom: 14,
          }}
        >
          {t.printDesc}
        </p>
        <div className="row row-2">
          <div className="field">
            <label>{t.printPeriod}</label>
            <select value={ri} onChange={(e) => setRi(+e.target.value)}>
              {t.printPeriods.map((p, i) => (
                <option key={i} value={i}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button className="btn btn-primary" onClick={() => window.print()}>
              {t.printBtn}
            </button>
          </div>
        </div>
      </div>
      <div className="card">
        <div
          style={{
            textAlign: 'center',
            marginBottom: 20,
            borderBottom: '2px solid var(--border)',
            paddingBottom: 16,
          }}
        >
          <div
            style={{
              fontFamily: "'DM Serif Display',serif",
              fontSize: '1.5rem',
              marginBottom: 4,
            }}
          >
            {t.reportTitle}
          </div>
          <div style={{ fontSize: '.82rem', color: 'var(--steel)' }}>
            {settings.name && <strong>{settings.name} · </strong>}
            {t.reportPeriod(range)} · {t.reportGenerated}: {today()}
          </div>
        </div>
        <div className="stat-grid" style={{ marginBottom: 20 }}>
          <div className="stat-box">
            <div className="stat-num">{filtered.length}</div>
            <div className="stat-label">{t.statTotalAttacks}</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">
              {filtered.length
                ? (
                    filtered.reduce((s, a) => s + a.intensity, 0) /
                    filtered.length
                  ).toFixed(1)
                : '—'}
            </div>
            <div className="stat-label">{t.statAvgPain}</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">
              {
                filtered.filter(
                  (a) => a.disability?.missedWork || a.disability?.stayedInBed
                ).length
              }
            </div>
            <div className="stat-label">{t.statHighImpact}</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">
              {filtered.filter((a) => a.aura).length}
            </div>
            <div className="stat-label">{t.statWithAura}</div>
          </div>
        </div>
        <div className="section-title">{t.attackLogHeading}</div>
        {filtered.length === 0 ? (
          <p style={{ color: 'var(--steel)', fontSize: '.85rem' }}>
            {t.reportNoAttacks}
          </p>
        ) : (
          filtered.map((a) => (
            <div
              key={a.id}
              style={{
                borderBottom: '1px solid var(--border)',
                padding: '10px 0',
                fontSize: '.82rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  gap: 10,
                  marginBottom: 4,
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <strong>{a.date}</strong>
                <span>
                  {a.startTime}
                  {a.endTime ? ' – ' + a.endTime : ''}
                </span>
                <span className="badge badge-violet">{a.type}</span>
                <span
                  className="badge"
                  style={{
                    background: painColor(a.intensity) + '22',
                    color: painColor(a.intensity),
                  }}
                >
                  {t.painWord} {a.intensity}/10
                </span>
                {a.aura && (
                  <span className="badge badge-amber">{t.auraWord}</span>
                )}
              </div>
              {a.locations.length > 0 && (
                <div>
                  <strong>{t.rptLocation}:</strong> {a.locations.join(', ')}
                </div>
              )}
              {a.symptoms.length > 0 && (
                <div>
                  <strong>{t.rptSymptoms}:</strong> {a.symptoms.join(', ')}
                </div>
              )}
              {a.triggers.length > 0 && (
                <div>
                  <strong>{t.rptTriggers}:</strong> {a.triggers.join(', ')}
                </div>
              )}
              {a.meds.length > 0 && (
                <div>
                  <strong>{t.rptMeds}:</strong>{' '}
                  {a.meds
                    .map(
                      (m) =>
                        `${m.name || '?'} ${m.dose || ''}${
                          m.worked ? ' (' + m.worked + ')' : ''
                        }`
                    )
                    .join(' · ')}
                </div>
              )}
              {(a.disability?.missedWork ||
                a.disability?.stayedInBed ||
                a.disability?.cancelledPlans) && (
                <div>
                  <strong>{t.rptImpact}:</strong>{' '}
                  {[
                    a.disability.missedWork && t.rptMissedWork,
                    a.disability.stayedInBed && t.rptBedRest,
                    a.disability.cancelledPlans && t.rptCancelled,
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </div>
              )}
              {a.notes && (
                <div style={{ fontStyle: 'italic', color: '#555' }}>
                  {t.rptNote}: {a.notes}
                </div>
              )}
            </div>
          ))
        )}
        <div
          style={{
            marginTop: 16,
            padding: '12px',
            background: 'var(--mist)',
            borderRadius: 8,
            fontSize: '.78rem',
            color: 'var(--steel)',
          }}
        >
          {t.reportDisclaimer}
        </div>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('migraine_lang') || 'en';
    } catch {
      return 'en';
    }
  });
  const [tab, setTab] = useState('log');
  const [data, setData] = useState(() => load() || INIT);
  const t = T[lang];
  useEffect(() => {
    save(data);
  }, [data]);
  useEffect(() => {
    try {
      localStorage.setItem('migraine_lang', lang);
    } catch {}
  }, [lang]);
  const addAttack = useCallback(
    (a) => setData((p) => ({ ...p, attacks: [...p.attacks, a] })),
    []
  );
  const delAttack = useCallback(
    (id) =>
      setData((p) => ({ ...p, attacks: p.attacks.filter((a) => a.id !== id) })),
    []
  );
  const addWellness = useCallback(
    (e) => setData((p) => ({ ...p, wellness: [...p.wellness, e] })),
    []
  );
  const TABS_LIST = ['log', 'diary', 'wellness', 'meds', 'stats', 'print'];
  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        <div className="header">
          <div>
            <h1 className={lang === 'ka' ? 'lang-ka' : ''}>{t.appTitle}</h1>
            <div className={`header-sub ${lang === 'ka' ? 'lang-ka' : ''}`}>
              {t.appSub}
            </div>
          </div>
          <div className="lang-toggle no-print">
            <button
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              className={`lang-btn ${lang === 'ka' ? 'active' : ''}`}
              onClick={() => setLang('ka')}
            >
              ქართ
            </button>
          </div>
        </div>
        <nav className="nav no-print">
          {TABS_LIST.map((id) => (
            <button
              key={id}
              className={`nav-btn ${tab === id ? 'active' : ''} ${
                lang === 'ka' ? 'lang-ka' : ''
              }`}
              onClick={() => setTab(id)}
            >
              {t.tabs[id]}
            </button>
          ))}
        </nav>
        <main className="main">
          {tab === 'log' && (
            <LogAttackTab onSave={addAttack} t={t} lang={lang} />
          )}
          {tab === 'diary' && (
            <DiaryTab
              attacks={data.attacks}
              onDelete={delAttack}
              t={t}
              lang={lang}
            />
          )}
          {tab === 'wellness' && (
            <WellnessTab
              entries={data.wellness}
              onSave={addWellness}
              t={t}
              lang={lang}
            />
          )}
          {tab === 'meds' && (
            <MedicationsTab attacks={data.attacks} t={t} lang={lang} />
          )}
          {tab === 'stats' && (
            <StatsTab attacks={data.attacks} t={t} lang={lang} />
          )}
          {tab === 'print' && (
            <PrintTab
              attacks={data.attacks}
              wellness={data.wellness}
              settings={data.settings}
              t={t}
              lang={lang}
            />
          )}
        </main>
      </div>
    </>
  );
}
