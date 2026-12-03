# endo-awareness-quiz
1. Project objective
The Endo Awareness Quiz aims to assess public awareness and scientific knowledge of endometriosis while educating participants about the disease and challenging common misconceptions.

The questionnaire is accessible through a QR code and takes approximately one minute to complete. Participants receive immediate scientific feedback after each True/False question.

2. Project overview
Parameter	Description
Project	Endo Awareness Quiz
Objective	Awareness assessment and scientific education
Target population	General public
Method	QR-code-based digital questionnaire
Number of questions	5
Awareness questions	2
Scientific knowledge questions	3
Completion time	Approximately 1 minute
Knowledge score	0–3 points
Data collection	Supabase PostgreSQL database
Website hosting	GitHub Pages
Quiz language	English
Website	Endo Awareness Quiz

3. Questionnaire
Part A — General awareness
ID	Question	Response options	Correct answer
Q1	Have you ever heard of endometriosis?	Yes / No	Not applicable
Q2	Do you know anyone who has endometriosis?	Yes / No	Not applicable

Part B — Scientific knowledge
ID	Statement	Response options	Correct answer
Q3	Endometriosis is a condition that only affects women who menstruate.	True / False	False
Q4	Endometriosis can occur outside the reproductive organs, including in the lungs.	True / False	True
Q5	Having painful periods can be a symptom of endometriosis.	True / False	True

4. Scientific foundation
Question	Scientific explanation	Reference
Q3 — Menstruation	Endometriosis is a chronic disease. Symptoms can occur outside menstruation, and the disease can remain active even after menopause.	Becker et al., 2022
Q4 — Anatomical distribution	Endometriosis can affect structures outside the reproductive system. In rare cases, it affects the lungs, diaphragm or other thoracic structures, a condition known as thoracic endometriosis.	Nezhat et al., 2024
Q5 — Menstrual pain	Dysmenorrhea is a common symptom of endometriosis. Severe menstrual pain that interferes with daily activities should not be dismissed. However, menstrual pain alone is not sufficient to diagnose endometriosis.	WHO, 2025; Becker et al., 2022

5. Scoring methodology
Only the three scientific knowledge questions contribute to the final score.
- Correct answer: 1 point.
- Incorrect answer: 0 points.
- General awareness answers: Not scored.
\[
S=\sum_{i=3}^{5}\mathbb{1}(a_i=c_i)
\]

Where \(a_i\) represents the participant's answer and \(c_i\) represents the correct answer.
Score	Correct responses	Accuracy
0/3	0	0%
1/3	1	33.3%
2/3	2	66.7%
3/3	3	100%

These scores are descriptive and do not represent clinically validated knowledge categories.
