# Enterprise Knowledge Agent: Chart Review & Archives (NestJS)

One reusable RAG agent serving two business domains. The engine is identical; only the corpus, the sample questions and the scope line in the prompt differ (`src/corpus/`).

- **HSS**: Tristate Chronic Care chart review (charts, discharge summaries, protocols, billing guide)
- **ESS**: World Archives (visitor guides, access policy, collection guides, finding aids, donor agreements)

All data is synthetic. Replace `src/corpus/hss.ts` / `ess.ts` with your real loaders, or add a third domain by adding a file and a `DOMAINS` entry.

## Run
    cp .env.example .env   # add GEMINI_API_KEY or ANTHROPIC_API_KEY (optional)
    npm install
    npm run start:dev      # http://localhost:3002

With no key, or `MOCK_MODE=true`, an extractive stub (`src/agent/mock-brain.ts`) answers with verbatim sentences. Retrieval, access control, citation checks and abstention are the same code in both modes. Open `/` for a small UI.

## Pipeline (`src/agent/agent.service.ts`)
1. **Access control first.** Three gates, from the `x-user-id` header (a stand-in for a verified token): domain, then the document's `allowedRoles`, then assignment: a patient chart is readable only by that patient's care team (`user.patients`), a project record only by project members (`user.projects`). Auditors and archivists are exempt from the assignment gate. Chunks the user cannot read are removed *before* retrieval, so they never reach the model.
2. **Retrieval.** BM25 over the permitted paragraph chunks. Short follow-ups borrow the previous question's terms (contextual understanding).
3. **Abstain early.** If the best passage covers fewer than `MIN_COVERAGE` of the question's terms, no model call is made. If the only matches are in documents the user may not read, the reason is `access_restricted` (the user learns that something exists, never what).
4. **Grounded generation.** The model must call one `answer` tool: answer text with `[chunkId]` markers, exact supporting quotes, or `answerable=false`.
5. **Verify.** Each citation must point at a passage that was supplied and the quote must occur verbatim in it. Invalid ones are dropped; with none left the agent abstains (`no_valid_citation`). Answer markers are renumbered `[1]`, `[2]`.
6. **Audit.** Every request is logged (who, what, outcome, cited chunks) at `GET /audit` (auditor/archivist only).

Abstention reasons: `no_evidence`, `access_restricted`, `access_denied`, `model_abstained`, `no_valid_citation`.

## API
    curl localhost:3002/users
    curl localhost:3002/documents?domain=hss -H 'x-user-id: dr.shah'
    curl -X POST localhost:3002/ask -H 'content-type: application/json' -H 'x-user-id: dr.shah' \
      -d '{"domain":"hss","question":"Why was R. Alvarez switched to extended release metformin?"}'
    curl -X POST localhost:3002/summarise -H 'content-type: application/json' -H 'x-user-id: dr.shah' \
      -d '{"domain":"hss","docId":"hss-pt-1002"}'

`/ask` accepts `patientId` (HSS) or `projectId` (ESS) to scope a question to one chart/project, e.g. `"Show the HbA1c trend over the last 12 months"` with `patientId: TCC-1001`. Trend/history/decision questions retrieve more passages and read them oldest to newest.

`/ask` also accepts `sessionId` (follow-ups; a session is bound to one user and domain) and optional `docId` (restrict to one document). Response: `{ outcome: answered|abstained, answer, reason?, citations[{n,chunkId,docId,title,quote}], retrieved[], user, mode }`.

## Demo users
| id | role | access |
|---|---|---|
| dr.shah | clinician | HSS patients TCC-1001, TCC-1002 |
| dr.patel | clinician | HSS patient TCC-1003 only |
| nurse.lee | care_coordinator | HSS charts of TCC-1001/1002 and protocols, not behavioural health |
| bill.ng | billing | HSS billing and protocols only |
| aud.rao | auditor | HSS + ESS, audit log |
| arch.mora | archivist | ESS everything incl. donor agreements |
| res.kim | researcher | ESS public + finding aids |
| emp.sam / emp.jo | employee | ESS project records of Atlas / Helios respectively |
| guest (default) | public | ESS public documents |

## Try
- `bill.ng` asks about Alvarez's metformin: abstains `access_restricted`. `dr.shah` gets a cited answer.
- `guest` asks how long the Hallworth collection is sealed: `access_restricted`. `arch.mora` gets it.
- Anyone asks "What is the capital of France?": `no_evidence`.

## Production notes
In-memory index and sessions (swap `search()` for a vector store + hybrid rerank, and the corpus for ingestion with ACLs copied from the source system). Identity must come from a verified token, not a header. The agent reports what records say and gives no medical advice.

Mock mode is extractive and approximate (it can pick loosely related sentences); use a real model for fluent trend summaries.
