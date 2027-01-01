# Content provenance and editorial policy

V5 repositions existing experience for administrative career opportunities. It does not create a new job history or claim an administrative role at Nizwa Energy.

## Source records

- Base commit: `09cdf2a4c7ebf9ca80330b4594d90d3f4f5bddc9`.
- Original Arabic and English V4 CV PDFs: byte-for-byte copies in `public/documents/originals/`.
- Original bilingual experience, education, certificate and visual archive records: `src/data/portfolio.ts` at the base commit.
- Original certificate scans: all 20 files in `public/certificates/`, unchanged.
- Original portrait and artwork files: all six images in `public/images/`, unchanged.

The repository is the available source of truth. Employment statements are supported by the owner's existing CV records; employment contracts or third-party verification were not supplied. No new employer, duration, accomplishment, certification, software proficiency or numerical result has been invented.

## Decisions

| Claim or field                                                                                 | Evidence                                                       | V5 treatment                                                                                            |
| ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Administrative & Financial Data Officer, Ishraqat Amal, 2025                                   | Both original CVs and portfolio data                           | Featured first under administrative and digital experience; record accuracy and correspondence retained |
| Digital Projects Coordinator, Sultan Qaboos University, 2024                                   | Both original CVs and portfolio data                           | Task, schedule and documentation coordination retained                                                  |
| Mud Logger, Nizwa Energy, Jul 2026–present                                                     | Both original CVs; source data records owner's July correction | Preserved as current energy-sector experience, shown after related administrative experience            |
| BSc Geology, Sultan Qaboos University, February 2026                                           | Both original CVs                                              | Preserved without changing the degree or graduation date                                                |
| Python, basic SQL and Power BI                                                                 | Original CVs, page 2                                           | Basic qualification retained for SQL and Power BI; no advanced proficiency claim                        |
| QGIS, ArcGIS / ArcMap; Adobe tools                                                             | Original CVs, page 2                                           | Retained as supporting capabilities                                                                     |
| Arabic native; English professional working proficiency; Omani nationality and driving licence | Both original CVs, page 2                                      | Preserved in updated CVs                                                                                |
| Twenty certificates, recognitions and participation records                                    | Existing certificate metadata and original image archive       | All retained, searchable and filterable; participation distinguished from accreditation                 |
| Administrative career direction                                                                | Owner's explicit request                                       | Presented as a target direction rather than a past executive title                                      |

No claim of electronic archiving systems, HR/payroll ownership, executive leadership, advanced Microsoft Office proficiency or new awards was added. The Ottoman Archives Workshop remains a workshop; it is not presented as employment or professional archive-management certification.

## Asset preservation

Ten sideways certificate scans have upright derivatives in `public/certificate-previews/`. Their original files remain unchanged and accessible from the preview dialog. No portrait was regenerated or altered. Previously excluded private documents (#1 and #12) remain excluded.

## CV generation

`npm run cv:build` reads the same localized experience and skills as the website, embeds local fonts and generates two tagged, searchable two-page PDFs plus printable HTML versions. The original CVs are retained separately. Chrome is used for Arabic shaping and bidirectional text. No external font request is needed.

## V6 (January 2027)

- The approved January portfolio review broadens the career direction, adds the owner’s confirmed Excel proficiency and two original repository work samples, updates the Nizwa start date and degree wording to match the reviewed CV information. Prior V5 content and CVs remain recoverable from the previous commit and backup branch.
- Huawei ICT Academy — Overview of AI, certificate of course completion issued 6 December 2026. Public derivative with verification code and QR withheld; original PDF remains privately held. No Huawei professional certification is claimed.
- Mudlog preview comes from the original project repository; GIS preview is from the original project. Both project links returned HTTP 200 during the review. Both projects are prototypes/training work, not operational systems.
