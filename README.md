# Tendrelo vault — first three keys

`node main.ts` reads candidate lines from `/input/lines.txt` (or
`MAKEFUN_INPUT_DIR`), ranks them by the sharpness rubric used by the
judges — concrete nouns, second-person address, reversal ending, full
word count — and writes the winner plus the ranked list to `/output`.

Deterministic: same input yields byte-identical output.
