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
      "description": "Alex has just finished a hypertension lecture.",
      "duration": "Estimated 10–15 minutes",
      "sourceTab": "t.0",
      "objectives": [
        "Turn scattered lecture notes into comparison tables that connect mechanisms, clinical clues, and initial tests.",
        "Prompt for step-by-step cellular and physiological mechanisms when summary explanations skip causal links.",
        "Spot confident false claims in chatbot answers and check them against primary reference texts.",
        "Set up one-question-at-a-time case practice that withholds explanations until you attempt an answer.",
        "Separate educational brainstorming from clinical authority when evaluating an individual patient."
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
                  "text": "Alex has just finished a lecture on hypertension. The professor discussed renal, endocrine, vascular, and medication-related causes of secondary hypertension.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Looking at the lecture slides, Alex realizes that the information is scattered across multiple sections and is difficult to organize.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex opens an AI chatbot.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex types:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "\"Can you explain secondary hypertension?\"",
                  "heading": false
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
                  "text": "Alex already recognizes most of these terms.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The missing link is from each cause to its physiology, clinical features and tests.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Check this reply against: Jones et al., 2025, Section 3.2.3 [1].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Give the model a useful task",
            "explanation": "Start with the learning problem: do you need to organize facts, understand a mechanism or practise applying it? Specify the topic, your level and the output you need. For a comparison, name the columns that would help you connect ideas.",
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
                  "text": "Alex now has a much clearer overview of secondary hypertension.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "However, one diagnosis remains confusing: primary aldosteronism.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex understands that excess aldosterone causes hypertension but isn't entirely sure why it can also cause hypokalemia.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex asks the chatbot:",
                  "heading": false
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
                  "note": "Checked: the “higher distal flow” point is muddled. Skip it."
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Alex understands the individual facts but still struggles to connect them.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Check this reply against: Endocrine Society, 2025 [2].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Ask about the missing link",
            "explanation": "When an explanation skips a step, name the step you cannot explain. Ask the model to connect cause, mechanism and effect at your level.",
            "application": ""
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
                  "text": "Alex then asks:",
                  "heading": false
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
                  "text": "Although aldosterone increases potassium secretion in the distal nephron, most patients with primary aldosteronism are actually normokalemic at presentation. Hypokalemia tends to appear in more severe or longstanding disease, so it is a helpful clinical clue when present, but it is neither necessary nor sufficient to establish or rule out the diagnosis.",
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
                  "text": "While reviewing primary aldosteronism, Alex asks:",
                  "heading": false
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
                  "text": "During the lecture, the professor mentioned that many patients with primary aldosteronism have normal potassium levels.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Check this reply against: Endocrine Society, 2025 [2].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Check a claim that sounds certain",
            "explanation": "A fluent answer can contain an incorrect conclusion. Identify the exact claim, compare it with a reliable source and ask for a correction that explains what changed. Verify the revised answer too.",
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
                  "text": "The material now seems familiar.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Recognizing it differs from recalling and applying it.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex decides to test their understanding.",
                  "heading": false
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
                  "text": "Check this reply against: Endocrine Society, 2025 [2].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Ask for retrieval before explanation",
            "explanation": "To practise recall, ask for one question at a time, answer before seeing the explanation and request feedback on your attempt.\n\nNotebookLM makes flashcards and quizzes from the documents you upload, and its Learning Guide asks probing questions about them [4]. Choose it when practice should stay tied to your lecture notes. Choose a general chatbot when you want cases that go beyond your uploads, and check them against a reference.",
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
                  "text": "A few days later, Alex attends a case-based learning session.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The group is discussing a patient:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Patient: 32-year-old man",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Presentation: Hypertension discovered during a routine assessment.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Clinical findings:",
                  "heading": false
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
                  "heading": false,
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
                  "text": "No current medications",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "No significant symptoms reported",
                  "heading": false,
                  "li": true
                },
                {
                  "type": "text",
                  "text": "The tutor asks the group to develop a differential diagnosis and identify important additional history, examination findings, and investigations.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex considers using AI to help organize the reasoning process.",
                  "heading": false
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
                  "text": "The group hasn't yet discussed whether the blood pressure has been confirmed outside the clinic, whether there is a family history, whether the patient snores, or whether there are relevant medication or substance exposures.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Check this reply against: Jones et al., 2025 [1]; Endocrine Society, 2025 [2].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Separate a possibility from a conclusion",
            "explanation": "A reasoning conversation should identify relevant findings, missing information and alternatives. Ask what supports a possibility and what evidence would change it.",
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
        }
      ],
      "background": [
        "A useful learning request says what you already understand, where you are stuck and what you want to do next."
      ]
    },
    {
      "id": "scribes",
      "label": "AI Scribes",
      "title": "From patient encounter to clinical note",
      "description": "Alex is on a fourth-year rural elective.",
      "duration": "Estimated 12–15 minutes",
      "sourceTab": "t.ldpzup5a7j34",
      "objectives": [
        "Explain how ambient scribes turn spoken clinical conversations into draft encounter notes.",
        "Apply UBC rules governing student use of ambient scribes and large language models in clinical documentation.",
        "Obtain and document informed patient consent before recording an encounter, and respect refusals.",
        "Audit draft notes against the encounter to catch fabricated findings, omissions, and unauthorized plans.",
        "Fulfill student and preceptor sign-off duties while protecting clinical reasoning and the patient relationship."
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
                  "text": "In this scenario, Dr. Chen explains that the relevant educational lead has already approved an exceptional, supervised Year 4 learning experience involving the clinic's authorized ambient scribe.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The clinic has confirmed that its platform meets applicable privacy and regulatory requirements.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex will observe Dr. Chen's workflow and practise reviewing an AI-generated note.",
                  "heading": false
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
                  "text": "Alex arrives at the clinic at 8:30 AM.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Chen is preparing to see her first patient.",
                  "heading": false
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
            "explanation": "An ambient scribe listens to an encounter and produces a draft. Before use, establish whether that particular system and your role are permitted in the setting, who supervises it and how consent will be obtained.\n\nHeidi, Tali and Empathia are examples. All three were in a BC trial of AI scribes [7]. The Canadian Medical Protective Association advises getting consent before recording and reviewing every note the scribe writes [6].",
            "application": ""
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
                  "text": "Dr. Chen answers Mr. Patel's questions using the clinic's approved patient information and consent process.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "She explains how the platform handles and keeps the audio and data.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Mr. Patel agrees to its use.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Chen documents consent according to clinic policy and activates the scribe.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Important teaching point",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Depending on the platform, it may process audio, transcribe speech, identify clinically relevant information, and generate a structured draft note.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Students should understand the distinction between:",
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
                  "text": "The first patient is Mr. Patel, a 58-year-old man attending a follow-up appointment for hypertension and type 2 diabetes.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Before the encounter, Dr. Chen explains that the clinic sometimes uses an AI documentation assistant.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Chen: \"Before we begin, I'd like to explain an optional tool we use to help prepare clinical notes. It processes our conversation to create a draft, which I review and correct. You can decline, and it won't affect your care.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Mr. Patel looks uncertain.",
                  "heading": false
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
            "explanation": "A patient needs to understand what the tool does, how information is processed, who may access it and whether audio is retained.",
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
              "text": "Dr. Chen begins the appointment while Alex observes.",
              "heading": false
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
              "text": "After the appointment, the scribe produces a draft note.",
              "heading": false
            },
            {
              "type": "text",
              "text": "Dr. Chen asks Alex to examine the draft note and compare it with the consultation.",
              "heading": false
            },
            {
              "type": "text",
              "text": "\"Don't assume the note is correct just because it looks professional. What do you notice?\"",
              "heading": false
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
            "explanation": "Read the encounter before judging the draft. Track symptoms, medication use, examinations and the agreed plan. A statement belongs in the note only if it accurately reflects the encounter.",
            "application": ""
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
                  "text": "The draft note looks polished. It uses appropriate headings, medical terminology, and a familiar SOAP structure.",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Look for additions, omissions and changed meaning",
            "explanation": "A documentation error can be a missing symptom, a softened description of missed doses, an examination that was not performed or a plan that was not agreed.",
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
                  "text": "Alex points out the errors.",
                  "heading": false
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
                  "text": "Dr. Chen corrects the draft against the encounter and her own clinical assessment before finalizing the documentation.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex asks:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "\"If the AI makes a mistake that nobody catches, who is responsible?\"",
                  "heading": false
                }
              ],
              "after": []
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
              "after": [],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Dr. Chen explains that she has developed a review routine:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Compare the history with what the patient actually reported.",
                  "heading": false,
                  "ol": true
                },
                {
                  "type": "text",
                  "text": "Confirm that examination findings were performed and accurately documented.",
                  "heading": false,
                  "ol": true
                },
                {
                  "type": "text",
                  "text": "Check medication names, doses, allergies, and relevant results.",
                  "heading": false,
                  "ol": true
                },
                {
                  "type": "text",
                  "text": "Verify that the assessment and plan reflect her own decisions.",
                  "heading": false,
                  "ol": true
                },
                {
                  "type": "text",
                  "text": "Correct omissions or fabricated information before authenticating the note.",
                  "heading": false,
                  "ol": true
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Review before authenticating",
            "explanation": "Correct errors before authenticating the note.",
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
                  "text": "Dr. Chen documents the encounter using the clinic's usual process.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Afterward, she asks Alex whether they think AI scribes should eventually become standard in every clinic.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex considers the potential benefits: less time spent typing, reduced documentation burden, and more opportunity for clinicians to focus on patients.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "But Alex also recognizes the limitations: inaccurate documentation, privacy concerns, consent requirements, cost, unequal access, and the possibility that students may lose opportunities to develop essential documentation skills.",
                  "heading": false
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
                  "text": "Later in the afternoon, Dr. Chen sees another patient.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "This patient has concerns about the privacy of their health information and declines use of the AI scribe.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The clinic is busy, and Dr. Chen is already running behind.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex wonders whether the scribe could still be used if the patient were not named in the generated note.",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Respect a patient’s decision",
            "explanation": "Consent includes the option to decline. If the patient does not want the tool used, the team needs another way to document the encounter.",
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
        "An ambient AI scribe processes a clinical conversation into a draft note. A draft can sound fluent while changing what was said, omitting important details or documenting an examination that never happened."
      ]
    },
    {
      "id": "research",
      "label": "AI for Research",
      "title": "From research question to manuscript",
      "description": "Alex is starting a FLEX systematic review of SGLT2 inhibitors in heart failure with preserved ejection fraction (HFpEF).",
      "duration": "Estimated 15–20 minutes",
      "sourceTab": "t.furte4vj53l4",
      "objectives": [
        "Draft initial search terms for unfamiliar topics while building reproducible database strategies with a librarian.",
        "Structure PICO protocols and eligibility criteria with supervisor input.",
        "Check extracted trial endpoints and effect sizes against published primary tables.",
        "Match statistical models to outcome types, prompt AI to use established statistical libraries, and verify outputs with a supervisor.",
        "Edit manuscript prose without altering verified results, and disclose tool usage under journal and institutional policies."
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
                  "text": "Alex takes the preliminary terms to a UBC medical librarian.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The librarian helps expand the search, identify relevant controlled vocabulary, and adapt the strategy for MEDLINE, Embase, and other appropriate sources.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex also searches for existing reviews and relevant registered protocols.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The search strategy, databases, search dates, and results are documented.",
                  "heading": false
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
                  "text": "Alex meets with Dr. Lee to discuss the FLEX project.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Lee: \"Before we finalize the question, I'd like you to see what's already been published. Start by identifying the major trials and any existing systematic reviews. We need to know whether our project addresses a meaningful gap.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex opens an AI chatbot.",
                  "heading": false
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
                  "note": "Checked: this reply lists EMPA-TROPISM as an HFpEF study. It enrolled patients with reduced ejection fraction (https://doi.org/10.1016/j.jacc.2020.11.008)."
                },
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "This reply is not a reproducible literature search.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Check this reply against: Anker et al., EMPEROR-Preserved, 2021 [7]; Solomon et al., DELIVER, 2022 [8].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Use an overview as a starting point",
            "explanation": "A chatbot’s summary can help you learn vocabulary and draft search concepts. Under PRISMA 2020 [3], a systematic review requires a transparent, reproducible search record across databases so another researcher can repeat it.",
            "application": ""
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
                  "feedback": "This changes the intended population and postpones design decisions that should be resolved in the research question and protocol."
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
                  "text": "Dr. Lee reviews Alex's proposed design.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "They agree that the protocol must specify whether the review concerns EF of at least 50%, EF above 40%, or a broader population with planned subgroup analyses.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "They also agree to analyze cardiovascular and renal outcomes separately.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex learns about prospective protocol registration, such as PROSPERO where eligible, and the importance of documenting planned analyses before screening and extraction.",
                  "heading": false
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
                  "text": "After reviewing the literature, Alex realizes that the original research question is broad.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Some studies include patients with ejection fraction above 40%, while others include populations with ejection fraction of 50% or greater.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The trials also report different cardiovascular and renal outcomes.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex asks AI:",
                  "heading": false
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
                  "text": "The original question concerns HFpEF, but an ejection fraction threshold above 40% includes some patients with mildly reduced ejection fraction.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Furthermore, cardiovascular mortality, heart failure hospitalization, and eGFR change are not interchangeable outcomes.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Check this reply against: PRISMA-P [4]; Cochrane Handbook [5].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Define what question the review answers",
            "explanation": "PICO means population, intervention, comparator and outcomes. PRISMA-P [4] guides pre-specified review protocols before screening begins so eligibility and outcomes are locked in early.",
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
                  "text": "Alex and another student begin screening titles and abstracts.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "They identify potentially relevant randomized controlled trials and retrieve the full texts.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex wonders whether AI could save time by screening all the papers and extracting the results automatically.",
                  "heading": false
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
                  "text": "An AI system might confuse subgroup results with overall trial results, extract the wrong follow-up period, or mistake a composite outcome for an individual endpoint.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Check this reply against: Cochrane Handbook [5]; evidence synthesis position statement [13].",
                  "heading": false
                }
              ],
              "after": []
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
                  "text": "Example: A subtle extraction error",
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
                  "text": "Alex checks the original paper [7] and discovers that the approximately 21% relative reduction (HR 0.79; 95% CI, 0.69 to 0.90) refers to the trial's primary composite outcome of cardiovascular death or hospitalization for heart failure—not cardiovascular mortality alone.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "This distinction matters because the composite benefit was driven mainly by fewer heart failure hospitalizations [7].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Trace every extracted result to its source",
            "explanation": "Screening decides whether a study meets the review criteria. Extraction records what the included study reports. A composite outcome combines more than one type of event. Check the population, outcome definition, estimate and uncertainty against the original paper.",
            "application": ""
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
                  "text": "Alex also learns that the choice of model should be prespecified and justified before seeing the pooled results.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "For renal outcomes, Dr. Lee emphasizes that an improvement in eGFR slope is not the same as demonstrating a reduction in clinical kidney failure events.",
                  "heading": false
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
                  "text": "Alex has completed the initial data extraction and meets with Dr. Lee to discuss the analysis.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The dataset contains several kinds of outcomes:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Time to cardiovascular death or heart failure hospitalization",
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
                  "text": "Alex asks AI:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "\"Which statistical tests should I use for my meta-analysis?\"",
                  "heading": false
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
                  "text": "The trials report time-to-event outcomes using hazard ratios, while eGFR slope is a continuous outcome. Renal composite endpoints may differ between studies.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Check this reply against: Cochrane Handbook [5].",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Match the analysis to the outcome",
            "explanation": "Time-to-event outcomes describe when events happen. Continuous outcomes describe measured quantities. Before combining estimates, check that the outcome definitions, effect measures and study populations answer a compatible question.",
            "application": ""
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
                  "text": "Alex has never written statistical code before and does not want to rely on debugging custom formulas by hand.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex runs the same task twice, without and then with a named R library [12].",
                  "heading": false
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
                  "text": "Because no package was specified, the model wrote raw DerSimonian-Laird math and a manual base-R plot. Alex would have to verify every formula, heterogeneity estimator, and confidence-interval calculation by hand.",
                  "heading": false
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
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Prompt for established libraries and verify inputs",
            "explanation": "Established statistical libraries such as R's meta package [12] implement peer-reviewed methods and standard defaults. Compare an unguided prompt against a guided prompt that names the library, documents every input and scale, and asks for argument explanations so you and your supervisor can verify them.",
            "application": ""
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
                  "text": "Alex compares the two paragraphs against the trial abstracts [7] [8].",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The revised version is clearer and more concise without altering the verified findings or overstating mortality or renal claims.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Lee reminds Alex that journal and institutional rules about AI-assisted writing vary, and that AI use may need to be disclosed [9].",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Key takeaway",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Use AI to edit clarity, grammar and structure. Keep it away from results, citations and conclusions.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "References: Anker et al., EMPEROR-Preserved, 2021 [7]; Solomon et al., DELIVER, 2022 [8]; ICMJE Recommendations on AI Use in Publishing [9].",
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
                  "text": "After completing the analysis, Alex begins drafting the manuscript.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The methods section is difficult to organize, and the discussion feels repetitive.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex asks AI:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "\"Write the results and discussion for my systematic review.\"",
                  "heading": false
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
                  "text": "Alex clicks the cited trial abstracts [7] [8] to check whether the AI's claims actually match the published results.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "EMPEROR-Preserved [7] and DELIVER [8] met their primary composite endpoints (cardiovascular death or worsening heart failure), driven primarily by reductions in heart failure hospitalization. Cardiovascular mortality alone was not significantly reduced, and renal composite endpoints differed across trials.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex also realizes that the chatbot has not been given the actual results of the systematic review.",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Give writing help verified material",
            "explanation": "For editing, supply your own findings and specify the changes you want: clearer wording, organization or grammar. Ask the model to preserve the results and their uncertainty, then compare the revision with the original.",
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
                  "text": "Example AI disclosure statement",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "\"Generative AI tools were used to assist with preliminary search-term brainstorming, explanation and drafting of statistical code, and language editing. All search strategies, study selection decisions, extracted data, statistical analyses, and manuscript content were reviewed and verified by the authors.\"",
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
                  "text": "Alex has finished the FLEX project.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI helped with several stages:",
                  "heading": false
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
                  "text": "Creating Excel formulas",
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
                  "text": "Before submitting the work, Alex reviews the journal's author instructions, the ICMJE recommendations [9], and the AI guidance from MIT Libraries [10] and Stanford’s medical library [11].",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex wonders whether AI use needs to be disclosed.",
                  "heading": false
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Keep a record of AI assistance",
            "explanation": "Record which tasks used AI and what the researcher checked. Disclosure should describe the actual use and follow ICMJE recommendations [9].\n\nJournals set their own rules, so read yours before you submit. An AI tool cannot be an author, and you are responsible for everything it produced [9]. ICMJE asks you to describe AI use in the cover letter and in the paper [9]. Elsevier journals want a declaration just before the references [14]. BMJ wants it in the contributor section, with more detail in the methods for research use [15]. Do not cite AI output as a primary source [9].\n\nFor evidence synthesis, Cochrane, the Campbell Collaboration, JBI and the Collaboration for Environmental Evidence state that authors remain responsible, use AI with human oversight and report any AI that makes or suggests judgements [13].\n\nStanford’s medical library says to keep protected health information out of AI tools, report the tool and version, and keep a person checking the work [11]. MIT Libraries says to cite AI use in the text, the references or the acknowledgements [10].",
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
        }
      ],
      "background": [
        "A systematic review answers a defined research question using explicit methods for finding, selecting and evaluating studies.",
        "SGLT2 inhibitors are a class of medicines. You do not need to know the trials beforehand."
      ]
    },
    {
      "id": "ethics",
      "label": "AI Ethics, Privacy, and Health Equity",
      "title": "When detection does not mean access",
      "description": "Alex joins a rural BC eye-screening program.",
      "duration": "Estimated 15–20 minutes",
      "sourceTab": "t.j42zwwf8yssh",
      "objectives": [
        "Describe how community retinal photography and automated screening fit into rural diabetic eye care.",
        "Interpret screening sensitivity, false positives, false negatives, and ungradable images for patients.",
        "Evaluate how training cohorts and cataract prevalence shape subgroup performance and algorithmic bias.",
        "Protect patient data through authorized clinical systems and clear secondary-use governance.",
        "Address travel, cost, and follow-up barriers so local screening translates into completed specialist care."
      ],
      "scenes": [
        {
          "id": "ethics-scene-1",
          "title": "Bringing Eye Screening Closer to Home",
          "intro": "A rural clinic can take retinal photographs locally. An authorized AI screening system identifies people who may need further assessment.",
          "questions": [
            {
              "id": "ethics-1-1",
              "question": "What is the most important potential benefit of introducing this technology in a rural community?",
              "choices": [
                {
                  "text": "It brings screening and the subsequent specialist examination into the same local visit.",
                  "feedback": "The story describes local screening only. Specialist assessment happens later."
                },
                {
                  "text": "It brings retinal screening closer to home and may identify people needing assessment earlier.",
                  "feedback": "This is the potential access benefit described. Subsequent assessment still needs a functioning pathway."
                },
                {
                  "text": "It reduces travel for screening and therefore resolves the main barriers to specialist follow-up.",
                  "feedback": "Screening access can improve while travel and other referral barriers remain."
                },
                {
                  "text": "It reduces specialist demand by reserving referrals for patients with a confirmed eye diagnosis.",
                  "feedback": "The screening result recommends further assessment. It does not establish a confirmed diagnosis for every referred patient."
                }
              ],
              "correct": 1,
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
                  "text": "Alex arrives at the rural family medicine clinic.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Chen, the supervising family physician, introduces a new diabetic retinopathy screening program.",
                  "heading": false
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
                  "text": "The system is intended to detect signs of diabetic retinopathy that warrant referral. It does not replace a comprehensive eye examination or assess every possible eye disease.",
                  "heading": false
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
              "after": [],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Mrs. Bell, 66, who has type 2 diabetes, asks to be photographed. Her vision has not changed. She mentions that an ophthalmologist examined her dilated eyes two months ago, found mild retinopathy and booked her to return in the spring."
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Follow the whole screening pathway",
            "explanation": "A screening service needs image capture, a result, communication with the patient and a route to further assessment. Bringing a camera closer to home addresses one part of that pathway.",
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
              "question": "Which interpretation is most appropriate?",
              "choices": [
                {
                  "text": "It establishes retinopathy, while the specialist visit determines its severity and treatment.",
                  "feedback": "The result is a screening recommendation, not a definitive diagnosis that leaves only staging to be resolved."
                },
                {
                  "text": "It supports further assessment, while the diagnosis and management still require evaluation.",
                  "feedback": "This interprets the referral recommendation without treating it as a complete diagnostic or treatment assessment."
                },
                {
                  "text": "It should be confirmed by another AI screen before the clinic initiates a specialist referral.",
                  "feedback": "The stated pathway recommends referral. Adding a model confirmation step could defer the indicated assessment."
                },
                {
                  "text": "It establishes a high chance of sight-threatening disease, although the exact stage remains uncertain.",
                  "feedback": "The supplied result alone does not establish that specific probability or severity."
                }
              ],
              "correct": 1,
              "multi": false,
              "before": [
                {
                  "type": "text",
                  "text": "Story",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The first patient Alex books into the new program is Mr. Singh, 63, who has type 2 diabetes and has not had retinal screening in several years."
                },
                {
                  "type": "text",
                  "text": "Mr. Singh works at a local lumber mill and lives outside town."
                },
                {
                  "type": "text",
                  "text": "Mr. Singh: \"I see fine. I only came in because Dr. Chen asked me to.\""
                },
                {
                  "type": "text",
                  "text": "The photographs take a few minutes. Then the AI produces its result:"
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
              "question": "About what chance should Mr. Singh be given that he has referable retinopathy?",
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
              "after": [],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "Before leaving, Mr. Singh asks what the chances are that he really has it."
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
              "question": "What is the most appropriate response?",
              "choices": [
                {
                  "text": "Explain the technical limitation and arrange routine rescreening at the next scheduled interval.",
                  "feedback": "Ungradable is not a reassuring negative result. Default routine rescreening can miss the required assessment pathway."
                },
                {
                  "text": "Explain the uncertainty and follow the ungradable-image pathway, including further assessment when indicated.",
                  "feedback": "Repeated ungradable images require the established pathway. A missing result does not show that disease is absent."
                },
                {
                  "text": "Repeat photographs until the system returns a grade, then use that result as the assessment endpoint.",
                  "feedback": "Repeated attempts alone do not replace escalation when images remain ungradable."
                },
                {
                  "text": "Use the absence of an AI disease flag to choose a lower-priority follow-up appointment.",
                  "feedback": "No reliable interpretation was produced. Absent flags cannot establish lower disease risk or urgency."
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
                  "text": "Dr. Chen explains that image quality can be affected by cataracts, small pupils, media opacity, camera technique, and other factors.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex realizes that the program needs a plan for patients whose images cannot be interpreted.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Otherwise, some patients could leave without meaningful screening or follow-up.",
                  "heading": false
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
                  "text": "Later that morning, another patient undergoes screening.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The first set of retinal photographs is blurry.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The technician repeats the imaging, but the system returns:",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "AI SCREENING RESULT",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Insufficient image quality.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Unable to provide a reliable screening result.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The patient asks whether this means their eyes are healthy.",
                  "heading": false
                }
              ]
            },
            {
              "id": "ethics-3-2",
              "question": "What should the technician do next?",
              "choices": [
                {
                  "text": "Take another photograph of the left eye today.",
                  "feedback": "The cause of the blur was found and fixed. If the eye still cannot be graded, it goes to an examination."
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
              "after": [],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "For the next patient, the system grades the right eye as referral not indicated, but both photographs of the left eye are too blurred to grade. The technician then finds a fingerprint on the lens and cleans it. The patient is still in the chair."
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Distinguish no result from a negative result",
            "explanation": "An ungradable image cannot support a reliable screening interpretation. The patient still needs an appropriate next step in the care pathway.",
            "application": ""
          }
        },
        {
          "id": "ethics-scene-4",
          "title": "Does the AI Work Equally Well for Everyone?",
          "intro": "The clinic observes more ungradable images among older patients with cataracts. Overall performance cannot answer whether everyone can access and benefit from the service.",
          "questions": [
            {
              "id": "ethics-4-1",
              "question": "What would be the most appropriate way to evaluate whether the screening program is equitable?",
              "choices": [
                {
                  "text": "Compare diagnostic accuracy by group, using only patients whose images the AI could grade.",
                  "feedback": "Excluding ungradable images can hide an important source of unequal screening performance and access."
                },
                {
                  "text": "Compare performance, ungradable rates, screening access and follow-up across relevant patient groups.",
                  "feedback": "This examines multiple points where unequal benefit may arise, using appropriate reliable data and privacy safeguards."
                },
                {
                  "text": "Compare referral rates by group and use similar rates as evidence that the program is equitable.",
                  "feedback": "Similar referral rates need not imply similar disease burden, access, diagnostic performance or completed follow-up."
                },
                {
                  "text": "Compare screening participation by group and assess diagnostic quality using the overall validated accuracy.",
                  "feedback": "Local subgroup performance and follow-up can differ even when participation is similar and overall validation looks good."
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
                  "text": "Algorithmic bias can arise from several sources:",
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
                  "text": "Different disease prevalence or patient characteristics",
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
                  "text": "After several weeks, the clinic reviews the screening program.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex notices that the system produces more ungradable results among older patients with cataracts.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The clinic also serves patients from several different communities and backgrounds.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex asks Dr. Chen:",
                  "heading": false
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
                  "feedback": "98% got a result and 80% of those referred attended."
                },
                {
                  "text": "Town patients aged 65 and over.",
                  "feedback": "25 of 100 got neither a result nor an exam, which matters. 70% of those referred attended."
                },
                {
                  "text": "Village patients under 65.",
                  "feedback": "Only 5 of 20 referred patients attended, so 15 people with a flagged result have not been examined."
                },
                {
                  "text": "Village patients aged 65 and over.",
                  "feedback": "95% got a result or exam and 65% of those referred attended."
                }
              ],
              "correct": 2,
              "multi": false,
              "after": [],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The clinic splits six months of screening by age and home."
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
                      "98 of 100",
                      "16 of 20"
                    ],
                    [
                      "Town, 65 and over",
                      "75 of 100",
                      "14 of 20"
                    ],
                    [
                      "Villages, under 65",
                      "96 of 100",
                      "5 of 20"
                    ],
                    [
                      "Villages, 65 and over",
                      "95 of 100",
                      "13 of 20"
                    ]
                  ]
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Ask who benefits and who is missed",
            "explanation": "An overall performance number can conceal differences between groups. Consider image quality, diagnostic performance, access to screening and completion of follow-up.",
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
              "question": "What is the most appropriate response?",
              "choices": [
                {
                  "text": "The clinic approved the platform. I can explain access now and confirm any company reuse after screening.",
                  "feedback": "The patient has asked about reuse before deciding. The patient needs that answer now, even for an approved system."
                },
                {
                  "text": "Your name is separated from the images, so we can describe storage without discussing possible secondary use.",
                  "feedback": "Removing a name does not resolve the questions about access, retention or reuse."
                },
                {
                  "text": "Let’s check the approved information about access, storage, reuse and your choices before you decide.",
                  "feedback": "This addresses the actual questions without inventing assurances about arrangements the team has not checked."
                },
                {
                  "text": "You can decline company reuse later. For today, we can proceed under the clinic’s general screening consent.",
                  "feedback": "The story does not establish that later opt-out or general consent covers the proposed uses."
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
                  "text": "Dr. Chen uses the clinic's approved patient information materials to explain the system.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Ms. Williams is given an opportunity to ask questions and make an informed decision.",
                  "heading": false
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
                  "text": "A patient named Ms. Williams arrives for screening.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "She is comfortable having retinal photographs taken but becomes concerned when she learns that AI will analyze the images.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Ms. Williams: \"Are my eye pictures going to some company? Could they use them to train their software? I don't really understand where the information goes.\"",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex initially considers reassuring her that the images are anonymous.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "However, Dr. Chen explains that retinal images are health information and may remain identifiable or linkable to a patient.",
                  "heading": false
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
              "after": [],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The approved information sheet says:"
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
            "explanation": "Explain where images and other information go, who can access them, how long they are kept and whether secondary use is permitted.",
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
              "question": "What is the most appropriate next step?",
              "choices": [
                {
                  "text": "Keep the referral open and send reminders, allowing the patient to book once transport becomes available.",
                  "feedback": "Reminders do not address the identified transport and work barriers or assess clinical urgency."
                },
                {
                  "text": "Explain the risks again and ask the patient to prioritize attendance before discussing practical arrangements.",
                  "feedback": "He already wants to attend. Repeating risk information does not resolve the barriers or identify a feasible pathway."
                },
                {
                  "text": "Discuss barriers and clinical urgency, then coordinate feasible transport, navigation or outreach support.",
                  "feedback": "This responds to the reason the referral is not reachable and links support to the needed timing of care."
                },
                {
                  "text": "Offer repeat local screening while he arranges travel, deferring referral coordination until symptoms develop.",
                  "feedback": "Repeat screening does not replace indicated assessment, and symptom onset is not established as a safe trigger for follow-up."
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
                  "text": "Dr. Chen contacts the referral coordinator to explore available options.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Depending on the patient's clinical needs and available local resources, possibilities may include transportation support, coordinated appointments, visiting ophthalmology services, or other appropriate referral arrangements.",
                  "heading": false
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
                  "text": "Two weeks later, Alex reviews the screening program with Dr. Chen.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Mr. Singh, the patient from Scene 2, was referred for further ophthalmic assessment after his positive AI screening result.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "However, he has not attended the appointment.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Alex initially assumes that Mr. Singh forgot or did not understand the importance of follow-up.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "Dr. Chen calls him to ask what happened.",
                  "heading": false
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
              "after": [],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "The referral asks for Mr. Singh to be examined within four weeks. He cannot miss a weekday of work this month. The coordinator finds these options:"
                },
                {
                  "type": "text",
                  "text": "A visiting ophthalmologist comes to town in four months.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "A volunteer driver can take him to the eye clinic on a Tuesday in two weeks.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "The eye clinic has a Saturday list in three weeks, and a patient bus runs that day.",
                  "li": true
                },
                {
                  "type": "text",
                  "text": "An ophthalmologist can see him by video next week, without retinal examination.",
                  "li": true
                }
              ]
            }
          ],
          "reading": [],
          "teaching": {
            "title": "Check whether a referral is reachable",
            "explanation": "A referral can be clinically appropriate and still be difficult to complete. Travel time, transport and lost wages affect whether someone can attend. Ask what support connects the screening result to care.",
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
              "question": "How should the clinic evaluate the program's success?",
              "choices": [
                {
                  "text": "Compare screening volume and referral numbers with the prior service to estimate the program’s clinical benefit.",
                  "feedback": "Those counts describe activity and recommendations. They cannot show whether patients were assessed in time or benefited."
                },
                {
                  "text": "Compare accuracy and completed referrals overall, using the combined results to judge benefit across groups.",
                  "feedback": "Overall figures can conceal differences in access and outcomes between groups and omit follow-up timing."
                },
                {
                  "text": "Assess reach, performance, timely follow-up, patient barriers, group differences and subsequent clinical outcomes.",
                  "feedback": "This evaluates the pathway beyond screening throughput and recognizes both access and downstream outcomes."
                },
                {
                  "text": "Compare completion among patients who accepted appointments, excluding those unable to arrange travel.",
                  "feedback": "Excluding people who cannot travel hides the access failure the program needs to evaluate."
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
                  "text": "Alex and Dr. Chen propose several improvements.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The program should monitor how many patients receive screening, how many require referral, how many complete follow-up, and how long patients wait.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The clinic should also examine whether travel distance, income-related barriers, disability, language needs, and other relevant factors affect access, using appropriate privacy safeguards and community engagement.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The team discusses whether more outreach clinics, transportation support, or coordinated referral services could improve outcomes.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "They also recognize that a screening program should be evaluated for unintended consequences, including unnecessary referrals, missed disease, and the diversion of resources from other needed services.",
                  "heading": false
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
                  "text": "At the end of the initiative, the clinic prepares a report for its regional health authority.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The initial results look encouraging.",
                  "heading": false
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
                  "text": "Follow-up completion depends partly on the time elapsed and the urgency of the referral.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "The clinic administrator is pleased that 400 patients received screening without needing to travel to an ophthalmology clinic.",
                  "heading": false
                },
                {
                  "type": "text",
                  "text": "However, only 24 of the 60 patients with referral-recommended results (40%) have completed specialist follow-up.",
                  "heading": false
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
              "after": [],
              "before": [
                {
                  "type": "text",
                  "text": "Story continues",
                  "heading": true
                },
                {
                  "type": "text",
                  "text": "In the next six months the clinic adds transport support and, after a staff vacancy, screens fewer people."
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
                      "Images ungradable",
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
            "explanation": "Counts of people screened describe activity. To assess benefit, also examine whether indicated follow-up happens, how promptly it happens and who encounters barriers. A percentage needs a clear numerator, denominator and reporting period.",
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
        "A clinic takes retinal photographs and uses an AI system to identify patients who need follow-up for diabetic eye disease."
      ]
    }
  ]
};
