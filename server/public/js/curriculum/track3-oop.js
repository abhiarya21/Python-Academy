window.CURRICULUM_TRACKS = window.CURRICULUM_TRACKS || [];
window.CURRICULUM_TRACKS.push({
  id: 'oop',
  title: 'Track 3 · Object-Oriented Python',
  badgeTitle: 'OOP Architect 🏗️',
  lessons: [
    {
      id: 'o01-classes-init-self',
      title: 'Classes, __init__, and self',
      estMinutes: 8,
      concept: `
        <p>A <strong>class</strong> is a blueprint for creating objects that
        bundle data (<strong>attributes</strong>) and behavior
        (<strong>methods</strong>) together:</p>
        <pre><code>class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def bark(self):
        return f"{self.name} says Woof!"

rex = Dog("Rex", 3)
print(rex.bark())
print(rex.age)</code></pre>
        <p><code>__init__</code> runs automatically when you create an object
        (<code>Dog("Rex", 3)</code>) and sets up its starting attributes.
        <code>self</code> refers to "this particular object" - every method
        takes it as the first parameter, and you use it to read/write that
        object's own attributes.</p>
      `,
      example: { code: `class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def describe(self):\n        return f"({self.x}, {self.y})"\n\np = Point(2, 5)\nprint(p.describe())` },
      exercises: [
        {
          prompt: `Write a class <code>Rectangle</code> with <code>__init__(self, width, height)</code> storing both, and a method <code>area(self)</code> returning <code>width * height</code>.`,
          starterCode: `class Rectangle:\n    def __init__(self, width, height):\n        # your code here\n        pass\n\n    def area(self):\n        # your code here\n        pass\n`,
          hiddenTests: [
            `assert Rectangle(3, 4).area() == 12, "Rectangle(3, 4).area() should be 12"`,
            `assert Rectangle(5, 5).area() == 25, "Rectangle(5, 5).area() should be 25"`
          ],
          hints: [
            'In __init__: self.width = width and self.height = height.',
            'In area: return self.width * self.height'
          ],
          xp: 20
        }
      ],
      cheatSummary: `<code>class C:\\n def __init__(self, ...): self.x = ...</code> - <code>self</code> is the object itself.`
    },

    {
      id: 'o02-class-vs-instance',
      title: 'Class vs Instance Attributes, Static Methods',
      estMinutes: 7,
      concept: `
        <p>An <strong>instance attribute</strong> (set via <code>self.x = ...</code>)
        belongs to one object. A <strong>class attribute</strong> is defined
        directly in the class body and is shared by every instance unless
        overridden:</p>
        <pre><code>class Counter:
    total_created = 0   # class attribute, shared

    def __init__(self):
        Counter.total_created += 1

Counter(); Counter(); Counter()
print(Counter.total_created)   # 3</code></pre>
        <p>A <code>@staticmethod</code> is a method that doesn't need
        <code>self</code> at all - it's just a regular function that lives
        inside the class for organization:</p>
        <pre><code>class MathHelpers:
    @staticmethod
    def double(n):
        return n * 2

print(MathHelpers.double(21))</code></pre>
      `,
      example: { code: `class Circle:\n    pi = 3.14159\n\n    def __init__(self, radius):\n        self.radius = radius\n\n    @staticmethod\n    def unit_circle_area():\n        return Circle.pi\n\nc = Circle(10)\nprint(c.pi * c.radius ** 2)\nprint(Circle.unit_circle_area())` },
      exercises: [
        {
          prompt: `Write a class <code>BankAccount</code> with a class attribute <code>bank_name = "PyBank"</code>, and <code>__init__(self, owner, balance=0)</code> storing both. Add a <code>@staticmethod</code> named <code>is_valid_amount(amount)</code> that returns <code>True</code> if <code>amount > 0</code>.`,
          starterCode: `class BankAccount:\n    bank_name = "PyBank"\n\n    def __init__(self, owner, balance=0):\n        # your code here\n        pass\n\n    @staticmethod\n    def is_valid_amount(amount):\n        # your code here\n        pass\n`,
          hiddenTests: [
            `assert BankAccount.bank_name == "PyBank", 'bank_name should be "PyBank"'`,
            `assert BankAccount("Ana").balance == 0, "default balance should be 0"`,
            `assert BankAccount.is_valid_amount(50) == True, "is_valid_amount(50) should be True"`,
            `assert BankAccount.is_valid_amount(-5) == False, "is_valid_amount(-5) should be False"`
          ],
          hints: [
            'self.owner = owner; self.balance = balance',
            'return amount > 0'
          ],
          xp: 20
        }
      ],
      cheatSummary: `Class attribute: shared across instances. <code>@staticmethod</code>: a plain function namespaced inside a class, no <code>self</code>.`
    },

    {
      id: 'o03-inheritance-polymorphism',
      title: 'Inheritance & Polymorphism',
      estMinutes: 9,
      concept: `
        <p><strong>Inheritance</strong> lets a class reuse and extend another
        class's behavior:</p>
        <pre><code>class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return f"{self.name} makes a sound"

class Cat(Animal):
    def speak(self):   # overrides the parent's method
        return f"{self.name} says Meow"

animals = [Animal("Generic"), Cat("Tom")]
for a in animals:
    print(a.speak())   # each calls its own version - that's polymorphism</code></pre>
        <p><strong>Polymorphism</strong> means different classes can be used
        the same way (here, calling <code>.speak()</code>) while each provides
        its own behavior. Use <code>super().__init__(...)</code> inside a
        child class to call the parent's <code>__init__</code> too.</p>
      `,
      example: { code: `class Shape:\n    def area(self):\n        return 0\n\nclass Square(Shape):\n    def __init__(self, side):\n        self.side = side\n    def area(self):\n        return self.side ** 2\n\nprint(Square(4).area())` },
      exercises: [
        {
          prompt: `Create a base class <code>Employee</code> with <code>__init__(self, name, salary)</code> and a method <code>bonus(self)</code> returning <code>salary * 0.1</code>. Create a subclass <code>Manager(Employee)</code> that overrides <code>bonus(self)</code> to return <code>salary * 0.2</code> instead.`,
          starterCode: `class Employee:\n    def __init__(self, name, salary):\n        # your code here\n        pass\n\n    def bonus(self):\n        # your code here\n        pass\n\nclass Manager(Employee):\n    def bonus(self):\n        # your code here\n        pass\n`,
          hiddenTests: [
            `assert Employee("Ana", 1000).bonus() == 100.0, "Employee bonus should be 10% of salary"`,
            `assert Manager("Ben", 1000).bonus() == 200.0, "Manager bonus should be 20% of salary"`,
            `assert Manager("Ben", 1000).name == "Ben", "Manager should inherit the name attribute from Employee"`
          ],
          hints: [
            'Employee.__init__: self.name = name; self.salary = salary',
            "Manager.bonus can just return self.salary * 0.2 - no need to touch __init__, it inherits Employee's."
          ],
          xp: 25
        }
      ],
      cheatSummary: `<code>class Child(Parent):</code> inherits; override a method by redefining it. <code>super().__init__(...)</code> calls the parent's version.`
    },

    {
      id: 'o04-dunder-methods',
      title: 'Dunder Methods & Operator Overloading',
      estMinutes: 8,
      concept: `
        <p>"Dunder" (double-underscore) methods let your objects work with
        Python's built-in syntax. <code>__str__</code> controls what
        <code>print()</code> shows; <code>__eq__</code> controls <code>==</code>;
        <code>__add__</code> controls <code>+</code>:</p>
        <pre><code>class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __str__(self):
        return f"Vector({self.x}, {self.y})"

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

v = Vector(1, 2) + Vector(3, 4)
print(v)   # Vector(4, 6) - uses __str__</code></pre>
        <p>Without <code>__eq__</code>, two objects with identical data still
        compare as <code>!=</code>, because Python compares identity by
        default - that's exactly what <code>__eq__</code> lets you fix.</p>
      `,
      example: { code: `class Money:\n    def __init__(self, cents):\n        self.cents = cents\n    def __str__(self):\n        return f"\${self.cents / 100:.2f}"\n    def __eq__(self, other):\n        return self.cents == other.cents\n\nprint(Money(150))\nprint(Money(150) == Money(150))` },
      exercises: [
        {
          prompt: `Write a class <code>Fraction</code> with <code>__init__(self, num, den)</code>, <code>__str__(self)</code> returning <code>"num/den"</code> (e.g. <code>"3/4"</code>), and <code>__eq__(self, other)</code> returning <code>True</code> when <code>num == other.num and den == other.den</code>.`,
          starterCode: `class Fraction:\n    def __init__(self, num, den):\n        # your code here\n        pass\n\n    def __str__(self):\n        # your code here\n        pass\n\n    def __eq__(self, other):\n        # your code here\n        pass\n`,
          hiddenTests: [
            `assert str(Fraction(3, 4)) == "3/4", 'str(Fraction(3, 4)) should be "3/4"'`,
            `assert Fraction(1, 2) == Fraction(1, 2), "equal fractions should compare equal"`,
            `assert not (Fraction(1, 2) == Fraction(2, 3)), "different fractions should not compare equal"`
          ],
          hints: [
            'self.num = num; self.den = den',
            'return f"{self.num}/{self.den}"',
            'return self.num == other.num and self.den == other.den'
          ],
          xp: 25
        }
      ],
      cheatSummary: `<code>__str__</code> for print(), <code>__eq__</code> for ==, <code>__add__</code> for +, etc. - "dunder" = double underscore.`
    },

    {
      id: 'o05-iterators-generators',
      title: 'Iterators & Generators',
      estMinutes: 9,
      concept: `
        <p>A <strong>generator function</strong> uses <code>yield</code>
        instead of <code>return</code> to produce a sequence of values
        <strong>one at a time</strong>, pausing between each - much more
        memory-efficient than building a whole list upfront:</p>
        <pre><code>def countdown(n):
    while n > 0:
        yield n
        n -= 1

for num in countdown(3):
    print(num)   # 3, 2, 1</code></pre>
        <p>Calling a generator function doesn't run its body immediately - it
        returns a generator <strong>object</strong> that produces values
        lazily as you iterate over it (or call <code>next()</code> on it).
        A <strong>generator expression</strong> is the comprehension-style
        shorthand: <code>(n * n for n in range(5))</code>.</p>
      `,
      example: { code: `def squares_up_to(n):\n    for i in range(1, n + 1):\n        yield i * i\n\nprint(list(squares_up_to(5)))` },
      exercises: [
        {
          prompt: `Write a generator function <code>evens_up_to(n)</code> that yields every even number from 2 up to and including n (if n is even).`,
          starterCode: `def evens_up_to(n):\n    # use yield inside a loop\n    pass\n`,
          hiddenTests: [
            `assert list(evens_up_to(10)) == [2, 4, 6, 8, 10], "evens_up_to(10) should yield 2,4,6,8,10"`,
            `assert list(evens_up_to(1)) == [], "evens_up_to(1) should yield nothing"`
          ],
          hints: [
            'for i in range(2, n + 1, 2): yield i'
          ],
          xp: 25
        }
      ],
      cheatSummary: `<code>yield</code> makes a function a generator - produces values lazily, one <code>next()</code> at a time.`
    },

    {
      id: 'o06-decorators',
      title: 'Decorators',
      estMinutes: 9,
      concept: `
        <p>A <strong>decorator</strong> is a function that wraps another
        function to add behavior without changing its code. The
        <code>@decorator_name</code> syntax above a function definition
        applies it:</p>
        <pre><code>def shout(func):
    def wrapper(*args, **kwargs):
        result = func(*args, **kwargs)
        return result.upper()
    return wrapper

@shout
def greet(name):
    return f"hello, {name}"

print(greet("ana"))   # HELLO, ANA</code></pre>
        <p><code>@shout</code> above <code>greet</code> is shorthand for
        <code>greet = shout(greet)</code>. The inner <code>wrapper</code>
        function is what actually gets called now, and it calls the original
        function inside itself - that's how it can run code before/after.</p>
      `,
      example: { code: `def logged(func):\n    def wrapper(*args, **kwargs):\n        print(f"Calling {func.__name__}")\n        return func(*args, **kwargs)\n    return wrapper\n\n@logged\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))` },
      exercises: [
        {
          prompt: `Write a decorator <code>double_result</code> that makes the decorated function return double whatever it originally returned. Apply it to a function <code>add(a, b)</code> that returns <code>a + b</code>.`,
          starterCode: `def double_result(func):\n    def wrapper(*args, **kwargs):\n        # your code here\n        pass\n    return wrapper\n\n@double_result\ndef add(a, b):\n    return a + b\n`,
          hiddenTests: [
            `assert add(2, 3) == 10, "add(2, 3) should return double of 5, which is 10"`,
            `assert add(0, 0) == 0, "add(0, 0) should be 0"`
          ],
          hints: [
            'result = func(*args, **kwargs); return result * 2'
          ],
          xp: 25
        }
      ],
      cheatSummary: `<code>@decorator</code> above a function is <code>func = decorator(func)</code> - wraps it to add behavior.`
    },

    {
      id: 'o07-context-managers',
      title: 'Context Managers (with statement)',
      estMinutes: 8,
      concept: `
        <p>You've already used a context manager with <code>with open(...) as f:</code> -
        it guarantees cleanup (closing the file) happens even if an error
        occurs inside the block. You can make your own by defining
        <code>__enter__</code> and <code>__exit__</code>:</p>
        <pre><code>class Timer:
    def __enter__(self):
        print("Starting...")
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        print("Done!")
        return False   # don't suppress exceptions

with Timer():
    print("Doing work")</code></pre>
        <p><code>__enter__</code> runs at the start of the <code>with</code>
        block (its return value is what <code>as x</code> captures);
        <code>__exit__</code> always runs at the end, even after an
        exception.</p>
      `,
      example: { code: `class Announce:\n    def __init__(self, name):\n        self.name = name\n    def __enter__(self):\n        print(f"Entering {self.name}")\n        return self\n    def __exit__(self, *args):\n        print(f"Exiting {self.name}")\n\nwith Announce("demo"):\n    print("inside the block")` },
      exercises: [
        {
          prompt: `Write a context manager class <code>Suppressor</code> whose <code>__enter__</code> returns <code>self</code>, and whose <code>__exit__(self, exc_type, exc_value, traceback)</code> returns <code>True</code> whenever an exception happened (suppressing it), so code below still runs. Also give it <code>self.suppressed = False</code> in <code>__init__</code>, set to <code>True</code> inside <code>__exit__</code> if there was an exception.`,
          starterCode: `class Suppressor:\n    def __init__(self):\n        self.suppressed = False\n\n    def __enter__(self):\n        return self\n\n    def __exit__(self, exc_type, exc_value, traceback):\n        # your code here\n        pass\n`,
          hiddenTests: [
            `s = Suppressor()
with s:
    raise ValueError("boom")
assert s.suppressed == True, "suppressed should be True after an exception was caught"`,
            `s2 = Suppressor()
with s2:
    x = 1 + 1
assert s2.suppressed == False, "suppressed should stay False when no exception happened"`
          ],
          hints: [
            'if exc_type is not None: self.suppressed = True; return True',
            'Remember to return True only when suppressing - otherwise the exception should propagate (return False/None).'
          ],
          xp: 25
        }
      ],
      cheatSummary: `<code>__enter__(self)</code> / <code>__exit__(self, exc_type, exc_value, tb)</code> power the <code>with</code> statement.`
    }
  ]
});
