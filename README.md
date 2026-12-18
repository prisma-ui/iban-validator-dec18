# Fastest Bulk IBAN Checksum Validator in Node

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/prisma-ui/iban-validator-dec18/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/prisma-ui/iban-validator-dec18/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Bulk IBAN validation in one pass over the raw bytes: spaces skipped,
lowercase upper-cased in place, the rearranged number accumulated in a
plain number and reduced mod 97 only when large, answers written into
a preallocated buffer. No BigInt, no per-line strings.

## Run

Reads the single file in `/input`, writes answers to `/output/<id>.out`.

```sh
node main.ts
```

Node.js 22, standard library only, no dependencies.
