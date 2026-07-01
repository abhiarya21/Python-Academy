// Thin wrapper around CodeMirror so app.js doesn't need to know its config.
(function () {
  window.makeEditor = function (textareaEl, opts) {
    opts = opts || {};
    const cm = CodeMirror.fromTextArea(textareaEl, {
      mode: 'python',
      theme: 'dracula',
      lineNumbers: true,
      indentUnit: 4,
      tabSize: 4,
      indentWithTabs: false,
      viewportMargin: Infinity,
      extraKeys: {
        Tab: function (cm) {
          cm.replaceSelection('    ', 'end');
        }
      }
    });
    if (opts.value) cm.setValue(opts.value);
    return cm;
  };
})();
