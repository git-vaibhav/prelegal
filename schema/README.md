# prelegal template schema — how to curate a template

This folder defines the **data contract** every prelegal legal-document template
follows. A template separates the **fixed legal text** (locked clause files) from
the **parts that change per user** (fields + option-driven conditionals), so a
later assembly step can produce a personalized draft from a set of answers.

- `template.schema.json` — JSON Schema (draft 2020-12) that every template's
  `template.yaml` manifest validates against.
- The reference implementation is
  [`../templates/mutual-nda-commonpaper-v1/`](../templates/mutual-nda-commonpaper-v1/).

## Anatomy of a template

```
templates/<document-type>-<source>-v<n>/
  template.yaml            # manifest: metadata + fields + section order
  clauses/                 # one Markdown file per section (the legal text)
  examples/
    example-01-values.json # a set of sample user answers
    example-01-rendered.md # the assembled output, hand-made, for eyeball review
  LICENSE.md               # source license + attribution
```

## The manifest (`template.yaml`)

Top-level keys: `id`, `title`, `document_type`, `version`, `language`,
`jurisdiction`, `description`, `source`, `license`, `defined_terms`,
`field_groups`, `fields`, `sections`. See the schema for the exact contract.

### Fields — the blanks and checkboxes

Each entry in `fields` is one thing the system can set for the user. `key` is the
placeholder token used in clauses as `{{key}}`. `type` is one of
`text | multiline | date | integer | select | boolean | party | address`.
`select` fields must carry `options`; an option may `reveals: [keys]` to expose a
follow-up field, and that follow-up field declares `reveal_when: "<key> == <value>"`.

### Sections — the clause files

`sections` is the ordered list of clause files that make up the document. Each has
a `file`, an `editability` level, an optional `title`, an optional `fields` list
(which fields it references, for traceability), and an optional `condition`.

## Placeholders and conditionals in clause files

Clause bodies are **locked legal text**; only two things vary:

- **Field substitution** — `{{governing_law_state}}` becomes the user's value.
- **Conditional blocks** — Handlebars-style, driven by `select`/`boolean` fields:

  ```
  {{#if term_of_confidentiality == years}}
  ...verbatim option A text, with {{confidentiality_years}} substituted...
  {{else}}
  ...verbatim option B text...
  {{/if}}
  ```

Anything that is not a declared placeholder or conditional is fixed. Any other
change a user wants is captured through the `free` rider field, never by editing
the clause body. (The conditional syntax is a convention for the future assembly
engine, which is a separate task; confirm compatibility when that engine is built.)

## The modifiability map — `editability` levels

Every field and section is tagged with exactly one level:

| Level    | Meaning                              | System behaviour                                   |
| -------- | ------------------------------------ | -------------------------------------------------- |
| `field`  | A blank                              | Always fill from user input                        |
| `option` | Choose one of N predefined variants  | Set the value; a matching conditional swaps clause |
| `locked` | Standard legal text (provenance)     | Never alter silently; changes become tracked mods  |
| `free`   | Open rider / notes area              | Accept arbitrary user text, flag for review        |

## Design note: where the option conditionals live (Mutual NDA)

In the Common Paper Mutual NDA, the **MNDA Term** and **Term of Confidentiality**
choices are expressed on the **Cover Page** (checkboxes); the Standard Terms (§5)
merely reference them as defined terms. Because clause bodies must stay
**verbatim**, the two option-driven `{{#if}}` conditionals are implemented in
`clauses/00-cover-page.md` — that is where Common Paper's verbatim option language
actually sits. §5 is left verbatim and `locked`, and lists those fields under its
`fields:` for traceability. (This is why no Standard-Terms section is tagged
`option`; the illustrative skeleton in the PREL-2 spec §5.4 was paraphrased and is
intentionally not used.)

## Curating the next template

1. Copy the `mutual-nda-commonpaper-v1` folder as a starting point.
2. Only curate sources whose license permits redistribution **and** modification;
   record `source` provenance and add a `LICENSE.md`.
3. Transcribe the fillable parts into `fields[]` (groups, options, `reveal_when`).
4. Split the fixed text into `clauses/`, inserting `{{placeholders}}` and any
   conditionals; paste the **verbatim** source text with attribution.
5. Tag `editability` on every field and section.
6. Add one `examples/` pair and validate the manifest against the schema.
7. **Never mutate a published version in place.** A new legal version is a new
   folder (`...-v2`), mirroring "Version 1 stays unchanged forever."

## Validating a manifest

```bash
python3 -m pip install jsonschema pyyaml
python3 - <<'PY'
import json, yaml, jsonschema
schema = json.load(open("schema/template.schema.json"))
manifest = yaml.safe_load(open("templates/mutual-nda-commonpaper-v1/template.yaml"))
jsonschema.validate(manifest, schema)
print("OK: manifest validates against schema")
PY
```
