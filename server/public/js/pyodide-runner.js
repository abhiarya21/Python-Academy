// Loads Pyodide (Python-in-WebAssembly) lazily and runs/grades learner code
// entirely client-side - no code is ever sent to a server to execute.
(function () {
  const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/';

  const HARNESS = `
import io, sys, traceback, json

def __run_harness():
    buf = io.StringIO()
    old_stdout = sys.stdout
    sys.stdout = buf
    ns = {}
    error = None
    try:
        exec(__student_code__, ns)
    except Exception as e:
        error = ''.join(traceback.format_exception_only(type(e), e)).strip()
    sys.stdout = old_stdout
    stdout_text = buf.getvalue()
    ns['__stdout__'] = stdout_text

    results = []
    if error is None:
        for t in __tests__:
            try:
                exec(t, ns)
                results.append({'passed': True, 'message': ''})
            except AssertionError as e:
                results.append({'passed': False, 'message': str(e) or 'That check did not pass - try again.'})
            except Exception as e:
                results.append({'passed': False, 'message': type(e).__name__ + ': ' + str(e)})
    return json.dumps({'stdout': stdout_text, 'error': error, 'results': results})

__run_harness()
`;

  let pyodideInstance = null;
  let loadingPromise = null;

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('Failed to load ' + src));
      document.head.appendChild(s);
    });
  }

  async function ensurePyodide(onStatus) {
    if (pyodideInstance) return pyodideInstance;
    if (loadingPromise) return loadingPromise;

    loadingPromise = (async () => {
      if (onStatus) onStatus('Booting up your Python engine (first time only)...');
      await loadScriptOnce(PYODIDE_CDN + 'pyodide.js');
      pyodideInstance = await window.loadPyodide({ indexURL: PYODIDE_CDN });
      if (onStatus) onStatus(null);
      return pyodideInstance;
    })();

    return loadingPromise;
  }

  async function execute(code, tests, onStatus) {
    const pyodide = await ensurePyodide(onStatus);
    pyodide.globals.set('__student_code__', code);
    pyodide.globals.set('__tests__', pyodide.toPy(tests || []));
    const raw = await pyodide.runPythonAsync(HARNESS);
    return JSON.parse(raw);
  }

  window.PyRunner = {
    preload(onStatus) {
      return ensurePyodide(onStatus);
    },
    async run(code, onStatus) {
      const result = await execute(code, [], onStatus);
      return { stdout: result.stdout, error: result.error };
    },
    async runExercise(code, tests, onStatus) {
      return execute(code, tests, onStatus);
    }
  };
})();
