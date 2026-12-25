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
        ['x reaches y by two paths, and the two gradients must add up to 2', 'Using = is slower, because Python must make a new object each time', 'Using = raises an error', 'A gradient may only grow during the backward pass and never become smaller'],
        'A value used several times collects a gradient from every path. With `=` only the last one would survive.'),
      choice('gradient-descent', 'w.grad is 2.0 and the learning rate is 0.1. What does one step of gradient descent do?',
        ['w becomes w − 0.2', 'w becomes w + 0.2', 'w becomes 0.2', 'w becomes w − 2.0'],
        '[[gradient descent|Gradient descent]] steps against the gradient: w −= 0.1 × 2.0.'),
      choice('learning-rate', 'Your loss goes 56, 280, 9,000 and then inf. What is the most likely cause?',
        ['The learning rate is too large, so every step overshoots', 'The learning rate is too small, so the steps never get anywhere', 'There is too much training data for a network of this size', 'The network has too few layers'],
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
        ['So the model learns which letters start a name and when a name ends', 'To make all the names the same length, because the count table needs that', 'zip needs it to work', 'It stands for the space between a person’s first name and last name in the list'],
        'Pairs like (".", "a") teach the first letter, and pairs like ("a", ".") teach when to stop.'),
      choice('normalize', PRINT, ['0.3', '3', '0.33', '0.1'],
        'Dividing a count by its row total gives a probability: 3 / 10 = 0.3.',
        'counts = {"a": 6, "b": 3, "c": 1}\ntotal = sum(counts.values())\nprint(counts["b"] / total)'),
      choice('nll', 'Model A has a loss of 2.1 and model B has 2.6 on the same new names. Which is better?',
        ['A: it gave more probability to the real characters', 'B: a higher loss means the model is more certain of its answers', 'They are the same', 'You cannot tell: a loss only has a meaning on the training names'],
        'The [[negative log likelihood]] is the average surprise at the real next character, so lower is better.'),
      choice('smoothing', 'A test name contains the pair ("z", "o"), which never appeared in training. Without smoothing, what happens to the loss?',
        ['It becomes infinite, because log(0) is minus infinity', 'It becomes 0, because a pair with no count adds no error at all', 'Nothing changes, because pairs with no count are simply skipped', 'It doubles'],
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
  'nn-mlp': {
    choice: [
      choice('context', 'With a context of 3 characters, how many training examples does the name "ava" give?',
        ['4: one for each character and one for the end', '3', '5', '1'],
        'Each character of "ava." is the target once: "..." → a, "..a" → v, ".av" → a, "ava" → ".".'),
      choice('embedding', 'What is the table C in this model?',
        ['A learned table with one short row of numbers per character', 'The number of times that each pair of characters appears', 'A fixed one-hot table that stays the same during all of training', 'The list of training names'],
        'C holds one [[embedding]] per character. Its numbers start random and are trained like any other weight.'),
      choice('hidden-layer', 'The context is 3 characters and each embedding has 10 numbers. How many inputs does the hidden layer get?',
        ['30', '13', '10', '3'],
        'The three embeddings are joined side by side: 3 × 10 = 30 numbers.'),
      choice('param-count', 'The hidden layer has 200 neurons and there are 27 characters. How many weights does W2 have (not counting b2)?',
        ['5,400', '227', '200', '27'],
        'W2 connects every hidden neuron to every output logit: 200 × 27.'),
      choice('minibatch', 'Why train on random minibatches of 32 instead of all 228,000 examples in every step?',
        ['Each step is far cheaper, and the noisy gradient still points roughly the right way', 'A minibatch gives exactly the same gradient as the full data, with fewer numbers to store', 'The full data does not fit in Python lists', 'Minibatches remove the need for a loss'],
        'A [[minibatch]] gradient is an estimate. Many cheap, slightly noisy steps beat a few exact ones.'),
      choice('data-split', 'Training loss 2.3 and dev loss 2.3, and both are still high. What should you try first?',
        ['A bigger model: it is not memorising, it is too small to learn more', 'A smaller model: it is memorising the training names and fails on new ones', 'Training on the test set as well, so that the model sees more names', 'Stopping training now'],
        'No gap between the losses means no [[overfitting]]. The model lacks capacity, so give it more.'),
    ],
    code: [
      {
        id: 'nn-mlp-loss',
        title: 'One forward pass of the MLP',
        prompt: 'Join the embeddings of the characters in `context` (rows of `C`, in the order of `chars`), apply the hidden layer `tanh(x · W1 + b1)`, then the output layer `h · W2 + b2` to get the logits. Return the negative log likelihood of `target`, rounded to 3 decimals. `W1[i][j]` is the weight from input `i` to hidden neuron `j`; `W2[j][k]` from hidden neuron `j` to logit `k`.',
        starter: `import math

def mlp_loss(context, target, chars, C, W1, b1, W2, b2):
    # your code here
    pass`,
        tests: `CHARS = ".aem"
C = [[0.1, -0.4], [0.9, 0.2], [-0.3, 0.8], [0.5, 0.5]]
W1 = [[0.5, -0.2], [0.3, 0.8], [-0.6, 0.1], [0.2, 0.4]]
b1 = [0.0, 0.1]
W2 = [[1.0, -0.5, 0.3, 0.2], [-0.4, 0.6, 0.9, -1.0]]
b2 = [0.0, 0.0, 0.0, 0.0]
assert mlp_loss(".e", "m", CHARS, C, W1, b1, W2, b2) == 1.459
assert mlp_loss("am", ".", CHARS, C, W1, b1, W2, b2) == 1.322
ZERO = [[0.0] * 4, [0.0] * 4]
assert mlp_loss("..", "a", CHARS, C, W1, b1, ZERO, b2) == 1.386
assert mlp_loss("..", "a", CHARS, C, W1, b1, ZERO, [0.0, 5.0, 0.0, 0.0]) == 0.02`,
        hint: '`x = [v for ch in context for v in C[chars.index(ch)]]`. Then `h[j] = tanh(sum(x[i] * W1[i][j]) + b1[j])` and `logits[k] = sum(h[j] * W2[j][k]) + b2[k]`. Finish with softmax and `-log`.',
        solution: `import math

def mlp_loss(context, target, chars, C, W1, b1, W2, b2):
    x = [v for ch in context for v in C[chars.index(ch)]]
    h = [math.tanh(sum(x[i] * W1[i][j] for i in range(len(x))) + b1[j]) for j in range(len(b1))]
    logits = [sum(h[j] * W2[j][k] for j in range(len(h))) + b2[k] for k in range(len(b2))]
    exps = [math.exp(z) for z in logits]
    return round(-math.log(exps[chars.index(target)] / sum(exps)), 3)`,
      },
    ],
    explain: [
      {
        id: 'nn-mlp-explain',
        question: 'Explain how the MLP language model predicts the next character from the last three, and why it does better than a table of counts.',
        points: [
          'Each of the 3 context characters is looked up in a learned embedding table, and the vectors are joined',
          'A hidden layer (weights, bias, tanh) mixes them, and an output layer gives one logit per character',
          'Softmax turns the logits into probabilities; training lowers the negative log likelihood with backpropagation on minibatches',
          'A count table for 3 characters would need 27³ rows, mostly empty',
          'Similar characters get similar embeddings, so the network generalises to contexts it never saw exactly',
        ],
        answer: 'The model takes the last three characters and looks each one up in a learned embedding table, so every character becomes a short vector; the three vectors are joined into one input. A hidden layer with weights, a bias and tanh mixes them, and an output layer gives one logit for each possible next character. Softmax turns the logits into probabilities, and training lowers the negative log likelihood of the real next character with backpropagation and gradient descent on random minibatches. A count table with three characters of context would need 27 cubed, about 20,000 rows, and most would never be seen, so it cannot say anything about new contexts. The network shares what it learns: similar characters end up with similar embeddings, so a context it never saw exactly still gets sensible predictions. That is why it reaches a clearly lower dev loss than the bigram counts.',
      },
    ],
  },
  'nn-training-health': {
    choice: [
      choice('initial-loss', 'A new model chooses among 10 classes and knows nothing yet. About what loss do you expect at step 0?',
        ['About log(10) ≈ 2.3', 'About 0', 'About 10', 'About 0.1'],
        'An unsure model gives each class about 1/10, so the loss is −log(1/10) = log(10).'),
      choice('saturation', PRINT, ['0.01', '0.995', '1.0', '0.0'],
        'tanh(3) ≈ 0.995, so the local derivative 1 − t² is only about 0.01: very little gradient gets through.',
        'import math\nt = math.tanh(3.0)\nprint(round(1 - t * t, 3))'),
      choice('init-scale', 'A neuron has 400 inputs. By what do you divide its random starting weights (before the tanh gain)?',
        ['20, the square root of 400', '400', '2', 'Nothing: random weights are fine'],
        'Dividing by the square root of the fan-in keeps the spread of the sum near 1.'),
      choice('batchnorm', PRINT, ['[-1.0, 0.0, 1.0]', '[1.0, 2.0, 3.0]', '[0.0, 0.0, 0.0]', '[-2.0, 0.0, 2.0]'],
        '[[batch normalization|Batch normalization]] starts by subtracting the batch mean, here 2.0.',
        'batch = [1.0, 2.0, 3.0]\nmean = sum(batch) / len(batch)\nprint([x - mean for x in batch])'),
      choice('gradient-check', 'Your hand-written gradient says 0.69, but the numeric slope says 1.07. What do you conclude?',
        ['The backward formula has a bug', 'The numeric slope is always wrong', 'The learning rate is too high', 'Everything is fine: they only need the same sign'],
        'A [[gradient check]] compares the two. A gap this big means a wrong local derivative.'),
      choice('hierarchy', PRINT, ["['ab', 'cd']", "['abcd']", "['a', 'b', 'c', 'd']", "['ab', 'bc', 'cd']"],
        'One merge step joins neighbours in pairs, so 4 pieces become 2.',
        'def merge(parts):\n    return [parts[i] + parts[i + 1] for i in range(0, len(parts), 2)]\n\nprint(merge(list("abcd")))'),
    ],
    code: [
      {
        id: 'nn-batchnorm-layer',
        title: 'A batch norm layer',
        prompt: '`rows` is a minibatch: one list of feature values per example. Normalise every feature (column) over the batch: subtract its mean, divide by `sqrt(variance + eps)` (population variance), then multiply by `gamma[j]` and add `beta[j]`. Return the new rows with every value rounded to 3 decimals.',
        starter: `import math

def batchnorm(rows, gamma, beta, eps=1e-5):
    # your code here
    pass`,
        tests: `ROWS = [[2.0, 1.0], [4.0, 1.0], [6.0, 1.0], [8.0, 1.0]]
assert batchnorm(ROWS, [1.0, 1.0], [0.0, 0.0]) == [[-1.342, 0.0], [-0.447, 0.0], [0.447, 0.0], [1.342, 0.0]]
assert batchnorm(ROWS, [2.0, 1.0], [0.5, 3.0]) == [[-2.183, 3.0], [-0.394, 3.0], [1.394, 3.0], [3.183, 3.0]]
assert batchnorm([[1.0, 10.0], [3.0, 30.0]], [1.0, 1.0], [0.0, 0.0]) == [[-1.0, -1.0], [1.0, 1.0]]`,
        hint: 'Work one column at a time: `col = [r[j] for r in rows]`, its mean and variance, then write each normalised value back into a new table of the same shape.',
        solution: `import math

def batchnorm(rows, gamma, beta, eps=1e-5):
    out = [[0.0] * len(gamma) for _ in rows]
    for j in range(len(gamma)):
        col = [r[j] for r in rows]
        mean = sum(col) / len(col)
        var = sum((v - mean) ** 2 for v in col) / len(col)
        for i, v in enumerate(col):
            out[i][j] = round(gamma[j] * (v - mean) / math.sqrt(var + eps) + beta[j], 3)
    return out`,
      },
    ],
    explain: [
      {
        id: 'nn-debug-training',
        question: 'Your new deep network starts with a loss of 20 on a 27-class problem and then barely improves. Walk through what you would check and how you would fix it.',
        points: [
          'Compare the first loss with log(27) ≈ 3.3: 20 means the output layer is confidently wrong, so start its weights small and biases at 0',
          'Look at the hidden activations: many tanh units at ±1 are saturated and pass almost no gradient',
          'Scale the starting weights by 1 / sqrt(fan-in) (Kaiming, with the tanh gain)',
          'Add batch normalization (or LayerNorm) so deep layers keep a healthy spread',
          'If the backward pass is hand written, run a gradient check; then tune the learning rate',
        ],
        answer: 'First I compare the starting loss with what an unsure model should give: log 27, about 3.3. A loss of 20 means the output layer is confidently wrong, so I start its weights small and its biases at zero. Next I look at the hidden layers: if many tanh units sit at minus one or one, they are saturated, their local derivative is near zero and almost no gradient flows back, so the early layers hardly learn. The usual cause is starting weights that are too large, so I scale them by one over the square root of the fan-in, Kaiming initialisation, with the 5/3 gain for tanh. In a deep network I add batch normalization, or LayerNorm, so each layer keeps a healthy spread during training. If I wrote the backward pass myself, I run a gradient check against numeric slopes. Only after that do I tune the learning rate.',
      },
    ],
  },
  'nn-gpt': {
    choice: [
      choice('next-token', 'A chunk of 9 tokens is split into x (the first 8) and y (the last 8). How many training examples does it hold?',
        ['8: one for each context length from 1 to 8', '1', '9', '64'],
        'Position t of x predicts y[t] from x[0..t], so 8 positions give 8 examples.'),
      choice('causal-mask', 'Why can a GPT token not look at the tokens after it?',
        ['When the model writes, later tokens do not exist yet, so training must not let it cheat', 'Later tokens would use too much memory, so GPT cuts them off to make training cheaper', 'Later tokens are always padding', 'Softmax only works on earlier tokens'],
        'The [[causal mask]] makes training match generation, where only the past is known.'),
      choice('attention', 'In self-attention, what decides how much token t takes from an earlier token s?',
        ['The dot product of t’s query with s’s key, after scaling and softmax', 'How close s is to t in the text: the nearest tokens always get the biggest share', 'The value of t', 'A fixed share: every earlier token gives the same amount to token t in all cases'],
        'In [[self-attention]] the query–key scores, turned into weights by softmax, choose the mix of values.'),
      choice('attention-scale', 'Why are attention scores divided by √(head size)?',
        ['So softmax does not become almost one-hot', 'To make the code faster', 'To keep every score positive, because softmax needs it', 'To make the weights add up to 1'],
        'Scaling keeps softmax soft at the start of training, like keeping tanh out of its flat parts.'),
      choice('positional', 'Without position embeddings, what does self-attention know about the order of the tokens?',
        ['Nothing: it only compares vectors, so it treats the tokens like a set', 'Everything: the order of the tokens is already built into the dot products', 'Only which token is first, because it has no other token in front of it', 'Only which token is last'],
        'A [[positional embedding]] is added to each token so that order becomes visible.'),
      choice('transformer-block', 'What does a residual connection compute?',
        ['x + f(x): the layer’s output is added to its input', 'f(x) alone: the input x is only used to choose the layer', 'x × f(x)', 'The average of x and f(x) over all examples in the batch'],
        'A [[residual connection]] gives the gradient a straight path through deep stacks of blocks.'),
    ],
    code: [
      {
        id: 'nn-causal-attention',
        title: 'One head of causal self-attention',
        prompt: '`q`, `k` and `v` hold one vector per token. For each position `t`, score every position `s <= t` with `dot(q[t], k[s]) / sqrt(d)` (d = length of a query), softmax the scores, and return the weighted sum of `v[s]`. Return one output vector per token, each number rounded to 2 decimals.',
        starter: `import math

def causal_attention(q, k, v):
    # your code here
    pass`,
        tests: `Q = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]]
V = [[1.0, 0.0], [0.0, 1.0], [0.5, 0.5]]
assert causal_attention(Q, Q, V) == [[1.0, 0.0], [0.33, 0.67], [0.5, 0.5]]
assert causal_attention([[0.0], [0.0]], [[0.0], [0.0]], [[2.0], [4.0]]) == [[2.0], [3.0]]
assert causal_attention([[3.0], [3.0]], [[0.0], [2.0]], [[1.0], [0.0]]) == [[1.0], [0.0]]`,
        hint: 'For each `t`: `scores = [dot(q[t], k[s]) / math.sqrt(d) for s in range(t + 1)]`, then softmax (subtract the max before `exp`), then sum `w[s] * v[s][j]` for every component `j`.',
        solution: `import math

def causal_attention(q, k, v):
    d = len(q[0])
    out = []
    for t in range(len(q)):
        scores = [sum(a * b for a, b in zip(q[t], k[s])) / math.sqrt(d) for s in range(t + 1)]
        m = max(scores)
        exps = [math.exp(z - m) for z in scores]
        w = [e / sum(exps) for e in exps]
        out.append([round(sum(w[s] * v[s][j] for s in range(t + 1)), 2) for j in range(len(v[0]))])
    return out`,
      },
    ],
    explain: [
      {
        id: 'nn-attention-explain',
        question: 'Explain how self-attention works in a GPT and what a transformer block adds around it.',
        points: [
          'Each token makes a query, a key and a value',
          'A token scores the tokens it may see (only earlier ones, the causal mask) with query · key, scaled by √d',
          'Softmax turns the scores into weights, and the output is the weighted sum of the values',
          'Position embeddings are added because attention alone does not know the order',
          'A block = multi-head attention (tokens talk) + an MLP per token (tokens think), each with a residual connection and LayerNorm',
        ],
        answer: 'Each token is turned into three vectors: a query that says what it is looking for, a key that says what it contains, and a value that it passes on. A token compares its query with the keys of the tokens it is allowed to see, which in a GPT are only the earlier ones, because of the causal mask. The dot products are divided by the square root of the head size so softmax stays soft, softmax turns them into weights, and the output is the weighted sum of the values. Since attention only compares vectors, a position embedding is added to every token so the order is known. A transformer block runs several such heads in parallel and joins them, so tokens exchange information, and then a small MLP on each token processes what it gathered. Both parts are wrapped in residual connections, x plus f of x, with LayerNorm, which keeps deep stacks of blocks trainable.',
      },
    ],
  },
  'nn-tokenizer': {
    choice: [
      choice('utf8', PRINT, ['2', '1', '4', '8'],
        'In [[utf-8|UTF-8]], letters outside basic English take 2 to 4 bytes; "é" takes 2.',
        'print(len("é".encode("utf-8")))'),
      choice('pair-count', PRINT, ['[((1, 2), 2)]', '[((2, 1), 1)]', '[((1, 2), 1)]', '[((2, 3), 2)]'],
        'The pair (1, 2) appears twice; every other pair once.',
        'from collections import Counter\n\nids = [1, 2, 1, 2, 3]\nprint(Counter(zip(ids, ids[1:])).most_common(1))'),
      choice('bpe-merge', 'You merge the pair (97, 97) into 256 in the list [97, 97, 97]. What do you get?',
        ['[256, 97]', '[256, 256]', '[97, 256]', '[256]'],
        'Merging scans left to right without overlap: the first two become 256, the third stays.'),
      choice('encode-order', 'When you encode new text, in what order are the merges applied?',
        ['In the order they were learned, because later merges are built from earlier ones', 'The merge that makes the longest token first, because long tokens save the most space', 'In random order', 'From the newest merge to the oldest one, because the newest ones are the most common pairs'],
        'A merge like (256, 97) → 257 can only happen after 256 exists.'),
      choice('vocab-size', 'What do you gain from a bigger vocabulary (more merges)?',
        ['Shorter token sequences, so more text fits in the context', 'A smaller model, because the embedding table gets fewer rows', 'Better spelling, because every single letter gets its own token', 'No need for embeddings'],
        'Each merge joins pieces into one token, so the same text needs fewer tokens.'),
      choice('token-quirks', 'Why does an LLM often miscount the letters in "strawberry"?',
        ['It sees a few tokens, not the separate letters', 'It cannot count at all', 'The word is too long to fit in the model’s context window', 'Letters are removed before training'],
        'After [[byte pair encoding]] the model gets one id per token, and the spelling inside a token is hidden.'),
    ],
    code: [
      {
        id: 'nn-bpe-train',
        title: 'Train a BPE tokenizer',
        prompt: 'Start from the UTF-8 bytes of `text`. Repeat `num_merges` times (stop early if no pairs are left): find the most common neighbouring pair (on a tie, the one seen first), give it the next id from 256 up, and merge it everywhere. Return `(merges, ids)`: the dict from pair to new id, in learned order, and the final ids.',
        starter: `from collections import Counter

def train_bpe(text, num_merges):
    # your code here
    pass`,
        tests: `assert train_bpe("aaabdaaabac", 3) == ({(97, 97): 256, (256, 97): 257, (257, 98): 258}, [258, 100, 258, 97, 99])
assert train_bpe("abab", 5) == ({(97, 98): 256, (256, 256): 257}, [257])
assert train_bpe("", 2) == ({}, [])
merges, ids = train_bpe("hello hello", 2)
assert ids == [257, 108, 111, 32, 257, 108, 111]`,
        hint: '`stats = Counter(zip(ids, ids[1:]))`, `pair = max(stats, key=stats.get)` (max keeps the first one on a tie). Write a `merge` helper that scans with an index and jumps by 2 after a match.',
        solution: `from collections import Counter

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

def train_bpe(text, num_merges):
    ids = list(text.encode("utf-8"))
    merges = {}
    for k in range(num_merges):
        stats = Counter(zip(ids, ids[1:]))
        if not stats:
            break
        pair = max(stats, key=stats.get)
        merges[pair] = 256 + k
        ids = merge(ids, pair, 256 + k)
    return merges, ids`,
      },
    ],
    explain: [
      {
        id: 'nn-tokenizer-explain',
        question: 'Explain how byte pair encoding builds an LLM tokenizer, and give two problems LLMs have because of tokenization.',
        points: [
          'Start from the UTF-8 bytes of a large training text: 256 base tokens cover any language',
          'Count neighbouring pairs, merge the most common one into a new token, record the merge, and repeat until the vocabulary is big enough',
          'Encoding applies the merges in learned order; decoding maps tokens back to bytes',
          'Vocabulary size trades shorter sequences against a bigger embedding table and output layer',
          'Problems: letter-level tasks (counting, spelling, reversing), odd number splits in arithmetic, more tokens and cost for under-represented languages',
        ],
        answer: 'Byte pair encoding starts from the UTF-8 bytes of a large sample of text, so there are 256 base tokens and any language can be written. It counts every pair of neighbouring tokens, merges the most common pair into a new token, records that merge, and repeats until the vocabulary has the size it wants, for example about 50,000 for GPT-2. The ordered list of merges is the tokenizer: encoding turns text into bytes and applies the merges in the same order, and decoding looks up the bytes of each token and joins them. A bigger vocabulary makes sequences shorter, so more text fits in the context, but needs a larger embedding table and output layer. Tokenization causes real problems. The model sees tokens, not letters, so counting the r’s in strawberry or reversing a word is hard. Numbers split into uneven pieces, which hurts arithmetic. And languages that were rare in the tokenizer’s training text, like Vietnamese, need more tokens, so they cost more and fit less in the context.',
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
      ['The chain rule combines the small derivative of each step', 'A neural network is always one straight line, so its slope is fixed', 'PyTorch stores the formula for you', 'It nudges every weight one by one and measures the loss each time'],
      'Each node only needs its own local derivative; the chain rule multiplies them along the path.'),
    alt('add-mul', '`L = x + y` and L.grad is 3. What gradient does each input get?',
      ['3 each: + copies the gradient', '1.5 each', '0 each', 'x gets 3 and y gets 0'],
      'The local derivative of a sum is 1 for both inputs, so both receive the full gradient.'),
    alt('accumulate', 'In a training loop you call `backward()` twice without setting the gradients back to zero. What happens?',
      ['The gradients of both calls add up, so the next step is too big', 'Nothing: the second call replaces the gradients of the first call', 'Python raises an error, because a graph can be used only one time', 'The loss resets to 0'],
      'Because gradients are added with +=, they must be reset to 0 before every backward pass (`zero_grad()` in PyTorch).'),
    alt('gradient-descent', 'Why do we step against the gradient?',
      ['The gradient points where the loss grows fastest, so the opposite way lowers it', 'A step along the gradient would make the learning rate negative, which is not allowed', 'Smaller weights are always better, and this direction always makes the weights smaller', 'To save memory'],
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
      ['Huge fake counts would hide the real data', '1,000 would be slower', 'Counts above 1,000 no longer fit in one cell of the table', 'It makes no difference'],
      'The bigger the fake count, the flatter (more uniform) the probabilities become.'),
    alt('softmax', 'What does softmax do to a list of logits?',
      ['Turns them into positive probabilities that add up to 1', 'Keeps the largest logit as 1 and sets all of the others to exactly 0', 'Sorts them', 'Takes the log of each one and changes the sign of the result'],
      '[[softmax|Softmax]] turns any real numbers into a probability distribution and keeps their order.'),
  ],
  'nn-mlp': [
    alt('context', PRINT, ['ab', '..', '.a', 'b.'],
      'The window drops its first character and adds the new one each time.',
      'context = ".."\nfor ch in "ab":\n    context = context[1:] + ch\nprint(context)'),
    alt('embedding', 'Why can embeddings help with a context the model never saw?',
      ['Similar characters get similar vectors, so a new context looks like ones the model knows', 'The table stores every context that was ever seen, so nothing is really new to the model', 'They make the model ignore the context', 'They replace the loss function'],
      'Because similar tokens share similar [[embedding|embeddings]], learning transfers between them.'),
    alt('hidden-layer', 'What does each neuron of the hidden layer compute?',
      ['A weighted sum of all inputs plus a bias, passed through tanh', 'The number of times a pair of characters appears in the context', 'The softmax of all inputs, so that its outputs add up to exactly 1', 'The average of the embeddings'],
      'A [[hidden layer]] is many neurons in parallel, each one the same weighted sum plus tanh.'),
    alt('param-count', 'In the 11,897-parameter model (27 characters, 10 numbers per embedding, 3 of context, 200 hidden), which part is biggest?',
      ['W1, the hidden layer weights: 30 × 200 = 6,000', 'C, the embedding table: 270', 'b1: 200', 'b2: 27'],
      'Weight matrices hold most parameters; biases and the small embedding table are tiny next to them.'),
    alt('minibatch', 'Compared with the gradient of the whole dataset, the gradient of one minibatch is…',
      ['A noisy estimate: close, but a little different for every batch', 'Always exactly the same, because every batch holds the same number of names', 'Always zero', 'Always much larger, because a small batch has a higher loss per name'],
      'A random [[minibatch]] samples the data, so its gradient wobbles around the full one.'),
    alt('data-split', 'What is the dev set for?',
      ['Choosing settings such as hidden size and learning rate, without touching the test set', 'Training the weights a second time, after the model has finished with the training set', 'Making the training set bigger', 'Nothing: it is a copy of the test set'],
      'The [[dev set]] guides your choices; the test set stays untouched for one honest final number.'),
  ],
  'nn-training-health': [
    alt('initial-loss', 'The first loss is 27 instead of about 3.3. What is the usual fix?',
      ['Start the output layer’s weights small and its biases at 0', 'Raise the learning rate, so the first steps bring it down faster', 'Add more training data', 'Train for ten times as many steps, until the loss gets there'],
      'Big starting logits make the model confidently wrong. Small output weights make it start unsure.'),
    alt('saturation', 'What is a dead neuron?',
      ['A tanh unit stuck at −1 or 1 for every example, so no gradient flows through it', 'A neuron whose weights are all exactly 0 at the start, so it was never used in training', 'A neuron in the output layer', 'A neuron that PyTorch removed from the network, because its weight was too small to matter'],
      'A [[dead neuron]] has local derivative about 0 everywhere, so its weights never change.'),
    alt('init-scale', 'Without scaling, why are the sums of a neuron with many inputs so large?',
      ['Many random products add up to a wide spread', 'Python adds numbers wrongly', 'tanh makes every sum larger before it is passed to the next layer', 'The biases are too big'],
      'With 100 inputs the sum spreads about √100 = 10 times wider than one input.'),
    alt('batchnorm', 'At inference time with one example, what does batch norm use for the mean and variance?',
      ['The running averages saved during training', 'The values of that one example', 'Always 0 and 1', 'A new random batch'],
      'One example has no batch to average over, so the layer uses the statistics it kept while training.'),
    alt('gradient-check', 'Why use (f(x + h) − f(x − h)) / 2h for a gradient check?',
      ['The centered difference is much more accurate than the one-sided nudge', 'It is faster, because it calls f only once instead of two times for each weight', 'It avoids calling f', 'It gives the second derivative too, so two mistakes can be found at once'],
      'The centered version cancels most of the error that the one-sided slope has.'),
    alt('hierarchy', 'If you merge neighbours in pairs, WaveNet style, how many layers does a context of 16 characters need?',
      ['4', '16', '8', '2'],
      '16 → 8 → 4 → 2 → 1: four merge steps, log₂(16).'),
  ],
  'nn-gpt': [
    alt('next-token', PRINT, ['4 4', '5 4', '4 2', '5 2'],
      'x drops the last token and y drops the first, so both have 4 tokens and y[1] is the third token of the chunk.',
      'chunk = [3, 2, 4, 4, 5]\nx, y = chunk[:-1], chunk[1:]\nprint(len(x), y[1])'),
    alt('causal-mask', PRINT, ['[2.0, 3.0, 4.0]', '[4.0, 4.0, 4.0]', '[2.0, 4.0, 6.0]', '[6.0, 5.0, 4.0]'],
      'Each position averages only itself and the positions before it.',
      'vals = [2.0, 4.0, 6.0]\nprint([sum(vals[: t + 1]) / (t + 1) for t in range(3)])'),
    alt('attention', 'What does the value vector of a token hold?',
      ['What the token passes on to the tokens that attend to it', 'What the token is looking for in the tokens that come before it', 'The position of the token', 'The probability that this token is the next one in the text'],
      'Queries and keys decide the weights; values are what actually gets mixed.'),
    alt('attention-scale', PRINT, ['[0.25, 0.25, 0.25, 0.25]', '[1.0, 0.0, 0.0, 0.0]', '[0.0, 0.0, 0.0, 0.0]', '[0.4, 0.3, 0.2, 0.1]'],
      'Equal scores give equal weights. Small, similar scores keep softmax soft.',
      'import math\n\ndef softmax(zs):\n    exps = [math.exp(z) for z in zs]\n    return [e / sum(exps) for e in exps]\n\nprint([round(p, 2) for p in softmax([0.0, 0.0, 0.0, 0.0])])'),
    alt('positional', 'How does GPT give the model the position of each token?',
      ['It adds a learned position embedding to each token embedding', 'It sorts the tokens by their id before the first attention layer', 'It writes the position number into the text in front of each token', 'Attention already knows it'],
      'A table of learned vectors, one per position, is added before the first block.'),
    alt('transformer-block', 'Doubling the context length makes the attention work about how much bigger?',
      ['About 4 times: every token scores every earlier token', 'About 2 times', 'The same', 'About 8 times'],
      'Attention compares all pairs of positions, so its cost grows with the square of the length.'),
  ],
  'nn-tokenizer': [
    alt('utf8', 'Why do GPT tokenizers start from UTF-8 bytes?',
      ['Any text in any language becomes numbers from 0 to 255, so nothing is ever unknown', 'Bytes are always shorter than characters, so every text needs fewer numbers than letters', 'Only English can be tokenized', 'It removes punctuation'],
      'With 256 byte tokens as the base, even emoji and rare scripts can be encoded.'),
    alt('pair-count', 'How does BPE pick the next merge while training?',
      ['The pair of neighbouring tokens that appears most often', 'The longest word in the text that does not have its own token yet', 'A random pair', 'The pair with the two smallest ids, so the list stays sorted'],
      'Merging the most common pair shortens the text the most.'),
    alt('bpe-merge', 'What does each merge during training do to the vocabulary?',
      ['Adds one new token', 'Removes one token', 'Doubles it', 'Nothing'],
      'Every merge creates one new id, starting at 256.'),
    alt('encode-order', 'Why does decoding use errors="replace"?',
      ['Some id lists are not valid UTF-8, for example half of a multi-byte character', 'To fix spelling mistakes that the model made while it was writing the tokens', 'To remove spaces', 'Decoding never fails'],
      'A sampled token sequence can end in the middle of a character; replace avoids a crash.'),
    alt('vocab-size', 'What does a bigger vocabulary cost?',
      ['A bigger embedding table and output layer, and rare tokens get little training', 'Longer sequences', 'It cannot encode new text any more, because every token must be a full word', 'Nothing at all'],
      'Every token needs its own row in the embedding table and its own logit.'),
    alt('token-quirks', 'Why does Vietnamese text often need more tokens than English for the same meaning?',
      ['Its letters take more UTF-8 bytes and the tokenizer learned fewer merges for it', 'Vietnamese words are always longer', 'Tokenizers skip Vietnamese', 'English uses no tokens'],
      'Fewer learned merges means more, smaller tokens for the same text.'),
  ],
}
