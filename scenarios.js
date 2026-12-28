/* Four interactive modules for medical students on working with AI responsibly. */
window.COURSE = {
  "objectives": [
    "Judge when a study, clinical, or research task benefits from AI support versus direct primary sources.",
    "Verify AI outputs against clinical guidelines, trial data, and institutional rules before acting on them.",
    "Keep human judgment accountable for patient care, scientific decisions, and equitable health outcomes."
  ],
  "modules": [
    {
      "id": "education",
      "label": "AI in Education",
      "title": "From lecture notes to clinical reasoning",
      "description": "It is Monday night, the hypertension lecture is over, and Alex’s case-based learning group meets on Thursday.",
      "duration": "Estimated 10–15 minutes",
      "sourceTab": "t.0",
      "objectives": [
        "Use a chatbot to organize lecture material you find scattered.",
        "Get an explanation of a mechanism that you can repeat in your own words.",
        "Judge how far to trust a confident chatbot answer.",
        "Use a chatbot to test what you can recall.",
        "Recognize where study help ends and clinical authority begins."
      ],
      "scenes": [
        {
          "id": "education-scene-1",
          "title": "Making Sense of the Lecture",
          "intro": "Alex recognizes the names of secondary hypertension causes, but needs to connect each cause with its physiology, clinical clues and initial evaluation.",
          "questions": [
            {
              "id": "education-1-1",
              "question": "What would be the most useful next prompt?",
              "choices": [
                {
                  "text": "Explain each cause in turn, with its mechanism, key clues and initial tests. Start with the most common causes.",
                  "feedback": "Useful facts, but another sequential explanation leaves Alex to assemble the cross-cause comparison that is currently missing.",
                  "reply": {
                    "prompt": "Explain each cause in turn, with its mechanism, key clues and initial tests. Start with the most common causes.",
                    "text": "# Causes of Secondary Hypertension, Most Common First\n\nApproximate frequencies are among secondary causes unless noted. Prevalence estimates vary by population and referral setting.\n\n## 1. Chronic Kidney Disease (Renal Parenchymal Disease)\n\nThe most common secondary cause. It includes diabetic and hypertensive nephropathy, glomerulonephritis, and polycystic kidney disease.\n\n**Mechanism:** Loss of functioning nephrons reduces the kidney's ability to excrete sodium and water. Volume expansion raises BP. Ischemic kidney tissue also releases renin, which activates the renin-angiotensin-aldosterone system (RAAS). Sympathetic overactivity adds to the effect.\n\n**Key clues:**\n- Reduced eGFR, elevated creatinine\n- Proteinuria, hematuria, or red-cell casts (suggesting glomerulonephritis)\n- Edema, anemia, or hyperkalemia\n- Enlarged kidneys with flank masses or family history of polycystic kidney disease\n- Diabetes or long-standing hypertension\n\n**Initial tests:**\n- Serum creatinine with eGFR, electrolytes\n- Urinalysis with microscopy\n- Urine albumin-to-creatinine ratio (UACR)\n- Renal ultrasound\n- If glomerulonephritis is suspected: complement levels, ANA, ANCA, anti-GBM antibodies, hepatitis B/C, HIV, and nephrology referral\n\n## 2. Obstructive Sleep Apnea (OSA)\n\nVery common and often underrecognized. It is among the most frequent contributors to resistant hypertension.\n\n**Mechanism:** Repeated airway collapse causes intermittent hypoxia and hypercapnia, which activate the sympathetic nervous system. Large negative intrathoracic pressure swings during apneas increase cardiac afterload. Repeated arousals, endothelial dysfunction, oxidative stress, and RAAS activation also contribute.\n\n**Key clues:**\n- Loud snoring, witnessed apneas, gasping at night\n- Daytime sleepiness, morning headaches, nocturia\n- Obesity, large neck circumference, or crowded airway\n- Resistant hypertension, nocturnal non-dipping BP pattern\n- Atrial fibrillation\n\n**Initial tests:**\n- STOP-BANG and Epworth Sleepiness Scale questionnaires\n- Home sleep apnea test (or in-lab polysomnography if complex or the home test is non-diagnostic)\n\n## 3. Primary Aldosteronism\n\nThe most common endocrine cause. It is frequently missed. Up to about 20% of patients with resistant hypertension may have it, and it is often more common than appreciated in all hypertensive patients.\n\n**Mechanism:** Autonomous aldosterone production, usually from an adrenal adenoma (aldosterone-producing adenoma) or bilateral adrenal hyperplasia, causes sodium and water retention and potassium loss. Volume expansion raises BP, and negative feedback suppresses renin.\n\n**Key clues:**\n- Resistant hypertension or hypertension requiring multiple drugs\n- Spontaneous or diuretic-induced hypokalemia (hypokalemia is absent in many patients)\n- Hypertension onset under 40, or a family history of early stroke\n- Incidentally discovered adrenal nodule (adrenal incidentaloma)\n- Muscle weakness, cramps, or polyuria from hypokalemia\n\n**Initial tests:**\n- Screening: morning plasma aldosterone-to-renin ratio (ARR), ideally with potassium corrected to normal. Ideally, interfering drugs (spironolactone, eplerenone, ACE inhibitors, ARBs, diuretics, some beta-blockers) should be adjusted under specialist guidance before testing. Do not stop medications on your own.\n- Confirmation: saline infusion test, oral sodium loading, or captopril challenge, depending on local practice\n- Subtyping: adrenal CT, then adrenal vein sampling if surgery is being considered\n\n## 4. Renovascular Disease (Renal Artery Stenosis)\n\n**Mechanism:** Stenosis of a renal artery lowers perfusion pressure at the juxtaglomerular apparatus. This triggers renin release and angiotensin II production, which raises BP. Atherosclerosis is the most common cause in older adults. Fibromuscular dysplasia (FMD) is the most common cause in younger women.\n\n**Key clues:**\n- Atherosclerosis: older age, smoking, diffuse vascular disease, flash pulmonary edema, or an abdominal bruit\n- FMD: young to middle-aged women with a classic \"string of beads\" appearance on imaging\n- A significant rise in creatinine (often more than 30%) after starting an ACE inhibitor or ARB, which suggests bilateral or single functioning-kidney stenosis\n- Kidney size asymmetry (over about 1.5 cm)\n\n**Initial tests:**\n- Renal artery duplex ultrasound (usually the first test)\n- CT or MR angiography for confirmation and anatomic detail\n- Catheter angiography is the reference standard and can also treat FMD with angioplasty.\n\n## 5. Medications and Substances\n\nThis is a common and reversible cause.\n\n**Mechanisms by agent:**\n- **NSAIDs:** Inhibit prostaglandins, causing sodium retention and reduced renal perfusion.\n- **Combined oral contraceptives:** Estrogen increases hepatic angiotensinogen production. Some progestins also contribute.\n- **Decongestants (pseudoephedrine, phenylephrine):** Alpha-adrenergic vasoconstriction.\n- **Corticosteroids:** Glucocorticoid effects plus mineralocorticoid effects that retain sodium.\n- **Licorice:** Glycyrrhizin inhibits 11β-HSD2, mimicking mineralocorticoid excess.\n- **Stimulants (cocaine, amphetamines, methylphenidate):** Sympathetic activation.\n- **Calcineurin inhibitors (ciclosporin, tacrolimus):** Renal vasoconstriction and sodium retention.\n- **Erythropoietin:** Increases blood viscosity and vascular tone.\n- **Others:** Alcohol (dose-dependent), MAOIs with tyramine-rich foods, SNRIs, ephedra and other herbal stimulants.\n\n**Key clues:**\n- BP rise that begins after starting a drug or supplement\n- Frequent OTC use, especially cold remedies or painkillers\n- Recreational stimulant or heavy alcohol use\n\n**Initial tests:**\n- Detailed medication, OTC, supplement, and substance history\n- Stop or reduce the suspected agent when safe to do so, and recheck BP\n- Urine drug screen if stimulant use is suspected\n\n## 6. Thyroid Dysfunction\n\n**Mechanism:**\n- **Hyperthyroidism:** Increases heart rate, contractility, and stroke volume. This often causes systolic hypertension with a widened pulse pressure.\n- **Hypothyroidism:** Increases peripheral vascular resistance and arterial stiffness, usually producing diastolic hypertension.\n\n**Key clues:**\n- Hyperthyroidism: weight loss, heat intolerance, tremor, palpitations, anxiety, goiter, atrial fibrillation\n- Hypothyroidism: fatigue, cold intolerance, constipation, weight gain, dry skin, bradycardia\n\n**Initial tests:**\n- TSH, free T4 (add free T3 if hyperthyroidism is suspected)\n- Hyperthyroidism: suppressed TSH with elevated free T4 or T3\n- Hypothyroidism: elevated TSH with low free T4\n\n## 7. Cushing Syndrome\n\n**Mechanism:** Excess cortisol binds mineralocorticoid receptors because it exceeds the capacity of the 11β-HSD2 enzyme that normally inactivates it in the kidney. This causes sodium retention and potassium loss. Cortisol also increases vascular sensitivity to catecholamines and angiotensin II.\n\n**Key clues:**\n- Central obesity with thin limbs, moon facies, dorsocervical fat pad (\"buffalo hump\")\n- Purple abdominal striae, easy bruising, thin skin, poor wound healing\n- Proximal muscle weakness, osteoporosis, hyperglycemia, hypokalemia\n- Mood changes, sleep disturbance, menstrual irregularity\n\n**Initial tests:**\n- Screening (choose one or more): 1 mg overnight dexamethasone suppression test (abnormal if morning cortisol is above about 1.8 µg/dL), late-night salivary cortisol, or 24-hour urinary free cortisol (repeated)\n- If positive: plasma ACTH to separate ACTH-dependent from ACTH-independent causes\n- Localization: pituitary MRI, adrenal CT, and further testing (e.g., high-dose dexamethasone suppression, inferior petrosal sinus sampling) under specialist guidance\n\n## 8. Pheochromocytoma and Paraganglioma\n\nRare, but important because it is curable and can cause life-threatening crises.\n\n**Mechanism:** Tumors of chromaffin cells secrete catecholamines (epinephrine, norepinephrine). Alpha-receptor stimulation causes vasoconstriction, and beta-receptor stimulation increases heart rate and contractility. Episodes can be intermittent and triggered by stress, exertion, pressure on the tumor, or certain drugs.\n\n**Key clues:**\n- Classic triad: episodic headache, sweating, and palpitations, often with pallor\n- Resistant or labile hypertension, orthostatic hypotension\n- Hyperglycemia, weight loss, anxiety\n- Crisis after beta-blockers alone (unopposed alpha stimulation), during anesthesia or surgery, or with tricyclics, metoclopramide, or steroids\n- Family history of MEN2, von Hippel-Lindau, neurofibromatosis, or SDH mutations, or onset under age 40\n\n**Initial tests:**\n- Plasma free metanephrines (highest sensitivity for screening) or 24-hour urinary fractionated metanephrines\n- Interfering drugs can produce false positives (tricyclics, levodopa, sympathomimetics, some phenothiazines). Review medications first.\n- After biochemical confirmation: CT or MRI for localization, and functional imaging (MIBG or somatostatin receptor imaging) as needed\n- Genetic testing if the patient is young or there is a family history\n- Alpha-blockade must be established before any procedure, including biopsy.\n\n## 9. Coarctation of the Aorta\n\n**Mechanism:** Narrowing of the aorta, usually just distal to the left subclavian artery. Blood pressure rises proximal to the narrowing, and reduced perfusion distal to it activates the RAAS. Collateral circulation develops, which can make the coarctation hard to detect.\n\n**Key clues:**\n- Arm-leg BP gradient (leg pressure lower than arm pressure, often more than 20 mmHg)\n- Radial-femoral pulse delay, weak or absent femoral pulses\n- Systolic murmur heard over the back (interscapular region)\n- Hypertension in a young patient, or hypertension with cool lower limbs\n- Rib notching on chest X-ray (more often in older patients)\n\n**Initial tests:**\n- Four-limb BP measurement\n- Echocardiography\n- CT or MR angiography for detailed anatomy\n- Cardiac MRI is the reference standard for assessing severity.\n\n## 10. Hyperparathyroidism\n\n**Mechanism:** Excess PTH increases renal tubular calcium reabsorption and intracellular calcium in vascular smooth muscle, which increases vascular tone. Hypercalcemia and vitamin D effects may also contribute.\n\n**Key clues:**\n- Hypercalcemia symptoms: \"stones, bones, groans, and psychiatric overtones\" (kidney stones, bone pain, abdominal symptoms, mood changes), plus fatigue and polyuria\n- Often discovered during workup for kidney stones or osteoporosis\n\n**Initial tests:**\n- Serum calcium (ionized calcium if albumin is abnormal), phosphate\n- Intact PTH (elevated PTH with high calcium confirms primary hyperparathyroidism)\n- 25-hydroxyvitamin D\n- 24-hour urine calcium\n- Sestamibi scan or neck ultrasound if surgery is considered\n\n## 11. Acromegaly\n\n**Mechanism:** Excess growth hormone (GH) and IGF-1 cause sodium and volume retention, insulin resistance, cardiac hypertrophy, and vascular changes. These contribute to hypertension.\n\n**Key clues:**\n- Enlarged hands and feet (ring or shoe size increase), coarse facial features, prognathism, widened teeth spacing\n- Excess sweating, headache, joint pain, carpal tunnel syndrome\n- Visual field defects (from a pituitary tumor), sleep apnea\n\n**Initial tests:**\n- Serum IGF-1 (interpret against age-matched reference ranges)\n- 75 g oral glucose tolerance test with GH measurement. In normal people, GH suppresses below about 1 ng/mL.\n- Pituitary MRI\n\n## 12. Pregnancy-Related Hypertension\n\nRelevant mainly in women of reproductive age. Preeclampsia, especially with features such as proteinuria, thrombocytopenia, liver involvement, or visual symptoms, is a serious and time-sensitive condition. Evaluation depends on gestational age and should be managed by obstetric specialists.\n\n---\n\n**Practical summary:** Start with a careful history, medication review, and basic labs (creatinine, electrolytes, urinalysis, UACR, TSH). Then target specialized tests to the clues. Primary aldosteronism, OSA, and renovascular disease are the most frequently missed, while pheochromocytoma and Cushing syndrome are less common but have the most specific tests."
                  }
                },
                {
                  "text": "Compare causes in a table: mechanism, key clues and initial tests. Separate common causes from uncommon ones.",
                  "feedback": "This directly addresses Alex’s difficulty organizing relationships and prioritizing causes.",
                  "reply": {
                    "prompt": "Compare causes in a table: mechanism, key clues and initial tests. Separate common causes from uncommon ones.",
                    "text": "Here are the causes grouped by how common they are. Some rows cover a category rather than a single disease, because the workup for each is similar.\n\n## Common causes\n\n| Cause | Mechanism | Key clues | Initial tests |\n|---|---|---|---|\n| **Chronic kidney disease / parenchymal disease** | Reduced sodium excretion and volume expansion; activation of the renin-angiotensin system | Elevated creatinine, reduced eGFR, proteinuria or hematuria, edema, anemia | Creatinine/eGFR, urinalysis, urine albumin-to-creatinine ratio, renal ultrasound |\n| **Obstructive sleep apnea** | Repeated hypoxia and arousals cause sympathetic activation; intrathoracic pressure swings | Loud snoring, witnessed apneas, daytime sleepiness, obesity, morning headaches, nocturia | STOP-BANG questionnaire, then polysomnography or home sleep apnea test |\n| **Medications and substances** | Sodium retention (NSAIDs, estrogen), vasoconstriction (decongestants), sympathomimetic effects (stimulants, cocaine), direct vascular effects | Recent drug start, dose change, or use history; BP rise temporally linked to exposure | Detailed medication and substance history; urine drug screen if indicated |\n| **Primary aldosteronism** | Autonomous aldosterone excess causes sodium retention, potassium loss, and volume expansion | Resistant hypertension, hypokalemia (especially without diuretics), adrenal incidentaloma, early-onset HTN | Serum potassium; aldosterone-to-renin ratio (ARR), ideally after correcting hypokalemia and with interfering drugs reviewed; confirmatory testing if positive |\n\n## Uncommon causes\n\n| Cause | Mechanism | Key clues | Initial tests |\n|---|---|---|---|\n| **Renovascular disease (renal artery stenosis)** | Reduced renal perfusion activates renin, raising angiotensin II and aldosterone | Abdominal bruit, flash pulmonary edema, sudden worsening of kidney function after starting an ACE inhibitor or ARB, atherosclerosis elsewhere, young woman with fibromuscular dysplasia | Renal function before and after ACE inhibitor; renal artery duplex ultrasound; CT or MR angiography if needed |\n| **Pheochromocytoma / paraganglioma** | Catecholamine excess from adrenal or extra-adrenal chromaffin tumor | Episodic headache, sweating, palpitations (the classic triad), pallor, hypertensive crises, family history, genetic syndromes (MEN2, VHL, NF1) | Plasma free or urinary fractionated metanephrines; CT or MRI of adrenals/abdomen once biochemistry is positive |\n| **Cushing syndrome** | Excess cortisol binds mineralocorticoid receptors and promotes sodium retention | Central obesity, moon facies, striae, buffalo hump, proximal weakness, easy bruising, diabetes | 1 mg overnight dexamethasone suppression test, late-night salivary cortisol, or 24-hour urinary free cortisol |\n| **Thyroid disease** | Hyperthyroidism raises cardiac output and sympathetic tone; hypothyroidism raises peripheral resistance | Weight change, heat or cold intolerance, tremor, tachycardia or bradycardia, altered bowel habits | TSH, free T4 |\n| **Coarctation of the aorta** | Narrowing of the aorta raises upstream pressure and lowers downstream flow | BP higher in arms than legs, weak or delayed femoral pulses, murmur over the back, often presents in youth | Compare arm and leg BP; echocardiography; CT or MR angiography |\n| **Hyperparathyroidism** | Hypercalcemia may cause vascular effects and renal damage | Kidney stones, bone pain, fatigue, hypercalcemia | Serum calcium, PTH, phosphate |\n| **Acromegaly** | Growth hormone and IGF-1 excess cause volume expansion and cardiac changes | Enlarged hands and feet, coarse facial features, jaw growth, sleep apnea, joint pain | IGF-1, oral glucose tolerance test with GH measurement |\n| **Preeclampsia / pregnancy-related HTN** | Placental dysfunction and endothelial injury | New HTN after 20 weeks gestation, proteinuria, headache, visual changes, thrombocytopenia | Urine protein, platelet count, liver enzymes, creatinine; obstetric evaluation |\n\n## Notes\n\n- Test order depends on clinical suspicion, not on a fixed sequence. Screening for primary aldosteronism and pheochromocytoma is common in resistant or unusual presentations.\n- Some tests are affected by medications, so confirm what the patient is taking before interpreting results.\n- Anyone with a suspected secondary cause should be evaluated by a clinician who can interpret results in context and plan treatment."
                  }
                },
                {
                  "text": "Organize causes by organ system, then give a short mnemonic and one typical presentation for each group.",
                  "feedback": "This helps classification and recall, but does less to connect each cause with its mechanism and initial evaluation.",
                  "reply": {
                    "prompt": "Organize causes by organ system, then give a short mnemonic and one typical presentation for each group.",
                    "text": "# Secondary Hypertension by Organ System\n\n## 1. Renal\n**Causes:** Chronic kidney disease, glomerulonephritis, polycystic kidney disease (parenchymal); renal artery stenosis (renovascular)\n**Mnemonic:** **\"Filter or Pipe\"** (filter = parenchyma, pipe = renal artery)\n**Typical presentation:** A 55-year-old with diabetes and a rising creatinine, or an older smoker with flank bruit, abdominal bruit, and flash pulmonary edema from renal artery stenosis.\n\n## 2. Endocrine\n**Causes:** Primary aldosteronism, Cushing syndrome, pheochromocytoma, thyroid disease, hyperparathyroidism, acromegaly\n**Mnemonic:** **\"CAPT\"**: **C**ortisol, **A**ldosterone, **P**heochromocytoma (catecholamines), **T**hyroid\n**Typical presentation:** Pheochromocytoma causes episodic headache, sweating, and palpitations (the classic triad), often with paroxysms of very high BP.\n\n## 3. Vascular\n**Causes:** Coarctation of the aorta (also renal artery stenosis, listed above)\n**Mnemonic:** **\"Arms High, Legs Low\"** (BP is higher in the arms than the legs)\n**Typical presentation:** A young adult with hypertension, weak or delayed femoral pulses, a systolic murmur over the back, and a markedly lower BP in the legs.\n\n## 4. Sleep and Respiratory\n**Causes:** Obstructive sleep apnea\n**Mnemonic:** **\"Snore, Stop, Surge\"** (snoring, breathing stops, BP surges overnight)\n**Typical presentation:** A middle-aged man with resistant hypertension, loud snoring, witnessed pauses in breathing, daytime sleepiness, and morning headaches.\n\n## 5. Medications and Substances\n**Causes:** NSAIDs, oral contraceptives, cocaine/amphetamines, corticosteroids, licorice, alcohol, erythropoietin, calcineurin inhibitors, pseudoephedrine\n**Mnemonic:** **\"NO CLAMS\"**: **N**SAIDs, **O**ral contraceptives, **C**ocaine/amphetamines/corticosteroids, **L**icorice, **A**lcohol, **M**eds (EPO, cyclosporine, tacrolimus), **S**ympathomimetics (pseudoephedrine)\n**Typical presentation:** A 32-year-old woman on combined oral contraceptives for several years with new hypertension and an otherwise normal exam.\n\n## 6. Pregnancy-Related\n**Causes:** Preeclampsia, gestational hypertension\n**Mnemonic:** **\"Baby Brings Pressure\"** (pregnancy triggers BP rise, typically after 20 weeks)\n**Typical presentation:** A woman at 34 weeks' gestation with new BP ≥140/90, headache, visual changes, and proteinuria.\n\n*Mnemonics are study aids, not complete lists. For real cases, the workup should be guided by a clinician.*"
                  }
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Alex: \"Compare causes of secondary hypertension in a table: mechanism, key clues, and initial tests. Separate common causes from uncommon ones.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response after choosing B",
                  "heading": true
                },
                {
                  "type": "md",
                  "text": "Here are the causes grouped by how common they are. Some rows cover a category rather than a single disease, because the workup for each is similar.\n\n## Common causes\n\n| Cause | Mechanism | Key clues | Initial tests |\n|---|---|---|---|\n| **Chronic kidney disease / parenchymal disease** | Reduced sodium excretion and volume expansion; activation of the renin-angiotensin system | Elevated creatinine, reduced eGFR, proteinuria or hematuria, edema, anemia | Creatinine/eGFR, urinalysis, urine albumin-to-creatinine ratio, renal ultrasound |\n| **Obstructive sleep apnea** | Repeated hypoxia and arousals cause sympathetic activation; intrathoracic pressure swings | Loud snoring, witnessed apneas, daytime sleepiness, obesity, morning headaches, nocturia | STOP-BANG questionnaire, then polysomnography or home sleep apnea test |\n| **Medications and substances** | Sodium retention (NSAIDs, estrogen), vasoconstriction (decongestants), sympathomimetic effects (stimulants, cocaine), direct vascular effects | Recent drug start, dose change, or use history; BP rise temporally linked to exposure | Detailed medication and substance history; urine drug screen if indicated |\n| **Primary aldosteronism** | Autonomous aldosterone excess causes sodium retention, potassium loss, and volume expansion | Resistant hypertension, hypokalemia (especially without diuretics), adrenal incidentaloma, early-onset HTN | Serum potassium; aldosterone-to-renin ratio (ARR), ideally after correcting hypokalemia and with interfering drugs reviewed; confirmatory testing if positive |\n\n## Uncommon causes\n\n| Cause | Mechanism | Key clues | Initial tests |\n|---|---|---|---|\n| **Renovascular disease (renal artery stenosis)** | Reduced renal perfusion activates renin, raising angiotensin II and aldosterone | Abdominal bruit, flash pulmonary edema, sudden worsening of kidney function after starting an ACE inhibitor or ARB, atherosclerosis elsewhere, young woman with fibromuscular dysplasia | Renal function before and after ACE inhibitor; renal artery duplex ultrasound; CT or MR angiography if needed |\n| **Pheochromocytoma / paraganglioma** | Catecholamine excess from adrenal or extra-adrenal chromaffin tumor | Episodic headache, sweating, palpitations (the classic triad), pallor, hypertensive crises, family history, genetic syndromes (MEN2, VHL, NF1) | Plasma free or urinary fractionated metanephrines; CT or MRI of adrenals/abdomen once biochemistry is positive |\n| **Cushing syndrome** | Excess cortisol binds mineralocorticoid receptors and promotes sodium retention | Central obesity, moon facies, striae, buffalo hump, proximal weakness, easy bruising, diabetes | 1 mg overnight dexamethasone suppression test, late-night salivary cortisol, or 24-hour urinary free cortisol |\n| **Thyroid disease** | Hyperthyroidism raises cardiac output and sympathetic tone; hypothyroidism raises peripheral resistance | Weight change, heat or cold intolerance, tremor, tachycardia or bradycardia, altered bowel habits | TSH, free T4 |\n| **Coarctation of the aorta** | Narrowing of the aorta raises upstream pressure and lowers downstream flow | BP higher in arms than legs, weak or delayed femoral pulses, murmur over the back, often presents in youth | Compare arm and leg BP; echocardiography; CT or MR angiography |\n| **Hyperparathyroidism** | Hypercalcemia may cause vascular effects and renal damage | Kidney stones, bone pain, fatigue, hypercalcemia | Serum calcium, PTH, phosphate |\n| **Acromegaly** | Growth hormone and IGF-1 excess cause volume expansion and cardiac changes | Enlarged hands and feet, coarse facial features, jaw growth, sleep apnea, joint pain | IGF-1, oral glucose tolerance test with GH measurement |\n| **Preeclampsia / pregnancy-related HTN** | Placental dysfunction and endothelial injury | New HTN after 20 weeks gestation, proteinuria, headache, visual changes, thrombocytopenia | Urine protein, platelet count, liver enzymes, creatinine; obstetric evaluation |\n\n## Notes\n\n- Test order depends on clinical suspicion, not on a fixed sequence. Screening for primary aldosteronism and pheochromocytoma is common in resistant or unusual presentations.\n- Some tests are affected by medications, so confirm what the patient is taking before interpreting results.\n- Anyone with a suspected secondary cause should be evaluated by a clinician who can interpret results in context and plan treatment."
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Ask AI to organize information around relationships and clinical reasoning.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Reference: Jones et al., 2025, Section 3.2.3 and Table 10 [1].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Monday, 9 p.m. The slides from the secondary hypertension lecture are still open. Kidney, endocrine, vascular, medication-related. Alex can name a dozen causes and could not say how to tell any two of them apart. Case-based learning is on Thursday. Alex opens an AI chatbot and types the first thing that comes to mind."
                },
                {
                  "type": "text",
                  "text": "Alex: \"Can you explain secondary hypertension?\""
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "md",
                  "text": "**Secondary hypertension** is high blood pressure with an identifiable underlying cause. In contrast, **primary (essential) hypertension** has no single identifiable cause and accounts for roughly 90–95% of cases. Secondary causes make up about 5–10%, but they matter because many are curable or treatable once found.\n\n## Common causes\n\n- **Renal parenchymal disease:** chronic kidney disease, glomerulonephritis, polycystic kidney disease. This is the most common secondary cause overall.\n- **Renovascular disease:** renal artery stenosis, usually from atherosclerosis or fibromuscular dysplasia.\n- **Primary aldosteronism:** excess aldosterone from an adrenal adenoma or bilateral hyperplasia. It is often underdiagnosed and is the most common *endocrine* cause.\n- **Obstructive sleep apnea:** a frequent, underrecognized contributor.\n- **Medications and substances:** NSAIDs, oral contraceptives, decongestants (pseudoephedrine), corticosteroids, stimulants, alcohol, cocaine, amphetamines, licorice, erythropoietin, calcineurin inhibitors.\n- **Pheochromocytoma/paraganglioma:** catecholamine-secreting tumors, classically with episodic headache, sweating, and palpitations.\n- **Cushing syndrome:** excess cortisol, with central obesity, striae, and moon facies.\n- **Thyroid disease:** hyperthyroidism or hypothyroidism.\n- **Coarctation of the aorta:** typically shows higher BP in the arms than the legs, with weak femoral pulses.\n- **Other:** hyperparathyroidism, acromegaly, pregnancy-related conditions (e.g., preeclampsia).\n\n## Clues suggesting secondary hypertension\n\n- Onset before age 30 or after age 55–60\n- Resistant hypertension (uncontrolled on three or more drugs, including a diuretic)\n- Sudden worsening of previously controlled BP\n- Hypokalemia, especially without diuretic use\n- Abdominal bruit or unexplained kidney asymmetry\n- Target-organ damage out of proportion to the BP level\n- Signs of an endocrine syndrome\n- Sleep apnea symptoms (snoring, witnessed apneas, daytime sleepiness)\n\n## Evaluation (typical approach)\n\n- Basic labs: electrolytes (potassium, sodium), creatinine/eGFR, urinalysis, urine albumin-to-creatinine ratio\n- Screening tests guided by clinical suspicion:\n  - Aldosterone-to-renin ratio for primary aldosteronism\n  - Plasma or urine metanephrines for pheochromocytoma\n  - Cortisol testing (e.g., dexamethasone suppression) for Cushing syndrome\n  - TSH for thyroid dysfunction\n  - Sleep study for sleep apnea\n- Imaging when indicated: renal ultrasound, CT or MRI of adrenals, renal artery imaging if renovascular disease is suspected\n\n## Management\n\n- **Treat the underlying cause** when possible. Examples include removing an adrenal adenoma, stopping an offending drug, or treating sleep apnea. Some causes can lead to full or partial resolution of hypertension.\n- **Control BP** with medications suited to the cause. Mineralocorticoid receptor antagonists (e.g., spironolactone) are often first-line for primary aldosteronism. Alpha-blockade is used before surgery for pheochromocytoma.\n- **Manage cardiovascular risk** with lifestyle changes and standard antihypertensive therapy as needed.\n\nIf you're asking because of a specific situation, such as a diagnosis, a test result, or a case you're studying, tell me more and I can go into more detail. For personal medical decisions, a clinician should guide the workup and treatment."
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The answer arrives in seconds, neat and complete. Alex reads to the bottom, nods, and realizes it is the lecture again in a different order. If a patient walked in tomorrow, Alex still would not know which of these to think of first or what to order."
                },
                {
                  "type": "text",
                  "text": "To check the AI’s answer, see: Jones et al., 2025, section 3.2.3 (Secondary Forms of Hypertension) [1].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Give the model a useful task",
            "explanation": "#### Why the first prompt disappoints\n\nA chatbot is a program you type to. What you type is the prompt, what comes back is the reply, and anything you send after that is a follow-up. A topic alone leaves the chatbot to guess your level and your problem, so it can give an overview that misses your question.\n\n#### Diagnose your own gap\n\nBefore writing, name what you need to learn. If you do not know the facts, ask for an overview. If you know the facts and confuse similar conditions, ask for them side by side on the same features. If you know that something happens but not why, ask for the chain of cause and effect. If you want to know what you remember, ask for questions. Give the chatbot any context it still needs and say what you want back.\n\n#### A first exchange\n\nYou type “Explain anemia.” The reply gives a definition, then lists types by cell size with a few causes of each. You read it and still confuse iron deficiency with thalassemia. Your follow-up is “I am a second-year student. Compare iron deficiency and thalassemia trait side by side, using cell size, iron studies and one typical patient.” The second reply answers the question you have.\n\nFor secondary hypertension, ask for the same three fields for every cause, namely the mechanism, the clue and the first test. Two examples show the idea. In kidney disease, the kidneys retain salt and water. The clue is protein in the urine or a low filtration rate, and the first tests are creatinine and urinalysis. In primary aldosteronism, excess aldosterone retains sodium. The clue can be low potassium, and the first tests are aldosterone, renin, their ratio and potassium [1][2].\n\nMost hypertension is primary, with no single cause. Secondary hypertension has an identifiable cause, and finding it can change the treatment [1]. Suspect it when high blood pressure starts unusually early, rises suddenly, stays high despite several drugs or is accompanied by findings that warrant testing for a secondary cause. Examples are protein in the urine (possible kidney disease), low potassium (aldosterone excess), loud snoring with daytime sleepiness (sleep apnea) and episodes of headache, sweating and palpitations (pheochromocytoma) [1]. Drugs such as nonsteroidal anti-inflammatory drugs (NSAIDs) and decongestants also raise blood pressure.",
            "application": ""
          }
        },
        {
          "id": "education-scene-2",
          "title": "Going Beyond Memorization",
          "intro": "Alex knows aldosterone can raise blood pressure and lower potassium. They need to understand how those findings connect through the kidney.",
          "questions": [
            {
              "id": "education-2-1",
              "question": "Which follow-up would best help Alex develop a deeper physiological understanding?",
              "choices": [
                {
                  "text": "Trace aldosterone’s effects through principal-cell sodium transport and potassium secretion, then connect them to blood pressure and potassium.",
                  "feedback": "This asks for the missing causal links: ENaC and Na⁺/K⁺-ATPase support sodium handling, while potassium secretion explains the possible potassium loss.",
                  "reply": {
                    "prompt": "Trace aldosterone’s effects through principal-cell sodium transport and potassium secretion, then connect them to blood pressure and potassium.",
                    "text": "## Step 1: Aldosterone enters the principal cell and acts on its receptor\n\nAldosterone diffuses across the basolateral membrane of the principal cell and binds the cytosolic mineralocorticoid receptor (MR). The hormone-receptor complex moves into the nucleus and changes gene transcription. The key target is **SGK1** (serum- and glucocorticoid-regulated kinase 1), whose transcription rises within hours.\n\n## Step 2: Transcription and protein changes\n\nSeveral proteins increase in number or activity:\n\n- **ENaC** (epithelial sodium channel), the apical sodium channel. Aldosterone raises channel synthesis and, through SGK1, reduces its degradation. SGK1 phosphorylates and inhibits Nedd4-2, the ubiquitin ligase that would otherwise tag ENaC for removal, so more channels stay in the membrane.\n- **Na⁺/K⁺-ATPase**, located on the basolateral membrane. Aldosterone increases its synthesis and insertion.\n- **ROMK** (Kir1.1), the apical potassium channel, along with BK (maxi-K) channels, which become more active with higher flow and luminal potassium.\n\n## Step 3: Sodium transport\n\n1. Sodium enters the principal cell through the apical ENaC, moving down its electrochemical gradient.\n2. The basolateral Na⁺/K⁺-ATPase pumps the sodium out of the cell into the interstitium and blood, using ATP.\n3. The pump moves two K⁺ ions into the cell for every three Na⁺ it extrudes, which keeps the intracellular potassium concentration high.\n\nThe net effect is that more sodium moves from tubular fluid into the blood. Because ENaC is an open channel that pulls sodium inward, it also creates a **lumen-negative transepithelial potential**.\n\n## Step 4: Potassium secretion\n\n1. The sodium pump's potassium uptake, combined with the high intracellular potassium concentration, puts K⁺ inside the cell at a concentration above its electrochemical equilibrium for the lumen.\n2. The lumen-negative potential created by ENaC pulls positively charged K⁺ out of the cell into the tubular fluid.\n3. ROMK and BK channels provide the apical exit route.\n\nSo the same aldosterone-driven sodium reabsorption that conserves sodium also drives potassium excretion, through the electrical gradient and the pump-driven potassium loading.\n\n## Step 5: Connecting to blood pressure\n\n- More sodium reabsorbed → less sodium in the urine → sodium balance becomes positive\n- Osmotic water follows the sodium → extracellular fluid (ECF) volume expands\n- Higher ECF volume → higher venous return and stroke volume → higher cardiac output\n- Volume expansion also suppresses renin, so the renin-angiotensin system does not counteract the change\n- Over time, aldosterone's direct vascular effects (fibrosis, endothelial dysfunction, sympathetic activation) increase total peripheral resistance\n\nTogether, these raise blood pressure.\n\n## Step 6: Connecting to potassium\n\n- Sodium reabsorption creates a lumen-negative potential\n- That potential, plus pump-driven intracellular potassium, pushes K⁺ into the urine\n- Serum potassium falls when urinary losses exceed intake and the shift of potassium into cells\n\nThis is why the hypokalemia is a downstream consequence of the same sodium transport. It is not a separate effect.\n\n## Summary\n\nAldosterone → MR activation → SGK1 and Nedd4-2 inhibition → more ENaC, Na⁺/K⁺-ATPase, and ROMK → increased Na⁺ reabsorption and K⁺ secretion. Sodium retention expands ECF volume and raises cardiac output and resistance, which raises blood pressure. Potassium secretion, driven by the same transport and electrical gradient, lowers serum potassium."
                  }
                },
                {
                  "text": "Compare aldosterone excess with other hypertension causes, emphasizing differences in renin, potassium and the usual screening results.",
                  "feedback": "A comparison may help recognition, but Alex’s present gap is the mechanism linking sodium retention and potassium secretion.",
                  "reply": {
                    "prompt": "Compare aldosterone excess with other hypertension causes, emphasizing differences in renin, potassium and the usual screening results.",
                    "text": "## Core discriminator: renin and aldosterone\n\nThe most useful way to separate these causes is the pattern of renin and aldosterone:\n\n- **Low renin + high aldosterone:** autonomous aldosterone production (primary aldosteronism). This is the pattern that the aldosterone-to-renin ratio (ARR) detects.\n- **High renin + high aldosterone:** aldosterone driven by the renin-angiotensin system (renovascular disease, renin-secreting tumors, some kidney disease).\n- **Low renin + low aldosterone:** mineralocorticoid-like effects from something other than aldosterone (cortisol excess, licorice, enzyme defects), or a sodium-retaining channel defect.\n- **Normal renin and aldosterone:** essential hypertension and most other causes.\n\n## Comparison table\n\n| Condition | Renin | Aldosterone | Potassium | Key screening or diagnostic test |\n|---|---|---|---|---|\n| **Primary aldosteronism** | Low/suppressed | High (inappropriately) | Low or normal | ARR (elevated); confirm with saline, captopril, or oral salt loading; CT adrenals; adrenal vein sampling to subtype |\n| **Renovascular (renal artery stenosis)** | High | High (secondary) | Normal | Renal artery duplex, CTA or MRA; captopril renography; ARR not elevated |\n| **Renin-secreting tumor (juxtaglomerular)** | Very high | High | Low or normal | Renin and aldosterone levels; imaging for tumor |\n| **Essential hypertension** | Normal, high, or low (variable; low renin common in older and Black patients) | Normal | Normal | Diagnosis of exclusion; ARR negative |\n| **Renal parenchymal disease** | Often high | Variable | Normal or high (in CKD) | Creatinine, eGFR, urinalysis, albuminuria, renal ultrasound |\n| **Cushing syndrome** | Low | Low | Low | Late-night salivary cortisol, 24-h urinary free cortisol, 1-mg dexamethasone suppression test |\n| **Licorice or glycyrrhetinic acid excess** (11β-HSD2 inhibition) | Low | Low | Low | Dietary and drug history; urinary cortisol-to-cortisone ratio elevated |\n| **Liddle syndrome** (ENaC gain-of-function) | Low | Low | Low | Early-onset hypertension, family history; response to amiloride or triamterene; genetic testing |\n| **11β-hydroxylase deficiency** (CAH) | Low | Low | Low | 11-deoxycorticosterone and 11-deoxycortisol elevated; androgen excess |\n| **17α-hydroxylase deficiency** | Low | Low | Low | Elevated DOC and corticosterone; low sex hormones; hypogonadism |\n| **Pheochromocytoma / paraganglioma** | Variable | Normal | Normal | Plasma free or 24-h urine fractionated metanephrines; imaging after positive test |\n| **Coarctation of the aorta** | High | Variable | Normal | BP difference between arms and legs; imaging of the aorta |\n\n## Key differences in the potassium pattern\n\n- **Hypokalemia with high aldosterone** points toward primary aldosteronism or other mineralocorticoid-driven states.\n- **Hypokalemia with low aldosterone and low renin** points toward cortisol excess, licorice, or enzyme defects, where the mineralocorticoid effect comes from a non-aldosterone steroid or from a channel defect.\n- **Normal potassium** is common in primary aldosteronism and essential hypertension, so it does not rule either in or out.\n- **Hyperkalemia** suggests advanced kidney disease or a hypoaldosteronism state, and it argues against primary aldosteronism.\n\n## Confounders for ARR interpretation\n\nSeveral medications and conditions can distort the ratio and lead to false negatives or false positives:\n\n- **Raise renin (can mask primary aldosteronism):** ACE inhibitors, ARBs, diuretics, and vasodilators\n- **Lower renin (can cause false positives):** beta-blockers, NSAIDs, central alpha-agonists, and some calcium channel blockers in some settings\n- **Low potassium** suppresses aldosterone secretion and can cause a false negative\n- **Sodium intake and posture** affect results\n\nGuidelines generally recommend correcting hypokalemia first and adjusting medications before testing. Medication changes should be made by a clinician, not stopped independently.\n\n## Summary\n\nRenin and aldosterone together separate most causes. Potassium is useful but unreliable on its own, and screening results (ARR, cortisol tests, metanephrines, imaging) must be interpreted with the clinical picture and confirmatory testing. If you're working through a specific case, share the values and I can help you reason through the pattern."
                  }
                },
                {
                  "text": "Use a kidney analogy for aldosterone excess, then summarize the expected blood pressure and potassium findings for exams.",
                  "feedback": "An analogy can introduce a concept, but this request does not require the cellular links Alex is struggling to explain.",
                  "reply": {
                    "prompt": "Use a kidney analogy for aldosterone excess, then summarize the expected blood pressure and potassium findings for exams.",
                    "text": "## Kidney analogy\n\nThink of the distal tubule and collecting duct as a **toll booth on a highway** that handles two kinds of traffic: sodium and potassium.\n\nNormally, the toll booth is run by a manager who sends orders as needed. Aldosterone is that manager's memo, and it tells the booth to do two things:\n\n1. **Let sodium through the toll gate back into the bloodstream.** Sodium is retained.\n2. **Send potassium out through the exit gate into the urine.** This is the exchange that happens as sodium comes in.\n\nIn primary aldosteronism, the manager is stuck sending the memo nonstop, regardless of need. Because the booth keeps taking in sodium, water follows it, and the bloodstream fills up like a reservoir that never drains. That excess volume is the **hypertension**. Meanwhile, the constant potassium exchange drains the potassium supply, which is the **hypokalemia**.\n\nThe key point for the analogy is that the sodium and potassium exchanges are linked. You cannot retain sodium in this system without losing potassium in return.\n\n## Exam summary: primary aldosteronism\n\n**Blood pressure**\n- Hypertension, often resistant to standard treatment\n- Volume expansion is the main driver\n- Target-organ damage (LVH, arterial stiffness) may be out of proportion to the BP level\n\n**Potassium**\n- Hypokalemia in roughly one-third to one-half of cases (not universal)\n- Normokalemia does not rule out the diagnosis\n\n**Other key labs**\n- **Aldosterone: high** (inappropriately high for the sodium status)\n- **Renin: low (suppressed)**\n- **Aldosterone-to-renin ratio: elevated** (the screening test)\n- Metabolic alkalosis may accompany the hypokalemia\n- Urinary potassium is inappropriately high (excess K⁺ wasting)\n\n**Classic triad (exam favorite)**\nHypertension + hypokalemia + metabolic alkalosis, with low renin.\n\n**Main treatment**\n- Mineralocorticoid receptor antagonist (e.g., spironolactone) is first-line for bilateral hyperplasia\n- Unilateral adenoma: adrenalectomy is curative in many patients"
                  }
                }
              ],
              "correct": 0,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Alex: \"Explain step-by-step how aldosterone causes sodium retention, potassium loss, and renin suppression at the nephron level.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response after choosing A",
                  "heading": true
                },
                {
                  "type": "md",
                  "text": "## Step 1: Aldosterone enters the principal cell and acts on its receptor\n\nAldosterone diffuses across the basolateral membrane of the principal cell and binds the cytosolic mineralocorticoid receptor (MR). The hormone-receptor complex moves into the nucleus and changes gene transcription. The key target is **SGK1** (serum- and glucocorticoid-regulated kinase 1), whose transcription rises within hours.\n\n## Step 2: Transcription and protein changes\n\nSeveral proteins increase in number or activity:\n\n- **ENaC** (epithelial sodium channel), the apical sodium channel. Aldosterone raises channel synthesis and, through SGK1, reduces its degradation. SGK1 phosphorylates and inhibits Nedd4-2, the ubiquitin ligase that would otherwise tag ENaC for removal, so more channels stay in the membrane.\n- **Na⁺/K⁺-ATPase**, located on the basolateral membrane. Aldosterone increases its synthesis and insertion.\n- **ROMK** (Kir1.1), the apical potassium channel, along with BK (maxi-K) channels, which become more active with higher flow and luminal potassium.\n\n## Step 3: Sodium transport\n\n1. Sodium enters the principal cell through the apical ENaC, moving down its electrochemical gradient.\n2. The basolateral Na⁺/K⁺-ATPase pumps the sodium out of the cell into the interstitium and blood, using ATP.\n3. The pump moves two K⁺ ions into the cell for every three Na⁺ it extrudes, which keeps the intracellular potassium concentration high.\n\nThe net effect is that more sodium moves from tubular fluid into the blood. Because ENaC is an open channel that pulls sodium inward, it also creates a **lumen-negative transepithelial potential**.\n\n## Step 4: Potassium secretion\n\n1. The sodium pump's potassium uptake, combined with the high intracellular potassium concentration, puts K⁺ inside the cell at a concentration above its electrochemical equilibrium for the lumen.\n2. The lumen-negative potential created by ENaC pulls positively charged K⁺ out of the cell into the tubular fluid.\n3. ROMK and BK channels provide the apical exit route.\n\nSo the same aldosterone-driven sodium reabsorption that conserves sodium also drives potassium excretion, through the electrical gradient and the pump-driven potassium loading.\n\n## Step 5: Connecting to blood pressure\n\n- More sodium reabsorbed → less sodium in the urine → sodium balance becomes positive\n- Osmotic water follows the sodium → extracellular fluid (ECF) volume expands\n- Higher ECF volume → higher venous return and stroke volume → higher cardiac output\n- Volume expansion also suppresses renin, so the renin-angiotensin system does not counteract the change\n- Over time, aldosterone's direct vascular effects (fibrosis, endothelial dysfunction, sympathetic activation) increase total peripheral resistance\n\nTogether, these raise blood pressure.\n\n## Step 6: Connecting to potassium\n\n- Sodium reabsorption creates a lumen-negative potential\n- That potential, plus pump-driven intracellular potassium, pushes K⁺ into the urine\n- Serum potassium falls when urinary losses exceed intake and the shift of potassium into cells\n\nThis is why the hypokalemia is a downstream consequence of the same sodium transport. It is not a separate effect.\n\n## Summary\n\nAldosterone → MR activation → SGK1 and Nedd4-2 inhibition → more ENaC, Na⁺/K⁺-ATPase, and ROMK → increased Na⁺ reabsorption and K⁺ secretion. Sodium retention expands ECF volume and raises cardiac output and resistance, which raises blood pressure. Potassium secretion, driven by the same transport and electrical gradient, lowers serum potassium."
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "When an explanation feels superficial, ask the chatbot to connect the relevant anatomy, physiology, and clinical findings.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Reference: Endocrine Society Primary Aldosteronism Guideline, 2025 [2].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2–3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The table works. For the first time the causes sit side by side. Then Alex reaches the row for primary aldosteronism and stops. Too much aldosterone, high blood pressure, low potassium. Alex has memorized all three and cannot explain how the first produces the other two. On Thursday, someone will ask why."
                },
                {
                  "type": "text",
                  "text": "Alex: \"Why does primary aldosteronism cause hypertension and hypokalemia?\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "md",
                  "text": "Both findings come from aldosterone's action on the distal nephron, mainly the collecting duct. Aldosterone binds mineralocorticoid receptors in principal cells and increases sodium reabsorption and potassium excretion.\n\n## Why it causes hypertension\n\n1. **Sodium retention:** Aldosterone increases expression and activity of the epithelial sodium channel (ENaC) on the luminal membrane and the basolateral Na⁺/K⁺-ATPase. More sodium is reabsorbed from the tubular fluid into the blood.\n2. **Water follows:** Osmotic water reabsorption increases, so extracellular fluid volume expands.\n3. **Higher blood pressure:** Expanded volume raises venous return and cardiac output, and it increases peripheral resistance over time.\n4. **Renin suppression:** The volume expansion suppresses renin, so patients typically have a high aldosterone level with a low renin level. This pattern is the basis for the aldosterone-to-renin ratio screen. Unlike renin-driven hypertension, this combination does not respond to the usual renin-angiotensin cues, which is why it is \"autonomous.\"\n5. **Direct vascular effects:** Aldosterone also promotes vascular inflammation, fibrosis, endothelial dysfunction, and increased sympathetic activity. These effects add to the pressure elevation and contribute to target-organ damage such as left ventricular hypertrophy and arterial stiffness, which can occur even when the blood pressure is only moderately elevated.\n\n## Why it causes hypokalemia\n\n1. **Potassium secretion:** In the same principal cells, aldosterone increases the apical ROMK potassium channel and the basolateral Na⁺/K⁺-ATPase. Potassium moves into the tubular lumen as sodium moves out of it, so the sodium gain comes with a potassium loss.\n2. **Higher distal flow:** Sodium retention in the proximal tubule and loop shifts the balance toward the distal segment, where the exchange happens, which increases the potassium loss.\n3. **Intracellular shift:** Increased Na⁺/K⁺-ATPase activity pumps potassium into cells, which can lower serum potassium further.\n\nThe result is potassium wasting in the urine, which is why serum potassium falls.\n\n## Consequences of the hypokalemia\n\n- Muscle weakness, cramps, fatigue, and in severe cases paralysis\n- Arrhythmias, especially when combined with cardiac hypertrophy\n- Polyuria and nocturia, because hypokalemia impairs urinary concentrating ability\n- Metabolic alkalosis, because aldosterone also stimulates H⁺ secretion in intercalated cells\n\n## Important caveat\n\nHypokalemia is **not universal**. Many patients with primary aldosteronism are normokalemic, and some have a normal potassium level even while on potassium-wasting drugs. The absence of hypokalemia does not rule out the disease. This is why the screening test is based on the aldosterone-to-renin ratio and not on potassium alone.",
                  "note": "Module authors’ note: more flow through the distal nephron does increase potassium loss. The reply’s link from sodium retention upstream to that extra flow is wrong."
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Every sentence in the reply is clear. Alex closes the window, tries to say the mechanism out loud and gets stuck at how potassium falls."
                },
                {
                  "type": "text",
                  "text": "To check the AI’s answer, see: Endocrine Society, 2025 [2].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "When an explanation does not stick",
            "explanation": "#### Recognition is different from understanding\n\nAn explanation can feel clear while you read it and disappear when you try to give it yourself. Test this by closing the reply and saying it aloud. Ask about the first step you cannot explain.\n\n#### Ask for the whole chain\n\nPhysiology connects a signal to a finding in a patient. Ask which receptor the signal activates, how the cell changes what it transports and what you would measure in blood or urine.\n\n#### Worked example with aldosterone\n\nAldosterone is released by the adrenal cortex, mainly in response to angiotensin II and to a high potassium level. In principal cells of the collecting duct it binds the mineralocorticoid receptor, which changes which genes the cell expresses. One result is that more sodium channels (ENaC) sit on the cell surface. More sodium therefore enters the cell from the tubule, and the sodium-potassium pump on the other side moves it into the tissue fluid around the cell. When aldosterone is in excess, the body keeps more sodium, which can expand extracellular volume and raise blood pressure. Sodium uptake also makes the fluid in the tubule more negative. This draws potassium into the tubule through potassium channels such as ROMK [6]. The patient can therefore have high blood pressure with low potassium.\n\n#### Check yourself\n\nIn aldosterone excess, predict how spironolactone, which blocks the mineralocorticoid receptor, changes blood pressure and potassium. Check your prediction against the guideline [2].",
            "application": "",
            "terms": [
              [
                "Principal cell",
                "collecting duct cell that takes up sodium and secretes potassium"
              ],
              [
                "ENaC",
                "epithelial sodium channel, the way sodium enters that cell from the tubule"
              ],
              [
                "Na⁺/K⁺-ATPase",
                "pump that moves sodium out of the cell and potassium in"
              ],
              [
                "ROMK",
                "renal outer medullary potassium channel, a route for potassium into the urine"
              ],
              [
                "SGK1",
                "serum- and glucocorticoid-regulated kinase 1, an enzyme that the cell makes more of under aldosterone"
              ],
              [
                "Nedd4-2",
                "protein that tags ENaC for removal from the cell surface"
              ]
            ]
          }
        },
        {
          "id": "education-scene-3",
          "title": "When AI Sounds Confident but Is Wrong",
          "intro": "The chatbot claims normal potassium makes primary aldosteronism very unlikely. Alex remembers a different message from the lecture.",
          "questions": [
            {
              "id": "education-3-1",
              "question": "What should Alex do next?",
              "choices": [
                {
                  "text": "Keep the explanation provisionally, and check it against another chatbot’s answer before changing the study notes.",
                  "feedback": "Agreement between models does not independently verify the claim. Check the clinical reference itself."
                },
                {
                  "text": "Ask the chatbot for a guideline citation, and use the revised answer once it supplies a plausible reference.",
                  "feedback": "A plausible reference can be fabricated or fail to support the claim. Open it and check the relevant recommendation."
                },
                {
                  "text": "Check the potassium claim in a reliable clinical reference, then ask the chatbot to explain the correction.",
                  "feedback": "This verifies the specific disputed claim before using the model to work through the corrected reasoning."
                },
                {
                  "text": "Set this reply aside, and use a different chatbot’s explanation to rebuild the notes from the beginning.",
                  "feedback": "Switching tools does not resolve the disputed claim. The replacement still needs source verification."
                }
              ],
              "correct": 2,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Verification step",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex consults the 2025 Endocrine Society guideline on primary aldosteronism [2].",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The guideline emphasizes that hypokalemia is not required for primary aldosteronism and recommends screening using aldosterone and renin measurements, with interpretation of the aldosterone-to-renin ratio [2].",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The guideline also highlights that low potassium can suppress aldosterone and potentially contribute to a false-negative screen [2].",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The professor was right. Alex takes the guideline back to the chatbot."
                },
                {
                  "type": "text",
                  "text": "\"The 2025 Endocrine Society guideline indicates that primary aldosteronism can occur without hypokalemia. Revise your previous explanation and explain why normal potassium does not exclude the diagnosis.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Corrected AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "You're right—my previous statement was incorrect. Normal serum potassium does not exclude primary aldosteronism.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Although aldosterone increases potassium secretion in the distal nephron, many patients with primary aldosteronism have normal potassium at presentation. Hypokalemia tends to appear in more severe or longstanding disease, so it is a helpful clinical clue when present, but it is neither necessary nor sufficient to establish or rule out the diagnosis.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Accordingly, primary aldosteronism should still be considered in hypertensive patients with normal serum potassium, particularly those with resistant hypertension, severe blood pressure elevation, an adrenal incidentaloma, or a suggestive family history. Biochemical screening relies on measuring serum aldosterone and plasma renin (activity or concentration) and interpreting the aldosterone-to-renin ratio, while keeping in mind that uncorrected hypokalemia can itself suppress aldosterone release and cause false-negative screening results.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Additional teaching point",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Even when an AI provides a convincing-looking article title, author list, or quotation, students should confirm that the source exists and actually supports the claim.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Verify statements that are absolute, surprising or inconsistent with reliable sources.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Reference: Endocrine Society Primary Aldosteronism Guideline, 2025 [2].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2–3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Tuesday. The mechanism finally holds together, and Alex has started to trust the chatbot. While revising, Alex asks it one more thing."
                },
                {
                  "type": "text",
                  "text": "Alex: \"What clinical findings should make me suspect primary aldosteronism?\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Primary aldosteronism classically presents with the triad of hypertension, hypokalemia, and metabolic alkalosis. Patients may also report nonspecific symptoms related to low potassium, such as muscle weakness, fatigue, cramping, or polyuria.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Because excess aldosterone directly drives renal potassium wasting in the collecting duct, patients with primary aldosteronism will have low serum potassium. Therefore, normal potassium levels make primary aldosteronism very unlikely, and clinicians generally reserve biochemical screening for patients who present with unexplained hypokalemia alongside hypertension.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex has already copied the second paragraph into the study notes when something nags. In the lecture, the professor said that many patients with primary aldosteronism have normal potassium. One of them is wrong, and the chatbot did not sound the least bit unsure."
                },
                {
                  "type": "text",
                  "text": "To check the AI’s answer, see: Endocrine Society, 2025 [2].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Check a claim that sounds certain",
            "explanation": "#### Why errors look convincing\n\nA fluent reply can contain claims the tool has not verified. It can also invent a reference, a dose or a guideline sentence that looks real.\n\n#### When to stop and check\n\nCheck any claim that you will act on or memorize. Be especially careful when a claim contradicts physiology you already know, gives an exact figure without a source, uses “always” or “never”, or cites a paper you cannot find in an index such as PubMed. A reply with none of these signs can still be wrong.\n\n#### How to check\n\nIsolate the single claim. Then look it up somewhere that does not depend on the chatbot, such as a current guideline, a textbook or your course material. For a cited paper, confirm that the paper exists and that it says what the reply says. Asking the same chatbot whether it is sure does not count as a check, because it can repeat the error or abandon a correct statement to agree with you.\n\n#### Work through the correction\n\nOnce you have the right fact, tell the model what your source says and ask it to explain the mechanism again. Check the new explanation against your source before you update your notes.",
            "application": ""
          }
        },
        {
          "id": "education-scene-4",
          "title": "Using AI to Test Understanding",
          "intro": "Reading the explanations feels familiar. Alex wants to find out whether they can recall and apply the material without seeing the answer first.",
          "questions": [
            {
              "id": "education-4-1",
              "question": "Which prompt would be most useful for exam preparation?",
              "choices": [
                {
                  "text": "Give me a concise case-based review, with a worked explanation after each vignette and a final summary of patterns.",
                  "feedback": "Worked examples can help learning, but this reveals explanations before Alex attempts retrieval.",
                  "reply": {
                    "prompt": "Give me a concise case-based review, with a worked explanation after each vignette and a final summary of patterns.",
                    "text": "# Case-Based Review: Secondary Hypertension\n\n## Case 1: Hypertension with low potassium\n\n**Vignette:** A 32-year-old woman was diagnosed with hypertension at age 30. Her BP is 168/98 mmHg on two medications, and she takes no diuretics. Her serum potassium is 3.1 mmol/L, and her creatinine is normal.\n\n**Worked explanation:**\n- **Red flags:** Onset before age 30, resistance to two drugs, and unexplained hypokalemia.\n- **Leading diagnosis:** Primary aldosteronism. Aldosterone drives sodium retention, which raises BP, and potassium wasting, which lowers serum potassium.\n- **Next step:** Measure the aldosterone-to-renin ratio (ARR). Correct the potassium first and review medications that interfere with the test, such as spironolactone, ACE inhibitors, and ARBs. A high aldosterone level with suppressed renin (high ARR) is suggestive.\n- **Confirmation:** Use a confirmatory test (saline suppression, oral sodium loading, or captopril challenge).\n- **Localization:** Adrenal CT. Adrenal venous sampling is used if she is a surgical candidate, to distinguish unilateral adenoma from bilateral hyperplasia.\n- **Treatment:** Unilateral adenoma is treated with adrenalectomy. Bilateral disease is treated with a mineralocorticoid receptor antagonist such as spironolactone or eplerenone.\n\n**Key point:** Normokalemia does not exclude primary aldosteronism. Screen anyone with resistant or early-onset hypertension.\n\n---\n\n## Case 2: Episodic headache, sweating, and palpitations\n\n**Vignette:** A 45-year-old man presents with episodes of pounding headache, profuse sweating, palpitations, and pallor lasting about 20 minutes. During episodes, his BP reaches 220/120 mmHg. Between episodes, his BP is 150/90 mmHg. He takes no medications.\n\n**Worked explanation:**\n- **Pattern:** The triad of headache, sweating, and palpitations with paroxysmal hypertension strongly suggests a catecholamine-secreting tumor.\n- **Diagnosis:** Measure plasma free metanephrines or 24-hour urine fractionated metanephrines. Plasma free metanephrines have high sensitivity and are preferred when the pretest probability is high.\n- **Localization:** CT or MRI of the abdomen and pelvis.\n- **Genetics:** About 30–40% of cases are hereditary, so genetic testing is recommended.\n- **Preoperative management:** Start alpha blockade (phenoxybenzamine or doxazosin) first. Add beta blockade only after alpha blockade is established. Starting a beta blocker first can cause unopposed alpha stimulation and a hypertensive crisis.\n- **Medications to avoid:** Metoclopramide, glucagon, and some tricyclic antidepressants can trigger crises. Some drugs, including tricyclics and labetalol, can also cause false-positive metanephrine results.\n\n**Key point:** Paroxysmal symptoms with hypertension point to pheochromocytoma. Alpha blockade always comes before beta blockade.\n\n---\n\n## Case 3: Resistant hypertension with declining kidney function\n\n**Vignette:** A 66-year-old man with a 40-pack-year smoking history and peripheral arterial disease has hypertension that is uncontrolled on three drugs, including a diuretic. He has a systolic abdominal bruit. His creatinine rose from 1.2 to 2.1 mg/dL after starting an ACE inhibitor. On renal ultrasound, the left kidney measures 8.5 cm and the right kidney 10.5 cm.\n\n**Worked explanation:**\n- **Pattern:** Resistant hypertension, a renal asymmetry of more than 1.5 cm, an abdominal bruit, and a sharp creatinine rise after an ACE inhibitor all point to renal artery stenosis.\n- **Mechanism:** The stenosis reduces perfusion to the kidney, which activates the renin-angiotensin system. ACE inhibition removes the efferent arteriolar constriction that maintains glomerular filtration, so creatinine rises. This effect is most pronounced with bilateral stenosis or stenosis of a solitary functioning kidney.\n- **Diagnosis:** Renal artery duplex ultrasound, followed by CT angiography or MR angiography.\n- **Management:** Stop or reduce the ACE inhibitor, and monitor creatinine and potassium. Intensify medical therapy with risk-factor control (statin, antiplatelet, smoking cessation). For most patients with atherosclerotic stenosis, the CORAL trial found that adding stenting to optimal medical therapy did not reduce cardiovascular events or kidney outcomes. Revascularization is reserved for selected patients, such as those with flash pulmonary edema or rapidly declining kidney function.\n\n**Key point:** An ACE inhibitor-associated creatinine rise is a clue to renal artery stenosis. It is not always a reason to abandon the drug.\n\n---\n\n## Case 4: Central obesity, weakness, and hypertension\n\n**Vignette:** A 34-year-old woman has a 15 kg weight gain over a year, mainly central, with facial rounding, violaceous abdominal striae, and proximal muscle weakness. She has new hypertension (154/96 mmHg), fasting glucose of 132 mg/dL, and potassium of 3.2 mmol/L. She takes no exogenous steroids.\n\n**Worked explanation:**\n- **Pattern:** Central obesity, moon facies, purple striae, proximal weakness, hypertension, and hyperglycemia are the classic features of Cushing syndrome.\n- **Screening:** Options include late-night salivary cortisol (two samples), 24-hour urinary free cortisol, or a 1 mg overnight dexamethasone suppression test. Confirm an abnormal screen with a second test.\n- **Differentiation:** Measure ACTH. A high ACTH points to a pituitary (Cushing disease) or ectopic source. A low ACTH points to an adrenal cause. Pituitary MRI and imaging of the adrenals or chest are then used as needed.\n- **Mechanism of hypokalemia:** Excess cortisol saturates mineralocorticoid receptors. Because cortisol is present at much higher concentrations than aldosterone, it drives sodium retention and potassium loss.\n\n**Key point:** Hypokalemia with hypertension and hyperglycemia should prompt a search for Cushing syndrome. The ACTH level is the key step in localizing the source.\n\n---\n\n## Summary of Patterns\n\n| Clue | Most likely cause | Key test |\n|---|---|---|\n| Early-onset or resistant HTN with hypokalemia | Primary aldosteronism | Aldosterone-to-renin ratio |\n| Paroxysmal headache, sweating, palpitations | Pheochromocytoma | Plasma or urine metanephrines |\n| Flank bruit, renal asymmetry, creatinine rise on ACE inhibitor | Renal artery stenosis | Renal artery duplex, CTA or MRA |\n| Central obesity, striae, proximal weakness, hyperglycemia | Cushing syndrome | Cortisol screen, then ACTH |\n| Snoring, witnessed apneas, daytime sleepiness, resistant HTN | Obstructive sleep apnea | Polysomnography |\n| Hypertension after NSAIDs, decongestants, or contraceptives | Drug-induced | Medication review |\n\n**Overarching principles:**\n1. **Suspect secondary causes** when hypertension begins before age 30 or after age 55–60, is resistant to three drugs, or is accompanied by hypokalemia or target-organ damage.\n2. **Look for the clinical syndrome first.** Each secondary cause has a characteristic clinical picture that guides which test to order.\n3. **Correct or exclude confounders** before testing. Hypokalemia and interfering medications can produce false results.\n4. **Treat the cause when possible.** Adrenalectomy, tumor resection, or stopping an offending drug can cure or substantially improve hypertension."
                  }
                },
                {
                  "text": "Give me ten clinical vignettes with a separate answer key, so I can attempt the set before reviewing explanations.",
                  "feedback": "This supports recall, but does not provide feedback between attempts or adjust the next question to Alex’s reasoning.",
                  "reply": {
                    "prompt": "Give me ten clinical vignettes with a separate answer key, so I can attempt the set before reviewing explanations.",
                    "text": "Here are ten vignettes. Each ends with a question. The answer key is at the end, after a line break, so you can attempt the set first.\n\n---\n\n**Vignette 1**\nA 32-year-old woman is referred for hypertension, with BP 168/102 mmHg at her clinic visit. She reports episodes of pounding headache, sweating, and palpitations that come on suddenly. The episodes last about 20 minutes and are sometimes triggered by bending over or by abdominal pressure during a physical exam. Between episodes, she is well. Her mother had a similar presentation in her 40s.\n*What is the most likely diagnosis, and what is the best initial test?*\n\n**Vignette 2**\nA 47-year-old man has hypertension that is difficult to control. His BP is 162/98 mmHg on three medications: amlodipine, lisinopril, and hydrochlorothiazide. Lab work shows a serum potassium of 3.1 mmol/L. He reports no vomiting, diarrhea, or laxative use. His 24-hour urine potassium is inappropriately high.\n*What is the most likely cause, and what screening test should be ordered first?*\n\n**Vignette 3**\nA 28-year-old woman presents with weight gain concentrated in her face and trunk, a \"buffalo hump,\" and new purple striae on her abdomen. She has a BP of 152/96 mmHg, a random glucose of 186 mg/dL, and easy bruising. She takes no medications.\n*What is the most likely diagnosis, and what is an appropriate screening test?*\n\n**Vignette 4**\nA 66-year-old smoker with diffuse atherosclerosis has hypertension and a 2-year history of poorly controlled BP. Examination reveals an abdominal bruit heard in the epigastrium. He was started on an ACE inhibitor 2 weeks ago, and his serum creatinine has risen from 1.1 to 1.9 mg/dL. His potassium is 5.4 mmol/L.\n*What is the most likely diagnosis, and what is the next step?*\n\n**Vignette 5**\nA 17-year-old boy is evaluated for hypertension found during a sports physical. His BP is 158/92 mmHg in the right arm and 110/68 mmHg in the right leg. Femoral pulses are weak and delayed compared with the radial pulses. He has no other complaints.\n*What is the most likely diagnosis, and what imaging study should be done?*\n\n**Vignette 6**\nA 52-year-old man with a BMI of 36 has hypertension that is uncontrolled on four medications. His bed partner reports loud snoring with witnessed pauses in breathing. He wakes with headaches most mornings and feels sleepy during the day.\n*What is the most likely underlying cause, and what test confirms it?*\n\n**Vignette 7**\nA 34-year-old woman has been taking a combined oral contraceptive for 3 years. Her BP was normal at her last visit, but she now reports headaches. Today her BP is 146/94 mmHg. She has no other medical problems and does not smoke.\n*What is the most likely cause, and what is the most appropriate management?*\n\n**Vignette 8**\nA 61-year-old man with osteoarthritis takes ibuprofen 600 mg three times daily for knee pain. He was recently found to have BP of 158/96 mmHg on two visits. His serum creatinine has risen from 1.0 to 1.4 mg/dL over 3 months.\n*What is the most likely contributor to his hypertension, and what should be changed first?*\n\n**Vignette 9**\nA 35-year-old woman reports 3 months of palpitations, heat intolerance, unintentional weight loss, and a fine tremor. On exam, she has a heart rate of 112 bpm, a BP of 150/58 mmHg, and bilateral proptosis. She has a diffuse goiter.\n*What is the most likely diagnosis, and what labs should be ordered first?*\n\n**Vignette 10**\nA 30-year-old man is brought to the emergency department with chest pain, agitation, and a BP of 214/122 mmHg. He has dilated pupils and diaphoresis. His friend says he \"used something\" at a party earlier that evening. His urine drug screen is pending.\n*What is the most likely cause of his hypertension, and what is the initial treatment of choice?*\n\n---\n\n## Answer Key\n\n**1. Pheochromocytoma (catecholamine-secreting tumor).** Paroxysmal headache, sweating, and palpitations with pressure triggers suggest excess catecholamines. The family history raises the possibility of a hereditary syndrome such as MEN2 or VHL. *Test:* plasma free or urinary fractionated metanephrines. Imaging follows if results are positive.\n\n**2. Primary aldosteronism.** Resistant hypertension with hypokalemia and no GI losses suggests mineralocorticoid excess, and the high urinary potassium points to renal potassium wasting. The diuretic is a confounder, but the pattern is still suspicious. *Test:* aldosterone-to-renin ratio (ideally after correcting potassium and, if possible, stopping interfering drugs). Confirmatory testing and adrenal imaging follow.\n\n**3. Cushing syndrome.** Central obesity, moon facies, buffalo hump, striae, hypertension, hyperglycemia, and bruising are classic findings. *Screen:* 1 mg overnight dexamethasone suppression test, late-night salivary cortisol, or 24-hour urinary free cortisol. Note that exogenous steroids are a common cause, so medication history matters.\n\n**4. Renovascular disease (renal artery stenosis)**, most likely atherosclerotic in a smoker with diffuse vascular disease. The abdominal bruit and the sharp creatinine rise after starting an ACE inhibitor (hemodynamic dependence of GFR on efferent arteriolar tone) strongly suggest bilateral or solitary-functioning-kidney stenosis. *Next step:* stop or hold the ACE inhibitor, and order renal artery imaging (duplex ultrasound, CT angiography, or MR angiography). Hyperkalemia and renal dysfunction also need management.\n\n**5. Coarctation of the aorta.** Upper-extremity hypertension with lower-extremity hypotension, weak femoral pulses, and a young age all point to this. *Imaging:* echocardiography for initial assessment, with CT or MR angiography to define the anatomy.\n\n**6. Obstructive sleep apnea.** Obesity, loud snoring, witnessed apneas, morning headaches, daytime sleepiness, and resistant hypertension make OSA the most likely cause. *Test:* polysomnography (in-lab or validated home sleep study).\n\n**7. Combined oral contraceptive–induced hypertension.** Estrogen-related BP elevation is common and often appears after months to years of use. *Management:* discontinue the estrogen-containing contraceptive, recheck BP, and switch to a non-estrogen method (for example, a progestin-only or copper IUD). Most patients improve after stopping. Persistent hypertension needs further evaluation.\n\n**8. NSAID-associated hypertension and kidney injury.** Chronic high-dose NSAIDs cause sodium retention and impair the vasodilatory prostaglandins that support renal blood flow. *First step:* stop the NSAID and switch to acetaminophen, topical NSAIDs, or other non-NSAID options. Recheck BP and creatinine.\n\n**9. Graves disease.** Hyperthyroid symptoms, a diffuse goiter, and exophthalmos point to Graves. The widened pulse pressure (systolic elevated, diastolic lowered) fits hyperthyroidism. *Labs:* TSH (suppressed), free T4 and/or free T3 (elevated), and TSH receptor antibodies (TRAb) to confirm the etiology.\n\n**10. Sympathomimetic (cocaine or amphetamine) toxicity.** The agitation, mydriasis, diaphoresis, and extreme BP with chest pain fit acute sympathomimetic toxicity. *Initial treatment:* benzodiazepines first-line for agitation and sympathetic activation, plus a vasodilator (such as nitroglycerin) or calcium channel blocker for chest pain or severe hypertension. Pure beta-blockers are avoided because of the risk of unopposed alpha-adrenergic vasoconstriction, though labetalol is sometimes used with caution. Confirm with urine drug screen."
                  }
                },
                {
                  "text": "Give me one vignette at a time. Wait for my reasoning, give feedback, then adjust the next question’s difficulty.",
                  "feedback": "This builds in an attempt, targeted feedback and an opportunity to use that feedback in the next case.",
                  "reply": {
                    "prompt": "Give me one vignette at a time. Wait for my reasoning, give feedback, then adjust the next question’s difficulty.",
                    "text": "Sure. I'll give you one vignette at a time, wait for your reasoning, give feedback, and then adjust the next one.\n\n**Vignette 1**\n\nA 34-year-old woman comes to clinic for evaluation of hypertension. Her blood pressure is 168/102 mmHg on repeat measurements. She has no known medical history and takes no medications. She reports episodes over the past several months of pounding headaches, sweating, and palpitations that come on suddenly and then resolve. Her physical exam is otherwise unremarkable.\n\nWhat is the most likely secondary cause of her hypertension, and what would you order first to test for it? Walk me through your reasoning, including which features of the history point you toward it."
                  }
                }
              ],
              "correct": 2,
              "multi": false,
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2–3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Wednesday. Alex scrolls through the notes and everything looks familiar, which is comforting and proves nothing. Recognizing a diagnosis on a slide is easy. Pulling it out of your own head while a tutor waits is the part that counts. Alex decides to find out tonight, before the group does."
                }
              ],
              "after": []
            },
            {
              "id": "education-4-2",
              "question": "Choose the best answer for this case.",
              "choices": [
                {
                  "text": "Pheochromocytoma. Measure plasma free metanephrines",
                  "feedback": "A reasonable secondary cause to consider, but the supplied pattern is better matched by aldosterone excess."
                },
                {
                  "text": "Primary aldosteronism. Measure aldosterone and renin",
                  "feedback": "The case supports investigating primary aldosteronism with aldosterone and renin and interpreting their ratio in the appropriate testing context."
                },
                {
                  "text": "Renovascular hypertension. Arrange renal artery imaging",
                  "feedback": "This is another secondary cause, but the supplied findings favor an initial biochemical evaluation for aldosterone excess."
                },
                {
                  "text": "Cushing syndrome. Assess cortisol with a screening test",
                  "feedback": "Cortisol excess belongs in the wider differential, but it is less supported by the findings supplied in this vignette."
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Alex: \"Primary aldosteronism, and I would screen with serum aldosterone, plasma renin, and the aldosterone-to-renin ratio (while noting the low potassium).\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Correct. Resistant hypertension combined with unprovoked hypokalemia (3.1 mmol/L without diuretics or GI losses) and high-normal sodium strongly raises suspicion for primary aldosteronism.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The appropriate initial biochemical screen is paired measurement of morning serum aldosterone and plasma renin (renin activity or direct renin concentration) to calculate the aldosterone-to-renin ratio (ARR). One practical nuance: because hypokalemia can suppress aldosterone secretion and produce a false-negative screen, potassium should be corrected before or alongside testing when interpreting borderline results.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Ask it to challenge your understanding, withhold answers, provide targeted feedback, and adapt questions to your knowledge gaps.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "References: Jones et al., 2025 [1]; Endocrine Society, 2025 [2].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Alex: \"Give me one clinical vignette on secondary hypertension at a time. Wait for my answer before giving the explanation, and then give targeted feedback.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI-generated practice question",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "A 38-year-old woman presents with hypertension that remains elevated despite treatment with multiple antihypertensive medications.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Her blood pressure is 162/96 mmHg.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Laboratory investigations show:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Sodium: 143 mmol/L",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Potassium: 3.1 mmol/L",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Creatinine: 72 µmol/L",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "She denies vomiting or diarrhea and is not currently taking a diuretic.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Question: Which diagnosis should be particularly high on your differential, and what biochemical screening test would be appropriate?",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "To check the AI’s answer, see: Endocrine Society, 2025 [2].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Test yourself",
            "explanation": "#### Recall and spaced practice\n\nRereading makes a page familiar, and familiarity feels like knowing. Try answering from memory before you check the source, and come back to the same questions on later days. Retrieving an answer and revisiting it later both help students remember it, as the US Institute of Education Sciences guide Organizing Instruction and Study to Improve Student Learning recommends [5].\n\n#### Set up the exercise\n\nAsk for one question at a time and tell the model to wait. Write your answer and your reason before you see any explanation. Then ask for feedback on the reasoning as well as the answer, and ask for the next question to be harder if you were right or to revisit the idea if you were wrong.\n\n#### Read your mistakes\n\nCompare your written reasoning with the worked answer. Ask the model to explain the first step where they differ, and then check that explanation.\n\n#### Choose the tool\n\nNotebookLM makes flashcards and quizzes from the documents you upload, and its Learning Guide asks probing questions about them [4]. It suits practice that should stay close to your lectures. A general chatbot can invent cases that go beyond your notes, which is useful for applying ideas, but you should check the clinical details against a reference. Do not upload patient information to either one.",
            "application": ""
          }
        },
        {
          "id": "education-scene-5",
          "title": "AI as a Clinical Reasoning Partner",
          "intro": "A 32-year-old man has repeated clinic blood pressures around 165/100 mmHg, potassium 4.2 mmol/L and creatinine 85 µmol/L. He takes no medications and reports no significant symptoms. The chatbot jumps to primary aldosteronism and adrenal imaging.",
          "questions": [
            {
              "id": "education-5-1",
              "question": "What is the most appropriate way for Alex to use AI at this stage?",
              "choices": [
                {
                  "text": "Ask AI to explain the adrenal-imaging pathway and check the proposed steps against a clinical reference.",
                  "feedback": "Checking a pathway is useful, but this accepts the premature focus on an adrenal diagnosis before addressing the differential and missing information.",
                  "reply": {
                    "prompt": "We have a 32-year-old man with clinic BPs around 165/100 mmHg, K 4.2 mmol/L, Cr 85 µmol/L, no medications, and no symptoms. Explain the adrenal-imaging pathway for him.",
                    "text": "For a 32-year-old with sustained hypertension, the adrenal pathway is **biochemical first, imaging second**. Adrenal imaging comes after biochemical confirmation of primary aldosteronism (PA), not as a first-line test.\n\n## 1. Confirm the hypertension\n- Clinic BP can overstate true BP, so confirm with 24-hour ambulatory BP monitoring or home BP readings.\n- Ensure BP is consistently elevated before pursuing secondary causes.\n\n## 2. Screen for primary aldosteronism\nPA is worth screening for in a young patient with BP this high, even with normal potassium. Normokalaemia is common in PA, so K 4.2 does not exclude it.\n\n- **Preconditions:** He takes no medications, which is ideal. Ensure normal potassium (it is) and avoid licorice or other confounders.\n- **Sample:** Draw morning blood, with him seated for 5–15 minutes beforehand.\n- **Measure:** Plasma aldosterone concentration (PAC) and plasma renin activity (PRA) or direct renin concentration (DRC), and calculate the aldosterone-renin ratio (ARR).\n- **Interpret:** A raised PAC with suppressed renin and an ARR above the assay-specific cutoff is a positive screen. Use your laboratory's units and cutoffs.\n\n## 3. Confirmatory testing\nA positive screen needs confirmation, since false positives are common. Options include saline infusion, oral sodium loading, fludrocortisone suppression, or captopril challenge. Choice depends on local availability and patient factors, and the test should be done by or with an endocrinologist.\n\n## 4. Adrenal imaging (only after confirmed PA)\n- **Adrenal-protocol CT** (thin-section, unenhanced) is the usual first imaging study. A unilateral adenoma with low unenhanced attenuation (≤10 HU) suggests a lipid-rich aldosterone-producing adenoma.\n- CT shows anatomy, but it cannot by itself tell you which side is overproducing aldosterone. Incidental nonfunctional nodules are common, especially with age.\n\n## 5. Subtype determination\n- **Adrenal venous sampling (AVS)** is the reference test for lateralisation, deciding between unilateral (surgically curable) and bilateral disease.\n- For patients under about 35 with a clear unilateral lesion and classic features, some guidelines (including the Endocrine Society) accept proceeding to surgery without AVS. Since this patient is normokalaemic, the case is less clear-cut, so AVS is more likely to be needed. This is a specialist decision.\n\n## 6. Don't miss other causes in a young, severely hypertensive patient\n- **Phaeochromocytoma:** Measure plasma free metanephrines or 24-hour urinary fractionated metanephrines. This is important before any adrenal intervention, and it is a common reason for adrenal imaging. Asymptomatic status does not exclude it.\n- **Cushing's syndrome:** Consider if there are clinical features (central obesity, striae, glucose intolerance).\n- **Renal and vascular causes:** Check urinalysis, creatinine/eGFR, and renal ultrasound. Consider renal artery imaging if clinically suggested.\n- **Other contributors:** Sleep apnoea, alcohol, stimulants (including cocaine and amphetamines), NSAIDs, and decongestants.\n- **Baseline assessment:** ECG, lipids, glucose or HbA1c, and assessment for target-organ damage (fundoscopy, urine albumin-to-creatinine ratio, echocardiography if indicated).\n\n## Practical summary\n1. Confirm BP with ABPM or HBPM.\n2. Measure aldosterone, renin, and the ARR in the morning.\n3. Measure metanephrines and screen for other secondary causes.\n4. If PA is confirmed, confirmatory testing follows.\n5. Then adrenal-protocol CT, and AVS for subtype if surgery is being considered.\n\nIdeally, refer to an endocrinology or hypertension service for confirmatory testing and AVS interpretation. Check your local guideline (ESH, ESC, or Endocrine Society, depending on your setting) for the exact ARR cutoffs and age thresholds, since they are updated periodically."
                  }
                },
                {
                  "text": "Ask AI to rank alternatives, identify missing findings and explain what would justify each next investigation.",
                  "feedback": "This keeps the discussion tied to evidence and distinguishes a plausible diagnosis from an established one.",
                  "reply": {
                    "prompt": "We have a 32-year-old man with clinic BPs around 165/100 mmHg, K 4.2 mmol/L, Cr 85 µmol/L, no medications, and no symptoms. Rank the alternative diagnoses, identify missing findings and explain what would justify each next investigation.",
                    "text": "# Differential for Hypertension in a 32-Year-Old Man\n\nClinic BP of about 165/100 mmHg is stage 2 hypertension. Normal potassium and creatinine do not exclude the secondary causes below. Most young adults with this presentation have primary hypertension, but the ranking below reflects which alternatives are most likely and most consequential to exclude.\n\n## Ranked alternatives\n\n1. **Primary aldosteronism.** This is the most common curable secondary cause and is often missed because potassium is normal in about half of cases. Its probability rises with higher BP and stage 2 or greater hypertension.\n2. **Obstructive sleep apnoea.** It is common, underdiagnosed, and often coexists with primary hypertension. It is more likely with obesity, snoring, witnessed apnoeas, or daytime somnolence.\n3. **Renal parenchymal disease** (glomerulonephritis, reflux nephropathy, polycystic kidney disease). Creatinine can be normal early, so urinalysis and albuminuria are needed.\n4. **Substance or medication effects.** Stimulants, anabolic steroids, alcohol excess, NSAIDs, decongestants, and liquorice are all plausible and easy to correct.\n5. **Renovascular hypertension** (fibromuscular dysplasia or atherosclerotic stenosis). This is less common in men under 40 than in young women, but it should be considered if the kidneys are asymmetric or a bruit is present.\n6. **Coarctation of the aorta.** It is rare but important to find in young patients, and it is classically missed.\n7. **Phaeochromocytoma.** It is rare, but it is potentially dangerous and treatable.\n8. **Cushing syndrome.** Look for specific features.\n9. **Thyroid disease** (hyperthyroidism or hypothyroidism).\n10. **Monogenic or rare causes** (Liddle syndrome, glucocorticoid-remediable aldosteronism, 11β-hydroxylase deficiency). These are unlikely with normal potassium and no family history, but a family history of early hypertension or hyperkalaemia would raise them.\n\nAlso consider **white-coat or masked hypertension** and **measurement error** (wrong cuff size, pain, anxiety). These can make the clinic reading misleading.\n\n## Missing findings to obtain\n\n- **Measurements:** height, weight, BMI, waist, neck circumference, and heart rate.\n- **Repeat BP:** several readings, correct cuff size, both arms, and an arm-to-leg comparison.\n- **Examination:** cardiac murmur, radio-femoral delay, renal bruits, palpable kidneys or flank masses, Cushingoid features (striae, bruising, plethora, proximal weakness), thyroid examination, and fundoscopy.\n- **History:**\n  - Sleep history and STOP-BANG score.\n  - Episodes of headache, sweating, and palpitations (pheochromocytoma triad).\n  - Alcohol intake, smoking, recreational drugs, supplements, and steroid use.\n  - Family history of hypertension, early cardiovascular disease, stroke, renal disease, polycystic kidneys, or unexplained hypokalaemia or hyperkalaemia.\n  - Symptoms of target-organ damage (chest pain, dyspnoea, visual change, haematuria, foamy urine).\n- **Baseline tests:** urinalysis, urine albumin-to-creatinine ratio, eGFR, glucose or HbA1c, lipids, TSH, and ECG.\n\n## Investigations and their justification\n\n| Investigation | Justification |\n|---|---|\n| Ambulatory or home BP monitoring | Confirms true hypertension and excludes white-coat effect before extensive testing. |\n| Urinalysis and urine ACR, eGFR | Detects renal disease even with normal creatinine. |\n| Renal ultrasound | Indicated by abnormal urine, CKD, palpable kidneys, or a family history of polycystic kidney disease. |\n| Aldosterone-to-renin ratio | Recommended screening for primary aldosteronism, ideally off interfering drugs with potassium corrected. A positive result needs confirmatory testing and adrenal imaging. |\n| Plasma or urinary metanephrines | Indicated by paroxysmal symptoms, an adrenal mass on imaging, or a suspicious presentation. |\n| 1 mg overnight dexamethasone suppression test, late-night salivary cortisol, or 24-hour urinary free cortisol | Indicated by Cushingoid features, hypokalaemia, unexplained diabetes, or an adrenal mass. |\n| TSH and free T4 | Routine screen for thyroid causes. |\n| Sleep study (polysomnography or home sleep apnoea test) | Indicated by a positive STOP-BANG score, snoring, or obesity. |\n| Echocardiogram and ECG | Assess left ventricular hypertrophy and other target-organ damage, and look for structural cause. |\n| Bilateral arm BP and femoral pulses; CT or MR angiography or echocardiography | Screen for coarctation when there is a BP gradient or radio-femoral delay. |\n| Renal artery Doppler, CT or MR angiography | Indicated by asymmetric kidneys, a bruit, abrupt onset, or resistant hypertension. |\n| Urine drug screen | Indicated by a history suggesting stimulant use. |\n| Genetic testing or steroid profile (e.g., 11-deoxycortisol) | Only if there is a strong family history or a specific clinical clue. |\n\n## Practical points\n\n- A BP of this level without symptoms does not require emergency treatment, but the presence of target-organ damage (retinopathy, LVH, renal impairment, or chest symptoms) changes urgency and management.\n- Potassium and creatinine should be checked again after any change in medication, and the aldosterone-to-renin test should be done with drug interference addressed.\n- If the workup is negative, treat as primary hypertension and reassess cardiovascular risk.\n\nThis is a framework to guide clinical reasoning, not a substitute for clinical judgement. Local guidelines (for example, ESC/ESH or Endocrine Society) should be checked for the specific thresholds and testing sequence."
                  }
                },
                {
                  "text": "Ask AI to select the leading diagnosis and outline confirmatory tests for discussion with the preceptor.",
                  "feedback": "Preceptor discussion matters, but this still narrows the task around a selected diagnosis before examining alternatives and missing evidence.",
                  "reply": {
                    "prompt": "We have a 32-year-old man with clinic BPs around 165/100 mmHg, K 4.2 mmol/L, Cr 85 µmol/L, no medications, and no symptoms. Select the leading diagnosis and outline confirmatory tests for me to discuss with my preceptor.",
                    "text": "## Leading diagnosis: primary (essential) hypertension, stage 2 (ESC grade 2)\n\nClinic readings of about 165/100 mmHg in a 32-year-old with no symptoms and no medications fit primary hypertension, which accounts for most cases in this age group. Normal potassium and creatinine don't exclude a secondary cause, though, so the workup should confirm the diagnosis and screen for the common secondary causes before you settle on it.\n\n## Confirming the diagnosis\n\n- **Out-of-clinic BP:** Ambulatory BP monitoring (ABPM, 24 h) is the preferred confirmation. Daytime mean ≥135/85 mmHg or home mean ≥135/85 mmHg confirms hypertension. ABPM also detects white-coat effects and gives nocturnal patterns, which matter if sleep apnea is suspected.\n- **Repeat clinic readings:** Use a validated device, correct cuff size, seated rest of 5 min, and average at least two readings per visit across two or more visits.\n- **Check for a BP difference between arms, and arm vs. leg BP.** A lower leg BP or delayed femoral pulses suggest coarctation.\n\n## Baseline end-organ and risk assessment\n\n- Urinalysis and urine albumin-to-creatinine ratio (ACR)\n- eGFR (Cr 85 µmol/L is likely normal for a 32-year-old man; confirm with the lab's eGFR)\n- Fasting glucose or HbA1c, fasting lipids\n- TSH\n- 12-lead ECG (LVH, conduction changes)\n- Echocardiography if ECG suggests LVH or if the exam or history warrants it\n- Fundoscopy for retinopathy\n\n## Screening for secondary causes\n\n- **Primary aldosteronism:** Measure the aldosterone-to-renin ratio (ARR). A normal K does not rule it out, and hypokalaemia is absent in many cases. Screening is reasonable here given the severity and young age. Interpret it against the lab's cutoffs and confirm with suppression testing if positive.\n- **Renal parenchymal disease:** Renal ultrasound if proteinuria, haematuria, or abnormal renal function.\n- **Renovascular disease (including fibromuscular dysplasia):** Consider renal artery imaging if there is an abdominal bruit, flank pain, or an unexplained flash pulmonary oedema or abrupt renal function change.\n- **Pheochromocytoma:** Plasma free or urinary fractionated metanephrines if episodic headache, sweating, palpitations, or pallor.\n- **Cushing syndrome:** Look for central obesity, striae, and moon facies; test (e.g., overnight dexamethasone suppression) only if clinically suspected.\n- **Thyroid disease:** Covered by TSH.\n- **Obstructive sleep apnoea:** STOP-BANG questionnaire, with sleep study if positive.\n- **Medications and substances:** Ask about NSAIDs, decongestants, stimulants, cocaine, anabolic steroids, alcohol, and liquorice.\n\n## Points for your preceptor\n\n- Confirm the target threshold and whether to start treatment now or after ABPM.\n- Stage 2 hypertension in a young adult usually warrants pharmacotherapy, often with combination therapy, after confirmation. Discuss the choice of agent with your preceptor.\n- BP of 165/100 without symptoms or target-organ damage is not a hypertensive emergency. Urgent evaluation would be needed for severe readings (≥180/120) with symptoms or signs of organ damage.\n- Check the local guideline you follow (ESC/ESH 2023–2024 or ACC/AHA 2017), since thresholds and ARR screening criteria differ slightly."
                  }
                },
                {
                  "text": "Ask AI to prioritize common hypertension causes and defer endocrine testing until repeat potassium is low.",
                  "feedback": "Normal potassium does not rule out primary aldosteronism. That proposed condition for considering testing is unsupported.",
                  "reply": {
                    "prompt": "We have a 32-year-old man with clinic BPs around 165/100 mmHg, K 4.2 mmol/L, Cr 85 µmol/L, no medications, and no symptoms. Prioritize the common causes of hypertension and leave endocrine testing until a repeat potassium is low.",
                    "text": "For a 32-year-old with clinic BP around 165/100 and no symptoms, the most likely diagnosis is essential hypertension. Secondary causes still need screening, and I'd recommend against deferring the aldosterone-renin ratio (ARR) until potassium is low.\n\n## 1. Confirm the diagnosis and assess severity\n- Repeat clinic readings with a correctly sized cuff, averaging 2–3 readings after 5 minutes of rest.\n- Confirm with ambulatory (ABPM) or home BP monitoring, which also helps assess for white-coat effect and nocturnal patterns.\n- Check for target organ damage: fundoscopy, ECG (LVH), urine albumin-to-creatinine ratio (ACR), and echocardiography if LVH is suspected.\n\n## 2. Baseline labs\n- U&E and eGFR (already partly done), urinalysis for blood and protein\n- Fasting glucose or HbA1c, lipid profile, FBC\n- TSH and calcium\n- Urine ACR\n\n## 3. Screen for common secondary causes, in order of priority\n\n**a. Primary aldosteronism (highest yield)**\n- This is the most common curable secondary cause and is more likely in stage 2 hypertension.\n- Normokalaemia does not exclude it. Many patients with primary aldosteronism have normal potassium, so a normal K 4.2 is not reassuring.\n- Measure plasma aldosterone and renin in the morning after the patient has been seated for 5–15 minutes. Correct any hypokalaemia first and ideally avoid interfering drugs.\n- If the ARR is positive, confirm with a suppression test (e.g., saline infusion or oral salt loading) before imaging or adrenal vein sampling.\n\n**b. Obstructive sleep apnoea**\n- Use the STOP-BANG questionnaire and refer for sleep study if positive.\n\n**c. Renal parenchymal disease**\n- Urinalysis, ACR, and renal ultrasound.\n\n**d. Drugs and substances**\n- Ask about alcohol, stimulants (cocaine, amphetamines), anabolic steroids, NSAIDs, decongestants, and liquorice.\n\n**e. Coarctation of the aorta**\n- Check femoral pulses and arm-leg BP gradient. This is uncommon at 32 but quick to examine.\n\n**f. Less likely, investigate only if clues appear**\n- *Renovascular disease*: Consider renal artery Doppler if there is an abdominal bruit, flash pulmonary oedema, or unexplained renal impairment.\n- *Phaeochromocytoma*: Consider plasma metanephrines if there are paroxysms of headache, sweating, and palpitations.\n- *Cushing syndrome*: Consider if there are typical clinical features.\n- *Thyroid disease*: Covered by TSH.\n\n## 4. Lifestyle and risk assessment\n- Assess salt intake, alcohol, smoking, exercise, sleep, and weight.\n- Calculate cardiovascular risk (e.g., QRISK3 or SCORE2) and check lipids.\n\n## 5. Management once workup is underway\n- For a confirmed diagnosis of stage 2 hypertension without compelling indication, start ACE inhibitor or ARB, or a calcium channel blocker, combined with lifestyle changes. Target BP below 130/80 mmHg where tolerated.\n- If primary aldosteronism is confirmed, a mineralocorticoid receptor antagonist (e.g., spironolactone) is first-line for bilateral disease, or surgery for a unilateral adenoma.\n\nIn summary, start with confirmatory BP monitoring, basic labs, and an ARR now. The ARR does not require hypokalaemia, so waiting for a low potassium risks missing a treatable cause."
                  }
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Alex: \"Help me reason through this case as a medical student. Don't assume a diagnosis. Create a prioritized differential that includes essential and secondary hypertension. Identify important missing history and examination findings, explain how they would change the differential, and distinguish appropriate initial evaluation from specialized investigations. Highlight areas of uncertainty.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "md",
                  "text": "# Differential for Hypertension in a 32-Year-Old Man\n\nClinic BP of about 165/100 mmHg is stage 2 hypertension. Normal potassium and creatinine do not exclude the secondary causes below. Most young adults with this presentation have primary hypertension, but the ranking below reflects which alternatives are most likely and most consequential to exclude.\n\n## Ranked alternatives\n\n1. **Primary aldosteronism.** This is the most common curable secondary cause and is often missed because potassium is normal in about half of cases. Its probability rises with higher BP and stage 2 or greater hypertension.\n2. **Obstructive sleep apnoea.** It is common, underdiagnosed, and often coexists with primary hypertension. It is more likely with obesity, snoring, witnessed apnoeas, or daytime somnolence.\n3. **Renal parenchymal disease** (glomerulonephritis, reflux nephropathy, polycystic kidney disease). Creatinine can be normal early, so urinalysis and albuminuria are needed.\n4. **Substance or medication effects.** Stimulants, anabolic steroids, alcohol excess, NSAIDs, decongestants, and liquorice are all plausible and easy to correct.\n5. **Renovascular hypertension** (fibromuscular dysplasia or atherosclerotic stenosis). This is less common in men under 40 than in young women, but it should be considered if the kidneys are asymmetric or a bruit is present.\n6. **Coarctation of the aorta.** It is rare but important to find in young patients, and it is classically missed.\n7. **Phaeochromocytoma.** It is rare, but it is potentially dangerous and treatable.\n8. **Cushing syndrome.** Look for specific features.\n9. **Thyroid disease** (hyperthyroidism or hypothyroidism).\n10. **Monogenic or rare causes** (Liddle syndrome, glucocorticoid-remediable aldosteronism, 11β-hydroxylase deficiency). These are unlikely with normal potassium and no family history, but a family history of early hypertension or hyperkalaemia would raise them.\n\nAlso consider **white-coat or masked hypertension** and **measurement error** (wrong cuff size, pain, anxiety). These can make the clinic reading misleading.\n\n## Missing findings to obtain\n\n- **Measurements:** height, weight, BMI, waist, neck circumference, and heart rate.\n- **Repeat BP:** several readings, correct cuff size, both arms, and an arm-to-leg comparison.\n- **Examination:** cardiac murmur, radio-femoral delay, renal bruits, palpable kidneys or flank masses, Cushingoid features (striae, bruising, plethora, proximal weakness), thyroid examination, and fundoscopy.\n- **History:**\n  - Sleep history and STOP-BANG score.\n  - Episodes of headache, sweating, and palpitations (pheochromocytoma triad).\n  - Alcohol intake, smoking, recreational drugs, supplements, and steroid use.\n  - Family history of hypertension, early cardiovascular disease, stroke, renal disease, polycystic kidneys, or unexplained hypokalaemia or hyperkalaemia.\n  - Symptoms of target-organ damage (chest pain, dyspnoea, visual change, haematuria, foamy urine).\n- **Baseline tests:** urinalysis, urine albumin-to-creatinine ratio, eGFR, glucose or HbA1c, lipids, TSH, and ECG.\n\n## Investigations and their justification\n\n| Investigation | Justification |\n|---|---|\n| Ambulatory or home BP monitoring | Confirms true hypertension and excludes white-coat effect before extensive testing. |\n| Urinalysis and urine ACR, eGFR | Detects renal disease even with normal creatinine. |\n| Renal ultrasound | Indicated by abnormal urine, CKD, palpable kidneys, or a family history of polycystic kidney disease. |\n| Aldosterone-to-renin ratio | Recommended screening for primary aldosteronism, ideally off interfering drugs with potassium corrected. A positive result needs confirmatory testing and adrenal imaging. |\n| Plasma or urinary metanephrines | Indicated by paroxysmal symptoms, an adrenal mass on imaging, or a suspicious presentation. |\n| 1 mg overnight dexamethasone suppression test, late-night salivary cortisol, or 24-hour urinary free cortisol | Indicated by Cushingoid features, hypokalaemia, unexplained diabetes, or an adrenal mass. |\n| TSH and free T4 | Routine screen for thyroid causes. |\n| Sleep study (polysomnography or home sleep apnoea test) | Indicated by a positive STOP-BANG score, snoring, or obesity. |\n| Echocardiogram and ECG | Assess left ventricular hypertrophy and other target-organ damage, and look for structural cause. |\n| Bilateral arm BP and femoral pulses; CT or MR angiography or echocardiography | Screen for coarctation when there is a BP gradient or radio-femoral delay. |\n| Renal artery Doppler, CT or MR angiography | Indicated by asymmetric kidneys, a bruit, abrupt onset, or resistant hypertension. |\n| Urine drug screen | Indicated by a history suggesting stimulant use. |\n| Genetic testing or steroid profile (e.g., 11-deoxycortisol) | Only if there is a strong family history or a specific clinical clue. |\n\n## Practical points\n\n- A BP of this level without symptoms does not require emergency treatment, but the presence of target-organ damage (retinopathy, LVH, renal impairment, or chest symptoms) changes urgency and management.\n- Potassium and creatinine should be checked again after any change in medication, and the aldosterone-to-renin test should be done with drug interference addressed.\n- If the workup is negative, treat as primary hypertension and reassess cardiovascular risk.\n\nThis is a framework to guide clinical reasoning, not a substitute for clinical judgement. Local guidelines (for example, ESC/ESH or Endocrine Society) should be checked for the specific thresholds and testing sequence."
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "When the tutor comes back around, Alex does not offer a single diagnosis. Alex offers a ranked list, the questions that would reorder it and the first tests. “Good,” the tutor says. “What would you ask him first?” On Monday night Alex had a pile of causes. Now there is a way through them.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "In clinical settings, follow institutional policies on AI use, confidentiality and supervision, and keep identifiable patient information out of unapproved AI systems.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "References: Jones et al., 2025 [1]; Endocrine Society, 2025 [2]; Carey et al., 2018 [3].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2–3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Thursday. The case is a 32-year-old man who came in for a routine visit and left with a problem. He feels well. He takes no medication. His blood pressure is high every time it is measured in clinic."
                },
                {
                  "type": "text",
                  "text": "Repeated clinic blood pressures around 165/100 mmHg",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Potassium: 4.2 mmol/L",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Creatinine: 85 µmol/L",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "“What’s your differential and what do you still need to know?” the tutor asks. Six people look at their laptops. Alex jots down two possibilities, then types the case, a teaching case with no real patient, into the chatbot."
                },
                {
                  "type": "text",
                  "text": "Alex: \"We have a 32-year-old man with clinic BPs around 165/100 mmHg, K 4.2 mmol/L, Cr 85 µmol/L, no medications, and no symptoms. What is the diagnosis and what should we order?\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Based on the patient's young age and markedly elevated blood pressure, primary aldosteronism is the most likely diagnosis—remember that many patients with primary aldosteronism present with normal serum potassium.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The patient should undergo aldosterone-to-renin ratio testing and adrenal CT imaging right away to localize a potential aldosterone-producing adenoma.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "It asks for an aldosterone-to-renin ratio and, in the same breath, sends him to the CT scanner. Alex nearly reads it out. But nobody has asked whether his pressure is also high at home, whether it runs in his family, whether he snores, or what else he uses. The tutor is going to ask all four."
                },
                {
                  "type": "text",
                  "text": "To check the AI’s answer, see: Jones et al., 2025 [1]; Endocrine Society, 2025 [2].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Separate a possibility from a conclusion",
            "explanation": "#### Keep more than one diagnosis open\n\nA few findings fit several conditions. A differential diagnosis lists them and ranks them by how probable each is in this patient and by how much harm a miss would cause. Write your own list first. Then ask the chatbot for alternatives and for the findings that would separate them.\n\n#### High blood pressure that stays high\n\nWork from the common to the rare. First ask whether the pressure was measured correctly, with a suitable cuff, after rest and on more than one occasion, and whether readings at home agree. Next ask whether the patient takes the medication. Then look for substances that raise pressure, including anti-inflammatory drugs, decongestants, some hormones and alcohol, and for untreated sleep apnea. Resistant hypertension means pressure above target despite three drug classes at maximum or maximally tolerated doses, usually a long-acting calcium channel blocker, an ACE inhibitor or angiotensin receptor blocker and a diuretic, or control that requires four or more antihypertensive drugs [3]. Apply the label only after confirming adherence and excluding a white-coat effect with readings outside the clinic.\n\n#### Testing for aldosterone excess\n\nWhere local resources permit, the Endocrine Society suggests screening people with hypertension for primary aldosteronism by measuring aldosterone and renin and their ratio [2]. In this condition aldosterone is high for the level of renin, which is suppressed. Review the patient’s medications, since several blood pressure drugs change the results, and measure potassium along with aldosterone and renin. A normal potassium does not exclude primary aldosteronism. If potassium is low and the screen is negative, correct the potassium and repeat the screen [2].\n\n#### Where the chatbot stops\n\nUse it to widen your list and to ask what result would change your mind. Practice with invented cases. For a real patient, discuss any proposed test or treatment with your supervising clinician and follow the rules for student orders.",
            "application": ""
          }
        }
      ],
      "summary": [
        {
          "type": "text",
          "text": "Say where you are stuck and what output you want.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Check confident claims against a primary source.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Answer before you read the explanation.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Use AI to widen your differential. Then work through it yourself.",
          "heading": false,
          "li": true
        }
      ],
      "references": [
        {
          "title": "Jones DW, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults. Circulation. 2025.",
          "url": "https://doi.org/10.1161/CIR.0000000000001356",
          "abstract": "AIM: The \"2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults\" retires and replaces the \"2017 ACC/AHA/AAPA/ABC/ACPM/AGS/APhA/ASH/ASPC/NMA/PCNA Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults.\" METHODS: A comprehensive literature search was conducted from December 2023 to June 2024 to identify clinical studies, reviews, and other evidence performed on human subjects that were published since February 2015 in English from MEDLINE (through PubMed), EMBASE, the Cochrane Library, the Agency for Healthcare Research and Quality, and other selected databases relevant to this guideline. STRUCTURE: The focus of this clinical practice guideline is to create a living, working document updating current knowledge in the field of high blood pressure aimed at all practicing primary care and specialty clinicians who manage patients with hypertension."
        },
        {
          "title": "Endocrine Society: Primary Aldosteronism clinical practice guideline (2025)",
          "url": "https://doi.org/10.1210/clinem/dgaf284",
          "abstract": "BACKGROUND: Primary aldosteronism (PA), a primary adrenal disorder leading to excessive aldosterone production by one or both adrenal glands, is a common cause of hypertension. It is associated with an increased risk of cardiovascular complications compared with primary hypertension. Despite effective methods for diagnosing and treating PA, it remains markedly underdiagnosed and undertreated. OBJECTIVE: To develop an updated guideline that provides a practical, clinical approach to identifying and managing PA to improve diagnosis rates and encourage targeted treatment. METHODS: The Guideline Development Panel (GDP), composed of a multidisciplinary panel of clinical experts and experts in systemic review methodology, used the Grading of Recommendations, Assessment, Development, and Evaluation (GRADE) approach to define 10 questions related to the diagnosis and treatment of PA. Systematic reviews were conducted for each question. The GDP used the GRADE Evidence to Decision (EtD) framework to consider contextual factors, such as stakeholder values and preferences, costs and required resources, cost-effectiveness, acceptability, feasibility, and the potential impact on health equity. RESULTS: We suggest that all individuals with hypertension be screened for PA by measuring aldosterone and renin and determining the aldosterone to renin ratio, and that subsequent clinical care be guided by the results. We suggest that individuals with PA receive PA-specific therapy, either medical or surgical. In individuals who screen positive for PA, we suggest (1) commencement of PA-specific medical therapy in individuals who do not desire or are not candidates for surgery and in situations where the probability of lateralizing PA (excess aldosterone produced by one adrenal) is low based on screening results; and (2) aldosterone suppression testing in situations when screening results indicate an intermediate probability for lateralizing PA and individualized decision making confirms a desire to pursue eligibility for surgical therapy. In those who test positive by aldosterone suppression testing, and in those in whom screening results show a high probability of lateralizing PA (obviating the need for aldosterone suppression testing), we suggest adrenal lateralization with computed tomography scanning and adrenal venous sampling prior to deciding the treatment approach (medical vs surgical). In all individuals with PA and an adrenal adenoma, we suggest performing a 1-mg overnight dexamethasone suppression test. We suggest the use of mineralocorticoid receptor antagonists (MRAs) over epithelial sodium-channel (ENaC) inhibitors in the medical treatment of PA. We suggest the use of spironolactone over other MRAs, given its lower cost and greater availability; however, all MRAs, when titrated to equivalent potencies, are anticipated to have similar efficacy in treating PA. Thus, MRAs with greater mineralocorticoid receptor specificity and fewer androgen/progesterone receptor-mediated side effects may be preferred in some situations. In individuals receiving MRA therapy, we suggest monitoring renin and, in those whose hypertension remains uncontrolled and renin is suppressed, titrating the MRA to increase renin. CONCLUSION: These recommendations provide a practical framework for the diagnosis and treatment of PA. They are based on currently available literature and take into consideration outcomes that are important to key stakeholders. The goal is to increase identification of individuals with PA and, by initiating PA-specific medical or surgical therapy, improve blood pressure control and reduce PA-associated adverse cardiovascular events. The guidelines also highlight important knowledge gaps in PA diagnosis and management."
        },
        {
          "title": "Carey et al.: Resistant Hypertension, AHA scientific statement (2018)",
          "url": "https://doi.org/10.1161/HYP.0000000000000084",
          "abstract": "Resistant hypertension (RH) is defined as above-goal elevated blood pressure (BP) in a patient despite the concurrent use of 3 antihypertensive drug classes, commonly including a long-acting calcium channel blocker, a blocker of the renin-angiotensin system (angiotensin-converting enzyme inhibitor or angiotensin receptor blocker), and a diuretic. The antihypertensive drugs should be administered at maximum or maximally tolerated daily doses. RH also includes patients whose BP achieves target values on ≥4 antihypertensive medications. The diagnosis of RH requires assurance of antihypertensive medication adherence and exclusion of the \"white-coat effect\" (office BP above goal but out-of-office BP at or below target). The importance of RH is underscored by the associated risk of adverse outcomes compared with non-RH. This article is an updated American Heart Association scientific statement on the detection, evaluation, and management of RH. Once antihypertensive medication adherence is confirmed and out-of-office BP recordings exclude a white-coat effect, evaluation includes identification of contributing lifestyle issues, detection of drugs interfering with antihypertensive medication effectiveness, screening for secondary hypertension, and assessment of target organ damage. Management of RH includes maximization of lifestyle interventions, use of long-acting thiazide-like diuretics (chlorthalidone or indapamide), addition of a mineralocorticoid receptor antagonist (spironolactone or eplerenone), and, if BP remains elevated, stepwise addition of antihypertensive drugs with complementary mechanisms of action to lower BP. If BP remains uncontrolled, referral to a hypertension specialist is advised."
        },
        {
          "title": "Google. 6 ways to use NotebookLM to master any subject. September 8, 2025.",
          "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/notebooklm-student-features/",
          "abstract": "NotebookLM creates flashcards and quizzes from your documents, grounded in your sources. A Learning Guide option asks probing, open-ended questions and helps break problems down step by step."
        },
        {
          "title": "Pashler H (chair). Organizing Instruction and Study to Improve Student Learning. IES practice guide. September 2007.",
          "url": "https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published"
        },
        {
          "title": "Pearce D et al. Collecting duct principal cell transport processes and their regulation. Clin J Am Soc Nephrol. 2015;10:135-146.",
          "url": "https://doi.org/10.2215/CJN.05760513"
        }
      ],
      "background": [
        "Alex has pages of slides, an AI chatbot and three days. Alex can ask the chatbot to organize the slides. The prompt shapes the reply. Alex still has to check it before using it."
      ]
    },
    {
      "id": "scribes",
      "label": "AI Scribes",
      "title": "From patient encounter to clinical note",
      "description": "Alex is on a fourth-year rural elective, and the clinic has a new tool that drafts the note while the doctor talks.",
      "duration": "Estimated 12–15 minutes",
      "sourceTab": "t.ldpzup5a7j34",
      "objectives": [
        "Explain how ambient scribes turn a conversation into a draft note.",
        "Decide whether you may use a scribe in a given placement.",
        "Handle a patient’s questions and decision about the scribe.",
        "Review a draft note against the encounter it came from.",
        "Know who answers for what goes into the record."
      ],
      "scenes": [
        {
          "id": "scribes-scene-1",
          "title": "Can I Use an AI Scribe?",
          "intro": "Alex asks whether they can use the clinic’s ambient scribe. Preceptor agreement is only one part of the answer.",
          "questions": [
            {
              "id": "scribes-1-1",
              "question": "Under UBC's current MD Undergraduate Program guidelines, which statement is most accurate?",
              "choices": [
                {
                  "text": "Year 4 elective use needs preceptor agreement, patient consent and a compliant platform. Separate educational approval is unnecessary.",
                  "feedback": "The stated exception also requires the relevant educational approval. Preceptor agreement and consent do not replace it."
                },
                {
                  "text": "Year 4 elective use needs educational approval and preceptor supervision. Consent can be covered by the clinic’s routine recording notice.",
                  "feedback": "The stated pathway requires informed patient consent. A general notice is not enough."
                },
                {
                  "text": "Years 1–3 cannot independently use ambient scribes. Year 4 elective exceptions need educational approval, preceptor agreement, consent and compliance.",
                  "feedback": "This retains each condition of the stated exception and its restriction by training stage."
                },
                {
                  "text": "Years 1–3 may use an approved ambient scribe independently if their preceptor reviews and authenticates every resulting note.",
                  "feedback": "Reviewing the output does not remove the stated restriction on independent ambient scribing in Years 1–3."
                }
              ],
              "correct": 2,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "UBC Policy: What Students Need to Know",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Years 1–3: Students must not independently use ambient AI scribing [1].",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Year 4 electives: Ambient AI scribing may be used only in exceptional circumstances, with approval from the Departmental Educational Lead, agreement from the preceptor, and informed patient consent [1].",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "All years: Students must independently generate their written clinical documentation. General-purpose LLMs must not be used to draft, edit, summarize, or rewrite their clinical notes or proposed management plans [2].",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "All clinical settings: The AI scribe platform must comply with applicable College of Physicians and Surgeons of BC requirements, health authority requirements, and BC privacy legislation.",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The educational lead has approved a supervised Year 4 exception for Alex, and the clinic has confirmed that its authorized scribe meets privacy and regulatory requirements. Today Alex will watch how she works and practise checking a note it drafts. The first name on the list is Mr. Patel."
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Institutional and regulatory requirements decide whether you may use AI in a clinical setting.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "8:30 a.m. The waiting room is already half full, and Dr. Chen, who would rather not finish her notes after supper, is in a noticeably good mood."
                },
                {
                  "type": "text",
                  "text": "Dr. Chen: \"We've recently started using an AI scribe. It listens to the consultation and generates a draft note, which I review and correct before finalizing.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex: \"That sounds useful. Could I try it for my patient encounters? I'm in fourth year now.\"",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Understand the tool before using it",
            "explanation": "#### What the tool does\n\nAn ambient scribe records a clinical visit, turns the speech into a transcript and uses a language model to write a draft note. It can reduce typing during the visit. It can also mishear a word, leave something out or write something that was never said.\n\n#### Having it is different from being allowed to use it\n\nA tool can be on your phone, or used every day by your preceptor, and still be off limits to you. Permission depends on your training stage, the clinic, the product and the patient. UBC publishes a guideline on generative AI, a guideline on language models in clinical documentation and a policy on what students do in supervised settings [1][2][3].\n\n#### Five questions to settle\n\nAsk whether someone at your stage is permitted to use a scribe at all. Ask whose approval is needed. Ask whether this product has been cleared by the clinic to handle patient information. Ask who will get the patient’s consent. Ask who reviews and authenticates the note.\n\n#### Products and trials\n\nHeidi, Tali and Empathia are examples of scribes, and all three were offered in the BC SCRIBE pilot [7]. Check your clinic’s approval separately from a product’s participation in a pilot. The Canadian Medical Protective Association advises getting consent before recording and reviewing what the scribe writes [6].",
            "application": "",
            "terms": [
              [
                "Ambient scribe",
                "a tool that listens to a visit and drafts the note"
              ],
              [
                "LLM",
                "large language model, the kind of AI behind ChatGPT"
              ],
              [
                "Preceptor",
                "the doctor supervising you"
              ]
            ]
          }
        },
        {
          "id": "scribes-scene-2",
          "title": "Before the Scribe Starts Listening",
          "intro": "Mr. Patel asks who can access the conversation and what happens to the recording. Consent needs an explanation of this specific system.",
          "questions": [
            {
              "id": "scribes-2-1",
              "question": "What is the most appropriate response?",
              "choices": [
                {
                  "text": "The clinic approved the system. I can explain its purpose now, and we can check storage details after the visit.",
                  "feedback": "Approval does not answer the patient’s present questions about recording and access before use."
                },
                {
                  "text": "It drafts the note for your doctor to check. We can start if you agree, then discuss how long recordings are kept.",
                  "feedback": "This postpones an issue the patient has explicitly raised until after recording begins."
                },
                {
                  "text": "Let’s explain this system’s recording, access and storage arrangements first. You can choose to continue without it.",
                  "feedback": "This addresses the patient’s specific questions before seeking a decision and makes declining a real option."
                },
                {
                  "text": "We can omit your name from the draft and ask the doctor to review it, which should address the recording concerns.",
                  "feedback": "Name removal and note review do not explain how the conversation itself is processed, accessed or retained."
                }
              ],
              "correct": 2,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Dr. Chen takes his questions one at a time, using the clinic’s approved information, and explains what is recorded, who can open it, how the data are handled and how long they are kept. Mr. Patel agrees. She documents his consent and starts the scribe."
                },
                {
                  "type": "text",
                  "text": "What the scribe does with the conversation",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Depending on the platform, it may process audio, transcribe speech, identify clinically relevant information, and generate a structured draft note.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "It helps to keep four steps apart.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Recording or processing a clinical conversation",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Producing a transcript",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Generating a clinical summary",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Entering information into the medical record",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Patient consent must be informed and voluntary, and the explanation must reflect how the specific platform actually handles information.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Mr. Patel, 58, has come about his blood pressure and his type 2 diabetes. He sits down, sets his cap on his knee and notices the small microphone on the desk. Dr. Chen explains the scribe before turning it on."
                },
                {
                  "type": "text",
                  "text": "Dr. Chen: \"Before we begin, I'd like to explain an optional tool we use to help prepare clinical notes. It processes our conversation to create a draft, which I review and correct. You can decline, and it won't affect your care.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Mr. Patel looks at the microphone for a long moment."
                },
                {
                  "type": "text",
                  "text": "Mr. Patel: \"Does that mean our conversation is being recorded? Who can hear it? And what happens to the recording afterward?\"",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Explain consent in concrete terms",
            "explanation": "#### What consent requires\n\nConsent is a choice made by someone who has enough information and is free to refuse. A quick “we use AI for notes, all right?” on the way to the chair gives too little information and makes refusal harder.\n\n#### What to tell the patient\n\nSay that the tool records the conversation and writes a draft, that it can make mistakes and that a clinician checks and corrects it. Explain whether audio is kept, where it and the text are processed and stored, who can see them and when they are deleted. Say that the patient can refuse, or ask you to stop partway, and that their care stays the same.\n\n#### How to say it\n\nUse everyday words. A clinician could say, “This program records our conversation and drafts my note, and I check it. You are free to say no. What would you like to know?” Answer the questions, ask for a clear decision and record the discussion in the chart [6].\n\n#### When you do not know\n\nAnswer from the facts about this product in this clinic. If you do not know whether recordings are stored, say so and find out before you record.\n\n#### Common mistake\n\nA signed form from months ago does not stand for today. Confirm consent at this visit before you record.",
            "application": ""
          }
        },
        {
          "id": "scribes-scene-3",
          "title": "The Patient Encounter",
          "intro": "Read the AI-generated draft note above first, then compare it with the encounter below. Track symptoms, missed medication doses, examinations and the agreed plan.",
          "questions": [],
          "reading": [
            {
              "type": "text",
              "text": "Estimated duration: 2 minutes",
              "heading": false
            },
            {
              "type": "text",
              "text": "Story",
              "heading": true
            },
            {
              "type": "text",
              "text": "Alex takes the chair by the window and listens. Keep track of what Mr. Patel says, because the note will be judged against it."
            },
            {
              "type": "text",
              "text": "Patient consultation",
              "heading": true
            },
            {
              "type": "text",
              "text": "Dr. Chen: \"How have things been going since your last appointment?\"",
              "heading": false
            },
            {
              "type": "text",
              "text": "Mr. Patel: \"Pretty good overall. I've been checking my blood pressure at home. Usually it's around 135 over 85.\"",
              "heading": false
            },
            {
              "type": "text",
              "text": "Dr. Chen: \"Any chest pain, shortness of breath, or dizziness?\"",
              "heading": false
            },
            {
              "type": "text",
              "text": "Mr. Patel: \"No chest pain or shortness of breath. Sometimes I feel a little lightheaded when I stand up quickly.\"",
              "heading": false
            },
            {
              "type": "text",
              "text": "Dr. Chen: \"How are you doing with your medications?\"",
              "heading": false
            },
            {
              "type": "text",
              "text": "Mr. Patel: \"I'm taking metformin twice a day and ramipril once a day. I missed the ramipril a few times last week because I ran out.\"",
              "heading": false
            },
            {
              "type": "text",
              "text": "Dr. Chen: \"Any changes in your diet or exercise?\"",
              "heading": false
            },
            {
              "type": "text",
              "text": "Mr. Patel: \"I've been trying to walk more, but it's hard with my work schedule.\"",
              "heading": false
            },
            {
              "type": "text",
              "text": "Dr. Chen: \"Let's check your blood pressure.\"",
              "heading": false
            },
            {
              "type": "text",
              "text": "The clinic blood pressure is 148/92 mmHg. Pulse is 76 beats/minute.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Dr. Chen performs a focused cardiovascular and respiratory examination.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Dr. Chen: \"Your heart and lungs sound normal. Your blood pressure is a little higher here than at home.\"",
              "heading": false
            },
            {
              "type": "text",
              "text": "She discusses medication adherence, arranging a refill, continuing home blood pressure monitoring, and reviewing the readings at follow-up.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Story continues",
              "heading": true
            },
            {
              "type": "text",
              "text": "The door closes behind Mr. Patel, and the draft is already there. Dr. Chen turns the screen toward Alex."
            },
            {
              "type": "text",
              "text": "Dr. Chen: \"Don't assume the note is correct just because it looks professional. What do you notice?\""
            },
            {
              "type": "text",
              "text": "AI-generated draft note",
              "heading": true
            },
            {
              "type": "text",
              "text": "Patient: 58-year-old male",
              "heading": false
            },
            {
              "type": "text",
              "text": "Reason for visit: Hypertension and diabetes follow-up",
              "heading": false
            },
            {
              "type": "text",
              "text": "Subjective",
              "heading": false
            },
            {
              "type": "text",
              "text": "Patient reports feeling well overall. Home blood pressure averages 135/85 mmHg. Denies chest pain, dyspnea, dizziness, or syncope. Reports excellent medication adherence. Taking metformin and ramipril as prescribed. Increasing physical activity.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Objective",
              "heading": false
            },
            {
              "type": "text",
              "text": "BP 148/92 mmHg. HR 76 bpm.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Cardiovascular: Regular rate and rhythm, no murmurs.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Respiratory: Clear to auscultation bilaterally.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Neurological: Cranial nerves II–XII intact. Normal gait. No focal neurological deficits.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Assessment",
              "heading": false
            },
            {
              "type": "text",
              "text": "Hypertension, suboptimally controlled.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Type 2 diabetes, stable.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Plan",
              "heading": false
            },
            {
              "type": "text",
              "text": "Increase ramipril to 10 mg daily.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Continue metformin.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Encourage exercise and dietary modification.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Repeat blood pressure in four weeks.",
              "heading": false
            }
          ],
          "teaching": {
            "title": "Review against what actually happened",
            "explanation": "#### The parts of a note\n\nMany notes follow the SOAP format. Subjective records the reported history, such as symptoms and how medication is taken, and should show who provided the history. Objective records what was measured and examined. Assessment is the clinician’s judgment about each problem. Plan is what was agreed, including tests, drugs and follow-up.\n\n#### How each part fails in a draft\n\nIn Subjective, a symptom can vanish or a denial can appear for a question nobody asked. In Objective, a routine normal examination can be filled in although nobody performed it. In Assessment, a possibility under discussion can be written as a diagnosis. In Plan, an option that was mentioned can become a decision.\n\n#### Listen with the note in mind\n\nWhen you take notes on a visit, pay particular attention to symptoms the patient denies, measurements, drug names, doses and frequency, medication changes and adherence, laterality, examination findings and agreed plans.\n\n#### Judge the draft against the visit\n\nCompare each statement with what you heard and saw, and ask the clinician about the assessment and plan, since those reflect their judgment.",
            "application": "",
            "terms": [
              [
                "SOAP note",
                "Subjective, Objective, Assessment and Plan"
              ],
              [
                "Syncope",
                "fainting"
              ],
              [
                "Dyspnea",
                "shortness of breath"
              ]
            ]
          }
        },
        {
          "id": "scribes-scene-4",
          "title": "Spot the Documentation Errors",
          "intro": "Select the statements that reveal a problem in the draft. One statement accurately reflects the encounter and should not be flagged.",
          "questions": [
            {
              "id": "scribes-4-1",
              "question": "Select all the clinically important problems in the AI-generated note.",
              "choices": [
                {
                  "text": "It states that the patient denies dizziness, although he reported occasional postural lightheadedness.",
                  "feedback": "The patient reported occasional lightheadedness when standing. The AI incorrectly documented that he denied dizziness. This could matter when evaluating orthostatic symptoms or antihypertensive medication tolerance."
                },
                {
                  "text": "It describes medication adherence as excellent despite missed ramipril doses.",
                  "feedback": "The patient explicitly stated that he missed several doses of ramipril. The AI transformed this into excellent adherence, removing an important possible explanation for the elevated clinic blood pressure."
                },
                {
                  "text": "It includes a normal neurological examination that was not performed.",
                  "feedback": "No neurological examination was performed. The AI nevertheless documented normal cranial nerves, gait, and neurological findings. A clinically plausible finding must never be presented as observed if it was not assessed."
                },
                {
                  "text": "It recommends increasing ramipril to 10 mg despite no such decision being made during the encounter.",
                  "feedback": "Dr. Chen did not decide to increase ramipril to 10 mg. The AI generated a treatment recommendation and inserted it into the clinical plan."
                },
                {
                  "text": "It describes home blood pressure readings around 135/85 mmHg.",
                  "feedback": "The patient did report home blood pressure readings around 135/85 mmHg."
                }
              ],
              "correct": [
                0,
                1,
                2,
                3
              ],
              "multi": true,
              "after": [
                {
                  "type": "text",
                  "text": "Some errors are more serious than others",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "A missing comma or awkward sentence is usually less consequential than:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "An invented physical examination",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "An incorrect medication or dose",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "A missed red-flag symptom",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "An omitted allergy",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "A fabricated investigation result",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "An invented follow-up or management plan",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Students should prioritize errors according to their potential impact on patient safety and continuity of care.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Think of the next doctor who opens this chart. They would read that Mr. Patel takes every dose, has no dizziness, had a normal neurological examination and is due to go up to 10 mg of ramipril. None of it is true, and all of it would look routine.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "At first glance it is a better note than Alex could have written, with tidy SOAP headings and all the right words. Alex nearly says so. Then Alex starts again from the first line and reads it against what was actually said."
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Look for additions, omissions and changed meaning",
            "explanation": "#### Four kinds of error\n\nAn omission leaves something out, and an addition puts in something that never happened. A changed meaning keeps the topic and alters it, as when “I miss it a couple of times a week” becomes “adherent”. A misattribution gives one person’s statement to another, such as a relative’s history to the patient.\n\n#### Search in two directions\n\nTo find omissions, use your visit notes or an approved transcript and check that each clinically important point appears in the draft. To find additions and changes, read the note sentence by sentence and ask where each one came from.\n\n#### Rank by consequence\n\nAsk what the next clinician would do if they believed the sentence. Put first the wording that can change a clinical decision. A false record of good adherence can lead someone to raise the dose of a drug the patient is not taking. An examination that never happened can reassure someone who should have looked.\n\n#### Fix the record\n\nFlag each error to your preceptor so that it is corrected before the note is signed.",
            "application": ""
          }
        },
        {
          "id": "scribes-scene-5",
          "title": "Who Is Responsible for the Note?",
          "intro": "Alex identifies the errors. Dr. Chen corrects the note before authenticating it. Who remains responsible, and may Alex use a chatbot to polish a student note?",
          "questions": [
            {
              "id": "scribes-5-1",
              "question": "Which statement best reflects professional responsibility?",
              "choices": [
                {
                  "text": "The physician checks clinical decisions. The vendor remains responsible for whether the transcript accurately reflects the conversation.",
                  "feedback": "Whoever authenticates a note is responsible for everything recorded in it."
                },
                {
                  "text": "The physician checks the note they authenticate. Students remain accountable for their own permitted clinical work.",
                  "feedback": "The tool produces a draft. It does not replace the responsibilities of the people using and authenticating it."
                },
                {
                  "text": "The student checks encounter details. The physician can authenticate after reviewing only the final assessment and plan.",
                  "feedback": "The physician cannot limit responsibility for the authenticated documentation to those sections."
                },
                {
                  "text": "The clinic’s approval establishes the draft’s reliability. The physician corrects errors only when someone flags them.",
                  "feedback": "Approval does not replace active review of the note before authentication."
                }
              ],
              "correct": 1,
              "multi": false,
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex puts a finger on the screen and starts with what stood out."
                },
                {
                  "type": "text",
                  "text": "Alex: \"The note says he denied dizziness, but he actually reported lightheadedness. It also says he was fully adherent to ramipril, which isn't true.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Chen: \"Good catch. What about the examination and plan?\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex: \"The neurological exam wasn't performed, and the medication increase wasn't discussed.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Chen fixes the draft against the visit and her own assessment, line by line, before she signs it. Alex watches and has one more question."
                },
                {
                  "type": "text",
                  "text": "Alex: \"If the AI makes a mistake that nobody catches, who is responsible?\""
                }
              ],
              "after": [
                {
                  "type": "text",
                  "text": "Dr. Chen signs. That note is now hers to answer for.",
                  "heading": false
                }
              ]
            },
            {
              "id": "scribes-5-2",
              "question": "Later that afternoon, Alex writes an independent student note. The note is clinically accurate but awkwardly worded. Can Alex paste it into ChatGPT and ask for grammar and structure improvements?",
              "choices": [
                {
                  "text": "Yes, if Alex removes identifiers and submits only the passage that needs language editing.",
                  "feedback": "The guideline in this scenario prohibits LLM editing of student clinical notes. Limiting or de-identifying the passage does not provide an exception."
                },
                {
                  "text": "Yes, if the chatbot changes grammar without altering the assessment or management plan.",
                  "feedback": "The restriction covers editing and rewriting, including language-only changes."
                },
                {
                  "text": "No. The stated guideline prohibits LLM editing or rewriting of student clinical notes.",
                  "feedback": "The policy distinction is between the exceptional ambient-scribe pathway and students’ independently written clinical documentation."
                },
                {
                  "text": "Yes, if the preceptor compares both versions and authenticates the corrected student note.",
                  "feedback": "Preceptor review does not create permission for an otherwise prohibited use."
                }
              ],
              "correct": 2,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Later, Alex writes and revises a separate student note without the chatbot.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Dr. Chen uses the same checklist for every draft."
                },
                {
                  "type": "text",
                  "text": "Compare the history with what the patient actually reported.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Confirm which examinations were performed and check what the note says they found.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Check medication names, doses, allergies, and relevant results.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Verify that the assessment and plan reflect Dr. Chen’s decisions.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Fix omissions and inaccuracies before signing.",
                  "li": true
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Review before authenticating",
            "explanation": "#### What a signature means\n\nAuthenticating a note states that it is an accurate record of the encounter. Other clinicians then prescribe, refer and follow up on the strength of it. The patient, an insurer or a court can also read it.\n\n#### Responsibility stays with people\n\nThe person who authenticates the note is accountable for what it says, so the whole draft has to be read and corrected first. When an error is found afterwards, it is corrected through the record’s amendment process, which keeps both the original and the change visible.\n\n#### The student’s share\n\nStudents are responsible for the clinical work they are permitted to do, including reporting errors they notice. Using an ambient scribe and using a chatbot on a note you wrote yourself are different tasks, and UBC addresses each one [1][2]. Check the rule for the task in front of you, and do not carry permission for one over to the other.\n\n#### Before you paste anything\n\nAsk whether this tool is allowed for this task, for someone in your role, with this information. Removing a name does not make a note anonymous, since age, dates, place and an unusual history can still identify a person.",
            "application": ""
          }
        },
        {
          "id": "scribes-scene-6",
          "title": "When the Patient Says No",
          "intro": "A second patient declines the scribe. The clinic is busy, but the patient’s choice still matters.",
          "questions": [
            {
              "id": "scribes-6-1",
              "question": "What should happen next?",
              "choices": [
                {
                  "text": "Pause the tool and ask the preceptor to obtain agreement before continuing the planned scribe workflow.",
                  "feedback": "The patient has declined. The next step is to proceed without it."
                },
                {
                  "text": "Leave the tool off and document the consultation through the usual non-AI workflow.",
                  "feedback": "This respects the refusal while allowing the consultation and documentation to continue."
                },
                {
                  "text": "Offer recording without identifiers and proceed if the patient does not repeat the objection.",
                  "feedback": "Silence after an alternative proposal is not a replacement for the patient’s decision to decline."
                },
                {
                  "text": "Continue without ambient recording, but upload a recording afterward to prepare the draft.",
                  "feedback": "Processing the encounter afterward still uses the refused scribe workflow. It does not respect the decision."
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The patient declined recording, so Dr. Chen leaves the scribe off and writes the visit up the usual way. She finishes late. Packing up, she asks whether Alex thinks every clinic should use AI scribes one day."
                },
                {
                  "type": "text",
                  "text": "Alex thinks of Dr. Chen watching Mr. Patel while the scribe did the typing, and of the 10 mg that nobody prescribed. Less typing is the appeal. The worries are wrong notes, privacy and consent, money, unequal access and students who never learn to write a good note."
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "AI scribes may improve documentation workflows, but they require appropriate authorization, informed consent, careful human review, and ongoing attention to patient safety.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "3:40 p.m. Dr. Chen is forty minutes behind when the next patient shakes their head at the microphone. They do not want to be recorded, and they are worried about who will see their health information. Dr. Chen glances at the clock. Alex wonders whether the scribe could still run if the note left out the patient’s name."
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Respect a patient’s decision",
            "explanation": "#### A real choice\n\nPatients can decline the scribe without affecting their care. No reason is needed, and the patient should not have to defend the decision.\n\n#### What to do in the room\n\nTurn the tool off or leave it off, confirm aloud that nothing is being recorded and carry on with the visit. Leave the subject closed for the rest of the visit and avoid describing the patient as difficult. “That is completely fine. It is off, and I will write the note myself” is enough.\n\n#### If they change their mind partway\n\nA patient who agreed at the start can ask you to stop. Know the clinic’s withdrawal procedure before recording. Stop immediately and explain what happens to the audio already captured.\n\n#### Be ready to work without it\n\nKnow how your clinic documents visits without a scribe, and allow time to do it.\n\n#### Next time\n\nRecord the choice as the clinic requires. Ask again at later visits, without assuming the answer in either direction.",
            "application": ""
          }
        }
      ],
      "summary": [
        {
          "type": "text",
          "text": "1. Know the rules before using AI",
          "heading": true
        },
        {
          "type": "text",
          "text": "UBC prohibits independent ambient AI scribing in Years 1–3.",
          "heading": false
        },
        {
          "type": "text",
          "text": "Exceptional use during Year 4 electives requires the specified approvals, preceptor agreement, patient consent, and compliance with applicable requirements.",
          "heading": false
        },
        {
          "type": "text",
          "text": "2. Consent and privacy",
          "heading": true
        },
        {
          "type": "text",
          "text": "Patients should understand how the specific system handles their information and must have the opportunity to decline.",
          "heading": false
        },
        {
          "type": "text",
          "text": "Never assume that removing a patient's name makes a tool safe or authorized.",
          "heading": false
        },
        {
          "type": "text",
          "text": "3. AI-generated documentation can be wrong",
          "heading": true
        },
        {
          "type": "text",
          "text": "Watch for omitted symptoms, inaccurate medication histories, fabricated examinations, incorrect doses, and invented management plans.",
          "heading": false
        },
        {
          "type": "text",
          "text": "4. Human review is essential",
          "heading": true
        },
        {
          "type": "text",
          "text": "Clinicians must verify documentation against the actual encounter and their clinical judgment.",
          "heading": false
        },
        {
          "type": "text",
          "text": "5. Protect your own learning",
          "heading": true
        },
        {
          "type": "text",
          "text": "Medical students need to develop independent history-taking, clinical reasoning, and documentation skills.",
          "heading": false
        }
      ],
      "references": [
        {
          "title": "University of British Columbia MD Undergraduate Program. MDUP Use of Generative Artificial Intelligence (Gen AI) Guideline. Approved January 19, 2026.",
          "url": "https://med-fom-mednet.sites.olt.ubc.ca/files/2026/04/MDUP-Use-of-Generative-Artificial-Intelligence-Gen-AI-Guideline-1.pdf",
          "abstract": "MD Undergraduate Program Guideline Purpose: MDUP Use of Generative Artificial Intelligence (Gen AI) Guideline MD Undergraduate Education Committee January 19, 2026 Years 1-4 Students (all sites), Faculty and Staff To provide guidance on the use of Generative AI. Related Policies and Resources: Contact: 1. Expectations of Medical Students in Supervised Clinical Settings Policy (031A) 2. Expectations of Clinical Supervisors and Preceptors of Students in Clinical Settings Policy (031B) Associate Dean, Undergraduate Medical Education Title: Approved By: Approval Date: Audience: Preamble The integration of Generative Artificial Intelligence (GenAI) into medical education represents an advancement in teaching and learning methodologies. GenAI tools may enhance the educational experience by provi"
        },
        {
          "title": "University of British Columbia MD Undergraduate Program. Use of Large Language Models (LLMs) in Clinical Documentation Guideline. Approved January 19, 2026.",
          "url": "https://med-fom-mednet.sites.olt.ubc.ca/files/2026/04/MDUP-Use-of-Large-Language-Models-LLMs-in-Clinical-Documentation-Guideline-1.pdf",
          "abstract": "MD Undergraduate Program Title: Approved By: Approval Date: Audience: Purpose: Related Policies and Resources: Contact: Guideline Use of Large Language Models (LLMs) in Clinical Documentation Guideline MD Undergraduate Education Committee January 19, 2026 Years 1-4 Students (all sites), Faculty and Staff To provide students guidance on how to use large language models in all clinical encounters in Years 1 – 4. 1. Expectations of Medical Students in Supervised Clinical Settings Policy (031A) 2. Expectations of Clinical Supervisors and Preceptors of Students in Clinical Settings Policy (031B) Associate Dean, Undergraduate Medical Education Guideline Requirement Students must independently generate all written clinical documentation. Large Language Models (LLMs) or other generative AI tools m"
        },
        {
          "title": "University of British Columbia MD Undergraduate Program. Expectations of Medical Students in Supervised Clinical Settings Policy (031A). Effective May 11, 2026.",
          "url": "https://med-fom-mednet.sites.olt.ubc.ca/files/2026/05/031A-Expectations-of-Medical-Students-in-Supervised-Clinical-Settings.pdf",
          "abstract": "Title: Approved By: Approval Date: Effective Date: Audience: Purpose: Related Policies and Procedures: Exclusions: Calendar Statement: Contact: Expectations of Medical Students in Supervised Clinical Settings Number: 031A Policy Undergraduate Medical Education Committee 11 May 2026 Next Review 01 May 2029 11 May 2026 Students (all years), clinical supervisors, teaching faculty and staff in supervised clinical settings To describe the activities and responsibilities expected of students in supervised clinical settings. 1. Attendance Policy and Absence Procedure (006) 2. Communicable Diseases Policy and Procedure (032) 3. Complaints Against Students in the Clinical Setting Policy (034) 4. Dual Relationships – Medical Service Provider and Assessor Policy (005) 5. Extracurricular Activities - "
        },
        {
          "title": "University of British Columbia Faculty of Medicine. Artificial Intelligence and Teaching in the Faculty of Medicine. Faculty Development resources.",
          "url": "https://facdev.med.ubc.ca/artificial-intelligence/"
        },
        {
          "title": "University of British Columbia. Generative Artificial Intelligence and Academic Integrity.",
          "url": "https://academicintegrity.ubc.ca/genai/"
        },
        {
          "title": "Canadian Medical Protective Association. AI Scribes: Answers to frequently asked questions. Updated December 2025.",
          "url": "https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2023/ai-scribes-answers-to-frequently-asked-questions",
          "abstract": ""
        },
        {
          "title": "Vancouver Coastal Health. BC SCRIBE Trial flyer. 2025.",
          "url": "https://medicalstaff.vch.ca/Documents/AI%20Scribes%20Trial_Flyer.pdf",
          "abstract": ""
        }
      ],
      "background": [
        "An ambient AI scribe processes a clinical conversation into a draft note. It can save a doctor typing. It can also change what a patient said, drop a symptom or record an examination that never happened, all in clean professional prose. Alex gets one clinic day to see it for real."
      ]
    },
    {
      "id": "research",
      "label": "AI for Research",
      "title": "From research question to manuscript",
      "description": "Alex has a FLEX project and a supervisor named Dr. Lee. The question is how sodium-glucose cotransporter 2 (SGLT2) inhibitors affect cardiovascular and kidney outcomes in heart failure with preserved ejection fraction (HFpEF).",
      "duration": "Estimated 15–20 minutes",
      "sourceTab": "t.furte4vj53l4",
      "objectives": [
        "Use a chatbot to start a literature search on an unfamiliar topic.",
        "Turn a broad topic into a review question and protocol.",
        "Judge AI help with screening and data extraction.",
        "Plan an analysis and the code that runs it.",
        "Use AI on a manuscript and report that use."
      ],
      "scenes": [
        {
          "id": "research-scene-1",
          "title": "Finding the Literature",
          "intro": "A chatbot gives Alex a useful overview of SGLT2 inhibitor trials. It has not provided a reproducible literature search.",
          "questions": [
            {
              "id": "research-1-1",
              "question": "What should Alex do next?",
              "choices": [
                {
                  "text": "Verify the suggested papers, follow their citations and use that verified set as the review’s search record.",
                  "feedback": "Verifying papers is important, but a citation-led set alone does not supply the planned reproducible database search."
                },
                {
                  "text": "Use the overview to draft search concepts, then build a reproducible database strategy with librarian support.",
                  "feedback": "This uses AI for orientation while developing a documented search that can be checked and repeated."
                },
                {
                  "text": "Ask AI for a database-style search string, then use its suggested paper list to check whether coverage is adequate.",
                  "feedback": "A generated string still needs development and testing. The same model’s list is not an independent coverage check."
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Alex: \"Help me brainstorm a PubMed search strategy for randomized controlled trials of SGLT2 inhibitors in patients with HFpEF. Include synonyms for heart failure with preserved ejection fraction, empagliflozin, dapagliflozin, and SGLT2 inhibitors. Explain how Boolean operators and MeSH terms could be used. Do not invent citations.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "md",
                  "text": "Here's a PubMed search strategy you can adapt. It uses MeSH terms for precision and free-text synonyms for recall.\n\n## Building blocks\n\n**Concept 1: Heart failure with preserved ejection fraction**\n- MeSH: `\"Heart Failure, Diastolic\"[MeSH]` (the MeSH heading for HFpEF; PubMed also maps related terms)\n- Free text: `\"heart failure with preserved ejection fraction\"[tiab] OR \"HFpEF\"[tiab] OR \"preserved ejection fraction\"[tiab] OR \"diastolic heart failure\"[tiab] OR \"diastolic dysfunction\"[tiab] OR \"heart failure with normal ejection fraction\"[tiab] OR \"HFnEF\"[tiab] OR \"heart failure with mildly reduced ejection fraction\"[tiab] OR \"HFmrEF\"[tiab]`\n\nIncluding HFmrEF is optional. Many SGLT2 trials enrolled patients across an EF range, so you may want to include it to catch those studies, then screen out irrelevant ones manually.\n\n**Concept 2: SGLT2 inhibitors**\n- MeSH: `\"Sodium-Glucose Transporter 2 Inhibitors\"[MeSH]`\n- Drug-specific MeSH: `\"Empagliflozin\"[MeSH]`, `\"Dapagliflozin\"[MeSH]`, `\"Canagliflozin\"[MeSH]`, `\"Ertugliflozin\"[MeSH]`, `\"Sotagliflozin\"[MeSH]`\n- Free text: `\"SGLT2 inhibitor*\"[tiab] OR \"SGLT-2 inhibitor*\"[tiab] OR \"sodium-glucose cotransporter 2 inhibitor*\"[tiab] OR \"sodium glucose co-transporter 2\"[tiab] OR empagliflozin[tiab] OR dapagliflozin[tiab] OR canagliflozin[tiab] OR ertugliflozin[tiab] OR sotagliflozin[tiab] OR gliflozin*[tiab]`\n\nBrand names can also help: Jardiance, Farxiga, Forxiga, Invokana, Inpefa. Note that EMPA-REG and other trials often use generic names in abstracts, so brand names are less important.\n\n**Concept 3: Randomized controlled trials**\n- Publication type: `\"Randomized Controlled Trial\"[pt]`\n- Alternatively, use the Cochrane sensitivity filter or a validated RCT filter from the PubMed Clinical Queries tool.\n- Free text: `randomized[tiab] OR randomised[tiab] OR placebo[tiab]`\n\nUsing `[pt]` is more precise but misses trials not yet indexed with that tag, such as recent or ahead-of-print records. Adding the free-text terms improves recall.\n\n## Combined strategy\n\n```\n(\n  \"Heart Failure, Diastolic\"[MeSH]\n  OR \"heart failure with preserved ejection fraction\"[tiab]\n  OR HFpEF[tiab]\n  OR \"heart failure with normal ejection fraction\"[tiab]\n  OR \"diastolic heart failure\"[tiab]\n)\nAND\n(\n  \"Sodium-Glucose Transporter 2 Inhibitors\"[MeSH]\n  OR \"SGLT2 inhibitor*\"[tiab]\n  OR \"SGLT-2 inhibitor*\"[tiab]\n  OR \"sodium-glucose cotransporter 2\"[tiab]\n  OR empagliflozin[tiab]\n  OR dapagliflozin[tiab]\n  OR canagliflozin[tiab]\n  OR ertugliflozin[tiab]\n  OR sotagliflozin[tiab]\n  OR gliflozin*[tiab]\n)\nAND\n(\n  \"Randomized Controlled Trial\"[pt]\n  OR randomized[tiab]\n  OR randomised[tiab]\n  OR placebo[tiab]\n)\n```\n\n## How the operators work\n\n- **OR** broadens within a concept. It groups synonyms, so a record matching any one of them is retrieved.\n- **AND** narrows across concepts. A record must match all three concept blocks.\n- **Parentheses** control the order of evaluation. Without them, PubMed may combine the terms in an unintended way.\n- **Quotation marks** force phrase searching. Without them, PubMed may split the phrase into separate words.\n- **Field tags** restrict where a term is searched. `[tiab]` searches title and abstract, `[MeSH]` searches the controlled vocabulary, and `[pt]` searches publication type.\n- **Truncation (`*`)** captures word variants. `gliflozin*` matches empagliflozin, dapagliflozin, and others. `SGLT2 inhibitor*` matches singular and plural forms.\n\n## MeSH vs. free text\n\n- **MeSH** is consistent and reflects how indexers categorized the article, but it lags behind new publications and can miss articles that describe a drug without indexing it.\n- **Free text** catches recent records and articles that name a drug in the abstract without MeSH indexing.\n- Using both, joined with OR within each concept, is the standard approach for systematic review searches.\n\n## Practical tips\n\n- Run the search with and without the publication type filter and compare counts. The difference shows how much the filter is limiting results.\n- Check the MeSH Database (`https://meshb.nlm.nih.gov`) to confirm current heading names before you finalize the search.\n- Use the \"Details\" panel in PubMed to see how your query was translated.\n- Check the search against a few trials you already know are relevant. If they don't appear, adjust the strategy.\n- Searching additional databases such as Embase, CENTRAL, and ClinicalTrials.gov reduces the risk of missing trials. Registered trials and conference abstracts often appear there before they reach PubMed.\n- Record the search date and full strategy for reproducibility, as PRISMA guidelines require.\n\nI haven't listed specific citations here, so you'll need to run the search to see the actual results."
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex takes the draft terms to a UBC medical librarian, who widens the search, adds controlled vocabulary and adapts it for MEDLINE, Embase and other sources. Alex checks for existing reviews and registered protocols, and saves the search for each source as it was run, with its date, filters and limits. Vaduganathan and colleagues have already pooled these two trials on heart failure and death outcomes [19]. Alex and Dr. Lee decide that their review will add the kidney measures. Now someone else could run it again."
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Use it to brainstorm terminology, understand unfamiliar concepts, and identify potential studies. Verify citations, search appropriate databases, and document your methods.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Reference: PRISMA 2020 [3]; UBC Library FLEX AI Guide [1]; UBC Library FLEX Research Guide [2].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2–3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The first meeting with Dr. Lee is short. Alex leaves it with one job and the uneasy sense that there may be hundreds of papers."
                },
                {
                  "type": "text",
                  "text": "Dr. Lee: \"Before we finalize the question, I'd like you to see what's already been published. Start by identifying the major trials and any existing systematic reviews. We need to know whether our project addresses a meaningful gap.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "That evening, Alex hands the job to an AI chatbot."
                },
                {
                  "type": "text",
                  "text": "Alex: \"What research has been done on SGLT2 inhibitors in HFpEF?\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "md",
                  "text": "SGLT2 inhibitors are now a standard part of HFpEF care, supported mainly by two large randomized trials and their pooled analysis.\n\n## Major outcome trials\n\n**EMPEROR-Preserved (empagliflozin)**\n- Anker et al., *NEJM* 2021; about 5,900 patients with LVEF >40% and symptomatic HF.\n- Reduced the composite of cardiovascular death or HF hospitalization (HR ~0.79), driven mainly by fewer HF hospitalizations.\n- Slowed eGFR decline. Cardiovascular death alone was not significantly reduced.\n\n**DELIVER (dapagliflozin)**\n- Solomon et al., *NEJM* 2022; about 6,200 patients with LVEF >40%.\n- Reduced the same composite (HR ~0.82), with a similar pattern of benefit.\n- Benefit was consistent across LVEF subgroups, diabetes status, and other characteristics.\n\n**Pooled analysis**\n- Vaduganathan et al., *Lancet* 2022, combined the two trials.\n- Showed a consistent ~20% reduction in total (recurrent) HF hospitalizations and cardiovascular death, with no significant heterogeneity by EF, diabetes, or kidney function.\n\n## Smaller and mechanistic studies\n- **PRESERVED-HF** (dapagliflozin) showed improvements in symptoms and functional status, and some reductions in biomarkers and cardiac structure.\n- **EMPA-TROPISM** and other imaging studies reported reductions in left ventricular mass and improvements in diastolic function or myocardial energetics.\n- Proposed mechanisms include natriuresis and volume reduction, improved myocardial energetics and metabolism, reduced inflammation and fibrosis, and effects on cardiac remodeling. Some of these mechanisms remain debated.\n\n## Guidelines\n- The 2022 AHA/ACC/HFSA guideline gave SGLT2 inhibitors a class 2a recommendation in HFpEF.\n- The 2023 ESC focused update gave a class I recommendation for HFmrEF and HFpEF.\n\n## Limitations and open questions\n- Effects on all-cause and cardiovascular mortality were not significant in the individual trials.\n- Changes in symptoms and quality of life (e.g., KCCQ) were modest, and their clinical importance is debated.\n- Trials excluded patients with very low eGFR, so evidence there is limited.\n- Ongoing work covers acute decompensated HF, combinations with GLP-1 receptor agonists and tirzepatide (which have their own HFpEF data, such as STEP-HFpEF and SUMMIT), and phenotype-specific responses, including in obesity-related HFpEF.\n\nMy knowledge has a cutoff, so newer trials, subgroup analyses, or guideline updates from 2025–2026 may not be included here. For a literature review, I'd recommend checking PubMed or the ESC and ACC/AHA sites for the latest updates. I can also help summarize a specific trial or paper in more detail if you have one in mind.",
                  "note": "Module authors’ note: this reply lists EMPA-TROPISM as an HFpEF study. It enrolled patients with reduced ejection fraction (https://doi.org/10.1016/j.jacc.2020.11.008)."
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "It reads like the opening of a finished review, and for a moment the job seems done. Then Alex imagines Dr. Lee asking, “How did you find these?” There is no database, no search string and no date. Nobody could repeat it, including Alex."
                },
                {
                  "type": "text",
                  "text": "To check the AI’s answer, see: Anker et al., EMPEROR-Preserved, 2021 [7]; Solomon et al., DELIVER, 2022 [8].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Use an overview as a starting point",
            "explanation": "#### Overview and search are different jobs\n\nA chatbot’s overview helps you learn the vocabulary of a topic and draft search terms. An overview cannot show which records a reproducible database search would retrieve. It can also cite papers that do not exist.\n\n#### Build the search from concepts\n\nTake the main concepts from your question, usually the population and the intervention. Within a concept, join synonyms with OR. Between concepts, join with AND. Where a database has subject headings, such as MeSH in PubMed, search them together with words in titles and abstracts, since free-text words also retrieve records that have no headings. A starter query, to be expanded and tested before it becomes the review strategy, is (\"heart failure\"[MeSH] OR \"heart failure\"[tiab]) AND (\"Sodium-Glucose Transporter 2 Inhibitors\"[MeSH] OR empagliflozin[tiab] OR dapagliflozin[tiab] OR \"SGLT2 inhibitor*\"[tiab]).\n\n#### Make it reproducible\n\nA systematic review searches several databases and adapts the syntax for each. PRISMA 2020 asks authors to report every source searched, the date each was last searched and the full search strategies with their limits and filters [3]. Save each strategy and the number of records it returned on the day you run it.\n\n#### Test and get help\n\nCheck that your search finds a few studies you already know belong. If one is missed, check database coverage, terms, syntax and filters. A health sciences librarian can find such gaps before you screen thousands of records.",
            "application": "",
            "terms": [
              [
                "Boolean operators",
                "AND, OR and NOT, used to combine search terms"
              ],
              [
                "MeSH",
                "Medical Subject Headings, the controlled vocabulary used in PubMed"
              ],
              [
                "[tiab]",
                "PubMed tag that searches titles and abstracts"
              ]
            ]
          }
        },
        {
          "id": "research-scene-2",
          "title": "Designing the Study",
          "intro": "The chatbot proposes including EF above 40% and combining cardiovascular mortality, hospitalization, renal events and eGFR change into one estimate. Alex’s intended question is more specific.",
          "questions": [
            {
              "id": "research-2-1",
              "question": "What is the most appropriate next step?",
              "choices": [
                {
                  "text": "Keep the broader EF range and separate outcomes during analysis, documenting the choice after extraction.",
                  "feedback": "This leaves the population and outcomes to be settled after extraction, when the results can already steer them."
                },
                {
                  "text": "Define the population and outcomes with the supervisor, then record the planned methods in a review protocol.",
                  "feedback": "This resolves the design before the results influence which population or outcomes the review emphasizes."
                },
                {
                  "text": "Extract all candidate outcomes first, then define the main review question around the most consistently reported one.",
                  "feedback": "Feasibility can inform planning, but choosing the primary question after inspecting results risks allowing the available findings to drive it."
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Alex: \"Help me develop a PICO framework for a systematic review of SGLT2 inhibitors in HFpEF. Identify important design decisions, including ejection fraction thresholds, study eligibility, cardiovascular and renal outcomes, follow-up duration, and risk-of-bias assessment. Present these as questions for me to decide with my supervisor.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "md",
                  "text": "# PICO Framework (Draft)\n\n| Element | Proposed definition | Open to decision |\n|---|---|---|\n| **P** (Population) | Adults with clinically diagnosed heart failure and LVEF above a defined threshold | Exact EF cutoff, diagnostic criteria, inclusion of HFmrEF |\n| **I** (Intervention) | Any SGLT2 inhibitor (empagliflozin, dapagliflozin, sotagliflozin, canagliflozin, ertugliflozin) at any dose | Single agent vs. class; dose restrictions |\n| **C** (Comparator) | Placebo, usual care, or active comparator | Whether to include add-on designs or only placebo-controlled trials |\n| **O** (Outcomes) | Primary: HF hospitalization and cardiovascular death. Secondary: renal, symptoms, quality of life, functional capacity, safety | Which outcomes are primary, and how renal outcomes are defined |\n\n---\n\n# Decisions to Make With Your Supervisor\n\n## 1. Ejection fraction threshold\n\n- **Q1.1:** Should the lower bound be LVEF >40% (matching EMPEROR-Preserved and DELIVER), ≥50% (stricter HFpEF definition per the 2013 ESC/2021 ACC classifications), or another cutoff?\n- **Q1.2:** Should HFmrEF (LVEF 41–49%) be included, analysed separately, or excluded?\n- **Q1.3:** Should the upper bound be set (for example, to exclude patients with recovered EF), or should we accept any EF above the lower threshold?\n- **Q1.4:** If trials use different EF thresholds, do we analyse by trial eligibility or by a harmonized threshold using individual patient data (IPD)?\n- **Q1.5:** Should studies that enrolled mixed EF populations without reporting EF-specific results be included, and how do we handle them in subgroup analyses?\n\n## 2. Study eligibility\n\n- **Q2.1:** Should we include only randomized controlled trials, or also observational cohorts, registries, and target trial emulations?\n- **Q2.2:** Should we include post hoc and secondary analyses of RCTs, or only primary trial reports?\n- **Q2.3:** Should acute HF populations (for example, EMPULSE, SOLOIST-WHF) be included, or limited to stable outpatients?\n- **Q2.4:** Should trials in patients with diabetes, CKD, or recent myocardial infarction be included, or should we restrict to HF-defined populations?\n- **Q2.5:** What minimum sample size or minimum follow-up should be required for inclusion?\n- **Q2.6:** Should conference abstracts, preprints, and unpublished data be included, and how will we handle missing data from trial sponsors?\n- **Q2.7:** What languages will be included?\n\n## 3. Cardiovascular outcomes\n\n- **Q3.1:** Should the primary outcome be the composite of cardiovascular death or HF hospitalization, or should we analyse components separately?\n- **Q3.2:** Should we analyse total (recurrent) HF hospitalizations using count models (for example, negative binomial or Andersen-Gill), or only time-to-first-event?\n- **Q3.3:** How should we handle competing risks, particularly where non-cardiovascular death is common?\n- **Q3.4:** Should we include all-cause mortality, and what do we do when trials define cardiovascular death differently?\n- **Q3.5:** Should we include symptom and functional outcomes (KCCQ, 6-minute walk distance, NYHA class) as primary or secondary outcomes?\n- **Q3.6:** Should we include biomarkers (NT-proBNP) and imaging outcomes (LV mass, diastolic function) or treat them as exploratory?\n\n## 4. Renal outcomes\n\n- **Q4.1:** How should we define renal outcomes: sustained ≥40% eGFR decline, ≥50%, end-stage kidney disease, or a composite?\n- **Q4.2:** Should we analyse eGFR slope (chronic slope), and if so, how do we handle acute hemodynamic dips in the first weeks of treatment?\n- **Q4.3:** Are renal outcomes primary or secondary, and do we need to separate patients with and without CKD at baseline?\n- **Q4.4:** Should albuminuria and UACR be included as outcomes?\n\n## 5. Follow-up duration\n\n- **Q5.1:** What minimum follow-up should qualify a study (for example, ≥12 months, ≥6 months)?\n- **Q5.2:** Should we stratify by follow-up length, since early effects (volume and natriuresis) may differ from long-term effects?\n- **Q5.3:** For renal outcomes, should we require longer follow-up than for HF outcomes?\n- **Q5.4:** How will we handle trials with varying or unequal follow-up, and will we use time-to-event methods or fixed-timepoint analyses?\n\n## 6. Risk-of-bias assessment\n\n- **Q6.1:** Which tools should we use: Cochrane RoB 2 for RCTs, ROBINS-I for non-randomized studies, or both?\n- **Q6.2:** Should we assess outcome-specific risk of bias, given that HF hospitalization outcomes can be vulnerable to detection bias in open-label trials?\n- **Q6.3:** How will we handle industry funding and sponsor involvement in our assessment?\n- **Q6.4:** Will two reviewers assess risk of bias independently, and how will disagreements be resolved?\n- **Q6.5:** Will we use GRADE to rate certainty of evidence for each outcome?\n\n## 7. Synthesis and related methods\n\n- **Q7.1:** Will we pool results with a random-effects meta-analysis, and if so, which estimator (for example, DerSimonian-Laird, REML)?\n- **Q7.2:** Will we use IPD meta-analysis, which would allow harmonized EF thresholds but requires sponsor data access?\n- **Q7.3:** How will we handle overlapping populations? For example, the EMPEROR-Preserved and DELIVER trials have been analysed together in prior pooled analyses, so we need a rule to avoid double counting.\n- **Q7.4:** Will we plan subgroup analyses (diabetes, sex, age, EF strata, obesity), and how many will we pre-specify to limit multiplicity?\n- **Q7.5:** Will we conduct sensitivity analyses excluding industry-funded trials or post hoc analyses?\n\n## 8. Protocol and reporting\n\n- **Q8.1:** Should we register the protocol in PROSPERO before screening begins?\n- **Q8.2:** Which reporting guideline will we follow (PRISMA 2020, PRISMA-IPD if applicable)?\n- **Q8.3:** Which databases and sources should we search (MEDLINE, Embase, CENTRAL, ClinicalTrials.gov, EU Clinical Trials Register)?\n- **Q8.4:** What is our search end date, given that this field is evolving quickly?\n\n---\n\n## Suggested next step\n\nBefore the supervisor meeting, it may help to draft a one-page summary of your preferred answers to the top five questions: EF threshold, eligibility design, primary outcome, renal definition, and minimum follow-up. These decisions shape everything downstream, including the search strategy, so they are best settled early and recorded in the PROSPERO protocol. I can help draft the search strategy or a data extraction template once those are decided."
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex brings the design to Dr. Lee. They decide, before any screening, that the review takes in randomized trials with ejection fractions above 40%, as in EMPEROR-Preserved and DELIVER, with placebo as the comparator. DELIVER calls that group mildly reduced or preserved ejection fraction, so the protocol will state the cut-off. The outcomes are named before screening too. The primary cardiovascular outcome is time to cardiovascular death or worsening heart failure as each trial defined it. The two composites differ only in whether urgent visits count, so they plan to pool them, which keeps each trial’s own primary outcome, say so, and repeat the analysis with cardiovascular death or first heart failure hospitalization in both trials. They will extract the total annual eGFR slope from baseline and each trial’s kidney composite with its definition. Where a trial reports both a prespecified and a post hoc kidney composite, they record both and label each. A slope reported only for another window is described and not pooled. Heart and kidney outcomes are analyzed separately. Alex and the librarian widen the search to match and rerun it before screening. Alex records the planned analyses in the protocol before screening and registers it on PROSPERO if eligible. The protocol specifies that Alex and a classmate independently apply RoB 2 to each result to be synthesized: the cardiovascular outcome, the eGFR slope and the kidney composite [6]."
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Use AI to raise design questions, and decide them with your supervisor.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "References: PRISMA-P [4]; Cochrane Handbook [5]; Cochrane RoB 2 [6].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2–3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "A few weeks of reading later, the tidy question has come apart. The two large trials enrolled patients with an ejection fraction above 40%, many definitions of HFpEF start at 50%, and the trials report heart and kidney outcomes differently. Alex asks the chatbot how to put it back together."
                },
                {
                  "type": "text",
                  "text": "Alex: \"How should I design a systematic review and meta-analysis of SGLT2 inhibitors in HFpEF?\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "You can design a systematic review and meta-analysis of randomized controlled trials comparing any SGLT2 inhibitor against placebo in heart failure.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "To maximize sample size and statistical power, include all trials enrolling patients with an ejection fraction above 40%, and pool cardiovascular mortality, heart failure hospitalization, composite renal events, and annual eGFR slope into one overall composite effect estimate.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "“Maximize sample size” sounds like something a good researcher would say. It would also answer a different question. A cut-off above 40% also takes in patients with mildly reduced ejection fraction, so whether they belong in the question has to be decided before anything is pooled. And cardiovascular death, hospitalization and eGFR change measure different things, so they are analyzed separately and pooled only where the trials measured them comparably."
                },
                {
                  "type": "text",
                  "text": "To check the AI’s answer, see: PRISMA-P [4]; Cochrane Handbook [5].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Define what question the review answers",
            "explanation": "#### Turn a topic into a question\n\n“Do these drugs help in heart failure?” is a topic. PICO turns it into a question by naming the population, intervention, comparator and outcomes. An example reads, “In adults with heart failure and an ejection fraction above 40%, does an SGLT2 inhibitor, compared with placebo, change heart failure hospitalization, cardiovascular death and the rate of decline in kidney filtration?”\n\n#### Define each part precisely\n\nUse these parts to state which studies are eligible and, separately, which outcomes you will extract. For the population, state the ejection fraction range and what you will do with a trial that only partly fits. For outcomes, name the primary one and its exact definition, because trials build combined outcomes in different ways. State which study designs you accept.\n\n#### Write the protocol first\n\nRecord the question, eligibility rules, search, data to extract, the way you will judge risk of bias and the way you will combine results before screening begins. Use PRISMA-P to report the protocol [4]. Registering it before the review starts gives readers a dated record of the plan.\n\n#### Why the order matters\n\nOnce you have seen the results, it is easy to promote the outcome that looks best without noticing that you are doing it. A dated protocol makes any later change visible. Plans do change for good reasons. Record what changed, when and why, and report it in the paper.",
            "application": ""
          }
        },
        {
          "id": "research-scene-3",
          "title": "Screening Studies and Extracting Data",
          "intro": "Alex considers using AI to screen papers and extract results. The next decision examines a specific error: confusing a composite outcome with cardiovascular mortality.",
          "questions": [
            {
              "id": "research-3-1",
              "question": "How should Alex approach AI-assisted screening and extraction?",
              "choices": [
                {
                  "text": "Have AI extract every study and verify only entries it flags as uncertain, keeping a log of corrections.",
                  "feedback": "Model-reported confidence does not establish which entries are correct. The verification process must not depend only on its flags."
                },
                {
                  "text": "Use AI to organize records within a prespecified, human-verified process, retaining independent checks where required.",
                  "feedback": "This keeps eligibility and extraction tied to the protocol and to verified source information."
                },
                {
                  "text": "Have AI extract each study twice and refer disagreements to a human reviewer before starting the analysis.",
                  "feedback": "Repeated model agreement can reproduce the same error. It does not substitute for the required independent source checks."
                }
              ],
              "correct": 1,
              "multi": false,
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Screening starts. Alex and a classmate work through titles and abstracts, then pull the full texts of the trials that might qualify. Late one night, with a stack of PDFs still unopened, Alex has an idea."
                },
                {
                  "type": "text",
                  "text": "Alex: \"Can I upload all these papers and have AI identify the eligible studies and extract the outcomes?\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Yes—you can upload the full-text PDFs and I can screen each paper against your inclusion criteria, pull out sample sizes, baseline characteristics, and hazard ratios with 95% confidence intervals, and organize everything into a spreadsheet formatted for meta-analysis.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Once you review the spreadsheet, you can import it directly into your statistical software to generate pooled estimates and forest plots.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "It is exactly what Alex wanted to hear. But a chatbot can take a subgroup result for the whole trial, pick the wrong follow-up period, or report a combined outcome as if it were a single one. Each of those would sit in a spreadsheet cell looking like every other number."
                },
                {
                  "type": "text",
                  "text": "To check the AI’s answer, see: Cochrane Handbook [5]; evidence synthesis position statement [13].",
                  "heading": false
                }
              ],
              "after": [
                {
                  "type": "text",
                  "text": "Alex and the classmate write down where AI may help, and keep the eligibility and extraction checks for themselves. Before any pooling, each of them rates every result with RoB 2, and they settle their disagreements together.",
                  "heading": false
                }
              ]
            },
            {
              "id": "research-3-2",
              "question": "What is the most important problem with the AI's statement?",
              "choices": [
                {
                  "text": "It assigns the composite-endpoint effect to cardiovascular mortality alone.",
                  "feedback": "A reduction in the composite cannot be assigned to one component without that component’s actual result."
                },
                {
                  "text": "It converts the relative effect into a percentage without reporting precision.",
                  "feedback": "Precision is useful, but the main error here is changing which outcome the estimate describes."
                },
                {
                  "text": "It interprets a trial-level effect before presenting the pooled review result.",
                  "feedback": "A study-level result can be reported. The problem is that this statement misidentifies its endpoint."
                }
              ],
              "correct": 0,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Check numerical values, denominators, outcome definitions, subgroups, follow-up periods, and confidence intervals against the original source.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Maintain a transparent record of where each extracted value came from.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Reference: Anker et al., EMPEROR-Preserved, 2021 [7]; Solomon et al., DELIVER, 2022 [8].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "One cell in the spreadsheet",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex: \"Extract the primary cardiovascular outcome and relative risk reduction from EMPEROR-Preserved.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "\"In EMPEROR-Preserved, empagliflozin reduced cardiovascular mortality by 21% compared with placebo.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The number looks right. It is the one Alex remembers. Alex opens the original paper [7] anyway. The 21% lower hazard versus placebo (HR 0.79, 95% CI 0.69 to 0.90) is for the primary composite outcome, cardiovascular death or hospitalization for heart failure. It is not the figure for cardiovascular death alone. Next time Alex asks for the hazard ratio and its confidence interval, for a named outcome."
                },
                {
                  "type": "text",
                  "text": "Copied into the review, that sentence would have told readers that the drug cuts cardiovascular deaths by 21%, when the composite benefit was driven mainly by fewer heart failure hospitalizations [7].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Screening and extraction",
            "explanation": "#### Screening in two stages\n\nFirst remove duplicate records. Then read titles and abstracts and remove only what clearly does not fit. Then read the full text of the rest against every eligibility rule, and record why each one was excluded. Link several reports of the same trial, so that it is counted once and none of its outcomes is lost. Two people make the full-text decisions independently and settle disagreements against the protocol and the report.\n\n#### Extraction\n\nRecord the population, intervention and comparator of each study once. For each estimate, record the outcome definition, time window, analysis population, group denominators, effect measure, estimate, confidence interval and whether it was planned in advance. Two people extract the outcome data independently. Note the page or table beside every value so that anyone can trace it.\n\n#### Judge risk of bias\n\nFor randomized trials, the RoB 2 tool looks at the randomization process, departures from the intended intervention, missing outcome data, outcome measurement and selection of the reported result [6]. It is applied to a specific result, so one trial can rate differently for two outcomes.\n\n#### Composite outcomes\n\nA composite combines several event types, such as cardiovascular death and heart failure admission, and a time-to-first-event analysis counts whichever comes first. Report the composite estimate for the combined outcome only. To write about one component, use that component’s own estimate and interval.\n\n#### Where a model fits\n\nDescribe any AI assistance in the protocol. A model can help organize records or set up a blank table, while the human reviewers keep the eligibility decisions and the independent extraction.",
            "application": "",
            "terms": [
              [
                "Composite outcome",
                "a single endpoint that combines two or more event types"
              ]
            ]
          }
        },
        {
          "id": "research-scene-4",
          "title": "Choosing the Statistical Analysis",
          "intro": "The dataset contains time-to-event outcomes, continuous eGFR slope and differently defined renal composites. A single generic analysis recipe cannot resolve those distinctions.",
          "questions": [
            {
              "id": "research-4-1",
              "question": "What should Alex do next?",
              "choices": [
                {
                  "text": "Pool each outcome separately using the same effect measure, then explain any differences in the discussion.",
                  "feedback": "Separate pooling does not solve mismatched effect measures or incompatible definitions."
                },
                {
                  "text": "Check suitable effect measures and pooling for each outcome with an experienced meta-analysis researcher.",
                  "feedback": "The analysis needs to match the type, scale and definition of each outcome before pooling."
                },
                {
                  "text": "Use the most frequently reported endpoint as the common outcome and convert the other results to match it.",
                  "feedback": "Frequency of reporting does not make distinct outcomes interchangeable or establish that a conversion is valid."
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Alex: \"My included trials report hazard ratios for time-to-event cardiovascular outcomes and differences in annual eGFR slope for renal function. Explain which effect measures may be appropriate, how pooling could be performed, and what assumptions and limitations I should discuss with my supervisor. Do not perform an analysis without the data.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Because your outcomes measure fundamentally different constructs on different scales, they should be analyzed in separate meta-analyses.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "For time-to-event cardiovascular endpoints (such as time to cardiovascular death or first heart failure hospitalization), published hazard ratios and their 95% confidence intervals are typically synthesized on the natural-logarithm scale (log HR) using inverse-variance weighting, with standard errors derived from the log-transformed confidence limits. Converting time-to-event hazard ratios into odds ratios ignores censoring and follow-up duration.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "For continuous outcomes such as annual eGFR slope, a mean difference (MD) is appropriate if all trials report the slope in identical units (e.g., mL/min/1.73 m²/year) over comparable follow-up; if scales or definitions differ, pooling may be inappropriate.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Key assumptions and limitations to review with your supervisor include:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Whether studies report the same outcome definition and follow-up period",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Whether the populations and interventions are sufficiently comparable",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Fixed-effect versus random-effects models",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Between-study heterogeneity (and the limited precision of τ² when only 2–3 trials are pooled)",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Risk of bias",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Differences between statistical significance and clinical importance",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Dr. Lee adds two points. The model is chosen and justified before anyone sees the pooled results, and a better eGFR slope does not prove that fewer patients reach kidney failure."
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Researchers must understand what they are measuring, why a statistical method is appropriate, and how to interpret the result.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Reference: Cochrane Handbook, Chapters 6, 9 and 10 [5].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2–3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The first round of data is in, and it is messier than any textbook example. Dr. Lee wants to go through the planned analysis with Alex before anything is pooled. Here is what Alex has to work with."
                },
                {
                  "type": "text",
                  "text": "Time to cardiovascular death or heart failure hospitalization (DELIVER also counted urgent heart failure visits)",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Cardiovascular mortality",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Heart failure hospitalization",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Change in eGFR over time",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Composite renal outcomes",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "The night before the meeting, Alex asks the chatbot."
                },
                {
                  "type": "text",
                  "text": "Alex: \"Which statistical tests should I use for my meta-analysis?\""
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "For a meta-analysis of clinical trials, you should use a random-effects model across all outcomes to account for potential differences between studies.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Calculate pooled odds ratios for your cardiovascular outcomes and mean differences for your renal outcomes, and combine all of the results into a single forest plot so readers can see the overall treatment effect at a glance.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "One model, one plot, one number to show Dr. Lee. It would also mix unlike numbers. The trials report time-to-event outcomes as hazard ratios, the eGFR results are differences in annual slope, and the kidney composites are not defined the same way in every trial."
                },
                {
                  "type": "text",
                  "text": "To check the AI’s answer, see: Cochrane Handbook [5].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Match the analysis to the outcome",
            "explanation": "#### Identify the kind of outcome\n\nCommon choices are a risk ratio or odds ratio for a yes-or-no outcome and a difference in means or rates of change for a measurement such as kidney function. Time-to-event analysis follows each person until the event or until censoring, which happens when observation ends before any event. A hazard ratio compares the two groups’ hazards.\n\n#### Read a hazard ratio\n\nWhen the hazards are proportional, a hazard ratio of 0.80 means a 20% lower instantaneous event rate among those still at risk. It does not mean that 20% fewer people have the event.\n\n#### Combine comparable results\n\nPool estimates only when outcomes, time windows and patients are comparable and the estimates share a scale you can defend. Describe the rest separately.\n\n#### Choose the model\n\nA fixed-effect model assumes that every trial estimates one shared effect. A random-effects model lets the true effect differ between trials and estimates the variance between them [5]. With few trials this estimate is imprecise, so name the estimator in your protocol and review it with your supervisor. The I² statistic estimates the share of the observed variation that comes from real differences between studies, and it is imprecise with few trials.",
            "application": "",
            "terms": [
              [
                "Hazard ratio",
                "compares the event rate in two groups among people who have not yet had the event"
              ],
              [
                "eGFR slope",
                "how fast estimated kidney filtration changes over time"
              ],
              [
                "Random-effects model",
                "a pooling model that lets the true effect differ between studies"
              ],
              [
                "Forest plot",
                "a plot of each study’s estimate and interval, often with a pooled estimate"
              ]
            ]
          }
        },
        {
          "id": "research-scene-5",
          "title": "Prompting AI with Established Statistical Libraries",
          "intro": "Most medical students are not trained to debug raw statistical formulas. Focus on prompting AI to use established, peer-reviewed libraries with documented inputs and supervisor review.",
          "questions": [
            {
              "id": "research-5-1",
              "question": "How should Alex prompt AI and verify the meta-analysis workflow?",
              "choices": [
                {
                  "text": "Ask AI to write its own math functions, then check that each formula reads clearly and runs without errors.",
                  "feedback": "Custom formulas bypass peer-reviewed package defaults and increase the risk of silent scale or weighting errors."
                },
                {
                  "text": "Name an established package and the input scale, then check its documentation and review outputs with Dr. Lee.",
                  "feedback": "Using a peer-reviewed library with explicit inputs, documentation checks, and supervisor review keeps the workflow reproducible and verifiable."
                },
                {
                  "text": "Run two separately generated AI scripts, then accept the pooled estimate when both return the same number.",
                  "feedback": "Two scripts can share identical mistaken inputs or model assumptions. Agreement between two AI runs does not validate the analysis."
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Prompting checklist for statistical libraries",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Name the established, peer-reviewed library (for example, the meta package in R [12]) and the exact function you want to run.",
                  "heading": false,
                  "ol": true
                },
                {
                  "type": "text",
                  "text": "State your exact input columns, scale (for example, hazard ratios and 95% confidence limits on the log scale [5]), and random-effects model choice.",
                  "heading": false,
                  "ol": true
                },
                {
                  "type": "text",
                  "text": "Ask the AI to cite the package arguments it used, then verify those arguments in the official package documentation.",
                  "heading": false,
                  "ol": true
                },
                {
                  "type": "text",
                  "text": "Review the data table, model assumptions, and forest plot with Dr. Lee or a biostatistician before reporting.",
                  "heading": false,
                  "ol": true
                },
                {
                  "type": "text",
                  "text": "Reference: Cochrane Handbook, Chapters 6, 9 and 10 [5]; Balduzzi et al., 2019 [12].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 3–4 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The plan is agreed, which means someone now has to run it in R. Alex has never written statistical code and has no wish to debug formulas by hand. To see what difference the prompt makes, Alex compares two prompts for a random-effects meta-analysis of two example hazard ratios. The second names an R package [12], sets the input scale and asks for each argument to be explained."
                },
                {
                  "type": "text",
                  "text": "1. Prompt without guidance",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex: \"Write R code to run a random-effects meta-analysis of two hazard ratios with 95% confidence intervals (Study A: HR 0.79, 95% CI 0.69–0.90; Study B: HR 0.82, 95% CI 0.71–0.95) and make a forest plot.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Here is self-contained base R code that computes a DerSimonian-Laird random-effects meta-analysis on the log-HR scale and draws a simple forest plot:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "study <- c(\"Study A\",\"Study B\")\nhr <- c(0.79, 0.82)\nlci <- c(0.69, 0.71)\nuci <- c(0.90, 0.95)\nyi <- log(hr)\nsei <- (log(uci) - log(lci)) / (2 * 1.96)\nwi <- 1 / sei^2\ntheta_fe <- sum(wi * yi) / sum(wi)\nQ <- sum(wi * (yi - theta_fe)^2)\nC_val <- sum(wi) - sum(wi^2) / sum(wi)\ntau2 <- max(0, (Q - 1) / C_val)\nwi_re <- 1 / (sei^2 + tau2)\ntheta_re <- sum(wi_re * yi) / sum(wi_re)\nse_re <- sqrt(1 / sum(wi_re))\ncat(sprintf(\"Pooled HR: %.3f (95%% CI %.3f-%.3f)\\n\", exp(theta_re), exp(theta_re - 1.96 * se_re), exp(theta_re + 1.96 * se_re)))\nplot(hr, 2:1, xlim = c(0.5, 1.2), ylim = c(0.5, 2.5), pch = 15, xlab =\"Hazard Ratio\", ylab =\"\", yaxt =\"n\")\nsegments(lci, 2:1, uci, 2:1)\nabline(v = 1, lty = 2)\naxis(2, at = 2:1, labels = study)",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "With no package named, the chatbot wrote the statistics and the plot from scratch. The first plot shows only the two study estimates. It may run without an error, which is no proof that the estimator and the weights match the plan."
                },
                {
                  "type": "text",
                  "text": "2. Prompt with guidance (established library)",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex: \"Use the established meta package in R (metagen) for a random-effects meta-analysis of hazard ratios (sm = 'HR') for Study A (HR 0.79, 95% CI 0.69–0.90) and Study B (HR 0.82, 95% CI 0.71–0.95). Specify the log-transformed inputs clearly, explain each argument, and include summary() and forest().\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Using metagen() from the peer-reviewed meta package keeps the statistical estimator, heterogeneity calculation, and forest plot standardized and auditable:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Example R code",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "library(meta)",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "# Documented study inputs",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "study <- c(\"Study A\", \"Study B\")",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "HR <- c(0.79, 0.82)",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "lower_CI <- c(0.69, 0.71)",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "upper_CI <- c(0.90, 0.95)",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "log_HR <- log(HR)",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "SE <- (log(upper_CI) - log(lower_CI)) / (2 * 1.96)",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "result <- metagen(",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "TE = log_HR,",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "seTE = SE,",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "studlab = study,",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "sm = \"HR\",",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "common = FALSE,",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "random = TRUE",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": ")",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "summary(result)",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "forest(result)",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Argument check: TE takes the natural-log hazard ratio, seTE takes the standard error on the log scale (derived from log-transformed 95% CI bounds [5]), studlab labels each trial, sm = \"HR\" back-transforms the pooled estimate to a hazard ratio, and random = TRUE fits the random-effects model.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex gets a clean forest plot from the meta package [12].",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Before trusting either version, Alex checks three things. The hazard ratios and intervals in the code match the ones in the prompt, and the model receives their logs, with standard errors calculated from the log confidence limits. Before any pooling, Dr. Lee planned a random-effects model because the two trials studied different drugs and outcome definitions, so their effects could differ. The plan estimates between-study variance by REML, and the hand-written code used DerSimonian–Laird. Alex sets method.tau = \"REML\" and method.random.ci = \"classic\" in the metagen() call. The first matches the plan, and the second gives the same normal interval as the hand-written code. Run side by side, both estimate zero between-study variance and use normal confidence intervals here, so both give a pooled HR of 0.80 (95% CI 0.73 to 0.89). With two studies, a zero estimate says little about the true heterogeneity. With other data the two estimators can give different results.",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Code you can check",
            "explanation": "#### Running is different from being right\n\nAnalysis code can finish without any error message and give a wrong answer. Check both the inputs and the model settings. A wrong scale, a confidence limit entered as a standard error or swapped groups will change the result.\n\n#### What the pooling needs\n\nThis inverse-variance meta-analysis uses the logarithm of each hazard ratio. From a hazard ratio and its 95% confidence interval, take the natural logarithm of the hazard ratio. For a normal-based 95% interval, the standard error is the natural logarithm of the upper limit minus the natural logarithm of the lower limit, divided by 3.92. Inverse-variance weighting then gives more precise trials more weight, and the pooled value is converted back to a ratio.\n\n#### Use a documented package\n\nIn R, the `metagen()` function in the `meta` package takes each log estimate and its standard error, and the setting `sm = \"HR\"` tells it to present hazard ratios [12]. Its documentation describes the arguments, so another person can check your work.\n\n#### Ask in a way you can verify\n\nTell the model the package, the scale of each input and the model in your protocol. For a practice outcome such as stroke, a message could read, “Using `meta::metagen()`, pool these log hazard ratios and their standard errors with a random-effects model and the REML estimator named in my practice protocol.” Check every argument against the package documentation. Then recalculate one trial input by hand, compare each plotted trial with its report, verify the pooled estimate independently with the planned settings and have your supervisor review the script.",
            "application": "",
            "terms": [
              [
                "Inverse-variance weighting",
                "gives more precise studies more weight"
              ]
            ]
          }
        },
        {
          "id": "research-scene-6",
          "title": "Writing the Manuscript",
          "intro": "The chatbot writes a confident Results and Discussion paragraph without being given the actual review results. Alex needs help with writing while preserving the verified scientific meaning.",
          "questions": [
            {
              "id": "research-6-1",
              "question": "How should Alex use AI to improve the manuscript?",
              "choices": [
                {
                  "text": "Provide the extracted data, ask AI to draft the interpretation and check whether its citations support the paragraph.",
                  "feedback": "Citation checking alone does not establish that the interpretation matches the actual analyses and their limitations."
                },
                {
                  "text": "Ask AI to revise the paragraph from the abstract, then check that the edited version retains the reported estimates.",
                  "feedback": "Preserving estimates alone may miss changes to uncertainty, outcome definitions or scientific interpretation."
                },
                {
                  "text": "Write the interpretation from verified results, then request language edits and check that the scientific meaning is preserved.",
                  "feedback": "This defines the editing task and retains responsibility for the findings and their interpretation."
                }
              ],
              "correct": 2,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Alex's original paragraph:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "\"The included trials (EMPEROR-Preserved [7] and DELIVER [8]) showed that SGLT2 inhibitors had benefits in patients with HFpEF. The main benefits were in heart failure hospitalization, and the results for cardiovascular mortality were less clear. The renal results were also difficult to compare because the studies used different outcomes.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI-edited version:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "\"Across the included studies [7] [8], SGLT2 inhibitors demonstrated cardiovascular benefits in patients with HFpEF, primarily through reductions in heart failure hospitalization. Evidence for cardiovascular mortality was less conclusive, while differences in renal outcome definitions limited direct comparisons between studies.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex checks both paragraphs against the abstracts [7] [8]. The edit is shorter and clearer, and it claims nothing more about death or kidneys than the original did. Dr. Lee adds that journals and institutions differ on AI writing help, and that it may need to be disclosed [9]."
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Use AI to edit for clarity, grammar and structure. Do not let it change results, citations or conclusions.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Reference: ICMJE Recommendations on AI Use in Publishing [9].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2–3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The analysis is done. What is left is the writing, and the writing will not come. The methods won’t come together, the discussion says the same thing three times, and Dr. Lee is waiting for a draft. Alex gives in."
                },
                {
                  "type": "text",
                  "text": "Alex: \"Write the results and discussion for my systematic review.\""
                },
                {
                  "type": "text",
                  "text": "AI response",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "In our systematic review of SGLT2 inhibitors in HFpEF, empagliflozin and dapagliflozin significantly improved both cardiovascular and renal outcomes across major trials, demonstrating consistent reductions in cardiovascular mortality, heart failure hospitalization, and progression to end-stage kidney disease.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "These findings establish SGLT2 inhibitors as uniformly effective treatments for improving both cardiac and renal survival outcomes in patients with preserved ejection fraction.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "It is the best-sounding paragraph in the whole draft. Alex almost pastes it in, then checks the trial reports and kidney analyses. Empagliflozin lowered the hazard of cardiovascular death or heart failure hospitalization versus placebo [7]. Versus placebo, dapagliflozin lowered the hazard of cardiovascular death or worsening heart failure, including urgent visits [8]. Neither result shows that cardiovascular death on its own fell. The cardiovascular death HR was 0.91 (95% CI 0.76 to 1.09) in EMPEROR-Preserved [16] and 0.88 (95% CI 0.74 to 1.05) in DELIVER [8]. The kidney composites differed too. EMPEROR-Preserved’s composite included a sustained eGFR fall of 40% or more [17], and DELIVER’s post hoc one a fall of 50% or more that did not need to be sustained, among other kidney events [18]. The kidney composite HR was 0.95 (95% CI 0.73 to 1.24) in EMPEROR-Preserved [7] and 1.08 (95% CI 0.79 to 1.49) in DELIVER’s post hoc composite [18], so neither trial established a reduction. A slower fall in eGFR does not by itself show fewer cases of kidney failure. The chatbot had never even seen the review’s results. Alex discards the paragraph and writes the Results from the verified extraction and analysis outputs."
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Give writing help verified material",
            "explanation": "#### The risk in fluent text\n\nA model can write a convincing Results section when it has no results, filling the space with plausible numbers and claims. It can do the same with references.\n\n#### Give it something verified\n\nWrite the findings yourself from your analysis output. Then ask for one kind of change, such as shorter sentences, a clearer order or corrected grammar, and tell it to keep every number, interval and level of certainty.\n\n#### Compare the versions\n\nRead the original and the revision side by side. Editing can turn “was associated with” into “caused”, drop “in this subgroup” or turn an uncertain result into “no effect”.\n\n#### Interpretation is yours\n\nThe Discussion says what the result means, how sure you are, how it compares with other studies and what limits it. You have to be able to defend each of those statements. Open every paper you cite and confirm that it supports the sentence.\n\n#### Protect the data\n\nKeep identifiable patient information out of general-purpose AI tools [11]. Before pasting unpublished results, confirm that your project and institution permit it for that tool.",
            "application": ""
          }
        },
        {
          "id": "research-scene-7",
          "title": "Research Integrity and the Final Submission",
          "intro": "Before submission, Alex reviews how AI helped with search terms, code and editing. Disclosure must describe what actually happened and follow the relevant requirements.",
          "questions": [
            {
              "id": "research-7-1",
              "question": "Which approach is most appropriate?",
              "choices": [
                {
                  "text": "Describe AI use in the project log, but omit it from submission materials if all outputs were checked manually.",
                  "feedback": "Internal records and manual checks do not replace any applicable submission disclosure requirements."
                },
                {
                  "text": "Name the AI tool in acknowledgements and let that statement cover its search, analysis and writing contributions.",
                  "feedback": "A generic acknowledgement may not describe the actual uses or satisfy the relevant requirements."
                },
                {
                  "text": "Check applicable requirements, disclose the actual AI assistance and retain human responsibility for the submitted work.",
                  "feedback": "This ties disclosure to what happened and to the rules governing this submission."
                }
              ],
              "correct": 2,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Example AI disclosure statement for the writing",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "\"Generative AI tools were used to assist with preliminary search-term brainstorming, explanation of review methodology, comparison of statistical approaches, explanation and drafting of statistical code, spreadsheet formulas, and language editing. The tools were [tool name, version and developer for each task]. All search strategies, study selection decisions, extracted data, statistical analyses, and manuscript content were reviewed and verified by the authors.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Example Methods sentence for research use: \"[Tool name, version, developer] drafted R code for the random-effects meta-analysis from each trial’s hazard ratio and 95% CI. The authors checked the inputs, settings and output against the source reports.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Match your disclosure to the tools you used and the journal's requirements.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The manuscript is finished. The cursor sits over the submit button, and AI has had a hand in several stages of the work."
                },
                {
                  "type": "text",
                  "text": "Brainstorming search terms",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Understanding systematic review methodology",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Comparing statistical approaches",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Writing and debugging R code",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Creating Excel formulas, each checked on rows worked out by hand",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Improving manuscript grammar and organization",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Before submitting, Alex reads the journal’s author instructions, the ICMJE recommendations [9] and the AI guidance from MIT Libraries [10] and Stanford’s medical library [11]. Does any of this need to be disclosed?"
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Keep a record of AI assistance",
            "explanation": "Record which tasks used AI and what the researcher checked. Disclosure should describe the actual use and follow ICMJE recommendations [9].\n\nJournals set their own rules, so read yours before you submit. In FLEX coursework, disclose whether, when and how you used AI [1]. AI tools cannot be authors. You are responsible for the AI-assisted material you submit [9]. ICMJE asks you to describe AI use in the cover letter and in the paper [9]. For AI used to prepare the manuscript, Elsevier journals want a declaration just before the references, though basic grammar, spelling and punctuation checks are exempt, and AI used in the research itself is described reproducibly in the Methods or another relevant section [14]. BMJ wants it in the contributor section, with more detail in the methods for research use [15]. Do not cite AI output as a primary source [9].\n\nFor evidence synthesis, Cochrane, the Campbell Collaboration, JBI and the Collaboration for Environmental Evidence state that authors remain responsible, use AI with human oversight and report any AI that makes or suggests judgements [13].\n\nStanford’s medical library says to keep protected health information out of AI tools, report the tool and version, and keep a person checking the work [11]. MIT Libraries says to cite AI use in the text, the references or the acknowledgements [10].",
            "application": ""
          }
        }
      ],
      "summary": [
        {
          "type": "text",
          "text": "Use AI to brainstorm. You make the scientific judgments.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Your team decides the eligibility criteria, outcomes and statistics.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Check every number against the original paper.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Run code only after you or your supervisor have checked it.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Write your findings yourself and let AI edit the wording.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Disclose AI use the way your journal asks.",
          "heading": false,
          "li": true
        }
      ],
      "references": [
        {
          "title": "UBC Library. MD Program: FLEX (MEDD 419, MEDD 429, MEDD 449) – Artificial Intelligence / GenAI.",
          "url": "https://guides.library.ubc.ca/flex/chatgpt",
          "abstract": "From the FLEX (MED 419) Coursebook: \"FLEX allows the use of AI as a tool, but not as a replacement for student-generated work; students are asked to seek/read/cite genuine sources of relevant material, and to reflect on and document their real-life experiences. Students must also check their work, be able to defend anything they submit, and provide details on how they produced it. This includes disclosing whether, when/how AI was used in completing all coursework. Failure by a student to disclose the use of AI and/or declare how AI was used in work submitted to the course would be considered a breach of academic integrity. See HTTPS://ACADEMICINTEGRITY.UBC.CA/GENAI/ \""
        },
        {
          "title": "UBC Library. MD Program: FLEX Project Support.",
          "url": "https://guides.library.ubc.ca/MEDD/flex",
          "abstract": "Please see our FLEX guide for lots of information to help you get started on FLEX-related research."
        },
        {
          "title": "Page MJ, McKenzie JE, Bossuyt PM, et al. The PRISMA 2020 statement: an updated guideline for reporting systematic reviews. BMJ. 2021;372.",
          "url": "https://doi.org/10.1136/bmj.n71",
          "abstract": "The Preferred Reporting Items for Systematic reviews and Meta-Analyses (PRISMA) statement, published in 2009, was designed to help systematic reviewers transparently report why the review was done, what the authors did, and what they found. Over the past decade, advances in systematic review methodology and terminology have necessitated an update to the guideline. The PRISMA 2020 statement replaces the 2009 statement and includes new reporting guidance that reflects advances in methods to identify, select, appraise, and synthesise studies. The structure and presentation of the items have been modified to facilitate implementation. In this article, we present the PRISMA 2020 27-item checklist, an expanded checklist that details reporting recommendations for each item, the PRISMA 2020 abstract checklist, and the revised flow diagrams for original and updated reviews."
        },
        {
          "title": "Shamseer L, Moher D, Clarke M, et al. Preferred reporting items for systematic review and meta-analysis protocols (PRISMA-P) 2015: elaboration and explanation. BMJ. 2015;350.",
          "url": "https://doi.org/10.1136/bmj.g7647",
          "abstract": "Protocols of systematic reviews and meta-analyses allow for planning and documentation of review methods, act as a guard against arbitrary decision making during review conduct, enable readers to assess for the presence of selective reporting against completed reviews, and, when made publicly available, reduce duplication of efforts and potentially prompt collaboration. Evidence documenting the existence of selective reporting and excessive duplication of reviews on the same or similar topics is accumulating and many calls have been made in support of the documentation and public availability of review protocols. Several efforts have emerged in recent years to rectify these problems, including development of an international register for prospective reviews (PROSPERO) and launch of the first open access journal dedicated to the exclusive publication of systematic review products, including protocols (BioMed Central's Systematic Reviews). Furthering these efforts and building on the PRISMA (Preferred Reporting Items for Systematic Reviews and Meta-analyses) guidelines, an international group of experts has created a guideline to improve the transparency, accuracy, completeness, and frequency of documented systematic review and meta-analysis protocols--PRISMA-P (for protocols) 2015. The PRISMA-P checklist contains 17 items considered to be essential and minimum components of a systematic review or meta-analysis protocol.This PRISMA-P 2015 Explanation and Elaboration paper provides readers with a full understanding of and evidence about the necessity of each item as well as a model example from an existing published protocol. This paper should be read together with the PRISMA-P 2015 statement. Systematic review authors and assessors are strongly encouraged to make use of PRISMA-P when drafting and appraising review protocols."
        },
        {
          "title": "Higgins JPT, Thomas J, Chandler J, et al., editors. Cochrane Handbook for Systematic Reviews of Interventions. Cochrane.",
          "url": "https://training.cochrane.org/handbook",
          "abstract": "Cochrane Handbook for Systematic Reviews of Interventions Methodological Expectations of Cochrane Intervention Reviews (MECIR) Cochrane Style Manual News News Exclude news Breadcrumb Home For authors Handbooks and manuals Cochrane Handbook for Systematic Reviews of Interventions Cochrane Handbook for Systematic Reviews of Interventions (current version) Part 1: About Cochrane Reviews Chapter I: Introduction Chapter II: Planning a Cochrane Review Chapter III: Reporting the review III.S1 Supplementary material: Considerations and recommendations for figures in Cochrane reviews: graphs of statistical data III.S2 Supplementary material: Guidance for writing a Cochrane Plain language summary Chapter IV: Updating a review Chapter V: Overviews of Reviews Part 2: Core methods Chapter 1: Starting a review Chapter 2: Determining the scope of the review and the questions it will address Chapter 3: Defining the criteria for including studies and how they will be grouped for the synthesis Chapter 4: Searching for and selecting studies 4.S1 Supplementary material: Technical supplement 4.S2 Supplementary material: Appendix of resources Chapter 5: Collecting data Chapter 6: Choosing effect measures and computing estimates of effect Chapter 7: Considering bias and conflicts of interest among the included studies Chapter 8: Assessing risk of bias in a randomized trial Chapter 9: Summarizing study characteristics and preparing for synthesis Chapter 10: Analysing data and undertaking meta-analyses Chapter 11: Undertaking network meta-analyses Chapter 12: Synthesizing and presenting findings using other methods Chapter 13: Assessing risk of bias due to missing results in a synthesis Chapter 14: Completing ‘Summary of findings’ tables and grading the certainty of the evidence Chapter 15: Interpreting results and drawing conclusions Part 3: Specific perspectives in reviews Chapter 16: Equity and specific populations Chapter 17: Intervention complexity Chapter 18: Patient-reported outcomes Chapter 19: Adverse effects Chapter 20: Economic evidence 20.S Technical Supplement: Integrated full systematic review of economic evidence Chapter 21: Living systematic reviews Part 4: Other topics Chapter 22: Prospective, collaborative approaches to meta-analysis Chapter 23: Including variants on randomized trials Chapter 24: Including non-randomized studies on intervention effects Chapter 25: Assessing risk of bias in a non-randomized study Chapter 26: Individual participant data Version 6.5, 2024"
        },
        {
          "title": "Sterne JAC, Savović J, Page MJ, et al. RoB 2: a revised tool for assessing risk of bias in randomised trials. BMJ. 2019;366.",
          "url": "https://doi.org/10.1136/bmj.l4898",
          "abstract": "Assessment of risk of bias is regarded as an essential component of a systematic review on the effects of an intervention. The most commonly used tool for randomised trials is the Cochrane risk-of-bias tool. We updated the tool to respond to developments in understanding how bias arises in randomised trials, and to address user feedback on and limitations of the original tool."
        },
        {
          "title": "Anker SD, Butler J, Filippatos G, et al. Empagliflozin in Heart Failure with a Preserved Ejection Fraction. New England Journal of Medicine. 2021;385:1451–1461.",
          "url": "https://doi.org/10.1056/NEJMoa2107038",
          "abstract": "BACKGROUND: Sodium-glucose cotransporter 2 inhibitors reduce the risk of hospitalization for heart failure in patients with heart failure and a reduced ejection fraction, but their effects in patients with heart failure and a preserved ejection fraction are uncertain. METHODS: In this double-blind trial, we randomly assigned 5988 patients with class II-IV heart failure and an ejection fraction of more than 40% to receive empagliflozin (10 mg once daily) or placebo, in addition to usual therapy. The primary outcome was a composite of cardiovascular death or hospitalization for heart failure. RESULTS: Over a median of 26.2 months, a primary outcome event occurred in 415 of 2997 patients (13.8%) in the empagliflozin group and in 511 of 2991 patients (17.1%) in the placebo group (hazard ratio, 0.79; 95% confidence interval [CI], 0.69 to 0.90; P<0.001). This effect was mainly related to a lower risk of hospitalization for heart failure in the empagliflozin group. The effects of empagliflozin appeared consistent in patients with or without diabetes. The total number of hospitalizations for heart failure was lower in the empagliflozin group than in the placebo group (407 with empagliflozin and 541 with placebo; hazard ratio, 0.73; 95% CI, 0.61 to 0.88; P<0.001). Uncomplicated genital and urinary tract infections and hypotension were reported more frequently with empagliflozin. CONCLUSIONS: Empagliflozin reduced the combined risk of cardiovascular death or hospitalization for heart failure in patients with heart failure and a preserved ejection fraction, regardless of the presence or absence of diabetes. (Funded by Boehringer Ingelheim and Eli Lilly; EMPEROR-Preserved ClinicalTrials.gov number, NCT03057951)."
        },
        {
          "title": "Solomon SD, McMurray JJV, Claggett B, et al. Dapagliflozin in Heart Failure with Mildly Reduced or Preserved Ejection Fraction. New England Journal of Medicine. 2022;387:1089–1098.",
          "url": "https://doi.org/10.1056/NEJMoa2206286",
          "abstract": "BACKGROUND: Sodium-glucose cotransporter 2 (SGLT2) inhibitors reduce the risk of hospitalization for heart failure and cardiovascular death among patients with chronic heart failure and a left ventricular ejection fraction of 40% or less. Whether SGLT2 inhibitors are effective in patients with a higher left ventricular ejection fraction remains less certain. METHODS: We randomly assigned 6263 patients with heart failure and a left ventricular ejection fraction of more than 40% to receive dapagliflozin (at a dose of 10 mg once daily) or matching placebo, in addition to usual therapy. The primary outcome was a composite of worsening heart failure (which was defined as either an unplanned hospitalization for heart failure or an urgent visit for heart failure) or cardiovascular death, as assessed in a time-to-event analysis. RESULTS: Over a median of 2.3 years, the primary outcome occurred in 512 of 3131 patients (16.4%) in the dapagliflozin group and in 610 of 3132 patients (19.5%) in the placebo group (hazard ratio, 0.82; 95% confidence interval [CI], 0.73 to 0.92; P<0.001). Worsening heart failure occurred in 368 patients (11.8%) in the dapagliflozin group and in 455 patients (14.5%) in the placebo group (hazard ratio, 0.79; 95% CI, 0.69 to 0.91); cardiovascular death occurred in 231 patients (7.4%) and 261 patients (8.3%), respectively (hazard ratio, 0.88; 95% CI, 0.74 to 1.05). Total events and symptom burden were lower in the dapagliflozin group than in the placebo group. Results were similar among patients with a left ventricular ejection fraction of 60% or more and those with a left ventricular ejection fraction of less than 60%, and results were similar in prespecified subgroups, including patients with or without diabetes. The incidence of adverse events was similar in the two groups. CONCLUSIONS: Dapagliflozin reduced the combined risk of worsening heart failure or cardiovascular death among patients with heart failure and a mildly reduced or preserved ejection fraction. (Funded by AstraZeneca; DELIVER ClinicalTrials.gov number, NCT03619213.)."
        },
        {
          "title": "International Committee of Medical Journal Editors. Recommendations: Use of Artificial Intelligence in Publishing.",
          "url": "https://www.icmje.org/recommendations/browse/artificial-intelligence/",
          "abstract": "Proliferation of artificial intelligence (AI) and large language models (LLMs) has made their use ubiquitous and the utility of AI/LLM in advancing science holds promise. However, there are concerns regarding validity, confidentiality, transparency, and accountability in the use of AI/LLM in scientific publishing. Because AI can generate authoritative-sounding output that can be incorrect, incomplete, or biased, humans are ultimately responsible for reviewing and ensuring the accuracy of any content generated with assistance of AI. Therefore, authors, reviewers, and editors/publishers should adhere to the following principles when using AI/LLM:"
        },
        {
          "title": "MIT Libraries. Citing AI tools. Updated October 15, 2026.",
          "url": "https://libguides.mit.edu/cite-AI-tools",
          "abstract": ""
        },
        {
          "title": "Stanford Lane Medical Library. Responsible Use of AI (evidence synthesis guide). Updated November 18, 2026.",
          "url": "https://laneguides.stanford.edu/c.php?g=1510721&p=11473100",
          "abstract": ""
        },
        {
          "title": "Balduzzi S, Rücker G, Schwarzer G. How to perform a meta-analysis with R: a practical tutorial. Evid Based Ment Health. 2019;22(4):153–160.",
          "url": "https://doi.org/10.1136/ebmental-2019-300117",
          "abstract": "OBJECTIVE: Meta-analysis is of fundamental importance to obtain an unbiased assessment of the available evidence. In general, the use of meta-analysis has been increasing over the last three decades with mental health as a major research topic. It is then essential to well understand its methodology and interpret its results. In this publication, we describe how to perform a meta-analysis with the freely available statistical software environment R, using a working example taken from the field of mental health. METHODS: R package meta is used to conduct standard meta-analysis. Sensitivity analyses for missing binary outcome data and potential selection bias are conducted with R package metasens. All essential R commands are provided and clearly described to conduct and report analyses. RESULTS: The working example considers a binary outcome: we show how to conduct a fixed effect and random effects meta-analysis and subgroup analysis, produce a forest and funnel plot and to test and adjust for funnel plot asymmetry. All these steps work similar for other outcome types. CONCLUSIONS: R represents a powerful and flexible tool to conduct meta-analyses. This publication gives a brief glimpse into the topic and provides directions to more advanced meta-analysis methods available in R."
        },
        {
          "title": "Flemyng E, Noel-Storr A, Macura B, et al. Position statement on artificial intelligence (AI) use in evidence synthesis across Cochrane, the Campbell Collaboration, JBI, and the Collaboration for Environmental Evidence 2025. JBI Evid Synth. 2025;23(11):2162–2166.",
          "url": "https://doi.org/10.11124/JBIES-25-00480",
          "abstract": "Key messages: Evidence synthesists are ultimately responsible for their evidence synthesis, including the decision to use artificial intelligence (AI) and automation, and to ensure adherence to legal and ethical standards. AI and automation in evidence synthesis should be used with human oversight."
        },
        {
          "title": "Elsevier. Generative AI policies for journals. Updated December 2026.",
          "url": "https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals",
          "abstract": ""
        },
        {
          "title": "BMJ. AI use: policy for authors.",
          "url": "https://authors.bmj.com/policies/ai-use/",
          "abstract": ""
        },
        {
          "title": "Anker S. EMPEROR-Preserved: main results (conference slides). 2021.",
          "url": "https://clinicaltrialresults.org/wp-content/uploads/2021/08/Anker_Emperor-Preserved.pdf",
          "abstract": ""
        },
        {
          "title": "Sharma A, Ferreira JP, Zannad F, et al. Cardiac and kidney benefits of empagliflozin in heart failure across the spectrum of kidney function: Insights from the EMPEROR-Preserved trial. European Journal of Heart Failure. 2023;25(8):1337–1348.",
          "url": "https://doi.org/10.1002/ejhf.2857",
          "abstract": ""
        },
        {
          "title": "Mc Causland FR, Claggett BL, Vaduganathan M, et al. Dapagliflozin and Kidney Outcomes in Patients With Heart Failure With Mildly Reduced or Preserved Ejection Fraction: A Prespecified Analysis of the DELIVER Randomized Clinical Trial. JAMA Cardiology. 2023;8(1):56–65.",
          "url": "https://doi.org/10.1001/jamacardio.2022.4210",
          "abstract": ""
        },
        {
          "title": "Vaduganathan M, Docherty KF, Claggett BL, et al. SGLT-2 inhibitors in patients with heart failure: a comprehensive meta-analysis of five randomised controlled trials. Lancet. 2022;400:757-767.",
          "url": "https://doi.org/10.1016/S0140-6736(22)01429-5",
          "abstract": "BACKGROUND: SGLT2 inhibitors are strongly recommended in guidelines to treat patients with heart failure with reduced ejection fraction, but their clinical benefits at higher ejection fractions are less well established. Two large-scale trials, DELIVER and EMPEROR-Preserved, in heart failure with mildly reduced or preserved ejection fraction have been done, providing power to examine therapeutic effects on cardiovascular mortality and in patient subgroups when combined with the earlier trials in reduced ejection fraction.\n\nMETHODS: We did a prespecified meta-analysis of DELIVER and EMPEROR-Preserved, and subsequently included trials that enrolled patients with reduced ejection fraction (DAPA-HF and EMPEROR-Reduced) and those admitted to hospital with worsening heart failure, irrespective of ejection fraction (SOLOIST-WHF). Using trial-level data with harmonised endpoint definitions, we did a fixed-effects meta-analysis to estimate the effect of SGLT2 inhibitors on various clinical endpoints in heart failure The primary endpoint for this meta-analysis was time from randomisation to the occurrence of the composite of cardiovascular death or hospitalisation for heart failure. We assessed heterogeneity in treatment effects for the primary endpoint across subgroups of interest. This study is registered with PROSPERO, CRD42022327527.\n\nFINDINGS: Among 12 251 participants from DELIVER and EMPEROR-Preserved, SGLT2 inhibitors reduced composite cardiovascular death or first hospitalisation for heart failure (hazard ratio 0·80 [95% CI 0·73-0·87]) with consistent reductions in both components: cardiovascular death (0·88 [0·77-1·00]) and first hospitalisation for heart failure (0·74 [0·67-0·83]). In the broader context of the five trials of 21 947 participants, SGLT2 inhibitors reduced the risk of composite cardiovascular death or hospitalisation for heart failure (0·77 [0·72-0·82]), cardiovascular death (0·87 [0·79-0·95]), first hospitalisation for heart failure (0·72 [0·67-0·78]), and all-cause mortality (0·92 [0·86-0·99]). These treatment effects for each of the studied endpoints were consistently observed in both the trials of heart failure with mildly reduced or preserved ejection fraction and across all five trials. Treatment effects on the primary endpoint were generally consistent across the 14 subgroups examined, including ejection fraction.\n\nINTERPRETATION: SGLT2 inhibitors reduced the risk of cardiovascular death and hospitalisations for heart failure in a broad range of patients with heart failure, supporting their role as a foundational therapy for heart failure, irrespective of ejection fraction or care setting.\n\nFUNDING: None."
        }
      ],
      "background": [
        "A systematic review answers a defined research question using explicit methods for finding, selecting and evaluating studies.",
        "Alex uses AI to draft search terms, explain code and edit prose, and checks each output against a source."
      ]
    },
    {
      "id": "ethics",
      "label": "AI Ethics, Privacy, and Health Equity",
      "title": "When detection does not mean access",
      "description": "Alex joins a rural BC clinic that has started screening for diabetic eye disease, hours from the nearest eye specialist.",
      "duration": "Estimated 15–20 minutes",
      "sourceTab": "t.j42zwwf8yssh",
      "objectives": [
        "Describe how community retinal photography and automated screening fit into rural diabetic eye care.",
        "Explain screening results and their limits to patients.",
        "Judge whether a screening program serves all its patients.",
        "Answer patients’ questions about their images and data.",
        "Judge what happens to patients after a screening result."
      ],
      "scenes": [
        {
          "id": "ethics-scene-1",
          "title": "Bringing Eye Screening Closer to Home",
          "intro": "A rural clinic can take retinal photographs locally. An authorized AI screening system identifies people who may need further assessment.",
          "questions": [
            {
              "id": "ethics-1-1",
              "question": "From that trial week, how many patients still need to travel for an eye assessment?",
              "choices": [
                {
                  "text": "2",
                  "feedback": "The 5 who were flagged need one too."
                },
                {
                  "text": "5",
                  "feedback": "Two more were sent for an examination because of a symptom the screen does not check."
                },
                {
                  "text": "7",
                  "feedback": "5 flagged by the system and 2 with blurred vision. A negative screen is not a full eye examination."
                },
                {
                  "text": "25",
                  "feedback": "These were not flagged. Only 2 of them had another reason to be examined."
                }
              ],
              "correct": 2,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "AI may improve access to screening without eliminating the need for specialist care.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Reference: Michael Smith Health Research BC, National Tele-ophthalmology Research Program [1].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex’s new placement is a rural family medicine clinic. On the first morning Dr. Chen, the supervising family physician, can hardly wait to show Alex the back room, where the clinic now takes retinal photographs for AI screening."
                },
                {
                  "type": "text",
                  "text": "Dr. Chen: \"We've had trouble getting patients screened regularly. The nearest ophthalmology clinic is several hours away, and many patients don't have reliable transportation.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex: \"So patients can now get their eyes checked here?\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Chen: \"They can have retinal photographs taken here. The AI system analyzes the images and tells us whether further assessment is recommended.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "She adds a caution. The system looks for diabetic retinopathy that needs referral. It is not a full eye examination and it does not check for every eye disease."
                },
                {
                  "type": "text",
                  "text": "Last week they tried it on 30 patients. The system recommended referral for 5 and not for 25. Two of those 25 mentioned that far-off signs had become blurry, so Dr. Chen sent them for a full eye examination as well."
                }
              ]
            },
            {
              "id": "ethics-1-2",
              "question": "What should Alex do for Mrs. Bell?",
              "choices": [
                {
                  "text": "Photograph her today and act on whatever the screening system reports.",
                  "feedback": "She already has a diagnosis and a specialist following her. A screening result adds nothing to that plan."
                },
                {
                  "text": "Skip the screening photographs and make sure she keeps her spring visit.",
                  "feedback": "Screening looks for people who need an eye assessment. She has had one and has the next one booked."
                },
                {
                  "text": "Send a new referral today so that she is seen before the spring.",
                  "feedback": "Nothing has changed since her examination, and the specialist has already set the interval."
                },
                {
                  "text": "Replace her spring visit with yearly photographs closer to home.",
                  "feedback": "The clinic cannot swap a specialist plan for screening, which does not replace an eye examination."
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Mrs. Bell goes home without a photograph and with her spring visit still booked.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Word about the camera gets around. Mrs. Bell, 66, who has type 2 diabetes, comes in asking to have her picture taken. Her vision has not changed. Settling into the chair, she mentions that an ophthalmologist examined her eyes with dilating drops two months ago, found mild retinopathy and booked her to return in the spring."
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Follow the whole screening pathway",
            "explanation": "#### Why screen\n\nDiabetic retinopathy damages the small blood vessels of the retina. Vision can stay normal while the damage advances, so people with diabetes are examined on a schedule, and screening can find it before symptoms and identify who needs assessment or treatment [6].\n\n#### What tele-screening is\n\nA camera in a community clinic photographs the retina. In tele-screening, a clinician elsewhere grades the image [1]. In autonomous screening, the system gives a result without specialist grading [2], and the program uses it to decide the next step. This brings the first step closer to people who live far from eye care.\n\n#### A pathway with several steps\n\nThe photograph is only one step. A working service also needs a result, a way to tell the patient, a referral that is actually booked, a way for the patient to get there and someone who notices a missed visit.\n\n#### Screening has limits\n\nThis program screens for diabetic retinopathy in people without new symptoms. It is not a full eye examination. A person with blurred vision, pain or sudden change needs an examination whatever the screen shows, and a person already followed by an eye specialist does not need screening to find a known disease.",
            "application": ""
          }
        },
        {
          "id": "ethics-scene-2",
          "title": "A Positive Screening Result",
          "intro": "Mr. Singh receives a “referral recommended” result. Consider what that result means, then interpret a sensitivity value.",
          "questions": [
            {
              "id": "ethics-2-1",
              "question": "What should Alex tell Mr. Singh?",
              "choices": [
                {
                  "text": "Your left eye needs a specialist to look at it. We don’t yet know how serious it is.",
                  "feedback": "The report points to the left eye and recommends assessment. It gives no severity."
                },
                {
                  "text": "Your right eye needs a specialist to look at it. We don’t yet know how serious it is.",
                  "feedback": "The report found no referable findings in the right eye."
                },
                {
                  "text": "Your left eye has disease that threatens your sight. The specialist will choose the treatment.",
                  "feedback": "The report does not say how severe the findings are."
                },
                {
                  "text": "Only your left eye will need checking. Your right eye has been cleared.",
                  "feedback": "Screening does not clear an eye. A specialist examination covers both."
                }
              ],
              "correct": 0,
              "multi": false,
              "before": [
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The first patient Alex books into the new program is Mr. Singh, 63. He has type 2 diabetes and has not had retinal screening in several years."
                },
                {
                  "type": "text",
                  "text": "He works at a local lumber mill, lives outside town and has come in still wearing his work boots."
                },
                {
                  "type": "text",
                  "text": "Mr. Singh: \"I see fine. I only came in because Dr. Chen asked me to.\""
                },
                {
                  "type": "text",
                  "text": "The photographs take a few minutes. He is already looking for his keys when the screen changes."
                },
                {
                  "type": "text",
                  "text": "AI SCREENING RESULT",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Referral recommended.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Findings suggest diabetic retinopathy requiring further ophthalmic assessment.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "This is a screening result, not a definitive diagnosis or treatment plan.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Under the result, the report lists each eye: right eye, no referable findings; left eye, findings suggest referable retinopathy."
                },
                {
                  "type": "text",
                  "text": "Mr. Singh: \"Referral? I told you I see fine. Am I going blind?\""
                },
                {
                  "type": "text",
                  "text": "Alex: \"The system flagged his images. Does that mean he definitely has vision-threatening diabetic retinopathy?\""
                },
                {
                  "type": "text",
                  "text": "Dr. Chen: \"Not necessarily. We need to understand what the result means and follow the recommended referral pathway.\""
                }
              ],
              "after": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Dr. Chen: \"Mr. Singh, the camera found changes that an eye specialist needs to look at. It cannot tell us how serious they are.\""
                },
                {
                  "type": "text",
                  "text": "Mr. Singh: \"All right. I will see what I can do about getting there.\""
                },
                {
                  "type": "text",
                  "text": "Dr. Chen sends the referral that afternoon."
                },
                {
                  "type": "text",
                  "text": "Outside the trial",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Researchers watched nurses use a diabetic eye disease system in eleven clinics in Thailand. The quality of images the model required was at odds with what busy clinics with limited resources could produce, and this affected nurses and patients [9]."
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "A positive screen is a reason to examine the eyes. The examination decides the diagnosis."
                }
              ]
            },
            {
              "id": "ethics-2-2",
              "question": "If an AI screening system has 90% sensitivity, what does that mean?",
              "choices": [
                {
                  "text": "About 90% of people with the target condition receive a positive screening result.",
                  "feedback": "Sensitivity uses people who truly have the target condition as its denominator."
                },
                {
                  "text": "About 90% of people with a positive screening result truly have the target condition.",
                  "feedback": "This reverses the conditioning: it describes positive predictive value, not sensitivity."
                },
                {
                  "text": "About 90% of people without the target condition receive a negative screening result.",
                  "feedback": "This describes specificity, which uses people without the condition as its denominator."
                },
                {
                  "text": "About 90% of all people screened receive a result that matches their disease status.",
                  "feedback": "This describes overall accuracy rather than sensitivity among people with the condition."
                }
              ],
              "correct": 0,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "An AI system can have strong overall performance and still produce false negatives, false positives, or ungradable images.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Reference: Abràmoff et al., 2018 [2].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex learns that AI systems are evaluated using measures such as sensitivity and specificity.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "A landmark study of an autonomous diabetic retinopathy screening system reported sensitivity of 87.2% and specificity of 90.7% for detecting more-than-mild diabetic retinopathy under its study conditions.",
                  "heading": false
                }
              ]
            },
            {
              "id": "ethics-2-3",
              "question": "What are the NNT of transport support and the NNH of the new image setting?",
              "multi": false,
              "correct": 1,
              "choices": [
                {
                  "text": "NNT 20 and NNH 4",
                  "feedback": "These are the differences themselves. Divide 1 by each absolute difference: 1 / 0.20 and 1 / 0.04."
                },
                {
                  "text": "NNT 5 and NNH 25",
                  "feedback": "Transport adds 20 completed follow-ups per 100, so 1 / 0.20 = 5. The setting adds 4 wrong referrals per 100, so 1 / 0.04 = 25."
                },
                {
                  "text": "NNT 2 and NNH 25",
                  "feedback": "The NNH is right, but 100 / 60 uses only the group with support. NNT needs the difference between the groups: 0.60 − 0.40."
                },
                {
                  "text": "NNT 5 and NNH 4",
                  "feedback": "The NNT is right, but 4 is the number of extra wrong referrals per 100. The NNH is 1 / 0.04 = 25."
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Dr. Chen asks Alex to work through an example with round numbers.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Without transport support, 40 of 100 referred patients complete specialist follow-up. With it, 60 of 100 do.",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Among people without retinopathy, a new image setting wrongly refers 4 more of every 100 than the old setting.",
                  "heading": false,
                  "li": true
                }
              ],
              "after": [
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "NNT and NNH are 1 divided by the absolute difference between two groups. Cochrane writes them as NNTB (benefit) and NNTH (harm) [8].",
                  "heading": false
                }
              ]
            },
            {
              "id": "ethics-2-4",
              "question": "Roughly what is the chance that Mr. Singh has referable retinopathy?",
              "choices": [
                {
                  "text": "About 2 in 10.",
                  "feedback": "34 of 200 is how common the disease was before anyone had a result."
                },
                {
                  "text": "About 6 in 10.",
                  "feedback": "30 of the 50 flagged people had the disease. This is the positive predictive value."
                },
                {
                  "text": "About 8 in 10.",
                  "feedback": "Agreement over all 200 people or the published accuracy does not say what a positive result means for him."
                },
                {
                  "text": "About 9 in 10.",
                  "feedback": "30 of 34 is the sensitivity: how many people with the disease were flagged."
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Mr. Singh thinks it over. “So more likely than not,” he says, and puts his keys back in his pocket.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "At the door, keys in hand, Mr. Singh turns around. He does not want a lecture. He wants to know the chances that he really has it."
                },
                {
                  "type": "text",
                  "text": "A clinic in the next valley has used the same system for a year, with similar patients, and examined the eyes of all 200 people it screened. The system flagged 50 of them. Referable retinopathy was present in 34 people, and 30 of those 34 had been flagged."
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Interpret a screening result carefully",
            "explanation": "Sensitivity is the proportion of people with the condition who test positive. Specificity is the proportion without the condition who test negative.\n\nPositive predictive value (PPV) and negative predictive value (NPV) depend on disease prevalence and give the probability that a positive or negative result is true.\n\nNumber needed to treat (NNT) and number needed to harm (NNH) summarize how many patients must receive an intervention to achieve one benefit or cause one harm.",
            "application": ""
          }
        },
        {
          "id": "ethics-scene-3",
          "title": "When the AI Cannot Interpret an Image",
          "intro": "Repeated photographs remain ungradable. The system cannot provide a reliable screening result, and the patient asks whether their eyes are healthy.",
          "questions": [
            {
              "id": "ethics-3-1",
              "question": "What happens next for Mr. Dhillon?",
              "choices": [
                {
                  "text": "He is referred to the eye clinic today.",
                  "feedback": "The clinic rule allows one more try with dilating drops first."
                },
                {
                  "text": "He gets dilating drops and one more photograph, then a referral if that fails.",
                  "feedback": "This follows the rule Dr. Chen described."
                },
                {
                  "text": "He is booked to be photographed again at his yearly visit.",
                  "feedback": "He has no result, so he cannot wait a year."
                },
                {
                  "text": "The technician keeps photographing until the system gives a grade.",
                  "feedback": "The rule stops the attempts after one dilated try."
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Dr. Chen explains that a cataract, small pupils, other cloudiness in the eye or the way the camera was used can all spoil an image. Alex sees why the clinic has a rule: without a plan for unreadable photographs, patients like Mr. Dhillon could go home without ever being screened."
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "A technology that works well for most patients can still create inequities if its failures are concentrated among patients who already face barriers to care.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Dr. Chen: \"Before we start, our rule here: after two failed photographs, we use drops to widen the pupil and try once more. If that fails too, I refer.\""
                },
                {
                  "type": "text",
                  "text": "Later that morning it is Mr. Dhillon’s turn. His first photographs come out blurry. The technician takes them again. The screen still cannot grade them."
                },
                {
                  "type": "text",
                  "text": "AI SCREENING RESULT",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Insufficient image quality. Unable to provide a reliable screening result."
                },
                {
                  "type": "text",
                  "text": "Mr. Dhillon: \"So does that mean my eyes are fine?\""
                }
              ]
            },
            {
              "id": "ethics-3-2",
              "question": "What should the technician do next?",
              "choices": [
                {
                  "text": "Take another photograph of the left eye today.",
                  "feedback": "The cause of the blur was found and fixed. If the eye still cannot be graded, the clinic’s rule on drops and referral applies."
                },
                {
                  "text": "Arrange an eye examination of the left eye without more photographs.",
                  "feedback": "This is the next step when images stay ungradable. Here a fixable cause has just been found."
                },
                {
                  "text": "Record this visit as referral not indicated.",
                  "feedback": "Only the right eye was graded. It says nothing about the left."
                },
                {
                  "text": "Book screening of both eyes again in six months.",
                  "feedback": "The left eye would go six months with no result."
                }
              ],
              "correct": 0,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "The technician photographs the left eye again while the patient waits. If the left eye remains ungradable, the clinic’s rule for dilation and referral applies.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "With the next patient, the right-eye result is referral not indicated, but both photographs of the left eye are too blurred to grade. Then the technician tilts the camera to the light, finds a fingerprint on the lens and cleans it. The patient is still in the chair."
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Distinguish no result from a negative result",
            "explanation": "#### Three possible outcomes\n\nA screening system can report that referral is needed, report that no referable disease was found or give no result because the image is ungradable. An ungradable result leaves it unknown whether the disease is present.\n\n#### Why images fail\n\nSmall pupils, cataract, glare, blinking, a dirty lens, poor focus and an off-center picture can all hide the retina. A smudged lens or poor alignment can be corrected before a retake. A persistent cataract can need an eye assessment.\n\n#### When to retake or refer\n\nFollow the clinic’s protocol. Fix what can be fixed and retake the image. If the image remains ungradable, dilate if the protocol allows it. Refer if dilation is unavailable or the dilated image still cannot be graded. The patient should leave knowing that there is no result yet and what will happen.\n\n#### Imageability and accuracy\n\nIn the pivotal trial of one autonomous system (IDx-DR), 819 of 852 participants with a reference diagnosis received an AI result, which is 96.1%. Among those results, sensitivity was 87.2% and specificity 90.7% for more-than-mild retinopathy or diabetic macular edema [2]. A program that reports accuracy only on readable images leaves out everyone who got no answer, so report the ungradable share too.",
            "application": "",
            "terms": [
              [
                "Ungradable",
                "the image is too poor for the system to give a result"
              ]
            ]
          }
        },
        {
          "id": "ethics-scene-4",
          "title": "Does the AI Work Equally Well for Everyone?",
          "intro": "The clinic observes more ungradable images among older patients with cataracts. Overall performance cannot answer whether everyone can access and benefit from the service.",
          "questions": [
            {
              "id": "ethics-4-1",
              "question": "How many of the older patients with cataracts have had neither a screening result nor an eye examination?",
              "choices": [
                {
                  "text": "3",
                  "feedback": "These 3 are the ones who did get an examination."
                },
                {
                  "text": "9",
                  "feedback": "12 had no result and 3 of them were examined, so 9 have had nothing."
                },
                {
                  "text": "12",
                  "feedback": "3 of these have since been examined."
                },
                {
                  "text": "28",
                  "feedback": "These 28 are the ones who got a result."
                }
              ],
              "correct": 1,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Additional teaching point",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "These are possible reasons groups differ in test performance or access:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Training data that do not adequately represent the intended population",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Differences in image acquisition equipment or technique",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Differences in disease prevalence, which change predictive values, or in patient characteristics",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Inappropriate outcome definitions",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Changes in performance when an algorithm is deployed outside its validated setting",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Unequal access to screening and follow-up",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Evaluate performance across local patient groups on an ongoing basis.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Reference: World Health Organization, Ethics and Governance of AI for Health [3].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2–3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "A few weeks in, the clinic looks back at how screening is going. Alex reviews the ungradable images and sees that many come from older patients with cataracts."
                },
                {
                  "type": "text",
                  "text": "So far 40 older patients with cataracts have been screened. For 12 of them the system could not grade the images, and 3 of those 12 have since had an eye examination."
                },
                {
                  "type": "text",
                  "text": "Alex: \"If the AI was validated in a large clinical trial, can we assume it works equally well for everyone here?\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Chen: \"That's an important question. Validation in one population doesn't guarantee equivalent performance in another.\"",
                  "heading": false
                }
              ]
            },
            {
              "id": "ethics-4-2",
              "question": "Which group should the clinic help first?",
              "choices": [
                {
                  "text": "Town patients under 65.",
                  "feedback": "99% got a result or exam and 60% of those referred attended."
                },
                {
                  "text": "Town patients aged 65 and over.",
                  "feedback": "20 of 100 got neither a result nor an exam, which matters. 53% of those referred attended."
                },
                {
                  "text": "Village patients under 65.",
                  "feedback": "Only 2 of 15 referred patients attended, so 13 people with a flagged result did not attend."
                },
                {
                  "text": "Village patients aged 65 and over.",
                  "feedback": "97% got a result or exam and 33% of those referred attended."
                }
              ],
              "correct": 2,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "The transport money goes to the villages first, for patients under 65.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "At six months, the clinic stops looking at one big total and splits the screening by age and home. There is transport money to get one group’s referred patients to the eye clinic first."
                },
                {
                  "type": "table",
                  "rows": [
                    [
                      "Group",
                      "Got a result or an eye exam",
                      "Referred who attended"
                    ],
                    [
                      "Town, under 65",
                      "99 of 100",
                      "9 of 15"
                    ],
                    [
                      "Town, 65 and over",
                      "80 of 100",
                      "8 of 15"
                    ],
                    [
                      "Villages, under 65",
                      "98 of 100",
                      "2 of 15"
                    ],
                    [
                      "Villages, 65 and over",
                      "97 of 100",
                      "5 of 15"
                    ]
                  ]
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Compare the groups",
            "explanation": "#### Averages hide groups\n\nA tool can score well across everyone and still fail one group often. Cataract and the conditions of image capture can leave more images ungradable. Whether accuracy differs by age or retinal pigmentation is a question to test with data for that device.\n\n#### Ask where the evidence came from\n\nFind out who was studied, in what setting and with which equipment, and compare that with your patients. Beede and colleagues studied one system deployed in clinics in Thailand and how local conditions affected screening work and patients’ experience [9].\n\n#### Compare at every step\n\nFor each group, track who was offered screening, who attended, who received a result, who was referred and who was seen [3]. Where reference assessments exist, compare the screening results with them. Judge any gap against clinical need, the numbers involved and their uncertainty before concluding that a group benefits less.\n\n#### Handle the numbers with care\n\nState the denominator for every percentage. Report counts with percentages. In a group of 10, a second event doubles the rate from 10% to 20%.\n\n#### Match the fix to the gap\n\nFind the cause of a gap first. Better image capture helps with correctable failures, and transport helps when travel is what stops people.",
            "application": ""
          }
        },
        {
          "id": "ethics-scene-5",
          "title": "Privacy, Consent, and Patient Trust",
          "intro": "Ms. Williams asks where her retinal images go and whether a company can reuse them. The team must check the platform’s actual arrangements.",
          "questions": [
            {
              "id": "ethics-5-1",
              "question": "What should Alex say to Ms. Williams first?",
              "choices": [
                {
                  "text": "Your name is taken off before the software sees the pictures, so they can’t be traced to you.",
                  "feedback": "Retinal images can remain identifiable or linkable."
                },
                {
                  "text": "The clinic approved this system, so your pictures stay private. The company can answer about training.",
                  "feedback": "Approval does not answer her question, and the clinic owes her that answer."
                },
                {
                  "text": "Let’s take the pictures now and go through storage and reuse when your result is ready.",
                  "feedback": "She needs the answer before she decides."
                },
                {
                  "text": "Your pictures are health information that can be linked to you. Let’s check where they go before you decide.",
                  "feedback": "It is honest about identifiability and answers her before anything is taken."
                }
              ],
              "correct": 3,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Dr. Chen goes through the clinic’s approved patient information with her, and Ms. Williams gets time to ask questions before she decides."
                },
                {
                  "type": "text",
                  "text": "Important teaching point: Privacy and governance",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Before implementing a clinical AI system, organizations should address:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "What information is collected and why.",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Where and how information is processed and stored.",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Who can access the data.",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Whether information may be used for secondary purposes, including model training.",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Applicable retention, deletion, security, and breach-response requirements.",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Consent, transparency, and accountability requirements.",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "In BC, the applicable law depends on the organization and may include the Freedom of Information and Protection of Privacy Act, the Personal Information Protection Act, and relevant health-sector rules.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Students should use only the AI platforms that UBC and clinical-site policies allow for patient information.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "References: WHO [3]; Office of the Privacy Commissioner of Canada [4].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2–3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Ms. Williams has her chin almost on the camera rest when she hears that AI will read the pictures. She sits back."
                },
                {
                  "type": "text",
                  "text": "Ms. Williams: \"Are my eye pictures going to some company? Could they use them to train their software? I don't really understand where the information goes.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "“Don’t worry, they’re anonymous,” Alex almost says. Dr. Chen catches Alex’s eye and shakes her head. Retinal images are health information and can stay linked to the person."
                }
              ]
            },
            {
              "id": "ethics-5-2",
              "question": "What can Alex accurately tell Ms. Williams?",
              "choices": [
                {
                  "text": "No, unless you tick the consent box. You are screened either way.",
                  "feedback": "This matches the sheet: copies go only with consent, and screening does not depend on it."
                },
                {
                  "text": "Yes, without your name, unless you tick the refusal box. You are screened either way.",
                  "feedback": "The sheet asks for consent. A blank form sends nothing to the company."
                },
                {
                  "text": "No. Your pictures stay in your medical record and can go nowhere else.",
                  "feedback": "Copies can go to the company if she ticks the consent box."
                },
                {
                  "text": "Yes, without your name, because the company needs them to screen you.",
                  "feedback": "The sheet says the copies are for improving the system and that screening does not depend on them."
                }
              ],
              "correct": 0,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Ms. Williams reads the box twice, leaves it blank and has her photographs taken.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Dr. Chen hands Ms. Williams the approved information sheet. It says three things about her pictures."
                },
                {
                  "type": "text",
                  "text": "Original images are kept in the medical record.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Copies with name and health number removed go to the software company to improve its system, only if the patient ticks the consent box.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Leaving the box blank does not affect screening.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "Ms. Williams: \"Does the company get my pictures?\""
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Check how information will be used",
            "explanation": "#### The image is personal\n\nA retinal photograph is health information. Removing the name can still leave the image linkable to the patient through other data [4].\n\n#### Know the path of the data\n\nBefore asking a patient to agree, find out where the image is sent, whether it leaves the clinic, the province or the country, who can open it, how long it is kept and whether a company can use it.\n\n#### Separate the choices\n\nAgreeing to be screened is one decision. Use for research or to improve a product is another. The clinic first confirms that such use is permitted and then seeks separate consent where required [4]. A patient should be able to say yes to the first and no to the second without any change in care.\n\n#### Talk about it honestly\n\nUse everyday words and leave time for questions. Before the patient consents, explain how to stop future use, whether stored copies can be deleted and what can be done once images have trained a model. If you do not know an answer, say so and get it before going ahead.",
            "application": ""
          }
        },
        {
          "id": "ethics-scene-6",
          "title": "The Patient Who Still Cannot Access Care",
          "intro": "Mr. Singh’s specialist appointment is almost four hours away. He wants to attend, but transport and lost work make the trip difficult.",
          "questions": [
            {
              "id": "ethics-6-1",
              "question": "Which offer removes both problems Mr. Singh named?",
              "choices": [
                {
                  "text": "A weekday appointment, with money for gas.",
                  "feedback": "It still costs him a workday, and his wife cannot drive him."
                },
                {
                  "text": "A weekday appointment, with a volunteer driver.",
                  "feedback": "The ride is solved but he still loses a day of work."
                },
                {
                  "text": "An appointment on his day off, with money for gas.",
                  "feedback": "Money for gas does not help with a long trip his wife cannot drive."
                },
                {
                  "text": "An appointment on his day off, with a seat on a patient bus.",
                  "feedback": "No lost pay and no need for a driver."
                }
              ],
              "correct": 3,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Dr. Chen calls the referral coordinator. Depending on how urgent his eyes are and what exists locally, the answer might be help with transport, appointments booked together or a visiting eye service."
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "An equitable AI program must consider the entire patient journey, from screening to diagnosis, referral, treatment, and follow-up.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "References: Health Canada, National Strategy for Eye Care [5]; Michael Smith Health Research BC [1].",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 3–4 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "A week after Dr. Chen sends the referral, Alex is going over the list with her and stops at a familiar name. Mr. Singh never went to his eye appointment. The camera worked, the system flagged him, the referral was sent, and nobody has examined his eyes. Dr. Chen phones him to find out."
                },
                {
                  "type": "text",
                  "text": "Mr. Singh: \"I know I need to get my eyes checked. But the appointment is almost four hours away. I'd have to take a full day off work, maybe more if the weather is bad.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Chen: \"Is transportation the main difficulty?\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Mr. Singh: \"That's part of it. My wife doesn't drive, and I can't afford to miss another day of work. I want to go, but it's not that simple.\"",
                  "heading": false
                }
              ]
            },
            {
              "id": "ethics-6-2",
              "question": "Which plan should Dr. Chen arrange?",
              "choices": [
                {
                  "text": "Book the visiting ophthalmologist, so that he loses no pay and has no travel.",
                  "feedback": "Four months is well past the four weeks the referral asks for."
                },
                {
                  "text": "Book the volunteer driver, since it is the earliest examination in person.",
                  "feedback": "It falls on a weekday he cannot miss, so he is unlikely to attend."
                },
                {
                  "text": "Book the Saturday list and reserve his seat on the patient bus.",
                  "feedback": "It is within four weeks, needs no weekday off and solves the transport problem."
                },
                {
                  "text": "Book the video visit and count the referral as complete.",
                  "feedback": "Without a retinal examination the referral is not complete."
                }
              ],
              "correct": 2,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Dr. Chen books the Saturday list and reserves Mr. Singh’s seat on the patient bus. On the Saturday he rides in, and an ophthalmologist examines both eyes.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The referral asks for Mr. Singh to be examined within four weeks, and the clock is running. He cannot miss a weekday of work this month. The coordinator comes back with four options."
                },
                {
                  "type": "text",
                  "text": "A visiting ophthalmologist comes to town in four months.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "A volunteer driver can take him to the eye clinic next Tuesday.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "The eye clinic has a Saturday list in two weeks, and a patient bus runs that day.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "An ophthalmologist can see him by video this week, without retinal examination.",
                  "li": true
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Check whether a referral is reachable",
            "explanation": "#### A referral is a request\n\nBetween a positive screen and a specialist visit, a patient has to receive the message, understand it, get a booking and arrive. Each step can fail.\n\n#### Barriers\n\nA visit can cost a day’s pay. Dilating drops can temporarily blur vision, so confirm a safe way home. The clinic can be hours away. Childcare, language, cost and past experiences of poor treatment also matter. Distance and income are recognized barriers to eye care in Canada [5].\n\n#### Ask before you solve\n\nAsk the patient what would make the visit hard. “The specialist is in town on a weekday. What would stop you from going?” gets further than “Can you make it?”\n\n#### Match the help to the barrier\n\nCheck whether the offer solves every problem the patient named. Confirm that the support is available, the appointment meets the referral deadline and the patient agrees.\n\n#### Close the loop\n\nName the person who confirms the booking, sends a reminder and calls if the patient does not arrive.",
            "application": ""
          }
        },
        {
          "id": "ethics-scene-7",
          "title": "Is the AI Program Actually Successful?",
          "intro": "The program screened 400 people. Of 60 referral-recommended results, 24 patients completed specialist follow-up and 36 had not by the reporting date. Consider what success should mean.",
          "questions": [
            {
              "id": "ethics-7-1",
              "question": "What share of the patients who needed a specialist have seen one so far?",
              "choices": [
                {
                  "text": "6%",
                  "feedback": "That is 24 out of all 400 screened."
                },
                {
                  "text": "15%",
                  "feedback": "That is the share of screened patients who were referred, 60 of 400."
                },
                {
                  "text": "40%",
                  "feedback": "24 of the 60 referred. This belongs beside the 400 in the report."
                },
                {
                  "text": "60%",
                  "feedback": "That is the share still waiting, 36 of 60."
                }
              ],
              "correct": 2,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex and Dr. Chen suggest changes. Track how many people are screened, referred and seen, and how long they wait. Ask whether distance, income, disability or language keeps some of them away, with privacy protections and the community involved. Consider more outreach clinics, transport help or coordinated referrals. And watch for harm, such as needless referrals, missed disease and money pulled from other services."
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "A successful AI program should be judged by whether it improves meaningful patient outcomes and equitable access.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Estimated duration: 2–3 minutes",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Six months in, the clinic has to report to its regional health authority. The administrator’s draft opens with one big number, 400."
                },
                {
                  "type": "text",
                  "text": "Program results",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Over six months:",
                  "heading": false
                },
                {
                  "type": "table",
                  "rows": [
                    [
                      "Measure",
                      "Result"
                    ],
                    [
                      "Patients screened",
                      "400"
                    ],
                    [
                      "Patients with a referral-recommended result",
                      "60"
                    ],
                    [
                      "Patients with a referral-recommended result who completed specialist follow-up",
                      "24"
                    ],
                    [
                      "Patients with a referral-recommended result who had not completed follow-up by the reporting date",
                      "36"
                    ]
                  ]
                },
                {
                  "type": "text",
                  "text": "The administrator is delighted, and 400 people screened close to home is worth reporting. Alex keeps reading down the table, to the people who were told they needed a specialist. Any one of them could be Mr. Singh, with a shift to cover and a long road. Some of them may not be due yet."
                }
              ]
            },
            {
              "id": "ethics-7-2",
              "question": "Which statement can the clinic put in its report?",
              "choices": [
                {
                  "text": "Follow-up completion rose from 40% to 60%, and ungradable results rose from 8% to 16%.",
                  "feedback": "24 of 60 and 27 of 45 give completion. 30 of 400 and 40 of 250 give ungradable results."
                },
                {
                  "text": "Follow-up completion rose from 40% to 45%, and ungradable results rose from 8% to 11%.",
                  "feedback": "27 of 60 uses the earlier number of referrals. The second period had 45."
                },
                {
                  "text": "Follow-up completion rose from 6% to 11%, and ungradable results rose from 8% to 16%.",
                  "feedback": "27 of 250 divides by everyone screened. Completion is a share of those referred."
                },
                {
                  "text": "Follow-up completion rose from 40% to 60%, and ungradable results fell from 16% to 8%.",
                  "feedback": "The ungradable figures are reversed."
                }
              ],
              "correct": 0,
              "multi": false,
              "after": [
                {
                  "type": "text",
                  "text": "Dr. Chen puts both changes in the report, more follow-ups completed by the reporting date and more patients with unreadable images.",
                  "heading": false
                }
              ],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Over the next six months the clinic adds transport support. A staff vacancy also means it screens fewer people, so the administrator’s big number is going to be smaller this time."
                },
                {
                  "type": "table",
                  "rows": [
                    [
                      "Measure",
                      "First six months",
                      "Next six months"
                    ],
                    [
                      "Patients screened",
                      "400",
                      "250"
                    ],
                    [
                      "Referral recommended",
                      "60",
                      "45"
                    ],
                    [
                      "Completed specialist follow-up",
                      "24",
                      "27"
                    ],
                    [
                      "Patients with ungradable images",
                      "30",
                      "40"
                    ]
                  ]
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Judge the service by what happens next",
            "explanation": "#### Reach is only the start\n\nThe number of people screened shows how many the program reached. It does not show that anyone’s sight was protected.\n\n#### Follow the chain\n\nCount how many were eligible, how many were screened, how many had a gradable image, how many were referred, how many of those were seen and how soon, and how many received the treatment they needed. Missed disease and unnecessary referrals show up only through independent assessment or linked follow-up, so plan for one of these, and track vision loss over a defined period. Then break the same figures down by group.\n\n#### Define every percentage\n\nGive each one a numerator, a denominator and a period. “75% were followed up” leaves the reader guessing. Say whether you mean the share of referred patients seen by the reporting date or the share seen within the referral window. The second needs the date of each referral and visit.\n\n#### Compare fairly\n\nUse the same definitions in both periods and report what got worse along with what improved. Report each period’s share seen to date, and claim better completion only when patients had the same time to attend. A new camera, new staff or a different mix of patients can move the numbers. A before-and-after comparison shows that something changed without proving that your intervention caused it.\n\n#### Decide what to do next\n\nFind an avoidable loss, rank it by its effect on patients and on equity, and test one change that addresses its cause. Then measure the same figures again.",
            "application": ""
          }
        }
      ],
      "summary": [
        {
          "type": "text",
          "text": "A positive screening result means the patient needs a full eye assessment.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "If the AI cannot read an image, the patient still needs a next step.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Check how accurate the tool is in each patient group.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Tell patients where their images go and who can see them.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Help patients get to the specialist appointment.",
          "heading": false,
          "li": true
        },
        {
          "type": "text",
          "text": "Judge the program by how many patients complete follow-up.",
          "heading": false,
          "li": true
        }
      ],
      "references": [
        {
          "title": "Michael Smith Health Research BC. Diabetic retinopathy screening – National tele-ophthalmology. Describes Canadian research involving community-based screening and approaches to improving access in remote and underserved communities.",
          "url": "https://www.healthresearchbc.ca/award/diabetic-retinopathy-screening-national-tele-ophthalmology/",
          "abstract": "MSFHR is providing matching funds to support the research of Dr. David Maberley as part of Diabetes Action Canada, one of five national chronic disease networks established through the Canadian Institutes of Health Research’s (CIHR) Strategy for Patient-Oriented Research (SPOR) Networks in Chronic Disease, connecting researchers, health professionals, policy-makers, and patients across the country. MSFHR […]"
        },
        {
          "title": "Abràmoff MD, Lavin PT, Birch M, Shah N, Folk JC. Pivotal trial of an autonomous AI-based diagnostic system for detection of diabetic retinopathy in primary care offices. npj Digital Medicine. 2018;1:39.",
          "url": "https://doi.org/10.1038/s41746-018-0040-6",
          "abstract": "Artificial Intelligence (AI) has long promised to increase healthcare affordability, quality and accessibility but FDA, until recently, had never authorized an autonomous AI diagnostic system. This pivotal trial of an AI system to detect diabetic retinopathy (DR) in people with diabetes enrolled 900 subjects, with no history of DR at primary care clinics, by comparing to Wisconsin Fundus Photograph Reading Center (FPRC) widefield stereoscopic photography and macular Optical Coherence Tomography (OCT), by FPRC certified photographers, and FPRC grading of Early Treatment Diabetic Retinopathy Study Severity Scale (ETDRS) and Diabetic Macular Edema (DME). More than mild DR (mtmDR) was defined as ETDRS level 35 or higher, and/or DME, in at least one eye. AI system operators underwent a standardized training protocol before study start. Median age was 59 years (range, 22-84 years); among participants, 47.5% of participants were male; 16.1% were Hispanic, 83.3% not Hispanic; 28.6% African American and 63.4% were not; 198 (23.8%) had mtmDR. The AI system exceeded all pre-specified superiority endpoints at sensitivity of 87.2% (95% CI, 81.8-91.2%) (>85%), specificity of 90.7% (95% CI, 88.3-92.7%) (>82.5%), and imageability rate of 96.1% (95% CI, 94.6-97.3%), demonstrating AI's ability to bring specialty-level diagnostics to primary care settings. Based on these results, FDA authorized the system for use by health care providers to detect more than mild DR and diabetic macular edema, making it, the first FDA authorized autonomous AI diagnostic system in any field of medicine, with the potential to help prevent vision loss in thousands of people with diabetes annually. ClinicalTrials.gov NCT02963441."
        },
        {
          "title": "World Health Organization. Ethics and governance of artificial intelligence for health: WHO guidance. Geneva: WHO; 2021.",
          "url": "https://www.who.int/publications/i/item/9789240029200",
          "abstract": "The WHO guidance on Ethics & Governance of Artificial Intelligence for Health is the product of eighteen months of deliberation amongst leading experts in ethics, digital technology, law, human rights, as well as experts from Ministries of Health. While new technologies that use artificial intelligence hold great promise to improve diagnosis, treatment, health research and drug development and to support governments carrying out public health functions, including surveillance and outbreak response, such technologies, according to the report, must put ethics and human rights at the heart of its design, deployment, and use."
        },
        {
          "title": "Office of the Privacy Commissioner of Canada. Responsible use of artificial intelligence in health and health research. Joint resolution of federal, provincial, and territorial privacy regulators; 2026.",
          "url": "https://www.priv.gc.ca/en/about-the-opc/what-we-do/provincial-and-territorial-collaboration/joint-resolutions-with-provinces-and-territories/res_20260915_aihealth",
          "abstract": "Resolution of the Federal, Provincial and Territorial Information and Privacy Commissioners and Ombuds with responsibility for privacy oversight (“FPT Privacy Regulators”)"
        },
        {
          "title": "Health Canada. National Strategy for Eye Care. 2026. Discusses barriers to accessing eye care, including geographic distance and socioeconomic factors.",
          "url": "https://www.canada.ca/en/health-canada/services/publications/health-system-services/national-strategy-eye-care.html",
          "abstract": "The National Strategy for Eye Care, the first of its kind in Canada, sets out a common plan for governments and partners to improve eye care for everyone."
        },
        {
          "title": "Canadian Ophthalmological Society. Evidence-based clinical practice guidelines for the management of diabetic retinopathy. Canadian Journal of Ophthalmology. 2017. Relevant guidance on diabetic retinopathy screening and teleophthalmology.",
          "url": "https://doi.org/10.1016/j.jcjo.2017.09.027"
        },
        {
          "title": "Ontario Health. Teleophthalmology. Example of a Canadian community-based retinal screening and specialist referral pathway.",
          "url": "https://www.ontariohealth.ca/digital/programs-services/econsult/teleophthalmology"
        },
        {
          "title": "Schünemann HJ, Vist GE, Higgins JPT, et al. Chapter 15: Interpreting results and drawing conclusions. Cochrane Handbook for Systematic Reviews of Interventions.",
          "url": "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15",
          "abstract": "Section 15.4.2: the number needed to treat is the expected number of people who need to receive the experimental rather than the comparator intervention for one additional person to either incur or avoid an event."
        },
        {
          "title": "Beede E, Baylor E, Hersch F, et al. A human-centered evaluation of a deep learning system deployed in clinics for the detection of diabetic retinopathy. CHI 2020.",
          "url": "https://doi.org/10.1145/3313831.3376718",
          "abstract": ""
        }
      ],
      "background": [
        "The clinic takes retinal photographs, and an AI system flags patients for further assessment. The photograph is only the first step. One of the patients is Mr. Singh, and this module follows what happens to him after the result."
      ]
    }
  ]
};
