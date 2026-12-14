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
  {
    id: 'nn-mlp',
    title: 'A neural network with more context',
    summary:
      'Give the name model a memory of three characters instead of one. Each character becomes a small learned vector (an embedding), a hidden layer mixes them, and training runs on random minibatches with a proper train, dev and test split. This is the model from Bengio et al. (2003), as built in makemore part 2.',
    minutes: 60,
    videos: [{ label: 'Andrej Karpathy: Building makemore part 2 (MLP)', url: 'https://www.youtube.com/watch?v=TCH_1BHY58I' }],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Looking further back',
          'The bigram model sees one character, so it cannot know that "em" often goes on to "ma". A count table for three characters of context would need 27 × 27 × 27 = 19,683 rows, and most of them would stay empty. A neural network shares what it learns between similar contexts instead. First we turn every name into examples: the last three characters, then the character that comes next. The number of characters the model looks at is its [[context window|context]].',
        ),
      },
      {
        type: 'code',
        id: 'nn-context',
        caption: 'One name gives one example per character, plus one for the end. The window slides one step each time.',
        code: `context = "..."
for ch in "emma" + ".":
    print(context, "->", ch)
    context = context[1:] + ch
# ... -> e
# ..e -> m
# .em -> m
# emm -> a
# mma -> .`,
      },
      {
        type: 'text',
        md: md(
          '## Embeddings',
          'Each character gets a short list of numbers, its [[embedding]], stored as one row of a table `C`. At the start the numbers are random; training moves them like any other weight. Characters that behave alike, such as the vowels, end up with similar rows, so what the model learns about one helps the others. Looking up a row is the same as multiplying a one-hot vector by `C`, only faster.',
        ),
      },
      {
        type: 'code',
        id: 'nn-embed',
        caption: 'Four characters with 2 numbers each. The input of the network is the three embeddings side by side.',
        code: `CHARS = ".aem"
C = [[0.1, -0.4], [0.9, 0.2], [-0.3, 0.8], [0.5, 0.5]]

def embed(ch):
    return C[CHARS.index(ch)]

print(embed("e"))                       # [-0.3, 0.8]
one_hot = [1 if c == "e" else 0 for c in CHARS]
print([sum(o * row[j] for o, row in zip(one_hot, C)) for j in range(2)])   # [-0.3, 0.8]
print(embed(".") + embed("e") + embed("m"))   # [0.1, -0.4, -0.3, 0.8, 0.5, 0.5]`,
      },
      {
        type: 'text',
        md: md(
          '## The hidden layer',
          'The joined embeddings go into a [[hidden layer]]: many neurons, each with its own weights, followed by `tanh`. The output layer then turns the hidden values into one logit per character, softmax turns the logits into probabilities, and the loss is the negative log likelihood, exactly as before. The whole network is still just add, multiply and tanh, so backpropagation trains every weight, the table `C` included.',
        ),
      },
      {
        type: 'code',
        id: 'nn-forward',
        caption: 'A tiny model: 2 characters of context, 2 numbers per character, 2 hidden neurons, 4 possible next characters.',
        code: `import math

CHARS = ".aem"
C = [[0.1, -0.4], [0.9, 0.2], [-0.3, 0.8], [0.5, 0.5]]
W1 = [[0.5, -0.2], [0.3, 0.8], [-0.6, 0.1], [0.2, 0.4]]   # 4 inputs -> 2 hidden
b1 = [0.0, 0.1]
W2 = [[1.0, -0.5, 0.3, 0.2], [-0.4, 0.6, 0.9, -1.0]]      # 2 hidden -> 4 logits
b2 = [0.0, 0.0, 0.0, 0.0]

def forward(context):
    x = [v for ch in context for v in C[CHARS.index(ch)]]
    h = [math.tanh(sum(x[i] * W1[i][j] for i in range(len(x))) + b1[j]) for j in range(len(b1))]
    logits = [sum(h[j] * W2[j][k] for j in range(len(h))) + b2[k] for k in range(len(b2))]
    exps = [math.exp(z) for z in logits]
    return [e / sum(exps) for e in exps]

probs = forward(".e")
print([round(p, 3) for p in probs])                   # [0.296, 0.209, 0.262, 0.232]
print(round(-math.log(probs[CHARS.index("m")]), 3))   # 1.459  (the loss if "m" comes next)`,
      },
      {
        type: 'text',
        md: md(
          '## Counting parameters',
          'Every number the network learns is a parameter. Knowing how to count them tells you how big a model is and where its size comes from. In makemore part 2 there are 27 characters, 10 numbers per embedding, 3 characters of context and 200 hidden neurons.',
        ),
      },
      {
        type: 'code',
        id: 'nn-params',
        caption: 'The first layer takes 3 × 10 = 30 inputs. Most parameters sit in the two weight matrices.',
        code: `vocab, emb, block, hidden = 27, 10, 3, 200
sizes = {"C": vocab * emb, "W1": block * emb * hidden, "b1": hidden, "W2": hidden * vocab, "b2": vocab}
print(sizes)                  # {'C': 270, 'W1': 6000, 'b1': 200, 'W2': 5400, 'b2': 27}
print(sum(sizes.values()))    # 11897`,
      },
      {
        type: 'text',
        md: md(
          '## Minibatches',
          'The names dataset gives about 228,000 examples. Running all of them before every single step is slow. Instead each step uses a random [[minibatch]] of, say, 32 examples. Its gradient is noisy, but it points roughly the right way, and you can take thousands of cheap steps in the time of a few exact ones.',
        ),
      },
      {
        type: 'code',
        id: 'nn-minibatch',
        caption: 'The gradient of the loss for w in y = 2x: the full data says −1.35, two random batches of 32 say about the same.',
        code: `import random

rng = random.Random(0)
xs = [rng.uniform(-1, 1) for _ in range(1000)]
ys = [2 * x for x in xs]
w = 0.0

def grad(idx):
    return sum(2 * (w * xs[i] - ys[i]) * xs[i] for i in idx) / len(idx)

print(round(grad(range(1000)), 2))                    # -1.35
print(round(grad(rng.sample(range(1000), 32)), 2))    # -1.16
print(round(grad(rng.sample(range(1000), 32)), 2))    # -1.04`,
      },
      {
        type: 'text',
        md: md(
          '## Train, dev and test',
          'A big enough network can memorise its training names, which is [[overfitting]]: a low training loss that says nothing about new names. So split the data, usually 80 / 10 / 10. Train on the first part, use the [[dev set]] to choose settings such as the embedding size, the hidden size and the learning rate, and look at the test set only once at the end.',
        ),
      },
      {
        type: 'code',
        id: 'nn-split',
        caption: 'The 32,033 names of makemore, shuffled once and cut into three parts.',
        code: `n = 32033
n1, n2 = int(0.8 * n), int(0.9 * n)
print(n1, n2 - n1, n - n2)   # 25626 3203 3204`,
      },
      {
        type: 'callout',
        tone: 'warning',
        md: 'Read the two losses together. Training loss far below dev loss: the model memorises, so make it smaller or give it more data. Both about the same and still high: the model is too small to learn more, so make it bigger. If you pick settings by looking at the **test** loss, it stops being an honest measure.',
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'In other languages and libraries: in PyTorch the lookup is one line, `C[X]`, for a whole batch at once (or `nn.Embedding`), `torch.randint` picks the minibatch, and `F.cross_entropy` does softmax plus the loss. Karpathy’s version reaches a dev loss of about 2.2, against about 2.45 for the bigram counts. Plain Python loops, like here, show every step but are far too slow for 228,000 examples.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“What is an embedding, and why use one?” It is a learned vector for each token, stored as a row of a table. It replaces a huge sparse one-hot input with a small dense one, and because similar tokens end up with similar vectors, what the model learns about one token carries over to the others. LLMs start with exactly this table.',
      },
      {
        type: 'exercise',
        id: 'nn-ex-context',
        title: 'Build the dataset',
        prompt: 'Return a list of `(context, next_char)` pairs for all `words`. The context is the last `block` characters as a string, starting as `block` dots; every word ends with `.`.',
        starter: `def build_dataset(words, block):
    # your code here
    pass`,
        tests: `assert build_dataset(["ab"], 2) == [("..", "a"), (".a", "b"), ("ab", ".")]
assert build_dataset(["a", "b"], 1) == [(".", "a"), ("a", "."), (".", "b"), ("b", ".")]
assert build_dataset([], 3) == []`,
        hint: 'For each word set `context = "." * block`, loop over `w + "."`, append the pair, then slide: `context = context[1:] + ch`.',
        solution: `def build_dataset(words, block):
    pairs = []
    for w in words:
        context = "." * block
        for ch in w + ".":
            pairs.append((context, ch))
            context = context[1:] + ch
    return pairs`,
      },
      {
        type: 'exercise',
        id: 'nn-ex-params',
        title: 'Count the parameters',
        prompt: 'Return the number of parameters of the model in this lesson: an embedding table, a hidden layer with weights and biases, and an output layer with weights and biases.',
        starter: `def count_params(vocab, emb, block, hidden):
    # your code here
    pass`,
        tests: `assert count_params(27, 10, 3, 200) == 11897
assert count_params(27, 2, 3, 100) == 3481
assert count_params(4, 2, 2, 2) == 30`,
        hint: '`C` is vocab × emb, `W1` is (block × emb) × hidden, `b1` is hidden, `W2` is hidden × vocab, `b2` is vocab.',
        solution: `def count_params(vocab, emb, block, hidden):
    return vocab * emb + block * emb * hidden + hidden + hidden * vocab + vocab`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why not just count every 3-character context, like the bigram table?', answer: 'The table would have 19,683 rows, most never seen. A network with embeddings shares what it learns between similar contexts.' },
          { question: 'Training loss 1.9, dev loss 2.6. What is going on?', answer: 'Overfitting: the model memorises the training names. Make it smaller, add data, or stop earlier.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Lecture notebook: makemore part 2 (MLP)', url: `${ZERO_TO_HERO}/blob/master/lectures/makemore/makemore_part2_mlp.ipynb` },
      { label: 'Bengio et al. (2003): A Neural Probabilistic Language Model', url: 'https://www.jmlr.org/papers/volume3/bengio03a/bengio03a.pdf' },
      { label: 'Wikipedia: Training, validation and test data sets', url: 'https://en.wikipedia.org/wiki/Training,_validation,_and_test_data_sets' },
    ],
  },
  {
    id: 'nn-training-health',
    title: 'Keeping training healthy',
    summary:
      'Why deeper networks often refuse to train, and the checks that catch it early: the loss at step 0, saturated tanh units, the scale of the first weights, batch normalization and gradient checking. Ends with the WaveNet idea of growing the context step by step. Based on makemore parts 3 to 5.',
    minutes: 60,
    videos: [
      { label: 'Andrej Karpathy: Activations, gradients and BatchNorm (makemore part 3)', url: 'https://www.youtube.com/watch?v=P6sfmUTpUmc' },
      { label: 'Andrej Karpathy: Becoming a backprop ninja (makemore part 4)', url: 'https://www.youtube.com/watch?v=q8SA3rM6ckI' },
      { label: 'Andrej Karpathy: Building a WaveNet (makemore part 5)', url: 'https://www.youtube.com/watch?v=t3YJ5hKiMQ0' },
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Check the loss at step 0',
          'Before training, the model knows nothing, so it should give each of the 27 characters about the same probability. Its loss should then be close to log(27) ≈ 3.30. If the first loss is much higher, the output layer is confidently wrong, and the first thousand steps are wasted just undoing that. The fix: start the output weights small and its biases at 0.',
        ),
      },
      {
        type: 'code',
        id: 'nn-init-loss',
        caption: 'Equal logits give the expected 3.296. One big logit on a wrong character costs about 10.',
        code: `import math

def loss(logits, target):
    exps = [math.exp(z) for z in logits]
    return round(-math.log(exps[target] / sum(exps)), 3)

print(loss([0.0] * 27, 5))     # 3.296
sure_and_wrong = [0.0] * 27
sure_and_wrong[3] = 10.0
print(loss(sure_and_wrong, 5))   # 10.001`,
      },
      {
        type: 'text',
        md: md(
          '## Saturated tanh',
          'When the input of `tanh` is large, its output sticks at −1 or 1. Its local derivative, `1 − t²`, is then almost 0, so almost no gradient flows back through that neuron and its weights stop learning. A neuron that is stuck like this for every example is a [[dead neuron]].',
        ),
      },
      {
        type: 'code',
        id: 'nn-saturation',
        caption: 'At x = 5 the neuron passes on 0.02% of the gradient.',
        code: `import math

for x in [0.5, 2.0, 5.0]:
    t = math.tanh(x)
    print(x, round(t, 4), round(1 - t * t, 4))
# 0.5 0.4621 0.7864
# 2.0 0.964 0.0707
# 5.0 0.9999 0.0002`,
      },
      {
        type: 'text',
        md: md(
          '## Scale the first weights',
          'A neuron adds up many inputs times weights. With 100 random inputs and random weights, the sum spreads about 10 times wider than one input, which pushes tanh into the flat parts. Dividing the starting weights by the square root of the number of inputs (the fan-in) keeps the spread near 1. This is Kaiming initialisation; for `tanh` it also multiplies by a small gain of 5/3.',
        ),
      },
      {
        type: 'code',
        id: 'nn-init-scale',
        caption: 'The standard deviation of the sum, over 2,000 tries: about 10 without scaling, about 1 with it.',
        code: `import math
import random
import statistics

rng = random.Random(1)
fan_in = 100

def preact(scale):
    xs = [rng.gauss(0, 1) for _ in range(fan_in)]
    ws = [rng.gauss(0, 1) * scale for _ in range(fan_in)]
    return sum(x * w for x, w in zip(xs, ws))

print(round(statistics.pstdev([preact(1.0) for _ in range(2000)]), 1))                     # 10.2
print(round(statistics.pstdev([preact(1 / math.sqrt(fan_in)) for _ in range(2000)]), 1))   # 1.0`,
      },
      {
        type: 'text',
        md: md(
          '## Batch normalization',
          'Getting every scale right by hand is fragile in a deep network. [[batch normalization|Batch normalization]] does it during training: for each neuron, take its values over the minibatch, subtract their mean and divide by their standard deviation. Two learned numbers, `gamma` and `beta`, then scale and shift the result, so the network can still choose a different spread.',
        ),
      },
      {
        type: 'code',
        id: 'nn-batchnorm',
        caption: 'One neuron over a batch of 4. After normalising: mean 0 and spread 1. The small 1e-5 avoids dividing by 0.',
        code: `import math

batch = [2.0, 4.0, 6.0, 8.0]
mean = sum(batch) / len(batch)
var = sum((x - mean) ** 2 for x in batch) / len(batch)
normed = [(x - mean) / math.sqrt(var + 1e-5) for x in batch]
print(mean, var)                           # 5.0 5.0
print([round(v, 3) for v in normed])       # [-1.342, -0.447, 0.447, 1.342]

gamma, beta = 2.0, 0.5
print([round(gamma * v + beta, 3) for v in normed])   # [-2.183, -0.394, 1.394, 3.183]`,
      },
      {
        type: 'callout',
        tone: 'warning',
        md: 'At inference time there is often only one example, so there is no batch to average over. Batch norm therefore keeps a running mean and variance during training and uses those later; forgetting to switch (`model.eval()` in PyTorch) is a classic bug. Also, a bias right before batch norm does nothing: subtracting the mean removes it.',
      },
      {
        type: 'text',
        md: md(
          '## Check your gradients',
          'In makemore part 4 Karpathy writes the whole backward pass by hand, without autograd. One wrong local derivative and training silently gets worse. A [[gradient check]] catches it: compare your formula with a numeric slope. The centered version, `(f(x + h) − f(x − h)) / 2h`, is much more accurate than the one-sided nudge.',
        ),
      },
      {
        type: 'code',
        id: 'nn-gradcheck',
        caption: 'd/dw tanh(w·x) = (1 − t²)·x. The right formula matches the numeric slope; a wrong one is far off.',
        code: `import math

def f(w, x=1.5):
    return math.tanh(w * x)

w = 0.4
t = f(w)
analytic = (1 - t * t) * 1.5
h = 1e-6
numeric = (f(w + h) - f(w - h)) / (2 * h)
print(round(analytic, 6), round(numeric, 6), abs(analytic - numeric) < 1e-6)   # 1.067367 1.067367 True

wrong = (1 - t) * 1.5
print(round(wrong, 6))   # 0.694426`,
      },
      {
        type: 'text',
        md: md(
          '## Grow the context slowly',
          'With a longer context, say 8 characters, squashing all of them into one hidden layer at once loses detail. The WaveNet idea is to merge neighbours in steps: pairs first, then pairs of pairs. 8 characters need 3 layers (8 → 4 → 2 → 1), and each layer only has to combine two small pieces.',
        ),
      },
      {
        type: 'code',
        id: 'nn-hierarchy',
        caption: 'The letters stand for the embeddings of 8 context characters.',
        code: `def merge(parts):
    return [parts[i] + parts[i + 1] for i in range(0, len(parts), 2)]

level = list("abcdefgh")
while len(level) > 1:
    level = merge(level)
    print(level)
# ['ab', 'cd', 'ef', 'gh']
# ['abcd', 'efgh']
# ['abcdefgh']`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'In other languages and libraries: PyTorch has `torch.nn.init.kaiming_normal_`, `nn.BatchNorm1d` and `torch.autograd.gradcheck`. Transformers mostly use LayerNorm instead of batch norm: it normalises over the features of one example, so it works the same with a batch of 1 and needs no running averages. Keras and JAX (Flax) offer the same layers.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Your network will not train. What do you check?” The loss at step 0 against log(number of classes). The spread of activations and how many tanh units sit at ±1. The scale of the first weights (fan-in). Gradients with a gradient check if the backward pass is hand written. Then the learning rate, and normalisation layers for deep networks.',
      },
      {
        type: 'exercise',
        id: 'nn-ex-normalize',
        title: 'Normalise a batch',
        prompt: 'Return the values of `batch` with the mean subtracted and divided by `sqrt(variance + eps)`, each rounded to 3 decimals. Use the population variance (divide by the number of values).',
        starter: `import math

def normalize(batch, eps=1e-5):
    # your code here
    pass`,
        tests: `assert normalize([2.0, 4.0, 6.0, 8.0]) == [-1.342, -0.447, 0.447, 1.342]
assert normalize([1.0, 3.0]) == [-1.0, 1.0]
assert normalize([5.0, 5.0]) == [0.0, 0.0]`,
        hint: 'First the mean, then `var = sum((x - mean) ** 2 for x in batch) / len(batch)`, then one list comprehension.',
        solution: `import math

def normalize(batch, eps=1e-5):
    mean = sum(batch) / len(batch)
    var = sum((x - mean) ** 2 for x in batch) / len(batch)
    return [round((x - mean) / math.sqrt(var + eps), 3) for x in batch]`,
      },
      {
        type: 'exercise',
        id: 'nn-ex-gradcheck',
        title: 'Gradient check',
        prompt: 'Return `True` if the formula `df(x)` agrees with the centered numeric slope of `f` at `x` to within `tol`, else `False`.',
        starter: `def grad_ok(f, df, x, h=1e-5, tol=1e-4):
    # your code here
    pass`,
        tests: `import math
assert grad_ok(lambda x: x ** 3, lambda x: 3 * x ** 2, 2.0)
assert not grad_ok(lambda x: x ** 3, lambda x: 2 * x ** 2, 2.0)
assert grad_ok(math.tanh, lambda x: 1 - math.tanh(x) ** 2, 0.7)`,
        hint: '`numeric = (f(x + h) - f(x - h)) / (2 * h)`, then compare `abs(numeric - df(x))` with `tol`.',
        solution: `def grad_ok(f, df, x, h=1e-5, tol=1e-4):
    numeric = (f(x + h) - f(x - h)) / (2 * h)
    return abs(numeric - df(x)) < tol`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'A fresh 27-class model starts with a loss of 25. Is that fine?', answer: 'No. It should start near log(27) ≈ 3.3. The output layer is confidently wrong: start its weights small and its biases at 0.' },
          { question: 'Why does a tanh unit stuck at 1 stop learning?', answer: 'Its local derivative 1 − t² is about 0, so almost no gradient reaches the weights before it.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Lecture notebook: makemore part 3 (BatchNorm)', url: `${ZERO_TO_HERO}/blob/master/lectures/makemore/makemore_part3_bn.ipynb` },
      { label: 'Ioffe and Szegedy (2015): Batch Normalization', url: 'https://arxiv.org/abs/1502.03167' },
      { label: 'van den Oord et al. (2016): WaveNet', url: 'https://arxiv.org/abs/1609.03499' },
    ],
  },
  {
    id: 'nn-gpt',
    title: 'Self-attention and a tiny GPT',
    summary:
      'The idea behind every modern LLM. Turn text into token ids, learn to predict the next token at every position, and let each token look back at the earlier ones with self-attention. Then stack attention, a small MLP and residual connections into a transformer block, as in Karpathy’s "Let’s build GPT".',
    minutes: 65,
    videos: [{ label: 'Andrej Karpathy: Let’s build GPT from scratch', url: 'https://www.youtube.com/watch?v=kCc8FmEb1nY' }],
    blocks: [
      {
        type: 'text',
        md: md(
          '## From names to any text',
          'GPT does the same job as the name model: predict the next token. Karpathy trains it on the works of Shakespeare, one character per token. First the text needs a vocabulary: every distinct character gets an id, `encode` turns text into ids and `decode` turns ids back into text.',
        ),
      },
      {
        type: 'code',
        id: 'nn-char-tokens',
        caption: 'The vocabulary of "hello world" has 8 characters, the space included.',
        code: `text = "hello world"
chars = sorted(set(text))
stoi = {ch: i for i, ch in enumerate(chars)}
itos = {i: ch for ch, i in stoi.items()}
encode = lambda s: [stoi[c] for c in s]
decode = lambda ids: "".join(itos[i] for i in ids)

print(chars)                    # [' ', 'd', 'e', 'h', 'l', 'o', 'r', 'w']
print(encode("hello"))          # [3, 2, 4, 4, 5]
print(decode(encode("hello")))  # hello`,
      },
      {
        type: 'text',
        md: md(
          '## Every position is an example',
          'Training takes random chunks of the text. A chunk of `block_size + 1` tokens holds `block_size` examples: after the first token predict the second, after the first two predict the third, and so on. So the model also learns to start from a very short context, which it needs when it begins to write.',
        ),
      },
      {
        type: 'code',
        id: 'nn-chunk',
        caption: 'The chunk is "hello" encoded. y is x moved one step to the left.',
        code: `chunk = [3, 2, 4, 4, 5]
x, y = chunk[:-1], chunk[1:]
for t in range(len(x)):
    print(x[: t + 1], "->", y[t])
# [3] -> 2
# [3, 2] -> 4
# [3, 2, 4] -> 4
# [3, 2, 4, 4] -> 5`,
      },
      {
        type: 'text',
        md: md(
          '## Talking to the past',
          'To predict well, a token needs information from the tokens before it, but never from the ones after it: when the model writes, those do not exist yet. This rule is the [[causal mask]]. The simplest way to share information is an average: each position takes the mean of itself and everything before it.',
        ),
      },
      {
        type: 'code',
        id: 'nn-causal-avg',
        caption: 'Position 2 averages 1, 3 and 2; it never sees the 6 that comes later.',
        code: `vals = [1.0, 3.0, 2.0, 6.0]
print([sum(vals[: t + 1]) / (t + 1) for t in range(len(vals))])   # [1.0, 2.0, 2.0, 3.0]`,
      },
      {
        type: 'text',
        md: md(
          '## Self-attention',
          'An equal average treats every earlier token the same. [[self-attention|Self-attention]] lets each token choose. Every token makes three vectors: a **query** (what am I looking for?), a **key** (what do I contain?) and a **value** (what do I pass on?). Token `t` scores each earlier token `s` with the dot product of its query and `s`’s key, softmax turns the scores into weights, and the output is the weighted sum of the values.',
        ),
      },
      {
        type: 'code',
        id: 'nn-attention',
        caption: 'One head with 2-number vectors. Token 2 matches its own key best, so it gives itself half the weight.',
        code: `import math

def softmax(zs):
    m = max(zs)
    exps = [math.exp(z - m) for z in zs]
    return [e / sum(exps) for e in exps]

q = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]]
k = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]]
v = [[1.0, 0.0], [0.0, 1.0], [0.5, 0.5]]
d = 2
for t in range(3):
    scores = [sum(a * b for a, b in zip(q[t], k[s])) / math.sqrt(d) for s in range(t + 1)]
    w = softmax(scores)
    out = [sum(w[s] * v[s][j] for s in range(t + 1)) for j in range(d)]
    print(t, [round(x, 2) for x in w], [round(x, 2) for x in out])
# 0 [1.0] [1.0, 0.0]
# 1 [0.33, 0.67] [0.33, 0.67]
# 2 [0.25, 0.25, 0.5] [0.5, 0.5]`,
      },
      {
        type: 'text',
        md: md(
          '## Scale the scores',
          'The scores are divided by the square root of the vector size (the head size). Without that, dot products of longer vectors spread wider, softmax becomes almost one-hot and the gradients nearly vanish, the same problem as a saturated tanh.',
        ),
      },
      {
        type: 'code',
        id: 'nn-scale',
        caption: 'The same scores for a head size of 16, without and with scaling.',
        code: `import math

def softmax(zs):
    m = max(zs)
    exps = [math.exp(z - m) for z in zs]
    return [e / sum(exps) for e in exps]

scores = [2.0, 4.0, 8.0]
print([round(p, 3) for p in softmax(scores)])                           # [0.002, 0.018, 0.98]
print([round(p, 3) for p in softmax([s / math.sqrt(16) for s in scores])])   # [0.14, 0.231, 0.629]`,
      },
      {
        type: 'text',
        md: md(
          '## Where am I?',
          'Attention only compares vectors, so on its own it does not know the order of the tokens: "dog bites man" and "man bites dog" would look the same. GPT adds a learned [[positional embedding]] to each token embedding, so the same token at a different place gets a different vector.',
        ),
      },
      {
        type: 'code',
        id: 'nn-pos',
        caption: 'Without positions both "a" tokens are identical; adding a position vector tells them apart.',
        code: `tok = {"a": [1.0, 0.0], "b": [0.0, 1.0]}
pos = [[0.0, 0.0], [0.1, 0.0], [0.2, 0.0], [0.3, 0.0]]
seq = "abab"

print(tok[seq[0]] == tok[seq[2]])   # True
x = [[round(t + p, 1) for t, p in zip(tok[c], pos[i])] for i, c in enumerate(seq)]
print(x)                            # [[1.0, 0.0], [0.1, 1.0], [1.2, 0.0], [0.3, 1.0]]`,
      },
      {
        type: 'text',
        md: md(
          '## The transformer block',
          'A [[transformer]] block has two parts. Multi-head attention runs several small heads side by side and joins their outputs: the tokens talk to each other. Then a small MLP runs on each token alone: each token thinks about what it heard. Each part adds its result to its input, `x = x + f(x)`, a [[residual connection]], and LayerNorm keeps the numbers in range, so dozens of blocks can be stacked. GPT is token and position embeddings, a stack of blocks, and one last layer that gives a logit per token. To write, it samples one token, appends it and runs again.',
        ),
      },
      {
        type: 'callout',
        tone: 'warning',
        md: 'Every token scores every earlier token, so attention costs grow with the **square** of the context length: twice the context, about four times the attention work. That is a big reason why long context windows are slow and expensive.',
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'In other languages and libraries: in PyTorch one head is a few lines: `q @ k.transpose(-2, -1) * head_size**-0.5`, `masked_fill` with a lower-triangular matrix, `F.softmax`, then `@ v`. `F.scaled_dot_product_attention` does it all in one fast kernel. Karpathy’s nanoGPT is a full GPT in about 300 lines. In JavaScript, transformers.js runs trained transformers in the browser.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Explain self-attention.” Each token makes a query, a key and a value. Its query is compared with the keys of the tokens it may see (only earlier ones in a GPT), the scores are scaled by √d and softmaxed, and the output is the weighted sum of their values. So each token gathers information from the most relevant others, and all positions are computed in parallel.',
      },
      {
        type: 'exercise',
        id: 'nn-ex-prefix-mean',
        title: 'Causal average',
        prompt: 'Return a list where position `t` is the mean of `vals[0]` to `vals[t]`, rounded to 3 decimals.',
        starter: `def prefix_means(vals):
    # your code here
    pass`,
        tests: `assert prefix_means([1.0, 3.0, 2.0, 6.0]) == [1.0, 2.0, 2.0, 3.0]
assert prefix_means([1.0, 2.0]) == [1.0, 1.5]
assert prefix_means([]) == []`,
        hint: 'Keep a running total; at position `t` divide it by `t + 1`.',
        solution: `def prefix_means(vals):
    out, total = [], 0.0
    for t, v in enumerate(vals):
        total += v
        out.append(round(total / (t + 1), 3))
    return out`,
      },
      {
        type: 'exercise',
        id: 'nn-ex-mask',
        title: 'Build the causal mask',
        prompt: 'Return an `n` × `n` list of lists where row `t` has `1` for every position `s <= t` (allowed) and `0` for the later ones (hidden).',
        starter: `def causal_mask(n):
    # your code here
    pass`,
        tests: `assert causal_mask(3) == [[1, 0, 0], [1, 1, 0], [1, 1, 1]]
assert causal_mask(1) == [[1]]
assert causal_mask(0) == []`,
        hint: 'A nested list comprehension: `1 if s <= t else 0`.',
        solution: `def causal_mask(n):
    return [[1 if s <= t else 0 for s in range(n)] for t in range(n)]`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why does a GPT token never attend to later tokens?', answer: 'When the model writes, later tokens do not exist yet. Training with them visible would teach it to cheat.' },
          { question: 'What do the query, key and value of a token do?', answer: 'The query asks what to look for, the key says what the token contains, and the value is what it passes on when chosen.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Andrej Karpathy: nanoGPT', url: 'https://github.com/karpathy/nanoGPT' },
      { label: 'Vaswani et al. (2017): Attention Is All You Need', url: 'https://arxiv.org/abs/1706.03762' },
      { label: 'Jay Alammar: The Illustrated Transformer', url: 'https://jalammar.github.io/illustrated-transformer/' },
    ],
  },
  {
    id: 'nn-tokenizer',
    title: 'How LLM tokenizers work',
    summary:
      'Build the byte pair encoding (BPE) tokenizer that GPT models use: start from UTF-8 bytes, merge the most common pair again and again, then encode and decode text. It also explains many odd LLM failures, from counting letters to why some languages cost more tokens.',
    minutes: 55,
    videos: [{ label: 'Andrej Karpathy: Let’s build the GPT Tokenizer', url: 'https://www.youtube.com/watch?v=zduSFxRajkE' }],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Why not characters or words?',
          'One token per character makes sequences long, so less text fits in the context. One token per word needs a huge vocabulary and still meets unknown words. LLMs use pieces in between, learned with [[byte pair encoding]]. It starts from the [[utf-8|UTF-8]] bytes of the text: only 256 base tokens, and any text in any language can be written with them.',
        ),
      },
      {
        type: 'code',
        id: 'nn-utf8',
        caption: 'English letters take 1 byte each; "ệ" takes 3 and each Japanese character 3.',
        code: `print(list("hi é".encode("utf-8")))   # [104, 105, 32, 195, 169]
for w in ["Viet", "Việt", "日本"]:
    print(len(w), len(w.encode("utf-8")))
# 4 4
# 4 6
# 2 6`,
      },
      {
        type: 'text',
        md: md(
          '## Count the pairs',
          'BPE looks at every pair of neighbouring tokens and counts how often each one appears. The most common pair is the best candidate for a new token, because merging it shortens the text the most. The example is the one Wikipedia uses.',
        ),
      },
      {
        type: 'code',
        id: 'nn-pair-counts',
        caption: '"aa" appears 4 times, because "aaa" holds two overlapping pairs.',
        code: `from collections import Counter

ids = list("aaabdaaabac".encode("utf-8"))
print(ids)                       # [97, 97, 97, 98, 100, 97, 97, 97, 98, 97, 99]
stats = Counter(zip(ids, ids[1:]))
print(stats.most_common(2))      # [((97, 97), 4), ((97, 98), 2)]`,
      },
      {
        type: 'text',
        md: md(
          '## Merge the top pair',
          'Replace every occurrence of the chosen pair, left to right, with a new id. The first new id is 256, right after the bytes. Each merge adds one token to the vocabulary and makes the sequence shorter.',
        ),
      },
      {
        type: 'code',
        id: 'nn-merge',
        caption: 'In "aaa" only the first two "a" merge; the third stays alone.',
        code: `def merge(ids, pair, new_id):
    out, i = [], 0
    while i < len(ids):
        if i < len(ids) - 1 and (ids[i], ids[i + 1]) == pair:
            out.append(new_id)
            i += 2
        else:
            out.append(ids[i])
            i += 1
    return out

print(merge([97, 97, 97, 98, 100, 97, 97, 97, 98, 97, 99], (97, 97), 256))
# [256, 97, 98, 100, 256, 97, 98, 97, 99]`,
      },
      {
        type: 'text',
        md: md(
          '## Train the tokenizer',
          'Repeat: count, merge the top pair, record the merge. The ordered list of merges **is** the tokenizer. It is trained once, on a large sample of text, before and separately from the LLM itself.',
        ),
      },
      {
        type: 'code',
        id: 'nn-train-bpe',
        caption: 'Three merges turn 11 bytes into 5 tokens. Token 258 stands for "aaab".',
        code: `from collections import Counter

def merge(ids, pair, new_id):
    out, i = [], 0
    while i < len(ids):
        if i < len(ids) - 1 and (ids[i], ids[i + 1]) == pair:
            out.append(new_id)
            i += 2
        else:
            out.append(ids[i])
            i += 1
    return out

def train(text, num_merges):
    ids = list(text.encode("utf-8"))
    merges = {}
    for k in range(num_merges):
        stats = Counter(zip(ids, ids[1:]))
        if not stats:
            break
        pair = max(stats, key=stats.get)
        merges[pair] = 256 + k
        ids = merge(ids, pair, 256 + k)
    return merges, ids

merges, ids = train("aaabdaaabac", 3)
print(merges)    # {(97, 97): 256, (256, 97): 257, (257, 98): 258}
print(ids)       # [258, 100, 258, 97, 99]`,
      },
      {
        type: 'text',
        md: md(
          '## Encode and decode',
          'To encode new text, turn it into bytes and apply the merges **in the order they were learned**, because later merges are built from earlier ones. To decode, look up the bytes of every token and join them. Not every list of ids is valid UTF-8, for example half of a 2-byte character, so decoding uses `errors="replace"`.',
        ),
      },
      {
        type: 'code',
        id: 'nn-encode-decode',
        caption: 'The merges from above. A lone byte 0xE1 is only the start of a character, so it decodes to the replacement mark.',
        code: `def merge(ids, pair, new_id):
    out, i = [], 0
    while i < len(ids):
        if i < len(ids) - 1 and (ids[i], ids[i + 1]) == pair:
            out.append(new_id)
            i += 2
        else:
            out.append(ids[i])
            i += 1
    return out

merges = {(97, 97): 256, (256, 97): 257, (257, 98): 258}

def encode(text):
    ids = list(text.encode("utf-8"))
    for pair, new_id in merges.items():
        ids = merge(ids, pair, new_id)
    return ids

def decode(ids):
    vocab = {i: bytes([i]) for i in range(256)}
    for (a, b), new_id in merges.items():
        vocab[new_id] = vocab[a] + vocab[b]
    return b"".join(vocab[i] for i in ids).decode("utf-8", errors="replace")

print(encode("aaab"))               # [258]
print(decode(encode("aaabac")))     # aaabac
print(decode([0xE1]) == "\\ufffd")   # True`,
      },
      {
        type: 'text',
        md: md(
          '## Vocabulary size is a trade-off',
          'GPT-2 has 50,257 tokens and GPT-4 about 100,000. More merges mean shorter sequences, so more text fits in the context window. But every token needs a row in the embedding table and a logit in the output layer, and rare tokens get little training. Real GPT tokenizers also split the text with a regex first, so merges never join a word with the punctuation or spaces around it.',
        ),
      },
      {
        type: 'callout',
        tone: 'warning',
        md: 'Many strange LLM failures are tokenizer problems. The model sees "strawberry" as two or three tokens, not ten letters, so counting its r’s is hard. Numbers split into odd pieces, which hurts arithmetic. Languages with fewer merges in the training text, Vietnamese among them, need more tokens for the same meaning, so they cost more and fit less in the context.',
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'In other languages and libraries: OpenAI’s `tiktoken` (written in Rust, used from Python) encodes with the GPT vocabularies; `js-tiktoken` does the same in JavaScript. Llama and many Google models use SentencePiece, which merges Unicode characters and falls back to bytes. Hugging Face `tokenizers`, also in Rust, trains and runs all the common kinds.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Why is an LLM bad at counting the r’s in strawberry?” It never sees letters. The text is split into tokens by BPE, and the model gets one id per token. How a token is spelled is only learned indirectly, so tasks about single letters, reversing words or some arithmetic are harder than they look.',
      },
      {
        type: 'exercise',
        id: 'nn-ex-pairs',
        title: 'Count neighbouring pairs',
        prompt: 'Return a dict that maps each pair of neighbouring ids in `ids` to how often it appears.',
        starter: `def count_pairs(ids):
    # your code here
    pass`,
        tests: `assert count_pairs([1, 2, 1, 2, 3]) == {(1, 2): 2, (2, 1): 1, (2, 3): 1}
assert count_pairs([5, 5, 5]) == {(5, 5): 2}
assert count_pairs([7]) == {}`,
        hint: 'Loop over `zip(ids, ids[1:])` and use `counts.get(pair, 0) + 1`.',
        solution: `def count_pairs(ids):
    counts = {}
    for pair in zip(ids, ids[1:]):
        counts[pair] = counts.get(pair, 0) + 1
    return counts`,
      },
      {
        type: 'exercise',
        id: 'nn-ex-merge',
        title: 'Merge a pair',
        prompt: 'Return a new list where every occurrence of `pair`, scanning left to right without overlaps, is replaced by `new_id`.',
        starter: `def merge(ids, pair, new_id):
    # your code here
    pass`,
        tests: `assert merge([97, 97, 97, 98], (97, 97), 256) == [256, 97, 98]
assert merge([1, 2, 1, 2], (1, 2), 9) == [9, 9]
assert merge([1, 2, 3], (3, 4), 9) == [1, 2, 3]`,
        hint: 'Walk with an index `i`. If `ids[i]` and `ids[i + 1]` form the pair, append `new_id` and jump by 2, else append `ids[i]` and move by 1.',
        solution: `def merge(ids, pair, new_id):
    out, i = [], 0
    while i < len(ids):
        if i < len(ids) - 1 and (ids[i], ids[i + 1]) == pair:
            out.append(new_id)
            i += 2
        else:
            out.append(ids[i])
            i += 1
    return out`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why do GPT tokenizers start from bytes and not from a list of words?', answer: 'Any text in any language is a list of bytes 0–255, so no input is ever unknown.' },
          { question: 'Why must merges be applied in the order they were learned?', answer: 'Later merges are built from tokens made by earlier ones, like 257 = 256 + "a".' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Andrej Karpathy: minbpe (code and lecture notes)', url: 'https://github.com/karpathy/minbpe' },
      { label: 'Sennrich et al. (2015): BPE for neural machine translation', url: 'https://arxiv.org/abs/1508.07909' },
      { label: 'OpenAI: tiktoken', url: 'https://github.com/openai/tiktoken' },
    ],
  },
]
