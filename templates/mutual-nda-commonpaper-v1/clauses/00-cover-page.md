<!--
Cover Page — the fillable part of the MNDA.
Verbatim Common Paper Cover Page text (CC BY 4.0) with double-brace placeholder
tokens for the blanks and if/else conditionals for the two checkbox choices
(MNDA Term and Term of Confidentiality). The option text inside each branch is
verbatim Common Paper Cover Page language.
-->

# Mutual Non-Disclosure Agreement

## USING THIS MUTUAL NON-DISCLOSURE AGREEMENT

This Mutual Non-Disclosure Agreement (the “MNDA”) consists of: (1) this Cover Page (“**Cover Page**”) and (2) the Common Paper Mutual NDA Standard Terms Version 1.0 (“**Standard Terms**”) identical to those posted at [commonpaper.com/standards/mutual-nda/1.0](https://commonpaper.com/standards/mutual-nda/1.0). Any modifications of the Standard Terms should be made on the Cover Page, which will control over conflicts with the Standard Terms.

### Purpose
*How Confidential Information may be used*

{{purpose}}

### Effective Date
{{effective_date}}

### MNDA Term
*The length of this MNDA*

{{#if mnda_term == expires_after}}
Expires {{mnda_term_years}} year(s) from Effective Date.
{{else}}
Continues until terminated in accordance with the terms of the MNDA.
{{/if}}

### Term of Confidentiality
*How long Confidential Information is protected*

{{#if term_of_confidentiality == years}}
{{confidentiality_years}} year(s) from Effective Date, but in the case of trade secrets until Confidential Information is no longer considered a trade secret under applicable laws.
{{else}}
In perpetuity.
{{/if}}

### Governing Law & Jurisdiction
Governing Law: {{governing_law_state}}

Jurisdiction: {{jurisdiction_city_county}}, {{jurisdiction_state}}

{{#if mnda_modifications}}
### MNDA Modifications
List any modifications to the MNDA

{{mnda_modifications}}
{{/if}}

By signing this Cover Page, each party agrees to enter into this MNDA as of the Effective Date.

| | PARTY 1 | PARTY 2 |
|:--- | :----: | :----: |
| Signature | | |
| Print Name | {{party1_signatory_name}} | {{party2_signatory_name}} |
| Title | {{party1_signatory_title}} | {{party2_signatory_title}} |
| Company | {{party1_company}} | {{party2_company}} |
| Notice Address *(Use either email or postal address)* | {{party1_notice}} | {{party2_notice}} |
| Date | {{party1_sign_date}} | {{party2_sign_date}} |

*Common Paper Mutual Non-Disclosure Agreement (Version 1.0) free to use under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*
