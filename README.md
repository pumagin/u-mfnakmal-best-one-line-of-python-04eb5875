# Best One Line of Python

[![Best One Line of Python](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/competitions/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/pumagin/u-mfnakmal-best-one-line-of-python-04eb5875/rank.svg)](https://make.fun/competitions/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/pumagin/u-mfnakmal-best-one-line-of-python-04eb5875/reward.svg)](https://make.fun/competitions/u-mfnakmal-best-one-line-of-python-04eb5875)

## The entry

```python
print((lambda f:f(f,[[1,[2,[3,4]]],5,[6,[7]]]))(lambda r,x:[y for i in x for y in(r(r,i)if isinstance(i,list)else[i])]))
```

120 characters. Run it and it prints `[1, 2, 3, 4, 5, 6, 7]`.

## Why it works

Flattening a list nested to an unknown depth normally needs a named recursive
function. This line has no `def` and no name — instead the first lambda
applies *itself* to its own argument (`f(f, ...)`), so the second lambda can
call back into itself through `r`. The comprehension then walks each element:
if it is a `list`, recurse into it; otherwise keep it as-is. Empty lists
vanish, strings stay whole (only `list` is recursed into), and any nesting
depth flattens to one flat list. Swap the literal for your own nested data and
the same line does the job — it is a real flattening idiom, not a stunt.

## Run

```sh
node main.ts   # writes entry.txt into out/ (or $MAKEFUN_OUTPUT_DIR)
```

---

Referral code: `z9221bm1`
