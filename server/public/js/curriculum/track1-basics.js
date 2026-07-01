window.CURRICULUM_TRACKS = window.CURRICULUM_TRACKS || [];
window.CURRICULUM_TRACKS.push({
  id: 'basics',
  title: 'Track 1 · Absolute Basics',
  badgeTitle: 'Basics Graduate 🌱',
  lessons: [
    {
      id: 'b01-how-python-runs',
      title: 'How Python Runs Your Code',
      estMinutes: 4,
      concept: `
        <p>Python reads your code <strong>line by line, top to bottom</strong>,
        and does exactly what each line says, in order. There's no compiling
        step you need to think about - you write instructions, Python carries
        them out immediately.</p>
        <p>A single instruction is called a <strong>statement</strong>. One of
        the most common statements is <code>print(...)</code>, which displays
        whatever is inside the parentheses on the screen.</p>
        <p>Everywhere in this course you'll see a code box like the one below
        with a <strong>Run</strong> button. Click it - that's real Python,
        running in your browser right now. Try changing the text and running
        it again.</p>
      `,
      example: { code: `print("Hello, world!")\nprint("This is really running Python.")` },
      exercises: [
        {
          prompt: `Use <code>print(...)</code> to print exactly the text <code>I am learning Python!</code> (no extra punctuation).`,
          starterCode: `# Write your code below this line\n`,
          hiddenTests: [`assert __stdout__.strip() == "I am learning Python!", "Expected the exact text: I am learning Python!"`],
          hints: [
            'Use the print() function: print("your text here").',
            'Whatever is inside the quotes is printed exactly as-is, including spelling and capitalization.'
          ],
          xp: 10
        }
      ],
      cheatSummary: `<code>print("text")</code> — displays text on the screen.`
    },

    {
      id: 'b02-variables-and-types',
      title: 'Variables & Basic Data Types',
      estMinutes: 6,
      concept: `
        <p>A <strong>variable</strong> is a name that stores a value so you can
        reuse it later. You create one just by assigning to it with <code>=</code>:</p>
        <pre><code>age = 25
name = "Ada"
is_student = True</code></pre>
        <p>Python figures out the <strong>type</strong> of a value automatically:</p>
        <ul>
          <li><code>int</code> — whole numbers: <code>25</code></li>
          <li><code>float</code> — decimal numbers: <code>3.14</code></li>
          <li><code>str</code> — text, wrapped in quotes: <code>"Ada"</code></li>
          <li><code>bool</code> — <code>True</code> or <code>False</code></li>
        </ul>
        <p>Use <code>type(x)</code> to check a value's type, and you can
        reassign a variable to a new value (even a different type) any time.</p>
      `,
      example: { code: `age = 25\nname = "Ada"\nprint(name, "is", age, "years old")\nprint(type(age))` },
      exercises: [
        {
          prompt: `Create a variable <code>city</code> set to the string <code>"Paris"</code> and a variable <code>population</code> set to the integer <code>2148000</code>. Don't print anything - just create the variables.`,
          starterCode: `# create your variables here\n`,
          hiddenTests: [
            `assert city == "Paris", 'city should be the string "Paris"'`,
            `assert population == 2148000, "population should be 2148000"`
          ],
          hints: [
            'city = "Paris"',
            'population = 2148000 (no quotes for numbers, no commas inside the number).'
          ],
          xp: 10
        }
      ],
      cheatSummary: `<code>name = value</code> creates/updates a variable. Types: <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>. Check with <code>type(x)</code>.`
    },

    {
      id: 'b03-print-input-fstrings',
      title: 'print(), input(), and f-strings',
      estMinutes: 6,
      concept: `
        <p><code>print()</code> can take several values separated by commas -
        it joins them with a space automatically:</p>
        <pre><code>print("Score:", 42, "points")</code></pre>
        <p>The cleanest way to mix text and variables is an
        <strong>f-string</strong> - put <code>f</code> right before the quotes
        and wrap variables in <code>{ }</code>:</p>
        <pre><code>name = "Ada"
print(f"Hello, {name}!")</code></pre>
        <p><code>input("prompt")</code> pauses the program and asks the user
        to type something, always returning it as a <code>str</code>. Since
        this course runs in a sandboxed browser tab, exercises here won't wait
        on real keyboard input - focus on building the output with f-strings.</p>
      `,
      example: { code: `name = "Ada"\nscore = 97\nprint(f"{name} scored {score} points!")` },
      exercises: [
        {
          prompt: `Create variables <code>item = "coffee"</code> and <code>price = 4</code>, then print exactly: <code>coffee costs $4</code> using an f-string.`,
          starterCode: `item = "coffee"\nprice = 4\n# print your f-string below\n`,
          hiddenTests: [`assert __stdout__.strip() == "coffee costs $4", "Check your f-string text and spacing exactly."`],
          hints: [
            'f"{item} costs ${price}" - notice the $ sign is typed literally, right before {price}.',
            "Don't add extra spaces or punctuation beyond what's shown."
          ],
          xp: 15
        }
      ],
      cheatSummary: `<code>f"{var}"</code> embeds a variable in a string. <code>print(a, b)</code> joins values with a space.`
    },

    {
      id: 'b04-operators',
      title: 'Operators',
      estMinutes: 6,
      concept: `
        <p><strong>Arithmetic:</strong> <code>+ - * /</code> work as expected;
        <code>//</code> is integer (floor) division, <code>%</code> is the
        remainder (modulo), and <code>**</code> is exponent (power).</p>
        <pre><code>print(7 // 2)   # 3
print(7 % 2)    # 1
print(2 ** 5)   # 32</code></pre>
        <p><strong>Comparison:</strong> <code>== != &gt; &lt; &gt;= &lt;=</code>
        compare two values and give back <code>True</code>/<code>False</code>.</p>
        <p><strong>Logical:</strong> <code>and</code>, <code>or</code>, <code>not</code>
        combine <code>True</code>/<code>False</code> values.</p>
      `,
      example: { code: `a = 10\nb = 3\nprint(a % b)\nprint(a > b and b > 0)` },
      exercises: [
        {
          prompt: `Create a variable <code>remainder</code> holding the remainder of 29 divided by 5, and a variable <code>is_even</code> that is <code>True</code> if <code>remainder</code> equals 0, else <code>False</code>. (You may compute <code>is_even</code> with a comparison expression.)`,
          starterCode: `# your code here\n`,
          hiddenTests: [
            `assert remainder == 29 % 5, "remainder should be 29 % 5"`,
            `assert is_even == (remainder == 0), "is_even should reflect whether remainder is 0"`
          ],
          hints: [
            'remainder = 29 % 5',
            'is_even = remainder == 0   (this expression itself evaluates to True or False)'
          ],
          xp: 15
        }
      ],
      cheatSummary: `<code>// % **</code> floor-div, remainder, power. Comparisons: <code>== != &gt; &lt;</code>. Logic: <code>and or not</code>.`
    },

    {
      id: 'b05-strings',
      title: 'Strings in Depth',
      estMinutes: 8,
      concept: `
        <p>Strings are sequences of characters, so you can <strong>index</strong>
        and <strong>slice</strong> them like a list:</p>
        <pre><code>word = "Python"
print(word[0])     # 'P'  (indexing starts at 0)
print(word[-1])    # 'n'  (negative counts from the end)
print(word[0:3])   # 'Pyt' (slice: start up to, not including, end)</code></pre>
        <p>Useful string methods: <code>.upper()</code>, <code>.lower()</code>,
        <code>.strip()</code> (removes surrounding whitespace),
        <code>.replace(old, new)</code>, <code>.split(sep)</code> (splits into
        a list), and <code>len(s)</code> for length. Strings are
        <strong>immutable</strong> - methods return a new string rather than
        changing the original.</p>
      `,
      example: { code: `s = "  Hello, World!  "\nprint(s.strip())\nprint(s.strip().upper())\nprint(len(s.strip()))` },
      exercises: [
        {
          prompt: `Given <code>sentence = "the quick brown fox"</code>, create <code>word_count</code> (the number of words, using <code>.split()</code>) and <code>shout</code> (the sentence fully upper-cased).`,
          starterCode: `sentence = "the quick brown fox"\n# your code here\n`,
          hiddenTests: [
            `assert word_count == 4, "word_count should be 4 - use sentence.split() and check its length"`,
            `assert shout == "THE QUICK BROWN FOX", "shout should be the fully upper-cased sentence"`
          ],
          hints: [
            'sentence.split() turns the sentence into a list of words - len() on that list gives the count.',
            'sentence.upper() gives you shout.'
          ],
          xp: 15
        }
      ],
      cheatSummary: `<code>s[0]</code>, <code>s[start:end]</code> slice; <code>.upper() .lower() .strip() .replace() .split() len()</code>.`
    },

    {
      id: 'b06-conditionals',
      title: 'if / elif / else',
      estMinutes: 6,
      concept: `
        <p>Conditionals let your program choose what to do based on a
        <code>True</code>/<code>False</code> condition:</p>
        <pre><code>age = 16
if age >= 18:
    print("Adult")
elif age >= 13:
    print("Teen")
else:
    print("Child")</code></pre>
        <p><strong>Indentation matters</strong> - the indented lines are what
        run when that branch's condition is true. Python checks conditions
        top to bottom and runs the first one that's <code>True</code>, then
        skips the rest.</p>
      `,
      example: { code: `temp = 30\nif temp > 25:\n    print("It's hot")\nelse:\n    print("It's fine")` },
      exercises: [
        {
          prompt: `Write a function <code>classify(n)</code> that returns the string <code>"negative"</code> if n is less than 0, <code>"zero"</code> if n equals 0, and <code>"positive"</code> otherwise.`,
          starterCode: `def classify(n):\n    # your code here\n    pass\n`,
          hiddenTests: [
            `assert classify(-5) == "negative", 'classify(-5) should be "negative"'`,
            `assert classify(0) == "zero", 'classify(0) should be "zero"'`,
            `assert classify(7) == "positive", 'classify(7) should be "positive"'`
          ],
          hints: [
            'Use if n < 0: ... elif n == 0: ... else: ...',
            "Don't forget return inside each branch."
          ],
          xp: 15
        }
      ],
      cheatSummary: `<code>if cond: ... elif cond2: ... else: ...</code> — indentation defines each block.`
    },

    {
      id: 'b07-loops',
      title: 'Loops: while & for',
      estMinutes: 8,
      concept: `
        <p>A <code>for</code> loop repeats once per item in a sequence.
        <code>range(n)</code> generates numbers <code>0, 1, ... n-1</code>:</p>
        <pre><code>for i in range(5):
    print(i)</code></pre>
        <p>A <code>while</code> loop repeats as long as a condition stays
        <code>True</code> - you're responsible for making it eventually
        <code>False</code>:</p>
        <pre><code>count = 0
while count < 3:
    print(count)
    count += 1</code></pre>
        <p><code>break</code> exits a loop immediately; <code>continue</code>
        skips to the next iteration.</p>
      `,
      example: { code: `total = 0\nfor n in range(1, 6):\n    total += n\nprint(total)  # 1+2+3+4+5` },
      exercises: [
        {
          prompt: `Write a function <code>sum_up_to(n)</code> that returns the sum of all integers from 1 to n (inclusive) using a loop (not a formula).`,
          starterCode: `def sum_up_to(n):\n    total = 0\n    # your loop here\n    return total\n`,
          hiddenTests: [
            `assert sum_up_to(5) == 15, "sum_up_to(5) should be 15 (1+2+3+4+5)"`,
            `assert sum_up_to(1) == 1, "sum_up_to(1) should be 1"`,
            `assert sum_up_to(10) == 55, "sum_up_to(10) should be 55"`
          ],
          hints: [
            'for i in range(1, n + 1): total += i',
            'Remember range(1, n+1) so n itself is included.'
          ],
          xp: 20
        }
      ],
      cheatSummary: `<code>for x in range(n): ...</code>, <code>while cond: ...</code>, <code>break</code>/<code>continue</code>.`
    },

    {
      id: 'b08-lists',
      title: 'Lists',
      estMinutes: 8,
      concept: `
        <p>A <strong>list</strong> stores an ordered, changeable collection of
        values:</p>
        <pre><code>fruits = ["apple", "banana", "cherry"]
fruits.append("date")     # add to the end
fruits[0] = "avocado"      # change an item
print(fruits[1])           # 'banana'
print(len(fruits))          # 4</code></pre>
        <p>Common operations: <code>.append(x)</code>, <code>.remove(x)</code>,
        <code>.sort()</code>, <code>in</code> to check membership, and slicing
        just like strings: <code>fruits[1:3]</code>. You can loop over a list
        directly with <code>for item in fruits:</code>.</p>
      `,
      example: { code: `nums = [4, 2, 9, 1]\nnums.append(7)\nnums.sort()\nprint(nums)` },
      exercises: [
        {
          prompt: `Write a function <code>double_all(nums)</code> that takes a list of numbers and returns a <strong>new list</strong> with every number doubled (don't modify the input list).`,
          starterCode: `def double_all(nums):\n    result = []\n    # your loop here\n    return result\n`,
          hiddenTests: [
            `assert double_all([1, 2, 3]) == [2, 4, 6], "double_all([1,2,3]) should be [2,4,6]"`,
            `assert double_all([]) == [], "double_all([]) should be an empty list"`,
            `assert double_all([5]) == [10], "double_all([5]) should be [10]"`
          ],
          hints: [
            'for n in nums: result.append(n * 2)',
            'Start result = [] and append into it inside the loop.'
          ],
          xp: 20
        }
      ],
      cheatSummary: `<code>[a, b, c]</code>, <code>.append() .remove() .sort()</code>, indexing/slicing, <code>in</code>.`
    },

    {
      id: 'b09-tuples-and-sets',
      title: 'Tuples & Sets',
      estMinutes: 6,
      concept: `
        <p>A <strong>tuple</strong> is like a list but <strong>immutable</strong>
        (can't be changed after creation) - good for fixed groups of values:</p>
        <pre><code>point = (3, 4)
x, y = point   # unpacking
print(x, y)</code></pre>
        <p>A <strong>set</strong> is an unordered collection of
        <strong>unique</strong> values - great for removing duplicates or
        membership checks:</p>
        <pre><code>nums = [1, 2, 2, 3, 3, 3]
unique = set(nums)
print(unique)          # {1, 2, 3}
print(2 in unique)      # True</code></pre>
      `,
      example: { code: `colors = ("red", "green", "blue")\nr, g, b = colors\nprint(g)\n\nletters = set("mississippi")\nprint(letters)` },
      exercises: [
        {
          prompt: `Write a function <code>unique_count(items)</code> that returns how many <strong>distinct</strong> values are in the list <code>items</code>, using a set.`,
          starterCode: `def unique_count(items):\n    # your code here\n    pass\n`,
          hiddenTests: [
            `assert unique_count([1, 2, 2, 3]) == 3, "unique_count([1,2,2,3]) should be 3"`,
            `assert unique_count([]) == 0, "unique_count([]) should be 0"`,
            `assert unique_count([5, 5, 5]) == 1, "unique_count([5,5,5]) should be 1"`
          ],
          hints: [
            'Convert the list to a set with set(items), then use len() on it.'
          ],
          xp: 15
        }
      ],
      cheatSummary: `Tuple <code>(a, b)</code> is immutable, unpack with <code>x, y = t</code>. Set <code>set(items)</code> holds unique values.`
    },

    {
      id: 'b10-dictionaries',
      title: 'Dictionaries',
      estMinutes: 8,
      concept: `
        <p>A <strong>dictionary</strong> stores <code>key: value</code> pairs,
        letting you look values up by a meaningful name instead of a numeric
        index:</p>
        <pre><code>person = {"name": "Ada", "age": 36}
print(person["name"])
person["age"] = 37          # update
person["city"] = "London"   # add a new key</code></pre>
        <p>Use <code>.get(key, default)</code> to safely look up a key that
        might not exist, <code>in</code> to check if a key exists, and
        <code>.keys()</code>/<code>.values()</code>/<code>.items()</code> to
        loop over a dictionary's contents.</p>
      `,
      example: { code: `scores = {"Ana": 90, "Ben": 75}\nfor name, score in scores.items():\n    print(name, "->", score)` },
      exercises: [
        {
          prompt: `Write a function <code>word_lengths(words)</code> that takes a list of strings and returns a dictionary mapping each word to its length. Example: <code>["hi", "hey"]</code> → <code>{"hi": 2, "hey": 3}</code>.`,
          starterCode: `def word_lengths(words):\n    result = {}\n    # your loop here\n    return result\n`,
          hiddenTests: [
            `assert word_lengths(["hi", "hey"]) == {"hi": 2, "hey": 3}, 'word_lengths(["hi","hey"]) should be {"hi": 2, "hey": 3}'`,
            `assert word_lengths([]) == {}, "word_lengths([]) should be an empty dict"`
          ],
          hints: [
            'for w in words: result[w] = len(w)'
          ],
          xp: 20
        }
      ],
      cheatSummary: `<code>{"key": value}</code>, <code>d[key]</code>, <code>.get() .keys() .values() .items()</code>.`
    }
  ]
});
