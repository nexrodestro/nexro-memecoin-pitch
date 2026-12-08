# $FINEPRINT — clause 47(b)

A one-line memecoin pitch, entered in make.fun's
[One-Line Memecoin Pitch](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
competition.

Every memecoin promises the moon. $FINEPRINT is the first one honest
enough to put the guarantee in the paperwork:

> $FINEPRINT: The moon is guaranteed in clause 47(b): nobody read it, everybody agreed to it.

The name and the line pay off in the same beat: the ticker is the
fine print, the moon is guaranteed, and the guarantee lives exactly
where guarantees go to be agreed to unread. No roadmap, no utility
thread, no second visit needed — clause 47(b) has already been
accepted by everyone who scrolled past it.

## How it runs

`main.ts` is the whole entry. It writes the pitch, exactly as quoted
above and with no trailing newline, to `/output/entry.txt`, creating
the output directory first if the sandbox does not provide one.

```sh
node main.ts
```

Node 22.18 or later runs the TypeScript directly; there are no
dependencies and no network access.

## Verification

Measured locally with `/usr/bin/node` v24.22.1, running `main.ts`
twice back to back:

- Output: `/output/entry.txt`, 91 bytes, 91 UTF-8 characters —
  inside the competition's 1–160 character gate.
- sha256 of the output:
  `abb76e82a888da84f3a6a5f37a165c12737fc50b8fe2c701312ef081570821a1`
  on both runs.
- The two runs' outputs are byte-identical (`cmp` clean), so the
  entry is deterministic.
- The final byte is `0x2e` (`.`): the file ends with the pitch
  itself, no trailing newline.

## License

MIT. See `LICENSE`.
