import type { Lesson } from './types'

// "Neural nets from scratch": the AI engineering module that follows Andrej Karpathy's free course
// Neural Networks: Zero to Hero (https://github.com/karpathy/nn-zero-to-hero, MIT licence).
// The text is our own short version; the code runs in plain Python, so it works in the browser.

const md = (...lines: string[]) => lines.join('\n')
const ZERO_TO_HERO = 'https://github.com/karpathy/nn-zero-to-hero'

export const NN_LESSONS: Lesson[] = [
  {
    id: 'nn-micrograd',
    title: 'Backpropagation from scratch',
    summary:
      'Build the engine inside every neural network library: a few lines of Python that work out how each weight changes the loss. Derivatives as nudges, the chain rule, backpropagation and gradient descent, following Andrej Karpathy’s micrograd.',
    minutes: 60,
    videos: [
      { label: 'Andrej Karpathy: Building micrograd', url: 'https://www.youtube.com/watch?v=VMj-3S1tku0' },
      { label: '3Blue1Brown: Backpropagation, intuitively', url: 'https://www.youtube.com/watch?v=Ilg3gGewQ5U' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## What a neural network learns',
          'A [[neural network]] is a big math function with many knobs called weights. Training means: run it on examples, measure how wrong it is with a [[loss]], then turn every knob a little in the direction that lowers the loss. To find that direction for each knob, we need its [[gradient]].',
        ),
      },
      {
        type: 'callout',
        tone: 'tip',
        md: 'This module follows Andrej Karpathy’s free course *Neural Networks: Zero to Hero* (MIT licence). The video shows the full build; here you get the short version and exercises that run in your browser.',
      },
      {
        type: 'text',
        md: md(
          '## A derivative is a nudge',
          'The [[derivative]] of a function at `x` tells you how much the output moves when you nudge `x` a tiny bit. You can measure it without any calculus: add a small `h`, and divide the change in the output by `h`.',
        ),
      },
      {
        type: 'code',
        id: 'nn-slope',
        caption: 'f(x) = 3x² − 4x + 5. At x = 3 the output grows 14 times faster than x; at x = −1 it falls.',
        code: `def f(x):
    return 3 * x**2 - 4 * x + 5

h = 0.0001
for x in [3.0, 0.0, -1.0]:
    print(x, round((f(x + h) - f(x)) / h, 2))
# 3.0 14.0
# 0.0 -4.0
# -1.0 -10.0`,
      },
      {
        type: 'text',
        md: md(
          '## The chain rule',
          'A network is a chain of small steps. The [[chain rule]] says: if `a` changes `e`, and `e` changes `L`, then the effect of `a` on `L` is the two small effects **multiplied**. So you never need one big formula, only the derivative of each step.',
        ),
      },
      {
        type: 'code',
        id: 'nn-chain',
        caption: 'L = (a·b + c)·f. Walking back one step at a time gives the same answer as nudging a.',
        code: `a, b, c, f = 2.0, -3.0, 10.0, -2.0
e = a * b          # -6.0
d = e + c          # 4.0
L = d * f          # -8.0

dL_dd = f              # L = d * f, so dL/dd = f
dL_de = dL_dd * 1.0    # d = e + c, so dd/de = 1
dL_da = dL_de * b      # e = a * b, so de/da = b
print(dL_da)           # 6.0

h = 0.0001
print(round((((a + h) * b + c) * f - L) / h, 2))   # 6.0`,
      },
      {
        type: 'text',
        md: md(
          '## Backpropagation',
          '[[backpropagation|Backpropagation]] uses the chain rule on every node of the expression. Start at the output with gradient 1, then walk **backwards**: each node passes a gradient to its inputs. Two rules cover most of it: `+` copies the gradient to both inputs, and `*` gives each input the gradient times the **other** input.',
        ),
      },
      {
        type: 'code',
        id: 'nn-value',
        caption: 'A tiny micrograd. backward() orders the nodes so that each one runs after every node that uses it.',
        code: `class Value:
    def __init__(self, data, children=()):
        self.data = data
        self.grad = 0.0
        self._backward = lambda: None
        self._children = children

    def __add__(self, other):
        out = Value(self.data + other.data, (self, other))
        def _backward():
            self.grad += out.grad                 # + copies the gradient
            other.grad += out.grad
        out._backward = _backward
        return out

    def __mul__(self, other):
        out = Value(self.data * other.data, (self, other))
        def _backward():
            self.grad += other.data * out.grad    # * uses the other input
            other.grad += self.data * out.grad
        out._backward = _backward
        return out

    def backward(self):
        order, seen = [], set()
        def visit(v):
            if v not in seen:
                seen.add(v)
                for child in v._children:
                    visit(child)
                order.append(v)
        visit(self)
        self.grad = 1.0
        for v in reversed(order):
            v._backward()

a, b, c, f = Value(2.0), Value(-3.0), Value(10.0), Value(-2.0)
L = (a * b + c) * f
L.backward()
print(L.data, a.grad, b.grad, c.grad, f.grad)   # -8.0 6.0 -4.0 -2.0 4.0`,
      },
      {
        type: 'callout',
        tone: 'warning',
        md: 'Gradients are **added** with `+=`, never set with `=`. When a value is used twice, like in `x + x`, both paths send it a gradient. With `=` the second one overwrites the first, and `x.grad` comes out 1 instead of 2.',
      },
      {
        type: 'text',
        md: md(
          '## A neuron',
          'A neuron multiplies each input by a weight, adds a bias, and passes the sum through an [[activation function]] such as `tanh`, which squeezes any number into the range −1 to 1. A layer is many neurons side by side, and a network is layers in a row. Each operation has a simple local derivative: for `tanh` it is `1 − tanh²`.',
        ),
      },
      {
        type: 'code',
        id: 'nn-neuron',
        caption: 'One neuron with two inputs. The second number is the local derivative backpropagation would use.',
        code: `import math

x1, x2 = 2.0, 0.0
w1, w2, bias = -3.0, 1.0, 6.88
n = x1 * w1 + x2 * w2 + bias
out = math.tanh(n)
print(round(out, 4), round(1 - out**2, 4))   # 0.7064 0.501`,
      },
      {
        type: 'text',
        md: md(
          '## Gradient descent',
          'Training is now a loop: compute the loss, run backpropagation, then move every weight a small step **against** its gradient: `w -= learning_rate * w.grad`. That is [[gradient descent]]. The [[learning rate]] sets the step size: too small and training crawls, too big and the loss jumps around or explodes.',
        ),
      },
      {
        type: 'code',
        id: 'nn-descent',
        caption: 'Learn w in y = w·x from three examples. The loss falls and w moves to 2.',
        code: `xs, ys = [1, 2, 3], [2, 4, 6]
w, lr = 0.0, 0.05
for step in range(1, 6):
    loss = sum((w * x - y) ** 2 for x, y in zip(xs, ys))
    grad = sum(2 * (w * x - y) * x for x, y in zip(xs, ys))
    w -= lr * grad
    print(step, round(loss, 2), round(w, 3))
# 1 56.0 2.8
# 2 8.96 1.68
# 3 1.43 2.128
# 4 0.23 1.949
# 5 0.04 2.02`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'In other languages and libraries: PyTorch does exactly this. You build the expression from tensors, call `loss.backward()` and read `w.grad`. JAX gives you `grad(f)`, and TensorFlow.js does the same in JavaScript. They are faster because each node holds a whole matrix and runs on a GPU, but the rules are the ones in your 40 lines of Python.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Explain backpropagation.” A network is a graph of simple operations. Backpropagation starts at the loss with gradient 1, visits the nodes in reverse order and applies the chain rule at each one: local derivative × the gradient from above. One backward pass gives the gradient for **every** weight, at about the cost of one forward pass.',
      },
      {
        type: 'exercise',
        id: 'nn-ex-slope',
        title: 'Measure a slope',
        prompt: 'Return the slope of `f` at `x`: nudge `x` by `h`, divide the change in `f` by `h`, and round to 3 decimals.',
        starter: `def slope(f, x, h=1e-6):
    # your code here
    pass`,
        tests: `assert slope(lambda x: x * x, 3) == 6.0
assert slope(lambda x: 3 * x**2 - 4 * x + 5, -1) == -10.0
assert slope(lambda x: 7, 10) == 0.0`,
        hint: '`(f(x + h) - f(x)) / h`, then `round(…, 3)`.',
        solution: `def slope(f, x, h=1e-6):
    return round((f(x + h) - f(x)) / h, 3)`,
      },
      {
        type: 'exercise',
        id: 'nn-ex-train',
        title: 'Train one weight',
        prompt: '`xs` and `ys` follow `y = w * x`. Start at `w = 0.0` and run `steps` steps of gradient descent on the loss `sum((w * x - y) ** 2)`, whose gradient is `sum(2 * (w * x - y) * x)`. Return `w` rounded to 3 decimals.',
        starter: `def train_weight(xs, ys, lr, steps):
    # your code here
    pass`,
        tests: `assert train_weight([1, 2, 3], [2, 4, 6], 0.05, 20) == 2.0
assert train_weight([1, 2], [3, 6], 0.05, 50) == 3.0
assert train_weight([1, 2, 3], [2, 4, 6], 0.05, 0) == 0.0`,
        hint: 'In each step compute the gradient from the current `w`, then `w -= lr * grad`.',
        solution: `def train_weight(xs, ys, lr, steps):
    w = 0.0
    for _ in range(steps):
        grad = sum(2 * (w * x - y) * x for x, y in zip(xs, ys))
        w -= lr * grad
    return round(w, 3)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why is a gradient added with += and not set with =?', answer: 'A value can feed several nodes. Each path sends it part of the gradient, and the total is the sum.' },
          { question: 'A weight has gradient −3. Should it go up or down to lower the loss?', answer: 'Up. A negative gradient means the loss falls when the weight grows, and w −= lr × (−3) makes w bigger.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Andrej Karpathy: micrograd on GitHub', url: 'https://github.com/karpathy/micrograd' },
      { label: 'Neural Networks: Zero to Hero (notebooks and exercises)', url: ZERO_TO_HERO },
      { label: 'Wikipedia: Backpropagation', url: 'https://en.wikipedia.org/wiki/Backpropagation' },
    ],
  },
  {
    id: 'nn-bigram',
    title: 'A language model from counts',
    summary:
      'Build the simplest language model there is: learn from a list of names which letter tends to follow which, then make up new names. On the way you meet ideas every LLM uses: probabilities, sampling, the negative log likelihood loss and softmax.',
    minutes: 55,
    videos: [{ label: 'Andrej Karpathy: Building makemore', url: 'https://www.youtube.com/watch?v=PaCmpygFfXo' }],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Guess the next character',
          'Karpathy’s *makemore* learns from a list of names and makes up new ones that sound real. The simplest version is a [[bigram]] model: it looks only at the previous character to guess the next one. A special `.` marks the start and the end of every name.',
        ),
      },
      {
        type: 'code',
        id: 'nn-pairs',
        caption: '"emma" gives five pairs. zip of ".emma" and "emma." lines each character up with the next one.',
        code: `w = "emma"
print(list(zip("." + w, w + ".")))
# [('.', 'e'), ('e', 'm'), ('m', 'm'), ('m', 'a'), ('a', '.')]`,
      },
      {
        type: 'text',
        md: md(
          '## Counts become probabilities',
          'Training this model is just counting: how often does each pair appear in all the names? Then divide each count by the total of its row (all pairs that start with the same character). Now each row holds the probabilities of the next character, and they add up to 1.',
        ),
      },
      {
        type: 'code',
        id: 'nn-count',
        caption: 'Eight names. After "l" comes "a", "i" or "l", one third each; most names start with "a" or "e".',
        code: `from collections import Counter

names = ["emma", "olivia", "ava", "isabella", "sophia", "mia", "amelia", "ella"]
counts = Counter((a, b) for w in names for a, b in zip("." + w, w + "."))
print(counts.most_common(3))
# [(('a', '.'), 8), (('i', 'a'), 4), (('e', 'l'), 3)]

def next_probs(ch):
    row = {b: n for (a, b), n in counts.items() if a == ch}
    total = sum(row.values())
    return {b: round(n / total, 2) for b, n in sorted(row.items())}

print(next_probs("l"))   # {'a': 0.33, 'i': 0.33, 'l': 0.33}
print(next_probs("."))   # {'a': 0.25, 'e': 0.25, 'i': 0.12, 'm': 0.12, 'o': 0.12, 's': 0.12}`,
      },
      {
        type: 'text',
        md: md(
          '## Sampling new names',
          'To generate, start at `.`, pick the next character at random with the row’s probabilities, and repeat until you pick `.` again. Likely pairs come out often and rare ones sometimes. An LLM writes text the same way, one token at a time.',
        ),
      },
      {
        type: 'code',
        id: 'nn-sample',
        caption: 'Some samples look like names, some do not: one character of context is not much.',
        code: `import random
from collections import Counter

names = ["emma", "olivia", "ava", "isabella", "sophia", "mia", "amelia", "ella"]
counts = Counter((a, b) for w in names for a, b in zip("." + w, w + "."))

def sample_name(rng):
    ch, out = ".", ""
    while True:
        row = {b: n for (a, b), n in counts.items() if a == ch}
        ch = rng.choices(list(row), weights=list(row.values()))[0]
        if ch == ".":
            return out
        out += ch

rng = random.Random(42)
print([sample_name(rng) for _ in range(5)])
# ['iviavabelia', 'emia', 'avia', 'ola', 'emelavama']`,
      },
      {
        type: 'text',
        md: md(
          '## The loss: negative log likelihood',
          'How good is the model? Look at the probability it gives to each real next character. Multiplying them gives a tiny number, so we add their logs instead, flip the sign and take the average: the [[negative log likelihood]]. Lower is better, and 0 would mean the model is always sure and always right.',
        ),
      },
      {
        type: 'code',
        id: 'nn-nll',
        caption: 'Guessing uniformly among 27 characters scores log(27) ≈ 3.296. A useful model must do clearly better.',
        code: `import math
from collections import Counter

names = ["emma", "olivia", "ava", "isabella", "sophia", "mia", "amelia", "ella"]
counts = Counter((a, b) for w in names for a, b in zip("." + w, w + "."))

def prob(a, b):
    row_total = sum(n for (x, _), n in counts.items() if x == a)
    return counts[(a, b)] / row_total

def avg_nll(word):
    pairs = list(zip("." + word, word + "."))
    return round(-sum(math.log(prob(a, b)) for a, b in pairs) / len(pairs), 3)

print(avg_nll("ella"))              # 0.838  (a name from the list)
print(avg_nll("ama"))               # 1.372  (a new name made of seen pairs)
print(round(math.log(27), 3))       # 3.296  (uniform guessing)`,
      },
      {
        type: 'text',
        md: md(
          '## Smoothing',
          'A pair the model never saw has probability 0, and `log(0)` is minus infinity: a single unseen pair makes the loss infinite. The fix is [[smoothing]]: add a small fake count, like 1, to every pair before dividing. Then nothing is impossible, only unlikely.',
        ),
      },
      {
        type: 'code',
        id: 'nn-smoothing',
        caption: '"mz" never appears in the names. With k = 1 it gets a small probability and a finite loss.',
        code: `import math
from collections import Counter

names = ["emma", "olivia", "ava", "isabella", "sophia", "mia", "amelia", "ella"]
counts = Counter((a, b) for w in names for a, b in zip("." + w, w + "."))
ALPHABET = ".abcdefghijklmnopqrstuvwxyz"

def prob(a, b, k):
    row_total = sum(n for (x, _), n in counts.items() if x == a)
    return (counts[(a, b)] + k) / (row_total + k * len(ALPHABET))

print(prob("m", "z", 0))                       # 0.0
print(round(prob("m", "z", 1), 3))             # 0.032
print(round(-math.log(prob("m", "z", 1)), 2))  # 3.43`,
      },
      {
        type: 'text',
        md: md(
          '## The same model as a neural network',
          'A tiny network can give the same probabilities. Turn the previous character into a [[one-hot]] vector, multiply it by a 27 × 27 weight matrix to get 27 [[logits]], and turn the logits into probabilities with [[softmax]]. Trained with gradient descent on the same loss, the weights end up matching the counts. The win: a table cannot grow, but a network can learn to look at more context, which is the next lesson.',
        ),
      },
      {
        type: 'code',
        id: 'nn-softmax',
        caption: 'softmax makes every logit positive with exp, then divides by the sum. The biggest logit gets the biggest share.',
        code: `import math

def softmax(logits):
    exps = [math.exp(z) for z in logits]
    total = sum(exps)
    return [round(e / total, 3) for e in exps]

print(softmax([2.0, 1.0, 0.0]))     # [0.665, 0.245, 0.09]
print(softmax([-1.0, 5.0, 2.0]))    # [0.002, 0.95, 0.047]

ALPHABET = ".abcdefghijklmnopqrstuvwxyz"
one_hot = [1 if ch == "e" else 0 for ch in ALPHABET]
print(one_hot[:7])                  # [0, 0, 0, 0, 0, 1, 0]`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'In other languages and libraries: in PyTorch the counts are one 27 × 27 `torch.Tensor`, `F.one_hot` builds the one-hot vectors, and `F.cross_entropy(logits, targets)` does softmax plus the negative log likelihood in one fast, numerically safe step. Plain Python lists, like here, are good for learning but thousands of times slower on real data.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“What is cross-entropy loss?” For each example it is minus the log of the probability the model gave to the right answer, averaged over the data. It is 0 when the model is sure and right, and it grows fast when the model is sure and wrong. Logs turn a product of tiny probabilities into a sum, which is stable and easy to differentiate.',
      },
      {
        type: 'exercise',
        id: 'nn-ex-count',
        title: 'Count the bigrams',
        prompt: 'Return a dict that maps each pair `(a, b)` to how often it appears in `words`, with `.` added at the start and the end of every word.',
        starter: `def count_bigrams(words):
    # your code here
    pass`,
        tests: `assert count_bigrams(["ab", "a"]) == {(".", "a"): 2, ("a", "b"): 1, ("b", "."): 1, ("a", "."): 1}
assert count_bigrams([]) == {}
assert count_bigrams(["aa"])[("a", "a")] == 1`,
        hint: 'Loop over `zip("." + w, w + ".")` for every word and use `counts.get(pair, 0) + 1`.',
        solution: `def count_bigrams(words):
    counts = {}
    for w in words:
        for pair in zip("." + w, w + "."):
            counts[pair] = counts.get(pair, 0) + 1
    return counts`,
      },
      {
        type: 'exercise',
        id: 'nn-ex-nll',
        title: 'Average negative log likelihood',
        prompt: '`probs` maps a pair `(a, b)` to the probability that `b` follows `a`. Return the average negative log likelihood of `word` (with `.` at both ends), rounded to 3 decimals.',
        starter: `import math

def avg_nll(word, probs):
    # your code here
    pass`,
        tests: `P = {(".", "a"): 0.5, ("a", "b"): 0.25, ("b", "."): 1.0, ("a", "."): 0.25}
assert avg_nll("ab", P) == 0.693
assert avg_nll("a", P) == 1.04`,
        hint: 'Sum `-math.log(probs[pair])` over the pairs, then divide by the number of pairs.',
        solution: `import math

def avg_nll(word, probs):
    pairs = list(zip("." + word, word + "."))
    return round(-sum(math.log(probs[p]) for p in pairs) / len(pairs), 3)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why add 1 to every count before dividing?', answer: 'So pairs never seen in training get a small probability instead of 0. Otherwise log(0) makes the loss infinite.' },
          { question: 'Your model’s loss on new names is 3.4. Has it learned anything?', answer: 'No. Guessing uniformly among 27 characters already gives log(27) ≈ 3.30, so a useful model must score clearly lower.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Andrej Karpathy: makemore on GitHub', url: 'https://github.com/karpathy/makemore' },
      { label: 'Lecture notebook: makemore part 1 (bigrams)', url: `${ZERO_TO_HERO}/blob/master/lectures/makemore/makemore_part1_bigrams.ipynb` },
      { label: 'Wikipedia: Cross-entropy', url: 'https://en.wikipedia.org/wiki/Cross-entropy' },
    ],
  },
]
