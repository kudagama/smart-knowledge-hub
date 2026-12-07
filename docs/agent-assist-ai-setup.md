# Smart PEARL Agent Assist — opt-in RAG

The source-backed Knowledge Hub search is available without an LLM:
- `GET /api/knowledge-hub/agent-assist/search?q=PEO%20Gold`

The opt-in generative answer endpoint is:
- `POST /api/knowledge-hub/agent-assist/ai`
- Body: `{"question":"What is Trio Shine?","language":"en"}` (`en`, `si`, or `ta`)

It retrieves up to six relevant Knowledge Hub source entries, passes bounded reference snippets to the OpenAI Responses API, and returns generated text plus clickable Knowledge Hub citations. If no source matches, no generative API call is made.

## Secure configuration

No provider keys belong in Git or client-side variables.

Before enabling, deploy the UI/API behind appropriate **authenticated access** and apply platform-side rate limits, quotas and logging controls. This public demo intentionally defaults to disabled. The flag is **not** an authentication mechanism, and turning it on for a public unprotected Vercel domain may expose an abuse/billing endpoint.

Set these **server-side Vercel Environment Variables** only after the endpoint is protected:

- `OPENAI_API_KEY`: private provider API key; mark sensitive/encrypted
- `OPENAI_MODEL`: available model ID (default `gpt-4.1-mini`)
- `ENABLE_PUBLIC_AI_DEMO`: `true` to opt in, otherwise omit or `false`

Redeploy after setting env vars. Verify the endpoint returns `status: "answered"` for a non-confidential test question. The existing deterministic source search continues working when model config is missing.

**Safety and scope:** The endpoint rejects common personal identifiers and long submissions, sets `store:false`, does not submit live 3CX audio or customer billing records, and does not enable ticket creation. This is defense in depth, not comprehensive PII detection or proof of safe handling of confidential data. Do not turn on external model forwarding for restricted organizational information without authorization and a privacy/security review. The stored reference catalogue contains information that may be historical or unverified; responses must be reviewed by an officer.

## Known limitations
- Deterministic lexical retrieval rather than embedding-based vector indexing
- No centrally deployed user authentication or distributed rate limiter
- LLM citations reference retrieved KH entries; a source citation is not independent tariff verification
- Browser-only search metrics; no production reporting
- UI language selection does not guarantee translated source data
