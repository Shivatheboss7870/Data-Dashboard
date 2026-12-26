# India Data Centre Policy Dashboard

*Comparative Assessment of State-Level Data Centre Policies and Energy-Related Incentives*

**Current coverage — 2 states.** The revised sheet covers Gujarat and Uttar Pradesh. More states will be added in stages as policy information becomes available. The dashboard covers all Indian states and union territories on the map. A missing record means the dataset has no information for that location yet.

## Run and refresh

Open `index.html` directly in a browser. All data, fonts and map shapes are embedded. Edit `policies.csv` and run `python3 build.py` to refresh the standalone file. To import a replacement sheet in the original layout, run `python3 build.py path/to/sheet.csv`. This replaces policies.csv after validation. Use the state names in map.json. The current version accepts one policy per jurisdiction.

Map adapted from [COVID19India state geometry](https://github.com/covid19india/covid19india-react/blob/master/public/maps/india.json) for visual exploration only. Inter and Lucide licences are in assets.

## Project brief

The dashboard helps researchers, policymakers and investors compare data centre eligibility rules, energy requirements and incentives across Indian states and union territories (UTs). A reader should be able to select a location, identify which facilities qualify and compare the conditions attached to a benefit.

This document combines the supplied project brief with the two records in `State_Policies_Landscaping1.csv`. The appendix reproduces the spreadsheet entries for review. The underlying government documents were not supplied for independent verification.

## What the data supports

Both records list 2026 as the policy year and **Notified** as the implementation status. Neither record establishes how many policies are currently in force or whether benefits have been disbursed.

| Question | Gujarat | Uttar Pradesh |
| --- | --- | --- |
| What capacity is targeted? | 7.5 GW | An additional 2 GW or more |
| How long does the policy last? | Three years from notification | Five years |
| What is the renewable energy (RE) provision? | Mandatory minimum of 51% of electricity consumed for core operations | Incentive-linked target of 50% by 2030 |
| How is electricity duty treated? | 100% reimbursement for 20 years from commercial operation | 100% exemption for 10 years, listed for units |
| What tariff support is recorded? | INR 1 per unit for 20 years | Not Available |
| What water support is recorded? | Not Available | Continuous supply at applicable charges for parks and units, with water treatment and reuse provisions |
| What capital subsidy is recorded? | 2.5% of eligible fixed capital investment in Dholera only | 7% of eligible fixed capital investment excluding land and building costs |

**Reading the comparison.** A policy's validity period and the duration of a benefit can differ. Keep them visible together. Show the facility type, location, cost base and qualifying dates alongside each rate. The headline percentages alone cannot establish which policy is more generous.

## Dashboard experience

1. **Explore India.** Show every state and UT on a political map. Give each a distinct, coordinated colour. Use a separate legend with patterns or badges for available data, missing data and documented development or amendment. Make each region selectable and offer a searchable list for small territories and keyboard users.
2. **Inspect a policy.** Open a panel headed by jurisdiction and policy name. Show year, validity, nodal agency, targets and implementation status first. Use expandable sections matching the appendix. Highlight financial and energy provisions with their conditions. For an unmatched jurisdiction, show “Not Available” and explain that the dataset has no record.
3. **Compare locations.** Allow two or more selections. Align matching provisions in rows with one column per jurisdiction. Keep field names visible while scrolling. Preserve long eligibility clauses and show source details alongside each record. Avoid rankings without a consistent methodology.
4. **Present findings.** Use the title and subtitle above, readable typography, high contrast, restrained icons and minimal motion. Support desktop and tablet layouts. Pair charts with labelled values and tables so readers can check the evidence.

## Overview indicators

Use one shared dataset for the map, overview, panels and comparisons. Display the applicable scope and count each jurisdiction once for coverage. Count distinct policies separately for status indicators.

| Indicator | Rule for the supplied snapshot |
| --- | --- |
| Coverage | Two states with policy records, Gujarat and Uttar Pradesh. No UT records are supplied. |
| Notification | Two policies marked Notified. Keep announcement, notification and implementation separate. |
| Current validity and revision | Show unknown until effective dates and revision evidence support a determination. Do not infer a start date from the policy year. |
| Energy | List electricity duty, tariff support, RE incentives and RE requirements separately. Gujarat's general power reimbursement is available across power sources according to the CSV. |
| Open access and captive power | Separate permission, charge waivers and cost eligibility. Show applicable facility types. Captive RE project costs alone do not establish group captive permission. |
| Financial support | Group by capital, interest, stamp duty, tax and land benefits. Retain caps, exclusions and regional conditions. |

## Import and update rules

- The original file uses Windows-1252, a grouping row and a header row. The dashboard uses policies.csv with a single UTF-8 header row and the first 28 fields.
- Preserve the original text alongside display labels. Match the State field to a stable map identifier using reviewed aliases. Use jurisdiction, policy name and year to identify potential duplicates and flag collisions for review.
- Keep the full map independent of policy coverage. On refresh, validate row widths, headers and jurisdiction matches. Report unmatched names and unexpected fields. Rebuild all views from the validated records without a fixed list of covered states.
- Retain the combined supply field intact. Show dual grid, substation and continuous supply separately only where the text supports the split. Exclude the two trailing supplementary columns.
- Retain policy names. The revised CSV provides no implementing order, source basis, policy URL or page number. Add these references when verified.

| Display label | When to use it |
| --- | --- |
| Not Available | No record or a blank source cell. A blank does not establish zero or denial. |
| Not Specified | The source explicitly says the provision is unstated. Keep the original wording visible. |
| Not Applicable | The source explicitly excludes the selected case or states that the provision does not apply. |
| Verify | The wording, unit or scope needs confirmation. Show the source text and the reason. |

## Items to verify before publication

- **Currency.** Literal question marks occur in the tariff header and in Gujarat's reimbursement and interest cap text. Confirm the symbols against the original policy before normalising amounts.
- **Gujarat eligibility.** The load column is labelled MW, but the cell says “150 or above” without repeating the unit. Confirm the threshold and unit before using them in numerical filters.
- **Uttar Pradesh eligibility.** Preserve the strict unit boundaries above 2 MW and below 40 MW, the park minimum of 40 MW, the separate edge criteria and the captive unit exclusion. Verify the scope of the interstate purchase provision before calculating savings.
- **Uttar Pradesh notes.** The Building Norms heading has no details. Leave it unresolved.

## Adding a state

1. Append one row per policy under the existing 28 headers. Use the jurisdiction’s full name in State and leave missing values blank.
2. Check the map match, eligibility language and duplicate warnings. Refresh the dashboard and confirm that the new state appears in search, the map panel and comparison choices. Resolve competing versions before importing.
3. Update the coverage summary and appendix in this README with each published dataset. The two-state comparison below records the current release.

## Acceptance checks

- [ ] The revised snapshot yields two records with 28 fields each. All panels show all fields, including blanks.
- [ ] A jurisdiction without a row remains selectable and shows no invented benefits.
- [ ] Comparing both states preserves the distinction between reimbursement and exemption, and between an RE mandate and a target.
- [ ] Updating a verified row or adding a new jurisdiction refreshes all four views together.
- [ ] Desktop and tablet users can read long conditions, reach small territories and identify status without relying on colour.

## Appendix · Complete source comparison

The tables follow the CSV column order. Numbers identify the original column positions. *Not Available* marks an empty cell. Original spelling and punctuation are retained. The source headings are grouped here for easier reading.

### Policy basics

| # | CSV field | Gujarat | Uttar Pradesh |
| --- | --- | --- | --- |
| 1 | State | Gujarat | Uttar Pradesh |
| 2 | Policy name | Viksit Gujarat Data Center Policy 2026-29 | Uttar Pradesh Data Centre Policy 2026 |
| 3 | Year | 2026 | 2026 |
| 4 | Validity | 3 years from notification | 5 years |
| 5 | Nodal agency | Dept of Science and Technology | UP Electronics Corporation (UPLC) |
| 6 | Targets | establishment of 7.5 GW data center capacity<br><br>51% of the electricity consumption for core data center operations is sourced from green and renewbale energy | additional 2 GW+ capacity data center industry |
| 7 | Min IT load (MW) | installed IT load of 150 or above shalle be eligible | Data center park: Minimum 40 MW of total load capacity<br><br>Data center unit:<br> More than 2 MW and less than 40 MW<br>Note: Captive data Center Units shall not considered under this policy.<br><br>Edge Data Centers:<br>A minimum of 10 Data Centers with an individual Data Center’s minimum total load capacity as 50KW set up in UP and having a cumulative total load capacity of at least 2<br>MW |

### Electricity duty and tariff

| # | CSV field | Gujarat | Uttar Pradesh |
| --- | --- | --- | --- |
| 8 | Electricity duty benefit | 100% reimbursement, 20 years from the date of commencement of commercial operations | 100% exemption, 10 years (listed for units) |
| 9 | Tariff subsidy (?/kWh) | Power tariff reimbursement at the rate of INR 1 per unit for a period of 20 Years | *Not Available* |

### Renewable energy

| # | CSV field | Gujarat | Uttar Pradesh |
| --- | --- | --- | --- |
| 10 | Min RE (%) | Data center entity shall ensure that a minimum of 51% of the electricity consumtion for core data center operations is sourced from green and renewable energy. | Target 50% by 2030 |
| 11 | RE requirement type | Mandatory | Incentive-linked |
| 12 | Green tariff or power reimbursement | No separate green incentive; ?1/unit applies to any power source | *Not Available* |
| 13 | RE banking | *Not Available* | Permitted each financial year as per UPERC rules |

### Open access

| # | CSV field | Gujarat | Uttar Pradesh |
| --- | --- | --- | --- |
| 14 | Open access and min load | Permitted as per prevailing regulations | Permitted for Data center units operating outside Data center parks to purchase power at most competitive rates in open market. |
| 15 | Transmission and wheeling waiver | *Not Available* | Exemption on 50% on intrastate wheeling/transmission charges; <br><br>Exemption of 75% on wheeling/transmisssion charges for in-state RE for  period of 25 years;<br><br>100% intrastate charges on interstate purchase for period of 25 years<br><br>This shall be limited to either of the below mentioned targets:<br>(first 8 DC parks or Additonal 2 GW of DC capacity) |
| 16 | Cross-subsidy and additional surcharge waiver | *Not Available* | CSS applicable to a Data Center Units as per UPERC Regulations |

### Captive power

| # | CSV field | Gujarat | Uttar Pradesh |
| --- | --- | --- | --- |
| 17 | Captive and group captive allowed | *Not Available* | Captive RE systems count in project cost |
| 18 | Captive RE benefits | *Not Available* | Land subsidy covers captive solar plants |

### Supply infrastructure

| # | CSV field | Gujarat | Uttar Pradesh |
| --- | --- | --- | --- |
| 19 | Dual grid, substation, 24x7 supply | dual power<br>supply to the Data Center Entity substation through two<br>independent and electrically diverse incoming feeders | Dual grid: cheaper grid cost reimbursed (parks); <br><br>24x7 power supply with two dedicated feeders |
| 20 | Deemed distribution licensee | State government may facilitate and support data center entity for distribution licence application to GERC | Data Center Park shall be eligible for seeking license for power<br>distribution and consumption within the Data Center Park as notified by UPERC<br><br>Data Center Units will have the option to obtain Deemed<br>Franchisee Status stipulations of the UPERC Regulations. |
| 21 | Backup power (DG, battery) | Multi-level DG stacking allowed; BESS in eligible capex | Multi-level DG stacking allowed |

### Other fiscal incentives

| # | CSV field | Gujarat | Uttar Pradesh |
| --- | --- | --- | --- |
| 22 | Capital or interest subsidy | 2.5% capital subsidy on EFCI (Eligible Fixed Capital investment) in Dholera only; <br><br>Interest subsidy up to 4% for 10 years (?25 crore/yr cap); | Capital Subsidy: <br>7% capital subsidy on Eligible Fixed Capital Investment excluding land nad building cost.<br><br>Interest Subsidy: Reimbursement of the interest subsidy shall be 60% of the annual interest paid for the<br>initial 7 years on a Term Loan from Eligible Banks/Financial Institution.<br><br>Land Subsidy:<br>25% in Madhyanchal and Paschimanchal regions.<br>50% in bundelkhand and Purvanchal regions.<br><br>Dual Grid Power Subsidy:<br>Dual Power Grid network shall be provided to the DC parks, wherein the cost of one grid shall be reimbursed to the DC parl (being the lower of the two) |
| 23 | Stamp duty benefit | 100% reimbursement on stamp duty and registration fees (land lease or purchase) | 100% exemption of stamp duty from government authority/entity; 50% exemption on second transaction |
| 24 | SGST and land benefits | 100% SGST reimbursement on purchase of plant and machinery for Data centers and building &amp; allied infrastructure consumption for a period of 8 years) | Land subsidy 25-50% |

### Non-fiscal provisions and other incentives

| # | CSV field | Gujarat | Uttar Pradesh |
| --- | --- | --- | --- |
| 25 | Single-window clearance | Facilitated via investor portals | *Not Available* |
| 26 | Essential service status | The operation, management, maintenance and support of Data Centers operating within State<br>of Gujarat shall be treated as an "Essential Service" under Gujarat Essential Services<br>Maintenance Act, 1972. | Non financial Incentives:<br>Data center industry classified under essential services and maintenance act (ESMA) as an essential service provider. |
| 27 | Other incentives | *Not Available* | Water Supply: <br>24&#42;7 uninterrupted water supply at applicable  charges to DC parks/units. <br>Installation of water treatement plant as a part of common infrastructure<br><br>Treated waste water reuse to reduce the freshwater dependency, water efficient cooling solutions, closed loop systems<br><br>Building Norms: |

### Implementation status

| # | CSV field | Gujarat | Uttar Pradesh |
| --- | --- | --- | --- |
| 28 | Implementation status | Notified | Notified |
