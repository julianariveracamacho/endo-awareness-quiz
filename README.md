
# Endo | Endometriosis Awareness Quiz

A science-based digital awareness initiative designed to assess public knowledge of endometriosis, challenge common misconceptions, and promote evidence-based education.

**[Take the quiz](https://julianariveracamacho.github.io/endo-awareness-quiz/)**

## Project objectives

- Assess general awareness of endometriosis.
- Identify common misconceptions about the disease.
- Provide immediate, scientifically supported educational feedback.
- Collect questionnaire responses for statistical analysis.
- Promote conversations about endometriosis and women's health.

## Questionnaire

The questionnaire consists of five questions and takes approximately one minute to complete.

### Part 1 — General awareness

| ID | Question | Response options |
|---|---|---|
| Q1 | Have you ever heard of endometriosis? | Yes / No |
| Q2 | Do you know anyone who has endometriosis? | Yes / No |

### Part 2 — Scientific knowledge

| ID | Statement | Correct answer |
|---|---|---|
| Q3 | Endometriosis is a condition that only affects women who menstruate. | False |
| Q4 | Endometriosis can occur outside the reproductive organs, including in the lungs. | True |
| Q5 | Having painful periods can be a symptom of endometriosis. | True |

After each scientific question, participants receive the correct answer, an explanation and a link to the corresponding scientific reference.

Only the three scientific knowledge questions contribute to the final score (0–3).

## Scientific foundation

- **Menstruation:** Endometriosis is a chronic disease that can remain active even after menopause.
- **Anatomical distribution:** Endometriosis can affect organs outside the reproductive system, including the lungs and diaphragm.
- **Menstrual pain:** Dysmenorrhea is a common symptom of endometriosis, although painful periods alone are not sufficient for diagnosis.

## Technology stack

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Responsive user interface |
| JavaScript | Questionnaire logic, scoring and feedback |
| GitHub Pages | Website hosting |
| Supabase | Backend infrastructure and REST API |
| PostgreSQL | Database and response storage |
| Row Level Security | Database access control |
| QR code | Mobile questionnaire access |

## Application workflow

1. Participants scan the QR code or open the website.
2. Participants answer two general awareness questions.
3. Participants complete three True/False questions.
4. Scientific feedback is displayed after each knowledge question.
5. Completed responses are submitted to Supabase.
6. Participants receive their final knowledge score.

## Database structure

Responses are stored in the PostgreSQL table `quiz_responses_v2`.

| Column | Data type | Description |
|---|---|---|
| id | UUID | Unique submission identifier |
| created_at | Timestamp | Submission date and time |
| q1 | Boolean | Previous awareness |
| q2 | Boolean | Personal familiarity |
| q3 | Boolean | Menstruation misconception |
| q4 | Boolean | Anatomical distribution |
| q5 | Boolean | Menstrual pain |
| score | Integer | Scientific knowledge score (0–3) |

The knowledge score is automatically calculated in PostgreSQL.

## Data analysis

The collected responses can be exported as CSV files for subsequent statistical analysis, including:

- General awareness frequency.
- Personal familiarity with endometriosis.
- Correct answer frequency per question.
- Mean and median knowledge scores.
- Knowledge score distribution.
- Associations between previous awareness and scientific knowledge.

## Data protection

Participation is voluntary. The questionnaire does not request names, email addresses or personal medical histories.

Row Level Security restricts public database access to response submission. Individual responses are not publicly available through the quiz API.

Privacy documentation, data retention and technical logging should be reviewed before broader public distribution.

## Scientific references

1. Becker, C. M., et al. (2022). ESHRE guideline: endometriosis. *Human Reproduction Open*, 2022(2), hoac009. https://doi.org/10.1093/hropen/hoac009

2. Nezhat, C., Amirlatifi, N., Najmi, Z., & Tsuei, A. (2024). Thoracic Endometriosis Syndrome: A Comprehensive Review and Multidisciplinary Approach to Management. *Journal of Clinical Medicine*, 13(24), 7602. https://doi.org/10.3390/jcm13247602

3. World Health Organization (2025). Endometriosis Fact Sheet. https://www.who.int/news-room/fact-sheets/detail/endometriosis

## Project status

- [x] Questionnaire development
- [x] Scientific literature review for quiz questions
- [x] Frontend implementation
- [x] Responsive mobile design
- [x] Supabase database integration
- [x] GitHub Pages deployment
- [x] QR code generation
- [x] Functional submission testing
- [ ] Privacy documentation review
- [ ] Public awareness campaign
- [ ] Statistical analysis

## Disclaimer

This questionnaire is intended for educational and awareness purposes only. It is not a clinically validated assessment or diagnostic tool and does not replace professional medical advice.

## Contributors

**Juliana Rivera Camacho, Melina Welling**

Developed as part of the Endo initiative to promote endometriosis awareness, scientific education and innovation in women's health.
