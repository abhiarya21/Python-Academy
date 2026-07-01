window.CURRICULUM_TRACKS = window.CURRICULUM_TRACKS || [];
window.CURRICULUM_TRACKS.push({
  id: 'core',
  title: 'Track 2 · Core Programming',
  badgeTitle: 'Core Programmer 🛠️',
  lessons: [
    {
      id: 'c01-functions',
      title: 'Functions & Default Arguments',
      estMinutes: 7,
      concept: `
        <p>A <strong>function</strong> packages up code you want to reuse.
        Define one with <code>def</code>, give it parameters, and send a
        result back with <code>return</code>:</p>
        <pre><code>def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Ana"))              # Hello, Ana!
print(greet("Ana", "Hi"))         # Hi, Ana!</code></pre>
        <p><code>greeting="Hello"</code> is a <strong>default argument</strong> -
        it's used automatically if the caller doesn't provide one. A function
        without <code>return</code> gives back <code>None</code>.</p>
      `,
      example: { code: `def area(width, height=1):\n    return width * height\n\nprint(area(5, 3))\nprint(area(5))` },
      exercises: [
        {
          prompt: `Write a function <code>power(base, exponent=2)</code> that returns <code>base</code> raised to <code>exponent</code> (default: square it).`,
          starterCode: `def power(base, exponent=2):\n    # your code here\n    pass\n`,
          hiddenTests: [
            `assert power(3) == 9, "power(3) should default to squaring: 9"`,
            `assert power(2, 5) == 32, "power(2, 5) should be 32"`
          ],
          hints: ['Use the ** operator: return base ** exponent'],
          xp: 15
        }
      ],
      cheatSummary: `<code>def f(a, b=default): return ...</code> — default args are used when the caller omits them.`
    },

    {
      id: 'c02-args-kwargs-scope',
      title: '*args, **kwargs, and Scope',
      estMinutes: 8,
      concept: `
        <p><code>*args</code> collects any number of extra positional
        arguments into a tuple; <code>**kwargs</code> collects extra keyword
        arguments into a dict:</p>
        <pre><code>def total(*args):
    return sum(args)

print(total(1, 2, 3, 4))   # 10

def describe(**kwargs):
    for k, v in kwargs.items():
        print(f"{k}: {v}")

describe(name="Ana", age=30)</code></pre>
        <p><strong>Scope</strong>: a variable created inside a function is
        <strong>local</strong> - it disappears when the function ends and
        can't be seen outside. Variables created outside all functions are
        <strong>global</strong> and can be read (but not reassigned without
        the <code>global</code> keyword) from inside one.</p>
      `,
      example: { code: `def add_all(*nums):\n    return sum(nums)\n\nprint(add_all(1, 2, 3))\nprint(add_all(10, 20))` },
      exercises: [
        {
          prompt: `Write a function <code>largest(*nums)</code> that returns the largest of any number of numeric arguments (use the built-in <code>max()</code> on the <code>nums</code> tuple).`,
          starterCode: `def largest(*nums):\n    # your code here\n    pass\n`,
          hiddenTests: [
            `assert largest(3, 7, 2) == 7, "largest(3, 7, 2) should be 7"`,
            `assert largest(5) == 5, "largest(5) should be 5"`,
            `assert largest(-1, -9, -3) == -1, "largest(-1, -9, -3) should be -1"`
          ],
          hints: ['return max(nums) - nums is already a tuple of every argument passed in.'],
          xp: 15
        }
      ],
      cheatSummary: `<code>*args</code> → tuple of extra positional args. <code>**kwargs</code> → dict of extra keyword args. Locals die when the function returns.`
    },

    {
      id: 'c03-lambda-map-filter',
      title: 'Lambda, map, filter, reduce',
      estMinutes: 8,
      concept: `
        <p>A <strong>lambda</strong> is a small, unnamed function for simple
        one-line logic: <code>lambda x: x * 2</code> is equivalent to a
        function that takes <code>x</code> and returns <code>x * 2</code>.</p>
        <pre><code>square = lambda x: x ** 2
print(square(4))   # 16</code></pre>
        <p><code>map(func, iterable)</code> applies a function to every item;
        <code>filter(func, iterable)</code> keeps only items where the
        function returns <code>True</code>. Both return an iterator, so wrap
        them in <code>list(...)</code> to see the results:</p>
        <pre><code>nums = [1, 2, 3, 4, 5]
doubled = list(map(lambda n: n * 2, nums))
evens = list(filter(lambda n: n % 2 == 0, nums))</code></pre>
        <p><code>reduce</code> (from <code>functools</code>) combines every
        item into a single value: <code>reduce(lambda a, b: a + b, nums)</code>
        sums the whole list.</p>
      `,
      example: { code: `from functools import reduce\nnums = [1, 2, 3, 4]\nprint(list(map(lambda n: n * n, nums)))\nprint(list(filter(lambda n: n > 2, nums)))\nprint(reduce(lambda a, b: a + b, nums))` },
      exercises: [
        {
          prompt: `Given <code>nums = [4, 9, 15, 22, 7]</code>, use <code>filter</code> and a lambda to build a list <code>odds</code> containing only the odd numbers.`,
          starterCode: `nums = [4, 9, 15, 22, 7]\n# build odds using filter + lambda\nodds = []\n`,
          hiddenTests: [`assert odds == [9, 15, 7], "odds should contain only the odd numbers, in original order: [9, 15, 7]"`],
          hints: [
            'odds = list(filter(lambda n: n % 2 != 0, nums))'
          ],
          xp: 20
        }
      ],
      cheatSummary: `<code>lambda x: expr</code>; <code>list(map(f, xs))</code>; <code>list(filter(f, xs))</code>; <code>functools.reduce(f, xs)</code>.`
    },

    {
      id: 'c04-comprehensions',
      title: 'Comprehensions',
      estMinutes: 7,
      concept: `
        <p>A <strong>list comprehension</strong> builds a new list in one
        readable line - it's the idiomatic Python replacement for a
        map/filter loop:</p>
        <pre><code>nums = [1, 2, 3, 4, 5]
squares = [n ** 2 for n in nums]
evens = [n for n in nums if n % 2 == 0]</code></pre>
        <p>The same pattern works for dictionaries and sets:</p>
        <pre><code>lengths = {w: len(w) for w in ["hi", "hey", "hello"]}
unique_lens = {len(w) for w in ["hi", "hey", "hello"]}</code></pre>
      `,
      example: { code: `words = ["apple", "kiwi", "banana"]\nshort = [w for w in words if len(w) <= 5]\nprint(short)` },
      exercises: [
        {
          prompt: `Given <code>nums = [1, 2, 3, 4, 5, 6, 7, 8]</code>, use a single list comprehension to build <code>squared_evens</code>: the square of every even number in <code>nums</code>.`,
          starterCode: `nums = [1, 2, 3, 4, 5, 6, 7, 8]\nsquared_evens = []  # replace with a comprehension\n`,
          hiddenTests: [`assert squared_evens == [4, 16, 36, 64], "squared_evens should be [4, 16, 36, 64]"`],
          hints: ['squared_evens = [n ** 2 for n in nums if n % 2 == 0]'],
          xp: 20
        }
      ],
      cheatSummary: `<code>[expr for x in xs if cond]</code>, <code>{k: v for ...}</code>, <code>{expr for ...}</code>.`
    },

    {
      id: 'c05-exceptions',
      title: 'Errors & Exceptions',
      estMinutes: 8,
      concept: `
        <p>When something goes wrong, Python <strong>raises an exception</strong>
        and stops the program unless you handle it with
        <code>try</code>/<code>except</code>:</p>
        <pre><code>try:
    result = 10 / 0
except ZeroDivisionError:
    print("Can't divide by zero!")
finally:
    print("This always runs")</code></pre>
        <p>You can catch specific exception types (recommended) or a general
        <code>Exception</code>. Raise your own with <code>raise ValueError("message")</code>,
        and even define custom exception types by subclassing
        <code>Exception</code>.</p>
      `,
      example: { code: `def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))` },
      exercises: [
        {
          prompt: `Write a function <code>safe_int(s)</code> that tries to convert <code>s</code> to an <code>int</code> and returns it; if that fails (e.g. <code>s</code> is <code>"abc"</code>), catch the <code>ValueError</code> and return <code>-1</code> instead.`,
          starterCode: `def safe_int(s):\n    # your code here\n    pass\n`,
          hiddenTests: [
            `assert safe_int("42") == 42, 'safe_int("42") should be 42'`,
            `assert safe_int("abc") == -1, 'safe_int("abc") should be -1'`
          ],
          hints: [
            'try: return int(s), then except ValueError: return -1'
          ],
          xp: 20
        }
      ],
      cheatSummary: `<code>try: ... except SomeError: ... finally: ...</code>; <code>raise ValueError("msg")</code>.`
    },

    {
      id: 'c06-file-io',
      title: 'Reading & Writing Files',
      estMinutes: 7,
      concept: `
        <p>Use <code>open(path, mode)</code> to work with files -
        <code>"w"</code> to write (overwrites), <code>"a"</code> to append,
        <code>"r"</code> to read. Always prefer a <code>with</code> block: it
        automatically closes the file for you, even if an error happens:</p>
        <pre><code>with open("notes.txt", "w") as f:
    f.write("Hello file!\\n")
    f.write("Second line\\n")

with open("notes.txt", "r") as f:
    content = f.read()
print(content)</code></pre>
        <p>This lesson's exercises run against an in-browser virtual
        filesystem, so file operations here are 100% real Python file I/O -
        just sandboxed to your browser tab.</p>
      `,
      example: { code: `with open("demo.txt", "w") as f:\n    f.write("line one\\n")\n    f.write("line two\\n")\n\nwith open("demo.txt") as f:\n    print(f.read())` },
      exercises: [
        {
          prompt: `Write the lines <code>"apple"</code>, <code>"banana"</code>, <code>"cherry"</code> (each on its own line) to a file called <code>fruits.txt</code>, then read it back into a variable called <code>content</code>.`,
          starterCode: `# write to fruits.txt, then read it into "content"\ncontent = ""\n`,
          hiddenTests: [`assert content == "apple\\nbanana\\ncherry\\n", "content should be the three fruit lines, each ending with a newline"`],
          hints: [
            'Open with "w" mode and call f.write("apple\\nbanana\\ncherry\\n") - one write with \\n between each fruit works fine.',
            'Then reopen it for reading (default mode "r") and call f.read() into content.'
          ],
          xp: 20
        }
      ],
      cheatSummary: `<code>with open(path, "w") as f: f.write(...)</code>; <code>with open(path) as f: f.read()</code>.`
    },

    {
      id: 'c07-modules-stdlib',
      title: 'Modules & the Standard Library',
      estMinutes: 7,
      concept: `
        <p><code>import</code> brings in code from another module so you can
        reuse it. Python ships with a huge <strong>standard library</strong>
        - here's a quick tour of modules you'll use constantly:</p>
        <pre><code>import math
print(math.sqrt(16), math.pi)

import random
print(random.randint(1, 6))   # random die roll

import datetime
print(datetime.date.today())

import os
print(os.getcwd())</code></pre>
        <p>You can also import just what you need:
        <code>from math import sqrt</code>, or rename it:
        <code>import random as rnd</code>.</p>
      `,
      example: { code: `import math\nprint(math.sqrt(81))\nprint(round(math.pi, 2))` },
      exercises: [
        {
          prompt: `Using the <code>math</code> module, write a function <code>hypotenuse(a, b)</code> that returns the length of the hypotenuse of a right triangle with legs <code>a</code> and <code>b</code> (use <code>math.sqrt</code>).`,
          starterCode: `import math\n\ndef hypotenuse(a, b):\n    # your code here\n    pass\n`,
          hiddenTests: [
            `assert hypotenuse(3, 4) == 5.0, "hypotenuse(3, 4) should be 5.0"`,
            `assert round(hypotenuse(5, 12), 2) == 13.0, "hypotenuse(5, 12) should be 13.0"`
          ],
          hints: ['return math.sqrt(a ** 2 + b ** 2)'],
          xp: 15
        }
      ],
      cheatSummary: `<code>import x</code>, <code>from x import y</code>. Key stdlib: <code>math</code>, <code>random</code>, <code>datetime</code>, <code>os</code>.`
    },

    {
      id: 'c08-regex-basics',
      title: 'Regex Basics',
      estMinutes: 8,
      concept: `
        <p><strong>Regular expressions</strong> (via the <code>re</code>
        module) describe text patterns for searching, matching, and
        replacing:</p>
        <pre><code>import re

text = "Call me at 123-456-7890 or 987-654-3210"
matches = re.findall(r"\\d{3}-\\d{3}-\\d{4}", text)
print(matches)</code></pre>
        <p>Common pattern pieces: <code>\\d</code> a digit, <code>\\w</code> a
        word character, <code>+</code> one-or-more, <code>*</code>
        zero-or-more, <code>.</code> any character. <code>re.match</code>
        checks the start of a string, <code>re.search</code> checks anywhere,
        <code>re.findall</code> returns every match, and
        <code>re.sub(pattern, repl, text)</code> replaces matches.</p>
      `,
      example: { code: `import re\ntext = "Order #4521 and order #778"\nids = re.findall(r"#(\\d+)", text)\nprint(ids)` },
      exercises: [
        {
          prompt: `Given <code>text = "Emails: a@test.com, b@example.org"</code>, use <code>re.findall</code> with the pattern <code>r"[\\w.]+@[\\w.]+"</code> to build a list <code>emails</code> of every email address found.`,
          starterCode: `import re\ntext = "Emails: a@test.com, b@example.org"\nemails = []  # use re.findall\n`,
          hiddenTests: [`assert emails == ["a@test.com", "b@example.org"], "emails should list both addresses in order"`],
          hints: ['emails = re.findall(r"[\\w.]+@[\\w.]+", text)'],
          xp: 20
        }
      ],
      cheatSummary: `<code>re.findall(pattern, text)</code>, <code>re.search()</code>, <code>re.sub(pattern, repl, text)</code>. <code>\\d \\w + * .</code>`
    }
  ]
});
