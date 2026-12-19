# FindEmailAPI Domain Mail Audit

Check the domain column of a small import before reviewing individual mailboxes. This Actor sends up to 25 unique domains to the [FindEmailAPI domain health endpoint](https://findemailapi.com/docs/) over HTTPS. No API key, mailbox address or outbound email is needed. Platform compute and storage limits still apply.

## Example input

```json
{"domains":["example.org","findemailapi.com"]}
```

Use ASCII domain names only. The Actor lowercases entries, removes a trailing dot and collapses duplicates. Check input before running as URLs and addresses will stop validation.

## Read your dataset

Export the default dataset as CSV or JSON. Each successful row has a domain, status, has_mx, has_spf, has_dmarc, is_disposable and a checked_at timestamp when supplied. A missing record is a reason to review configuration. These checks cannot establish mailbox ownership or delivery.

Filter status before reading flags. Incomplete responses, network errors and HTTP errors have separate status values with no inferred flags. A 429 stops the run and preserves rows already written. Retry outstanding rows later.

Use only domains you can share with the service. For local testing use Node.js 22, npm ci and npm test.

FindEmailAPI · support@findemailapi.com
