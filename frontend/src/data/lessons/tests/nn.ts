import type { ChoiceQuestion, LessonTest } from '../types'
import { PRINT, choice } from './helpers'

// Tests of the "Neural nets from scratch" lessons (nn.ts); the second question of each concept is in NN_VARIANTS.
function alt(concept: string, question: string, options: string[], explain: string, code?: string): ChoiceQuestion {
  return { id: `${concept}-b`, concept, question, options, answer: 0, explain, code }
}

const VALUE_ADD = `class Value:
    def __init__(self, data, children=()):
        self.data = data
        self.grad = 0.0
        self._backward = lambda: None
        self._children = children

    def __add__(self, other):
        out = Value(self.data + other.data, (self, other))
        def _backward():
            self.grad += out.grad
            other.grad += out.grad
        out._backward = _backward
        return out
`

export const NN_TESTS: Record<string, LessonTest> = {
  'nn-micrograd': {
    choice: [
      choice('derivative', 'f(x) = x² and x = 5. You nudge x from 5 to 5.001. About how much does f(x) change?',
        ['About 0.01: the slope 10 times the nudge 0.001', 'About 0.001', 'About 25', 'It does not change'],
        'The [[derivative]] of x² at 5 is 10, so a nudge of 0.001 moves the output about 10 × 0.001 = 0.01.'),
      choice('chain-rule', '`e = a * b` with b = 4, and the gradient of the loss at e is 3. What is the gradient at a?',
        ['12', '7', '3', '0.75'],
        'The [[chain rule]] multiplies: the local derivative de/da = b = 4, times the gradient from above, 3.'),
      choice('add-mul', '`L = x * y` with x = 2 and y = 5, and L.grad = 1. What are x.grad and y.grad?',
        ['x.grad = 5 and y.grad = 2', 'x.grad = 2 and y.grad = 5', 'Both are 1', 'Both are 10'],
        'For `*`, each input gets the gradient times the **other** input.'),
      choice('accumulate', 'In micrograd, `y = x + x`, then `y.backward()`. Why must `_backward` use `+=` for gradients?',
        ['x reaches y by two paths, and the two gradients must add up to 2', 'It makes the code shorter', 'Using = raises an error', 'Gradients must always grow'],
        'A value used several times collects a gradient from every path. With `=` only the last one would survive.'),
      choice('gradient-descent', 'w.grad is 2.0 and the learning rate is 0.1. What does one step of gradient descent do?',
        ['w becomes w − 0.2', 'w becomes w + 0.2', 'w becomes 0.2', 'w becomes w − 2.0'],
        '[[gradient descent|Gradient descent]] steps against the gradient: w −= 0.1 × 2.0.'),
      choice('learning-rate', 'Your loss goes 56, 280, 9,000 and then inf. What is the most likely cause?',
        ['The learning rate is too large, so every step overshoots', 'The learning rate is too small', 'There is too much data', 'The network has too few layers'],
        'With a [[learning rate]] that is too big, each step jumps past the minimum to a worse place, and the loss explodes.'),
    ],
    code: [
      {
        id: 'nn-value-mul',
        title: 'Finish the autograd engine',
        prompt: 'The `Value` class below can already add. Write `__mul__` (with its `_backward`) and `backward()`, so that `L.backward()` fills `.grad` for every value in the expression. Remember: gradients use `+=`, and `backward()` must visit the nodes in reverse topological order.',
        starter: `${VALUE_ADD}
    def __mul__(self, other):
        # your code here
        pass

    def backward(self):
        # your code here
        pass`,
        tests: `a, b, c = Value(2.0), Value(-3.0), Value(10.0)
L = a * b + c
L.backward()
assert (a.grad, b.grad, c.grad) == (-3.0, 2.0, 1.0)
x = Value(3.0)
y = x * x
y.backward()
assert x.grad == 6.0
p, q = Value(2.0), Value(5.0)
r = (p * q) * p
r.backward()
assert (p.grad, q.grad) == (20.0, 4.0)`,
        hint: '`__mul__` is like `__add__`, but each input gets `other.data * out.grad`. In `backward()`, build a list of nodes where every node comes after its children (a DFS that appends after visiting the children), set `self.grad = 1.0`, then call `_backward()` on the list in reverse.',
        solution: `${VALUE_ADD}
    def __mul__(self, other):
        out = Value(self.data * other.data, (self, other))
        def _backward():
            self.grad += other.data * out.grad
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
            v._backward()`,
      },
    ],
    explain: [
      {
        id: 'nn-backprop-explain',
        question: 'Explain how backpropagation finds the gradient of the loss for every weight, and why it is much cheaper than nudging each weight one by one.',
        points: [
          'The network is a graph of simple operations; the forward pass computes every value and the loss',
          'Start at the loss with gradient 1 and visit the nodes in reverse topological order',
          'At each node apply the chain rule: local derivative times the gradient from above (+ copies it, * uses the other input)',
          'When a value feeds several nodes, the gradients from all paths are added',
          'One backward pass costs about one forward pass, while nudging needs an extra forward pass for every weight',
        ],
        answer: 'A neural network is a graph of simple operations like add, multiply and tanh. The forward pass computes every value from the inputs up to the loss. Backpropagation then starts at the loss with a gradient of 1 and visits the nodes in reverse topological order, so a node is handled only after everything that uses it. At each node it applies the chain rule: the gradient that arrives from above is multiplied by the node’s local derivative and passed to its inputs. For addition the gradient is copied, for multiplication each input gets it times the other input. If a value feeds several nodes, the gradients from all paths are added up. The result is the gradient for every weight after one backward pass, which costs about as much as one forward pass. Nudging each weight would need one extra forward pass per weight, and real networks have millions or billions of weights.',
      },
    ],
  },
  'nn-bigram': {
    choice: [
      choice('bigram', 'What does a bigram model use to predict the next character?',
        ['Only the character right before it', 'The whole word so far', 'The next two characters', 'A random earlier character'],
        'A [[bigram]] model has one character of context: the previous one.'),
      choice('special-token', 'Why add a `.` at the start and the end of every name?',
        ['So the model learns which letters start a name and when a name ends', 'To make the names longer', 'zip needs it to work', 'It stands for a space between first and last names'],
        'Pairs like (".", "a") teach the first letter, and pairs like ("a", ".") teach when to stop.'),
      choice('normalize', PRINT, ['0.3', '3', '0.33', '0.1'],
        'Dividing a count by its row total gives a probability: 3 / 10 = 0.3.',
        'counts = {"a": 6, "b": 3, "c": 1}\ntotal = sum(counts.values())\nprint(counts["b"] / total)'),
      choice('nll', 'Model A has a loss of 2.1 and model B has 2.6 on the same new names. Which is better?',
        ['A: a lower negative log likelihood means it gave more probability to the real characters', 'B: a higher loss is better', 'They are the same', 'You cannot compare two losses'],
        'The [[negative log likelihood]] is the average surprise at the real next character, so lower is better.'),
      choice('smoothing', 'A test name contains the pair ("z", "o"), which never appeared in training. Without smoothing, what happens to the loss?',
        ['It becomes infinite, because log(0) is minus infinity', 'It becomes 0', 'Nothing: the pair is skipped', 'It doubles'],
        'Without [[smoothing]] the pair has probability 0, and one infinite term makes the whole average infinite.'),
      choice('softmax', PRINT, ['[0.5, 0.5]', '[1.0, 1.0]', '[0.0, 1.0]', '[2.718, 2.718]'],
        'Equal [[logits]] give equal probabilities: [[softmax]] divides each exp by the sum.',
        'import math\nlogits = [1.0, 1.0]\nexps = [math.exp(z) for z in logits]\nprint([e / sum(exps) for e in exps])'),
    ],
    code: [
      {
        id: 'nn-smoothed-nll',
        title: 'Train and score a bigram model',
        prompt: 'Count the bigrams of `words` (with `.` at both ends of each word). Using add-one smoothing over the 27 characters in `ALPHABET`, the probability of `b` after `a` is `(count(a, b) + 1) / (row_total(a) + 27)`. Return the average negative log likelihood of `word`, rounded to 3 decimals.',
        starter: `import math

ALPHABET = ".abcdefghijklmnopqrstuvwxyz"

def smoothed_nll(words, word):
    # your code here
    pass`,
        tests: `NAMES = ["emma", "olivia", "ava", "isabella", "sophia", "mia", "amelia", "ella"]
assert smoothed_nll(NAMES, "ella") == 2.148
assert smoothed_nll(NAMES, "bob") == 3.397
assert smoothed_nll([], "ab") == 3.296
assert smoothed_nll(NAMES, "mia") < smoothed_nll(NAMES, "zzz")`,
        hint: 'First build `counts` with `zip("." + w, w + ".")`. A row total is the sum of the counts whose first character is `a`. Then add `-math.log(p)` for every pair of `word` and divide by the number of pairs.',
        solution: `import math

ALPHABET = ".abcdefghijklmnopqrstuvwxyz"

def smoothed_nll(words, word):
    counts = {}
    for w in words:
        for pair in zip("." + w, w + "."):
            counts[pair] = counts.get(pair, 0) + 1
    pairs = list(zip("." + word, word + "."))
    total = 0.0
    for a, b in pairs:
        row_total = sum(n for (x, _), n in counts.items() if x == a)
        p = (counts.get((a, b), 0) + 1) / (row_total + len(ALPHABET))
        total -= math.log(p)
    return round(total / len(pairs), 3)`,
      },
    ],
    explain: [
      {
        id: 'nn-eval-lm',
        question: 'How would you check whether a language model is any good? Your character model has a loss of 2.4: what does that tell you?',
        points: [
          'Measure the average negative log likelihood (cross-entropy) on held-out data the model did not train on',
          'Lower is better: it is the average surprise at the real next token',
          'Compare with a baseline: uniform guessing gives log(vocabulary size), about 3.30 for 27 characters, so 2.4 is clearly better',
          'A training loss much lower than the held-out loss means overfitting',
          'Also read samples: the numbers and the generated text should tell the same story',
        ],
        answer: 'I would measure the average negative log likelihood, which is the cross-entropy, on held-out data that the model never saw in training. It is the average surprise at the real next token, so lower is better, and 0 would mean the model is always certain and always right. A number alone means little, so I compare it with a baseline: guessing uniformly among 27 characters gives log 27, about 3.30. A loss of 2.4 therefore shows the model has learned real patterns, but there is room to improve. I also compare the training loss with the held-out loss: if training is much lower, the model is overfitting and memorising. Finally I read some samples, because the loss and the generated text should tell the same story.',
      },
    ],
  },
}

export const NN_VARIANTS: Record<string, ChoiceQuestion[]> = {
  'nn-micrograd': [
    alt('derivative', PRINT, ['12', '8', '4', '6'],
      'f(x) = x³ has slope 3x², which is 12 at x = 2. Nudging x and dividing by h measures it.',
      'def f(x):\n    return x**3\n\nh = 0.0001\nprint(round((f(2 + h) - f(2)) / h))'),
    alt('chain-rule', 'Why does backpropagation not need one big formula for the whole network?',
      ['The chain rule builds each gradient from the small derivatives of each step, multiplied along the path', 'Neural networks are always linear', 'PyTorch stores the formula for you', 'It nudges every weight one by one instead'],
      'Each node only needs its own local derivative; the chain rule multiplies them along the path.'),
    alt('add-mul', '`L = x + y` and L.grad is 3. What gradient does each input get?',
      ['3 each: + copies the gradient', '1.5 each', '0 each', 'x gets 3 and y gets 0'],
      'The local derivative of a sum is 1 for both inputs, so both receive the full gradient.'),
    alt('accumulate', 'In a training loop you call `backward()` twice without setting the gradients back to zero. What happens?',
      ['The gradients of both calls add up, so the next step is too big', 'Nothing: the second call replaces the first', 'Python raises an error', 'The loss resets to 0'],
      'Because gradients are added with +=, they must be reset to 0 before every backward pass (`zero_grad()` in PyTorch).'),
    alt('gradient-descent', 'Why do we step against the gradient?',
      ['The gradient points where the loss grows fastest, so the opposite way lowers it', 'Steps in the positive direction are not allowed', 'Smaller weights are always better', 'To save memory'],
      'The [[gradient]] is the direction of steepest increase. We want the loss to go down.'),
    alt('learning-rate', PRINT, ['196.7', '2.0', '0.0', '5.6'],
      'The right answer is w = 2, but a learning rate of 0.2 overshoots it more on every step, so w runs away.',
      'xs, ys = [1, 2, 3], [2, 4, 6]\nw = 0.0\nfor step in range(3):\n    grad = sum(2 * (w * x - y) * x for x, y in zip(xs, ys))\n    w -= 0.2 * grad\nprint(round(w, 1))'),
  ],
  'nn-bigram': [
    alt('bigram', PRINT, ['4', '3', '5', '2'],
      '".ava" and "ava." line up into 4 pairs: (".", "a"), ("a", "v"), ("v", "a") and ("a", ".").',
      'w = "ava"\nprint(len(list(zip("." + w, w + "."))))'),
    alt('special-token', 'When you sample a new name, when do you stop?',
      ['When the model picks `.`, the end marker', 'After five characters', 'When a vowel comes', 'When the counts run out'],
      'The `.` at the end of every training name teaches the model when a name is finished.'),
    alt('normalize', 'After you divide every count by its row total, what is true of each row?',
      ['Its probabilities add up to 1', 'Its largest value is 1', 'All its values are equal', 'It adds up to the number of names'],
      'Each row is now a probability distribution over the next character.'),
    alt('nll', PRINT, ['0.693', '0.5', '-0.693', '2.0'],
      'If the model gives the real character probability 0.5, the loss for it is −log(0.5) ≈ 0.693.',
      'import math\nprint(round(-math.log(0.5), 3))'),
    alt('smoothing', 'Why add 1 to every count and not 1,000?',
      ['Small fake counts leave the real data in charge; huge ones make every pair almost equally likely', '1,000 would be slower', 'Counts must stay below 1,000', 'It makes no difference'],
      'The bigger the fake count, the flatter (more uniform) the probabilities become.'),
    alt('softmax', 'What does softmax do to a list of logits?',
      ['Takes exp of each one and divides by the sum, giving positive probabilities that add up to 1', 'Keeps the largest and sets the rest to 0', 'Sorts them', 'Takes the log of each one'],
      '[[softmax|Softmax]] turns any real numbers into a probability distribution and keeps their order.'),
  ],
}
