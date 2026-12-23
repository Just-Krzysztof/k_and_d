# Korelia product roadmap

Phase 0 is complete. Phases 1–4 are proposed.

The proposed first pilot is for a small B2B sales team. The MVP should let a
team member record a company and its contacts, track an opportunity through
the sales pipeline, and see what follow-up is due.

## Phase 0 — Application foundation · Complete

Korelia is an independent Next.js application in the pnpm workspace. The
foundation includes TypeScript, Tailwind CSS, daisyUI, a Polish home page,
local development and build commands, and application agent instructions.

## Phase 1 — Companies and contacts

- Confirm who will use the pilot and which team members may read and edit
  customer records. Decide whether the pilot serves one internal team or
  multiple independent organizations.
- Agree on authentication, record ownership, and persistence before
  implementing protected customer data.
- Let a signed-in user create, search, view, and edit companies and their
  contacts.

**Exit criterion.** A user can add a company with two contacts, reload the
app, find the company by name, and edit a contact. Permission tests verify
that users cannot read or change records outside their agreed access.

## Phase 2 — Sales pipeline and follow-ups · MVP

- Create an opportunity for a company, assign an owner, and move it through
  a short set of sales stages agreed with the pilot team.
- Record notes and set a dated next action for an opportunity.
- Show upcoming and overdue follow-ups so users can prioritize their work.

**Exit criterion.** A team member can take an opportunity from initial contact
to won or lost and see its stage, notes, and next action along the way.

## Phase 3 — Pilot and operational readiness

- Verify the end-to-end sales workflow, access rules, and data recovery
  before onboarding the pilot team with real records.
- Agree on how the team will bring its existing data into Korelia. Add CSV
  import if manual entry would block the pilot.
- Review missed follow-ups and the time it takes to enter and find records
  during the pilot. Use the findings to prioritize fixes.

**Exit criterion.** The pilot team has completed the workflow with real
opportunities and agreed on a prioritized list of issues from the trial.

## Phase 4 — Improvements from pilot findings

Candidates include email and calendar integration, reminders, sales reports,
and linking Korriban estimates to opportunities. Prioritize a feature when
the pilot identifies a recurring problem it would solve. Agree on the data
exchange contract before integrating with Korriban.
