window.CURRICULUM_TRACKS = window.CURRICULUM_TRACKS || [];
window.CURRICULUM_TRACKS.push({
  id: 'advanced',
  title: 'Track 4 · Advanced Python & Capstones',
  badgeTitle: 'Python Advanced 🚀',
  lessons: [
    {
      id: 'a01-closures',
      title: 'Closures',
      estMinutes: 8,
      concept: `
        <p>A <strong>closure</strong> happens when an inner function
        "remembers" variables from the outer function it was created in,
        even after the outer function has finished running:</p>
        <pre><code>def make_multiplier(factor):
    def multiply(n):
        return n * factor   # 'factor' is remembered
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(5))   # 10
print(triple(5))   # 15</code></pre>
        <p>Each call to <code>make_multiplier</code> creates a fresh,
        independent <code>factor</code> that the returned function keeps
        access to. This is the mechanism decorators are built on, and it's a
        clean way to create customized functions on the fly.</p>
      `,
      example: { code: `def make_greeter(greeting):\n    def greet(name):\n        return f"{greeting}, {name}!"\n    return greet\n\nhello = make_greeter("Hello")\nprint(hello("Ana"))` },
      exercises: [
        {
          prompt: `Write a function <code>make_power(exponent)</code> that returns a new function which takes a number <code>n</code> and returns <code>n ** exponent</code>.`,
          starterCode: `def make_power(exponent):\n    def raise_to(n):\n        # your code here\n        pass\n    return raise_to\n`,
          hiddenTests: [
            `square = make_power(2)
assert square(5) == 25, "make_power(2)(5) should be 25"`,
            `cube = make_power(3)
assert cube(2) == 8, "make_power(3)(2) should be 8"`
          ],
          hints: ['return n ** exponent - exponent is remembered from the outer call.'],
          xp: 20
        }
      ],
      cheatSummary: `An inner function keeps access to its enclosing function's variables even after that function returns.`
    },

    {
      id: 'a02-type-hints',
      title: 'Type Hints',
      estMinutes: 6,
      concept: `
        <p>Python doesn't require you to declare types, but
        <strong>type hints</strong> let you document (and let tools check)
        what types a function expects and returns:</p>
        <pre><code>def add(a: int, b: int) -> int:
    return a + b

def greet(name: str, times: int = 1) -> list[str]:
    return [f"Hi {name}"] * times</code></pre>
        <p>Hints are not enforced at runtime - Python will still run code
        that violates them - but they make code far more readable and let
        editors catch mistakes before you run anything. Use
        <code>list[int]</code>, <code>dict[str, int]</code>,
        <code>str | None</code> (a value that might be <code>None</code>) etc.</p>
      `,
      example: { code: `def average(nums: list[float]) -> float:\n    return sum(nums) / len(nums)\n\nprint(average([1.0, 2.0, 3.0]))` },
      exercises: [
        {
          prompt: `Add type hints to a function <code>full_name(first: ?, last: ?) -> ?</code> that returns <code>first</code> and <code>last</code> joined by a space, all as strings.`,
          starterCode: `def full_name(first: str, last: str) -> str:\n    # your code here\n    pass\n`,
          hiddenTests: [
            `assert full_name("Ada", "Lovelace") == "Ada Lovelace", 'full_name("Ada", "Lovelace") should be "Ada Lovelace"'`
          ],
          hints: ['return f"{first} {last}"'],
          xp: 10
        }
      ],
      cheatSummary: `<code>def f(a: int, b: str = "x") -> bool:</code> - hints document types; not enforced at runtime.`
    },

    {
      id: 'a03-itertools-genexpr',
      title: 'itertools & Generator Expressions',
      estMinutes: 8,
      concept: `
        <p>A <strong>generator expression</strong> is like a list
        comprehension but built with <code>( )</code> instead of
        <code>[ ]</code> - it produces values lazily instead of building the
        whole list in memory:</p>
        <pre><code>total = sum(n * n for n in range(1_000_000))  # never stores the full list</code></pre>
        <p>The <code>itertools</code> module has powerful building blocks for
        working with sequences: <code>itertools.chain(a, b)</code> joins
        iterables, <code>itertools.count(start)</code> counts forever,
        <code>itertools.product(a, b)</code> gives every combination, and
        <code>itertools.combinations(items, r)</code> gives every group of
        <code>r</code> items.</p>
        <pre><code>import itertools
print(list(itertools.combinations([1, 2, 3], 2)))
# [(1, 2), (1, 3), (2, 3)]</code></pre>
      `,
      example: { code: `import itertools\npairs = list(itertools.product([1, 2], ["a", "b"]))\nprint(pairs)\ntotal = sum(n for n in range(10) if n % 2 == 0)\nprint(total)` },
      exercises: [
        {
          prompt: `Using <code>itertools.combinations</code>, build a list <code>pairs</code> of every 2-item combination (as tuples) of <code>["A", "B", "C"]</code>, in the order itertools produces them.`,
          starterCode: `import itertools\npairs = []  # use itertools.combinations\n`,
          hiddenTests: [`assert pairs == [("A", "B"), ("A", "C"), ("B", "C")], "pairs should be the three 2-item combinations, in itertools order"`],
          hints: ['pairs = list(itertools.combinations(["A", "B", "C"], 2))'],
          xp: 20
        }
      ],
      cheatSummary: `<code>(expr for x in xs)</code> lazy generator expr. <code>itertools.chain/count/product/combinations</code>.`
    },

    {
      id: 'a04-concurrency-concepts',
      title: 'Concurrency: Threading vs Multiprocessing',
      estMinutes: 7,
      concept: `
        <p>This lesson is conceptual - the in-browser sandbox this course
        runs in is single-threaded, so we'll reason about the ideas rather
        than run real parallel code.</p>
        <p><strong>Threading</strong> runs multiple things on separate
        threads within one process. In standard (CPython) Python, the
        <strong>GIL</strong> (Global Interpreter Lock) means only one thread
        executes Python bytecode at a time - so threading helps with
        <strong>I/O-bound</strong> work (waiting on network requests, file
        reads) but not CPU-heavy number crunching.</p>
        <p><strong>Multiprocessing</strong> runs separate Python
        <em>processes</em>, each with its own interpreter and memory - this
        bypasses the GIL entirely, making it the right tool for
        <strong>CPU-bound</strong> work (heavy computation), at the cost of
        more memory and slower communication between processes.</p>
        <pre><code># Real code you'd write outside this sandbox:
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

with ThreadPoolExecutor() as pool:
    results = pool.map(download_file, urls)          # I/O-bound: threads

with ProcessPoolExecutor() as pool:
    results = pool.map(crunch_numbers, big_datasets)  # CPU-bound: processes</code></pre>
      `,
      example: { code: `# Simulating the *decision*, not real threads (sandbox is single-threaded)\ndef choose_strategy(task_type):\n    if task_type == "io":\n        return "threading"\n    return "multiprocessing"\n\nprint(choose_strategy("io"))\nprint(choose_strategy("cpu"))` },
      exercises: [
        {
          prompt: `Write a function <code>choose_concurrency(task_type)</code> that returns <code>"threading"</code> when <code>task_type == "io"</code>, and <code>"multiprocessing"</code> for anything else (e.g. <code>"cpu"</code>).`,
          starterCode: `def choose_concurrency(task_type):\n    # your code here\n    pass\n`,
          hiddenTests: [
            `assert choose_concurrency("io") == "threading", 'choose_concurrency("io") should be "threading"'`,
            `assert choose_concurrency("cpu") == "multiprocessing", 'choose_concurrency("cpu") should be "multiprocessing"'`
          ],
          hints: ['if task_type == "io": return "threading" else: return "multiprocessing"'],
          xp: 15
        }
      ],
      cheatSummary: `Threading → I/O-bound (limited by the GIL for CPU work). Multiprocessing → CPU-bound (separate processes, bypasses the GIL).`
    },

    {
      id: 'a05-json-data',
      title: 'Working with JSON',
      estMinutes: 7,
      concept: `
        <p>JSON is the standard format for exchanging structured data (e.g.
        with web APIs). Python's <code>json</code> module converts between
        JSON text and Python objects:</p>
        <pre><code>import json

data = {"name": "Ana", "scores": [90, 85, 77]}
text = json.dumps(data)          # Python -> JSON string
print(text)

parsed = json.loads(text)         # JSON string -> Python
print(parsed["scores"][0])</code></pre>
        <p>The mapping is intuitive: dicts &lt;-&gt; objects, lists &lt;-&gt;
        arrays, strings/numbers/booleans/<code>None</code> map directly
        (<code>None</code> becomes JSON's <code>null</code>).</p>
      `,
      example: { code: `import json\nrecord = {"id": 1, "tags": ["a", "b"], "active": True}\ntext = json.dumps(record)\nprint(text)\nback = json.loads(text)\nprint(back["tags"])` },
      exercises: [
        {
          prompt: `Given the dict <code>user = {"name": "Kim", "age": 28}</code>, use <code>json.dumps</code> to create a string <code>encoded</code>, then use <code>json.loads</code> to parse it back into a dict called <code>decoded</code>.`,
          starterCode: `import json\nuser = {"name": "Kim", "age": 28}\nencoded = ""\ndecoded = {}\n# your code here\n`,
          hiddenTests: [
            `assert isinstance(encoded, str), "encoded should be a string produced by json.dumps"`,
            `assert decoded == {"name": "Kim", "age": 28}, "decoded should equal the original dict after round-tripping through JSON"`
          ],
          hints: ['encoded = json.dumps(user)', 'decoded = json.loads(encoded)'],
          xp: 15
        }
      ],
      cheatSummary: `<code>json.dumps(obj)</code> → JSON string. <code>json.loads(text)</code> → Python object.`
    },

    {
      id: 'a06-testing-basics',
      title: 'Testing Your Code',
      estMinutes: 7,
      concept: `
        <p>Every exercise in this course has been auto-graded using
        exactly the tool professional Python developers use to test their
        own code: the <code>assert</code> statement, which raises an error
        if a condition is <code>False</code>:</p>
        <pre><code>def add(a, b):
    return a + b

assert add(2, 3) == 5
assert add(-1, 1) == 0
print("All tests passed!")</code></pre>
        <p>In real projects you'd use a framework like
        <strong>unittest</strong> (built into Python) or
        <strong>pytest</strong> (the most popular third-party option) to
        organize many such checks, run them automatically, and get a clear
        pass/fail report:</p>
        <pre><code>import unittest

class TestMath(unittest.TestCase):
    def test_add(self):
        self.assertEqual(add(2, 3), 5)</code></pre>
      `,
      example: { code: `def is_palindrome(s):\n    return s == s[::-1]\n\nassert is_palindrome("racecar") == True\nassert is_palindrome("hello") == False\nprint("All tests passed!")` },
      exercises: [
        {
          prompt: `Write a function <code>is_prime(n)</code> that returns <code>True</code> if <code>n</code> is a prime number (greater than 1, divisible only by 1 and itself), <code>False</code> otherwise. Then write your own <code>assert</code> statements below it to test at least 3 cases before submitting (your asserts aren't graded directly, but the hidden checks are).`,
          starterCode: `def is_prime(n):\n    # your code here\n    pass\n\n# write a few of your own assert statements here to double-check yourself\n`,
          hiddenTests: [
            `assert is_prime(7) == True, "is_prime(7) should be True"`,
            `assert is_prime(1) == False, "is_prime(1) should be False (1 is not prime)"`,
            `assert is_prime(4) == False, "is_prime(4) should be False"`,
            `assert is_prime(2) == True, "is_prime(2) should be True (2 is the smallest prime)"`
          ],
          hints: [
            'if n < 2: return False',
            'for i in range(2, n): if n % i == 0: return False   then return True after the loop.'
          ],
          xp: 25
        }
      ],
      cheatSummary: `<code>assert condition, "message"</code> - the foundation of testing. Frameworks: <code>unittest</code> (built-in), <code>pytest</code> (popular).`
    },

    {
      id: 'a07-packaging-venv',
      title: 'Packaging: pip, venv & micropip',
      estMinutes: 7,
      concept: `
        <p>Real Python projects depend on third-party packages. On your own
        machine you'd manage them like this:</p>
        <pre><code># create an isolated environment per-project
python -m venv .venv
source .venv/bin/activate      # (Windows: .venv\\Scripts\\activate)

pip install requests            # install a package into it
pip freeze > requirements.txt   # record exact versions
pip install -r requirements.txt # reinstall them elsewhere</code></pre>
        <p>A <strong>virtual environment</strong> (<code>venv</code>) keeps
        each project's dependencies separate, so installing one project's
        packages never breaks another's.</p>
        <p>This browser sandbox uses <strong>Pyodide</strong>, which has its
        own installer called <code>micropip</code> for pure-Python packages.
        Try it live below - this really downloads and installs a package
        into your browser tab:</p>
        <pre><code>import micropip
await micropip.install("toolz")
import toolz
print(toolz.take(3, [1, 2, 3, 4, 5]))</code></pre>
      `,
      example: { code: `import micropip\nawait micropip.install("toolz")\nimport toolz\nprint(list(toolz.take(3, [1, 2, 3, 4, 5])))` },
      exercises: [
        {
          prompt: `This lesson is about the concept, not a graded exercise - use the practice box below (same as the example) to try installing a different pure-Python package with <code>micropip</code>, for example <code>"toolz"</code> or <code>"six"</code>, and print something from it. Then write a function <code>venv_command()</code> that simply returns the exact shell command used to create a virtual environment named <code>.venv</code>, so the lesson can be marked complete.`,
          starterCode: `def venv_command():\n    # return the command as a string\n    pass\n`,
          hiddenTests: [`assert venv_command() == "python -m venv .venv", 'venv_command() should return the exact command: python -m venv .venv'`],
          hints: ['return "python -m venv .venv"'],
          xp: 15
        }
      ],
      cheatSummary: `<code>python -m venv .venv</code>, <code>pip install x</code>, <code>pip freeze &gt; requirements.txt</code>. In-browser: <code>await micropip.install("pkg")</code>.`
    },

    {
      id: 'cap1-todo-list',
      title: 'Capstone 1: To-Do List Engine',
      estMinutes: 15,
      concept: `
        <p>Time to combine everything: functions, lists, dicts, and clean
        logic. A real command-line to-do app loops on <code>input()</code>
        forever - but the part worth testing (and the part that's actually
        "the app") is the engine underneath it. You'll build that engine
        here as plain functions operating on a list of task dicts, each
        shaped like <code>{"text": "...", "done": False}</code>.</p>
      `,
      example: { code: `tasks = []\ndef add_task(tasks, text):\n    return tasks + [{"text": text, "done": False}]\n\ntasks = add_task(tasks, "Buy milk")\nprint(tasks)` },
      exercises: [
        {
          prompt: `Implement three functions:<br>
            <code>add_task(tasks, text)</code> → returns a <strong>new</strong> list with a new task dict <code>{"text": text, "done": False}</code> appended.<br>
            <code>complete_task(tasks, index)</code> → returns a new list where the task at <code>index</code> has <code>"done"</code> set to <code>True</code> (other tasks unchanged).<br>
            <code>pending_tasks(tasks)</code> → returns a list of just the <code>text</code> values of tasks that are not done, in order.`,
          starterCode: `def add_task(tasks, text):\n    # your code here\n    pass\n\ndef complete_task(tasks, index):\n    # your code here\n    pass\n\ndef pending_tasks(tasks):\n    # your code here\n    pass\n`,
          hiddenTests: [
            `t = add_task([], "Buy milk")
assert t == [{"text": "Buy milk", "done": False}], "add_task should append a new not-done task"`,
            `t = add_task([{"text": "Buy milk", "done": False}], "Walk dog")
assert len(t) == 2 and t[1]["text"] == "Walk dog", "add_task should keep existing tasks and append the new one"`,
            `t = complete_task([{"text": "Buy milk", "done": False}, {"text": "Walk dog", "done": False}], 0)
assert t[0]["done"] == True and t[1]["done"] == False, "complete_task should mark only the given index as done"`,
            `t = pending_tasks([{"text": "A", "done": True}, {"text": "B", "done": False}, {"text": "C", "done": False}])
assert t == ["B", "C"], 'pending_tasks should return ["B", "C"]'`
          ],
          hints: [
            'add_task: return tasks + [{"text": text, "done": False}]',
            'complete_task: build a new list, copying each task dict, but for the matching index set done=True. A comprehension works well: [dict(t, done=True) if i == index else t for i, t in enumerate(tasks)]',
            'pending_tasks: [t["text"] for t in tasks if not t["done"]]'
          ],
          xp: 35
        }
      ],
      cheatSummary: `Capstone: to-do engine built from lists of dicts + comprehensions.`
    },

    {
      id: 'cap2-guessing-game',
      title: 'Capstone 2: Number Guessing Game',
      estMinutes: 12,
      concept: `
        <p>A classic beginner project - the real version loops with
        <code>input()</code> until the player guesses correctly. Here you'll
        build (and test) the core rule-checking logic that would sit inside
        that loop.</p>
      `,
      example: { code: `def check_guess(secret, guess):\n    if guess < secret:\n        return "too low"\n    if guess > secret:\n        return "too high"\n    return "correct"\n\nprint(check_guess(42, 10))\nprint(check_guess(42, 42))` },
      exercises: [
        {
          prompt: `Implement <code>check_guess(secret, guess)</code> returning <code>"too low"</code>, <code>"too high"</code>, or <code>"correct"</code>. Then implement <code>count_guesses(secret, guesses)</code> that takes a list of guesses (in order) and returns how many it took to reach the correct one (if the list never reaches it, return <code>-1</code>).`,
          starterCode: `def check_guess(secret, guess):\n    # your code here\n    pass\n\ndef count_guesses(secret, guesses):\n    # your code here\n    pass\n`,
          hiddenTests: [
            `assert check_guess(50, 30) == "too low", "30 vs secret 50 should be too low"`,
            `assert check_guess(50, 70) == "too high", "70 vs secret 50 should be too high"`,
            `assert check_guess(50, 50) == "correct", "50 vs secret 50 should be correct"`,
            `assert count_guesses(50, [30, 70, 60, 50]) == 4, "should take 4 guesses to reach 50"`,
            `assert count_guesses(50, [10, 20]) == -1, "should return -1 if the correct guess never appears"`
          ],
          hints: [
            'count_guesses: loop with enumerate starting at 1, return the count as soon as a guess == secret; return -1 if the loop finishes without finding it.'
          ],
          xp: 30
        }
      ],
      cheatSummary: `Capstone: guessing-game rule engine combining conditionals and loops.`
    },

    {
      id: 'cap3-contact-book',
      title: 'Capstone 3: Contact Book',
      estMinutes: 12,
      concept: `
        <p>Dictionaries make a natural contact book: each name maps to their
        details. You'll build add/find/delete operations - the same shape as
        a tiny in-memory database.</p>
      `,
      example: { code: `book = {}\ndef add_contact(book, name, phone):\n    new_book = dict(book)\n    new_book[name] = phone\n    return new_book\n\nbook = add_contact(book, "Ana", "555-1234")\nprint(book)` },
      exercises: [
        {
          prompt: `Implement <code>add_contact(book, name, phone)</code> → returns a <strong>new</strong> dict with <code>name: phone</code> added/updated.
          <code>find_contact(book, name)</code> → returns the phone number, or <code>"Not found"</code> if the name isn't in the book.
          <code>delete_contact(book, name)</code> → returns a new dict without that name (no error if it wasn't there).`,
          starterCode: `def add_contact(book, name, phone):\n    # your code here\n    pass\n\ndef find_contact(book, name):\n    # your code here\n    pass\n\ndef delete_contact(book, name):\n    # your code here\n    pass\n`,
          hiddenTests: [
            `b = add_contact({}, "Ana", "555-1234")
assert b == {"Ana": "555-1234"}, "add_contact should add the new name/phone"`,
            `b = add_contact({"Ana": "555-1234"}, "Ben", "555-5678")
assert b == {"Ana": "555-1234", "Ben": "555-5678"}, "add_contact should keep existing contacts"`,
            `assert find_contact({"Ana": "555-1234"}, "Ana") == "555-1234", "find_contact should return the phone number"`,
            `assert find_contact({"Ana": "555-1234"}, "Zoe") == "Not found", 'find_contact should return "Not found" for a missing name'`,
            `b = delete_contact({"Ana": "555-1234", "Ben": "555-5678"}, "Ana")
assert b == {"Ben": "555-5678"}, "delete_contact should remove only the given name"`
          ],
          hints: [
            'add_contact: new_book = dict(book); new_book[name] = phone; return new_book',
            'find_contact: return book.get(name, "Not found")',
            'delete_contact: new_book = dict(book); new_book.pop(name, None); return new_book'
          ],
          xp: 30
        }
      ],
      cheatSummary: `Capstone: contact book built from dict operations (<code>.get</code>, <code>.pop</code>, copying).`
    },

    {
      id: 'cap4-text-adventure',
      title: 'Capstone 4: Text Adventure Engine',
      estMinutes: 15,
      concept: `
        <p>The final capstone: a tiny text-adventure engine. A real game
        loops reading player commands with <code>input()</code> forever -
        here you'll build the <code>move</code> function that decides where
        a command takes the player, given a map of rooms and their exits.</p>
        <pre><code>rooms = {
    "hall": {"north": "kitchen", "east": "library"},
    "kitchen": {"south": "hall"},
    "library": {"west": "hall"},
}</code></pre>
      `,
      example: { code: `rooms = {\n    "hall": {"north": "kitchen"},\n    "kitchen": {"south": "hall"},\n}\n\ndef move(rooms, current_room, direction):\n    exits = rooms[current_room]\n    return exits.get(direction, current_room)\n\nprint(move(rooms, "hall", "north"))\nprint(move(rooms, "hall", "west"))` },
      exercises: [
        {
          prompt: `Given a <code>rooms</code> map like the example, implement <code>move(rooms, current_room, direction)</code> that returns the room you end up in (the same room if that direction has no exit). Then implement <code>describe_room(rooms, room)</code> that returns a string listing the available directions, sorted alphabetically, like <code>"Exits: east, north"</code> (or <code>"Exits: none"</code> if there are none).`,
          starterCode: `def move(rooms, current_room, direction):\n    # your code here\n    pass\n\ndef describe_room(rooms, room):\n    # your code here\n    pass\n`,
          hiddenTests: [
            `rooms = {"hall": {"north": "kitchen", "east": "library"}, "kitchen": {"south": "hall"}, "library": {"west": "hall"}}
assert move(rooms, "hall", "north") == "kitchen", "moving north from hall should reach kitchen"`,
            `rooms = {"hall": {"north": "kitchen"}}
assert move(rooms, "hall", "west") == "hall", "an invalid direction should keep the player in the same room"`,
            `rooms = {"hall": {"north": "kitchen", "east": "library"}}
assert describe_room(rooms, "hall") == "Exits: east, north", 'describe_room should list sorted exits as "Exits: east, north"'`,
            `rooms = {"vault": {}}
assert describe_room(rooms, "vault") == "Exits: none", 'describe_room should say "Exits: none" for a room with no exits'`
          ],
          hints: [
            'move: return rooms[current_room].get(direction, current_room)',
            'describe_room: exits = sorted(rooms[room].keys()); return "Exits: " + (", ".join(exits) if exits else "none")'
          ],
          xp: 35
        }
      ],
      cheatSummary: `Capstone: adventure-game engine built from nested dicts modeling a map graph.`
    }
  ]
});
