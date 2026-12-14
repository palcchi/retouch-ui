// Self-contained, editable specimens. Setup functions are serialized into standalone previews.
export const componentDemos = [
{
  "id": "button-family",
  "cardHeight": 450,
  "category": "components",
  "title": "Buttons with a clear job",
  "summary": "Compare action hierarchy, loading, disabled, destructive, and reversible button states.",
  "tags": [
    "buttons",
    "primary",
    "loading",
    "disabled",
    "hierarchy"
  ],
  "featured": true,
  "html": "<div class=\"buttons-demo stack\"><div><h2>Button hierarchy</h2><p class=\"muted buttons-intro\">A strong primary. A quieter alternative.</p></div><div class=\"button-specimen\"><span class=\"specimen-label\">HIERARCHY</span><div class=\"row buttons-wrap\"><button class=\"btn btn-primary\" type=\"button\" id=\"button-continue\">Continue <span aria-hidden=\"true\">→</span></button><button class=\"btn\" type=\"button\" id=\"button-preview\">Preview</button><button class=\"button-subtle\" type=\"button\" id=\"button-later\">Maybe later</button></div></div><div class=\"button-specimen\"><span class=\"specimen-label\">WITH A PURPOSE</span><div class=\"row buttons-wrap\"><button class=\"btn\" type=\"button\" id=\"button-save\"><svg viewBox=\"0 0 20 20\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" aria-hidden=\"true\"><path d=\"M5 3h8l3 3v11H4V3Z\"/><path d=\"M7 3v5h6V3M7 17v-6h6v6\"/></svg> Save changes</button><button class=\"btn button-danger\" type=\"button\" id=\"button-remove\">Remove</button><button class=\"button-icon\" type=\"button\" id=\"button-more\" aria-label=\"More options\" aria-expanded=\"false\" aria-controls=\"button-options\">···</button></div></div><div class=\"button-specimen\"><span class=\"specimen-label\">UNAVAILABLE</span><div class=\"row buttons-wrap\"><button class=\"btn\" type=\"button\" disabled aria-describedby=\"button-disabled-reason\">Publish</button><p id=\"button-disabled-reason\" class=\"muted\">Add a title before publishing.</p></div></div><div id=\"button-options\" class=\"button-options panel\" hidden><button class=\"btn btn-small\" id=\"button-density\" type=\"button\" aria-pressed=\"false\">Compact spacing</button><button class=\"btn btn-small\" id=\"button-reset\" type=\"button\">Reset states</button></div><p id=\"button-result\" class=\"button-result\" role=\"status\">Try an action to see its response.</p></div>",
  "css": ".buttons-demo{max-width:580px;margin:auto;gap:22px}.buttons-demo h2{font-size:26px;letter-spacing:-.7px;margin:7px 0}.buttons-intro{font-size:12px;margin:9px 0 0}.button-specimen{padding-top:18px;border-top:1px solid var(--line)}.specimen-label{display:block;font-size:9px;font-weight:600;letter-spacing:1.3px;color:var(--muted);margin-bottom:13px}.buttons-wrap{gap:10px;flex-wrap:wrap}.buttons-wrap .btn{display:inline-flex;align-items:center;gap:8px}.button-subtle{border:0;border-radius:8px;background:none;min-height:44px;padding:10px 13px;color:var(--muted);font-size:12px;cursor:pointer}.button-subtle:hover{background:var(--surface-2);color:var(--ink)}.button-danger{color:var(--danger)!important;border-color:color-mix(in srgb,var(--danger) 25%,var(--line))!important}.button-icon{border:1px solid var(--line);background:var(--surface);color:var(--ink);width:44px;height:44px;border-radius:10px;font-size:23px;cursor:pointer}.buttons-wrap p{font-size:11px;line-height:1.5;flex:1;min-width:120px}.buttons-demo button:disabled{opacity:.45;cursor:not-allowed}.button-options{display:flex;flex-wrap:wrap;gap:8px;padding:12px}.buttons-demo.is-compact .buttons-wrap{gap:5px}.buttons-demo.is-compact .button-specimen{padding-top:10px}.button-result{font-size:11px;color:var(--accent);line-height:1.5;min-height:32px;margin:0}.buttons-demo button[aria-busy=\"true\"]{cursor:progress}html[data-compact=\"true\"] .buttons-intro{display:none}html[data-compact=\"true\"] .buttons-demo{gap:12px}html[data-compact=\"true\"] .buttons-demo h2{font-size:21px}html[data-compact=\"true\"] .button-specimen{padding-top:12px}html[data-compact=\"true\"] .buttons-wrap{gap:6px}html[data-compact=\"true\"] .buttons-wrap .btn{padding:8px 10px;font-size:11px}.buttons-demo h2,.form-demo h2,.selection-demo h2,.tabs-demo h2,.disclosure-demo h2,.dialog-workspace h2,.table-heading h2,.command-card h2{font-size:18px!important;line-height:1.3;letter-spacing:-.3px;font-weight:550;margin:0 0 16px}.buttons-intro,.form-intro,.command-top,.command-palette,.workspace-monogram,.tab-project-icon{display:none!important}.dialog-workspace{padding:12px 0!important;background:transparent!important;border:0!important;box-shadow:none!important}.command-card{padding:18px 0!important;border-width:1px 0!important;border-radius:0!important;box-shadow:none!important}.example-tabpanel{border-radius:6px!important}.appearance-thumb{border-radius:5px!important}.light-thumb{background:#fafafa!important}.dark-thumb{background:#27272a!important}.system-thumb{background:linear-gradient(90deg,#fafafa 50%,#27272a 50%)!important}.workspace-dialog::backdrop,.command-dialog::backdrop{background:#0005;backdrop-filter:none}.form-demo,.buttons-demo,.selection-demo,.tabs-demo,.disclosure-demo,.dialog-demo,.table-demo,.command-demo{max-width:560px}.disclosure-demo>h2{margin-bottom:24px}.dialog-openers{justify-content:flex-start}.button-specimen{padding-block:14px}.button-result,.form-success,.selection-result,.dialog-result,.command-status,.table-note{font-size:12px!important}" + `
.button-specimen { border-radius:4px; }
.specimen-label { letter-spacing:.12em;text-transform:uppercase; }
.buttons-wrap .btn:active { translate:0 2px; }
`,
  "setup": function () {
      const result = $('#button-result');
      $('#button-continue').addEventListener('click', () => { result.textContent = 'Next step selected. This example stays on the same page.'; });
      $('#button-preview').addEventListener('click', () => { result.textContent = 'Preview is ready: buttons share the same height, spacing, and focus treatment.'; });
      $('#button-later').addEventListener('click', () => { result.textContent = 'Deferred. Your current choices remain available.'; });
      $('#button-more').addEventListener('click', () => {
        const options = $('#button-options'); options.hidden = !options.hidden;
        $('#button-more').setAttribute('aria-expanded', String(!options.hidden));
        result.textContent = options.hidden ? 'Additional options closed.' : 'Additional options opened below.';
      });
      $('#button-density').addEventListener('click', () => {
        const dense = $('.buttons-demo').classList.toggle('is-compact');
        $('#button-density').setAttribute('aria-pressed', String(dense));
        result.textContent = dense ? 'Compact spacing applied to this specimen.' : 'Comfortable spacing restored.';
      });
      let removal = false;
      $('#button-remove').addEventListener('click', () => {
        removal = !removal;
        $('#button-remove').textContent = removal ? 'Undo removal' : 'Remove';
        result.textContent = removal ? 'Example item removed. Undo is available on the same button.' : 'Example item restored.';
      });
      const save = $('#button-save');
      let timer;
      save.addEventListener('click', () => {
        clearTimeout(timer);
        save.disabled = true;
        save.setAttribute('aria-busy', 'true');
        save.textContent = 'Saving…';
        result.textContent = 'Simulating a save. No server request is sent.';
        timer = setTimeout(() => {
          save.disabled = false;
          save.removeAttribute('aria-busy');
          save.textContent = '✓ Saved';
          result.textContent = 'Saved in this example. You can try again.';
        }, 850);
      });
      $('#button-reset').addEventListener('click', () => {
        clearTimeout(timer); removal = false;
        $('#button-remove').textContent = 'Remove'; save.disabled = false; save.removeAttribute('aria-busy'); save.textContent = 'Save changes';
        $('.buttons-demo').classList.remove('is-compact'); $('#button-density').setAttribute('aria-pressed', 'false');
        result.textContent = 'Button states and spacing restored.';
      });
      window.addEventListener('pagehide', () => clearTimeout(timer), { once: true });
    },
  "usage": "Choose button prominence from the importance of the action. Use specific labels, preserve a visible focus state, explain unavailable actions, and provide feedback for actual results. All changes in this specimen remain local.",
  "steps": [
    "Try Continue, Preview, and Maybe later.",
    "Save changes and inspect its pending and completed states.",
    "Open More options and reset the example states."
  ],
  "accessibility": [
    "Native buttons support keyboard operation.",
    "Loading, disabled, destructive, and toggle states include understandable text.",
    "The unavailable Publish action has an explanation."
  ],
  "performance": [
    "Small local state and bounded feedback; no network request."
  ],
  "principles": [
    {
      "title": "One clear priority",
      "body": "The primary action should be easy to identify without making every button visually loud."
    },
    {
      "title": "Feedback follows the action",
      "body": "A changed label or status should correspond to a real local state transition."
    }
  ],
  "related": [
    "micro-feedback",
    "validation-recovery"
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/"
  ]
},
{
  "id": "form-fields",
  "cardHeight": 570,
  "category": "components",
  "title": "Forms that help you finish",
  "summary": "Complete a labeled form, reveal a password, and recover from specific validation errors.",
  "tags": [
    "form",
    "input",
    "validation",
    "password",
    "error"
  ],
  "featured": true,
  "html": "<div class=\"form-demo\"><h2>Create a profile</h2><p class=\"muted form-intro\">Create a profile in this local example.</p><div id=\"form-summary\" class=\"form-summary\" hidden tabindex=\"-1\" role=\"alert\"></div><form id=\"profile-form\" novalidate><div class=\"form-field\"><label for=\"profile-name\">Your name</label><input id=\"profile-name\" name=\"name\" type=\"text\" autocomplete=\"name\" placeholder=\"Alex Morgan\" required minlength=\"2\" aria-describedby=\"profile-name-help profile-name-error\"><small id=\"profile-name-help\">At least 2 characters.</small><p id=\"profile-name-error\" class=\"field-error\" hidden></p></div><div class=\"form-field\"><label for=\"profile-email\">Email address</label><input id=\"profile-email\" name=\"email\" type=\"email\" autocomplete=\"email\" placeholder=\"alex@example.com\" required aria-describedby=\"profile-email-help profile-email-error\"><small id=\"profile-email-help\">Used only for validation in this example.</small><p id=\"profile-email-error\" class=\"field-error\" hidden></p></div><div class=\"form-field\"><label for=\"profile-password\">Password</label><div class=\"password-wrap\"><input id=\"profile-password\" name=\"password\" type=\"password\" autocomplete=\"new-password\" minlength=\"8\" required aria-describedby=\"profile-password-help profile-password-error\"><button id=\"password-toggle\" type=\"button\" aria-label=\"Show password\" aria-pressed=\"false\">Show</button></div><small id=\"profile-password-help\">Use at least 8 characters. Do not enter a real password.</small><p id=\"profile-password-error\" class=\"field-error\" hidden></p></div><button class=\"btn btn-primary form-submit\" type=\"submit\">Create example profile <span aria-hidden=\"true\">→</span></button></form><p id=\"form-success\" class=\"form-success\" role=\"status\"></p></div>",
  "css": ".form-demo{max-width:390px;margin:auto}.form-demo h2{font-size:27px;letter-spacing:-.8px;margin:9px 0}.form-intro{font-size:12px;margin:9px 0 23px}.form-field{display:grid;gap:7px;margin-bottom:18px}.form-field label{font-size:12px;font-weight:600}.form-field input{width:100%;min-width:0;min-height:44px;padding:11px 13px;border:1px solid var(--line);border-radius:9px;background:var(--surface);color:var(--ink);font-size:13px}.form-field input::placeholder{color:var(--muted);opacity:.8}.form-field input[aria-invalid=\"true\"]{border-color:var(--danger);box-shadow:0 0 0 2px color-mix(in srgb,var(--danger) 12%,transparent)}.form-field small{font-size:10px;color:var(--muted);line-height:1.5}.field-error{font-size:11px;color:var(--danger);margin:0;line-height:1.5}.password-wrap{display:flex;border:1px solid var(--line);border-radius:9px;background:var(--surface);overflow:hidden}#profile-password{border:0;border-radius:0;flex:1}.password-wrap button{min-width:53px;border:0;background:transparent;font-size:11px;color:var(--muted);cursor:pointer}.password-wrap:focus-within{outline:2px solid var(--accent);outline-offset:2px}.password-wrap input:focus-visible{outline:0}.form-submit{width:100%;display:flex;justify-content:center;gap:12px}.form-summary{border:1px solid color-mix(in srgb,var(--danger) 35%,var(--line));border-radius:9px;padding:13px;margin-bottom:18px;font-size:12px;color:var(--danger);line-height:1.6}.form-summary ul{margin:6px 0 0;padding-left:17px}.form-summary a{color:inherit}.form-success{font-size:12px;line-height:1.5;color:var(--accent);margin:16px 0 0;min-height:18px}[hidden]{display:none!important}html[data-compact=\"true\"] .form-intro{display:none}html[data-compact=\"true\"] .form-demo h2{font-size:21px;margin-bottom:15px}html[data-compact=\"true\"] .form-field{margin-bottom:12px}.buttons-demo h2,.form-demo h2,.selection-demo h2,.tabs-demo h2,.disclosure-demo h2,.dialog-workspace h2,.table-heading h2,.command-card h2{font-size:18px!important;line-height:1.3;letter-spacing:-.3px;font-weight:550;margin:0 0 16px}.buttons-intro,.form-intro,.command-top,.command-palette,.workspace-monogram,.tab-project-icon{display:none!important}.dialog-workspace{padding:12px 0!important;background:transparent!important;border:0!important;box-shadow:none!important}.command-card{padding:18px 0!important;border-width:1px 0!important;border-radius:0!important;box-shadow:none!important}.example-tabpanel{border-radius:6px!important}.appearance-thumb{border-radius:5px!important}.light-thumb{background:#fafafa!important}.dark-thumb{background:#27272a!important}.system-thumb{background:linear-gradient(90deg,#fafafa 50%,#27272a 50%)!important}.workspace-dialog::backdrop,.command-dialog::backdrop{background:#0005;backdrop-filter:none}.form-demo,.buttons-demo,.selection-demo,.tabs-demo,.disclosure-demo,.dialog-demo,.table-demo,.command-demo{max-width:560px}.disclosure-demo>h2{margin-bottom:24px}.dialog-openers{justify-content:flex-start}.button-specimen{padding-block:14px}.button-result,.form-success,.selection-result,.dialog-result,.command-status,.table-note{font-size:12px!important}" + `
.form-demo { border-radius:5px; }
.form-field:focus-within { box-shadow:-2px 0 0 currentColor;padding-inline-start:7px; }
.form-summary { border-radius:3px; }
`,
  "setup": function () {
      const form = $('#profile-form');
      const fields = [$('#profile-name'), $('#profile-email'), $('#profile-password')];
      let attempted = false;
      const validate = input => {
        let message = '';
        if (!input.value.trim()) message = 'Please fill in ' + (input.name === 'name' ? 'your name.' : input.name === 'email' ? 'your email address.' : 'a demo password.');
        else if (input.name === 'name' && input.value.trim().length < 2) message = 'Use at least 2 characters for your name.';
        else if (input.name === 'email' && input.validity.typeMismatch) message = 'Use an email address such as alex@example.com.';
        else if (input.name === 'password' && input.value.length < 8) message = 'Use at least 8 characters for this demo password.';
        input.setAttribute('aria-invalid', String(Boolean(message)));
        const error = $('#' + input.id + '-error');
        error.textContent = message;
        error.hidden = !message;
        return message;
      };
      fields.forEach(input => input.addEventListener('input', () => {
        if (attempted) validate(input);
        $('#form-success').textContent = '';
        $('#form-summary').hidden = true;
      }));
      $('#password-toggle').addEventListener('click', () => {
        const password = $('#profile-password');
        const show = password.type === 'password';
        password.type = show ? 'text' : 'password';
        $('#password-toggle').textContent = show ? 'Hide' : 'Show';
        $('#password-toggle').setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        $('#password-toggle').setAttribute('aria-pressed', String(show));
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        attempted = true;
        const errors = fields.map(input => ({ input, message: validate(input) })).filter(item => item.message);
        const summary = $('#form-summary');
        summary.replaceChildren();
        if (errors.length) {
          const heading = document.createElement('strong');
          heading.textContent = 'A few things need your attention.';
          const list = document.createElement('ul');
          errors.forEach(({ input, message }) => {
            const li = document.createElement('li');
            const link = document.createElement('a');
            link.href = '#' + input.id;
            link.textContent = message;
            link.addEventListener('click', e => { e.preventDefault(); input.focus(); });
            li.append(link); list.append(li);
          });
          summary.append(heading, list);
          summary.hidden = false;
          summary.focus();
          $('#form-success').textContent = '';
        } else {
          summary.hidden = true;
          $('#form-success').textContent = 'Profile validated for ' + fields[0].value.trim() + '. This demo has not created an account or sent your data.';
        }
      });
    },
  "usage": "Keep labels visible and connect helper text and errors to their fields. Preserve entered values after validation and focus the relevant correction. This form validates an example profile locally; it does not create an account or send credentials.",
  "steps": [
    "Submit the empty form and inspect the summary and inline errors.",
    "Enter a name, valid email, and an example password of at least 8 characters.",
    "Toggle password visibility and submit the corrected form."
  ],
  "accessibility": [
    "Native labels, autocomplete attributes, required states, and linked error text.",
    "An error summary provides a focus target and field navigation.",
    "Password visibility is an explicit button with a state."
  ],
  "performance": [
    "Validation runs locally on a small form.",
    "No profile or password data is sent to a server."
  ],
  "principles": [
    {
      "title": "Help people finish",
      "body": "Explain what is needed, preserve useful input, and make the next correction clear."
    }
  ],
  "related": [
    "validation-recovery",
    "onboarding-flow"
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://www.w3.org/WAI/tutorials/forms/validation/"
  ]
},
{
  "id": "selection-controls",
  "cardHeight": 530,
  "category": "components",
  "title": "A choice, made clear",
  "summary": "Use radio choices, a switch, a checkbox, and a native select for different decisions.",
  "tags": [
    "checkbox",
    "radio",
    "switch",
    "select",
    "settings"
  ],
  "html": "<form class=\"selection-demo stack\" id=\"selection-form\"><div><h2>Preferences</h2></div><fieldset class=\"selection-fieldset\"><legend>Appearance</legend><div class=\"selection-radio-row\"><label><input type=\"radio\" name=\"appearance\" value=\"Light\" checked><span class=\"appearance-thumb light-thumb\" aria-hidden=\"true\"><i></i><i></i></span><span>Light</span></label><label><input type=\"radio\" name=\"appearance\" value=\"Dark\"><span class=\"appearance-thumb dark-thumb\" aria-hidden=\"true\"><i></i><i></i></span><span>Dark</span></label><label><input type=\"radio\" name=\"appearance\" value=\"System\"><span class=\"appearance-thumb system-thumb\" aria-hidden=\"true\"><i></i><i></i></span><span>System</span></label></div></fieldset><div class=\"selection-divider\"></div><label class=\"selection-switch\"><span><strong>Quiet hours</strong><small>Keep notifications out of your focus time.</small></span><input id=\"quiet-switch\" type=\"checkbox\" role=\"switch\" checked><span class=\"switch-track\" aria-hidden=\"true\"></span></label><label class=\"selection-checkbox\"><input id=\"digest-check\" type=\"checkbox\" checked><span>Send a weekly summary</span></label><div class=\"selection-select\"><label for=\"selection-language\">Workspace language</label><select id=\"selection-language\"><option>English</option><option>Indonesian</option><option>Japanese</option></select></div><p class=\"selection-result muted\" role=\"status\" id=\"selection-result\">Light · Quiet hours on · Weekly summary on · English</p><button type=\"reset\" class=\"btn btn-small selection-reset\">Reset preferences</button></form>",
  "css": ".selection-demo{max-width:430px;margin:auto;gap:18px}.selection-demo h2{font-size:25px;margin:7px 0;letter-spacing:-.7px}.selection-fieldset{border:0;margin:0;padding:0;min-width:0}.selection-fieldset legend{font-size:12px;font-weight:600;margin-bottom:12px}.selection-radio-row{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.selection-radio-row label{position:relative;display:grid;gap:8px;text-align:center;font-size:11px;cursor:pointer}.selection-radio-row input{position:absolute;opacity:0;width:1px;height:1px}.appearance-thumb{height:68px;border:1px solid var(--line);border-radius:9px;display:flex;flex-direction:column;justify-content:center;padding:13px;gap:7px;background:#f7f8f4;outline-offset:3px}.appearance-thumb i{display:block;height:7px;width:80%;background:#d9ddd4;border-radius:3px}.appearance-thumb i:last-child{width:55%}.dark-thumb{background:#252b28;border-color:#404840}.dark-thumb i{background:#58635b}.system-thumb{background:linear-gradient(90deg,#f7f8f4 50%,#252b28 50%)}.selection-radio-row input:checked+.appearance-thumb{outline:2px solid var(--accent)}.selection-radio-row input:focus-visible+.appearance-thumb{outline:3px solid var(--accent);outline-offset:5px}.selection-divider{height:1px;background:var(--line)}.selection-switch{display:flex;gap:15px;align-items:center;cursor:pointer;position:relative;min-height:44px}.selection-switch>span:first-child{flex:1}.selection-switch strong{font-size:12px;display:block}.selection-switch small{font-size:10px;color:var(--muted);display:block;margin-top:5px;line-height:1.5}.selection-switch input{position:absolute;right:0;opacity:0;width:42px;height:44px}.switch-track{width:42px;height:25px;background:var(--line);border-radius:20px;padding:3px;display:block}.switch-track:before{content:'';display:block;width:19px;height:19px;background:white;border-radius:50%;box-shadow:0 1px 3px #0002;transform:translateX(0)}.selection-switch input:checked+.switch-track{background:var(--accent)}.selection-switch input:checked+.switch-track:before{transform:translateX(17px)}.selection-switch input:focus-visible+.switch-track{outline:2px solid var(--accent);outline-offset:4px}.selection-checkbox{display:flex;align-items:center;gap:9px;min-height:44px;font-size:12px;cursor:pointer}.selection-checkbox input{accent-color:var(--accent);width:17px;height:17px;min-height:0}.selection-select{display:grid;gap:8px}.selection-select label{font-size:12px;font-weight:600}.selection-select select{min-height:44px;width:100%;background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:10px;color:var(--ink)}.selection-result{font-size:10px;line-height:1.6;margin:0}.selection-reset{justify-self:start}html[data-compact=\"true\"] .selection-demo{gap:14px}html[data-compact=\"true\"] .selection-demo h2{font-size:21px}html[data-compact=\"true\"] .appearance-thumb{height:50px}.buttons-demo h2,.form-demo h2,.selection-demo h2,.tabs-demo h2,.disclosure-demo h2,.dialog-workspace h2,.table-heading h2,.command-card h2{font-size:18px!important;line-height:1.3;letter-spacing:-.3px;font-weight:550;margin:0 0 16px}.buttons-intro,.form-intro,.command-top,.command-palette,.workspace-monogram,.tab-project-icon{display:none!important}.dialog-workspace{padding:12px 0!important;background:transparent!important;border:0!important;box-shadow:none!important}.command-card{padding:18px 0!important;border-width:1px 0!important;border-radius:0!important;box-shadow:none!important}.example-tabpanel{border-radius:6px!important}.appearance-thumb{border-radius:5px!important}.light-thumb{background:#fafafa!important}.dark-thumb{background:#27272a!important}.system-thumb{background:linear-gradient(90deg,#fafafa 50%,#27272a 50%)!important}.workspace-dialog::backdrop,.command-dialog::backdrop{background:#0005;backdrop-filter:none}.form-demo,.buttons-demo,.selection-demo,.tabs-demo,.disclosure-demo,.dialog-demo,.table-demo,.command-demo{max-width:560px}.disclosure-demo>h2{margin-bottom:24px}.dialog-openers{justify-content:flex-start}.button-specimen{padding-block:14px}.button-result,.form-success,.selection-result,.dialog-result,.command-status,.table-note{font-size:12px!important}" + `
.selection-fieldset { border-radius:3px; }
.appearance-thumb { border-radius:4px; }
.selection-radio-row label:has(input:checked) { outline:1px solid currentColor;outline-offset:2px; }
`,
  "setup": function () {
      const form = $('#selection-form');
      const describe = () => {
        const appearance = form.querySelector('input[name="appearance"]:checked').value;
        $('#selection-result').textContent = appearance + ' · Quiet hours ' + ($('#quiet-switch').checked ? 'on' : 'off') + ' · Weekly summary ' + ($('#digest-check').checked ? 'on' : 'off') + ' · ' + $('#selection-language').value;
      };
      form.addEventListener('change', describe);
      form.addEventListener('submit', event => event.preventDefault());
      form.addEventListener('reset', () => setTimeout(describe, 0));
    },
  "usage": "Choose the control from the kind of decision: one option from a set, an immediate boolean setting, an independent choice, or a compact list. The specimen keeps native keyboard behavior and displays a readable summary of its current state.",
  "steps": [
    "Choose Light, Dark, or System.",
    "Change Quiet hours and Weekly summary independently.",
    "Select a language and reset the preferences."
  ],
  "accessibility": [
    "Radio groups have a legend and labels.",
    "The switch retains a native checkbox with role=switch.",
    "The summary communicates state in text."
  ],
  "performance": [
    "A few local values update on change events without polling."
  ],
  "principles": [
    {
      "title": "Match the decision",
      "body": "Different selection semantics should remain clear even when controls share a visual system."
    }
  ],
  "related": [
    "settings-layout",
    "theme-system"
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://www.w3.org/WAI/ARIA/apg/patterns/switch/"
  ]
},
{
  "id": "tabs-segments",
  "cardHeight": 420,
  "category": "components",
  "title": "One space, related views",
  "summary": "Switch related panels with a clear active state and complete tab keyboard behavior.",
  "tags": [
    "tabs",
    "segmented control",
    "keyboard",
    "roving tabindex"
  ],
  "html": "<div class=\"tabs-demo stack\"><div><h2>Project information</h2></div><div class=\"example-tablist\" role=\"tablist\" aria-label=\"Project information\"><span class=\"tab-indicator\" aria-hidden=\"true\"></span><button id=\"tab-summary\" type=\"button\" role=\"tab\" aria-controls=\"panel-summary\" aria-selected=\"true\" tabindex=\"0\">Summary</button><button id=\"tab-files\" type=\"button\" role=\"tab\" aria-controls=\"panel-files\" aria-selected=\"false\" tabindex=\"-1\">Files <span>3</span></button><button id=\"tab-activity\" type=\"button\" role=\"tab\" aria-controls=\"panel-activity\" aria-selected=\"false\" tabindex=\"-1\">Activity</button></div><section id=\"panel-summary\" class=\"example-tabpanel\" role=\"tabpanel\" aria-labelledby=\"tab-summary\" tabindex=\"0\"><div class=\"tab-project-icon\" aria-hidden=\"true\">r.</div><h3>Retouch Design System</h3><p class=\"muted\">A shared language for thoughtful interfaces. Built from the foundations up.</p><div class=\"tab-metadata\"><div><small>STATUS</small><span><i aria-hidden=\"true\"></i> In progress</span></div><div><small>UPDATED</small><span>Today</span></div></div></section><section id=\"panel-files\" class=\"example-tabpanel\" role=\"tabpanel\" aria-labelledby=\"tab-files\" tabindex=\"0\" hidden><h3>Project files</h3><ul class=\"tab-files\"><li><span aria-hidden=\"true\">↳</span><div><strong>foundations.css</strong><small>Semantic tokens · 4 KB</small></div><span>CSS</span></li><li><span aria-hidden=\"true\">↳</span><div><strong>motion.js</strong><small>Purposeful interactions · 8 KB</small></div><span>JS</span></li><li><span aria-hidden=\"true\">↳</span><div><strong>guidelines.md</strong><small>Design decisions · 3 KB</small></div><span>MD</span></li></ul><p class=\"muted tab-footnote\">Illustrative project files in this example.</p></section><section id=\"panel-activity\" class=\"example-tabpanel\" role=\"tabpanel\" aria-labelledby=\"tab-activity\" tabindex=\"0\" hidden><h3>Activity</h3><ol class=\"tab-activity\"><li><strong>Refined the type scale</strong><span>Today, 10:24</span></li><li><strong>Added reduced-motion alternatives</strong><span>Yesterday, 16:10</span></li><li><strong>Defined semantic color roles</strong><span>Monday, 09:15</span></li></ol></section><p class=\"muted tabs-tip\">Tip: use ← →, Home, and End when a tab is focused.</p></div>",
  "css": ".tabs-demo{max-width:530px;margin:auto;gap:20px}.tabs-demo h2{font-size:25px;margin:7px 0;letter-spacing:-.7px}.example-tablist{display:flex;position:relative;padding:4px;gap:3px;background:var(--surface-2);border-radius:11px;border:1px solid var(--line)}.example-tablist button{flex:1;min-width:0;min-height:40px;padding:8px 10px;background:none;border:0;border-radius:8px;position:relative;color:var(--muted);font-size:12px;cursor:pointer;z-index:1}.example-tablist button[aria-selected=\"true\"]{color:var(--ink);font-weight:600}.example-tablist button span{font-size:9px;padding:2px 5px;border-radius:4px;background:var(--line);margin-left:4px}.tab-indicator{position:absolute;top:4px;left:0;height:40px;background:var(--surface);border-radius:8px;box-shadow:0 2px 5px #00000008}.example-tabpanel{padding:20px;border:1px solid var(--line);border-radius:12px;min-height:245px;background:var(--surface)}.example-tabpanel[hidden]{display:none}.tab-project-icon{width:45px;height:45px;background:var(--accent-soft);color:var(--accent);border-radius:12px;display:grid;place-items:center;font-size:22px;letter-spacing:-2px;font-weight:650}.example-tabpanel h3{font-size:18px;letter-spacing:-.4px;margin:16px 0 8px}.example-tabpanel p{font-size:12px;line-height:1.65;margin:0}.tab-metadata{display:flex;gap:38px;margin-top:22px}.tab-metadata>div{display:grid;gap:8px}.tab-metadata small{font-size:8px;color:var(--muted);letter-spacing:1px}.tab-metadata span{font-size:11px;display:flex;align-items:center;gap:6px}.tab-metadata i{width:6px;height:6px;background:var(--accent);border-radius:50%}.tab-files{padding:0;list-style:none;margin:18px 0}.tab-files li{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}.tab-files li>div{flex:1}.tab-files strong{display:block;font-size:11px}.tab-files small{display:block;font-size:9px;color:var(--muted);margin-top:4px}.tab-files li>span:last-child{font-size:9px;color:var(--muted)}.tab-footnote{font-size:10px!important}.tab-activity{padding-left:18px;display:grid;gap:22px;font-size:11px;margin-top:23px}.tab-activity span{display:block;font-size:10px;color:var(--muted);margin-top:5px}.tabs-tip{font-size:10px;margin:0}html[data-compact=\"true\"] .tabs-tip,html[data-compact=\"true\"] .tab-metadata{display:none}html[data-compact=\"true\"] .tabs-demo{gap:12px}html[data-compact=\"true\"] .tabs-demo h2{font-size:20px}html[data-compact=\"true\"] .example-tabpanel{min-height:0;padding:14px}html[data-compact=\"true\"] .example-tabpanel h3{margin-top:0;font-size:15px}html[data-compact=\"true\"] .tab-project-icon{display:none}.buttons-demo h2,.form-demo h2,.selection-demo h2,.tabs-demo h2,.disclosure-demo h2,.dialog-workspace h2,.table-heading h2,.command-card h2{font-size:18px!important;line-height:1.3;letter-spacing:-.3px;font-weight:550;margin:0 0 16px}.buttons-intro,.form-intro,.command-top,.command-palette,.workspace-monogram,.tab-project-icon{display:none!important}.dialog-workspace{padding:12px 0!important;background:transparent!important;border:0!important;box-shadow:none!important}.command-card{padding:18px 0!important;border-width:1px 0!important;border-radius:0!important;box-shadow:none!important}.example-tabpanel{border-radius:6px!important}.appearance-thumb{border-radius:5px!important}.light-thumb{background:#fafafa!important}.dark-thumb{background:#27272a!important}.system-thumb{background:linear-gradient(90deg,#fafafa 50%,#27272a 50%)!important}.workspace-dialog::backdrop,.command-dialog::backdrop{background:#0005;backdrop-filter:none}.form-demo,.buttons-demo,.selection-demo,.tabs-demo,.disclosure-demo,.dialog-demo,.table-demo,.command-demo{max-width:560px}.disclosure-demo>h2{margin-bottom:24px}.dialog-openers{justify-content:flex-start}.button-specimen{padding-block:14px}.button-result,.form-success,.selection-result,.dialog-result,.command-status,.table-note{font-size:12px!important}" + `
.example-tabpanel { border-radius:3px;border-block-start:1px solid var(--line); }
.example-tablist { font-weight:550; }
.tab-project-icon { transform:rotate(-6deg); }
`,
  "setup": function () {
      const tabs = $$('.example-tablist [role="tab"]');
      const indicator = $('.tab-indicator');
      let active = 0;
      let movement;
      const positionIndicator = (useMotion = false) => {
        const tab = tabs[active];
        const previous = { transform: indicator.style.transform || 'translateX(4px)', width: indicator.style.width || tab.offsetWidth + 'px' };
        const next = { transform: `translateX(${tab.offsetLeft}px)`, width: tab.offsetWidth + 'px' };
        movement?.cancel();
        Object.assign(indicator.style, next);
        if (useMotion) movement = animate(indicator, [previous, next], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' });
      };
      const select = (index, focus = false) => {
        active = index;
        tabs.forEach((tab, i) => {
          tab.tabIndex = i === index ? 0 : -1;
          tab.setAttribute('aria-selected', String(i === index));
          $('#' + tab.getAttribute('aria-controls')).hidden = i !== index;
        });
        positionIndicator(true);
        if (focus) tabs[index].focus();
      };
      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => select(index));
        tab.addEventListener('keydown', event => {
          let next = index;
          if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
          else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
          else if (event.key === 'Home') next = 0;
          else if (event.key === 'End') next = tabs.length - 1;
          else return;
          event.preventDefault(); select(next, true);
        });
      });
      positionIndicator();
      if (typeof ResizeObserver === 'function') {
        const observer = new ResizeObserver(() => positionIndicator());
        observer.observe($('.example-tablist'));
        window.addEventListener('pagehide', () => observer.disconnect(), { once: true });
      }
    },
  "usage": "Use tabs for peer views in one context. Preserve the relationship between each tab and its panel, use a roving tabindex, and move the indicator without making the content depend on animation. These illustrative project panels remain local.",
  "steps": [
    "Switch between Summary, Files, and Activity.",
    "Focus a tab and use Left/Right, Home, and End.",
    "Try reduced motion and verify that selection still works."
  ],
  "accessibility": [
    "Tablist, tab, and tabpanel roles have matching ID relationships.",
    "Selected state and roving tabindex are updated together.",
    "Arrow keys and Home/End support predictable navigation."
  ],
  "performance": [
    "Three local panels require no request or expensive search.",
    "Indicator motion is bounded and supports reduced motion."
  ],
  "principles": [
    {
      "title": "One context, peer views",
      "body": "Tabs organize related information without changing the meaning of the surrounding workspace."
    }
  ],
  "related": [
    "selection-controls",
    "page-transition"
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/"
  ]
},
{
  "id": "disclosure",
  "cardHeight": 470,
  "category": "components",
  "title": "More, when you need it",
  "summary": "Reveal supporting information through native expandable sections.",
  "tags": [
    "accordion",
    "details",
    "disclosure",
    "progressive"
  ],
  "html": "<div class=\"disclosure-demo\"><h2>Frequently asked questions</h2><div class=\"disclosure-list\"><details open><summary><span><small>01</small>What belongs in a design system?</span><span class=\"disclosure-plus\" aria-hidden=\"true\">+</span></summary><div class=\"disclosure-body\"><p>Shared decisions: tokens, reusable components, interaction patterns, and the reasoning behind them. Start with what repeats, then grow with the product.</p><span class=\"tag\">Consistency over uniformity</span></div></details><details><summary><span><small>02</small>When should we add motion?</span><span class=\"disclosure-plus\" aria-hidden=\"true\">+</span></summary><div class=\"disclosure-body\"><p>When it explains a change, connects two views, or confirms an action. Keep duration short and provide a reduced-motion alternative.</p></div></details><details><summary><span><small>03</small>How do we know it is ready?</span><span class=\"disclosure-plus\" aria-hidden=\"true\">+</span></summary><div class=\"disclosure-body\"><p>Test the whole flow: keyboard, touch, narrow screens, loading, empty, error, and success states. A polished default screen is only the beginning.</p></div></details></div><p class=\"muted disclosure-note\">Open one or several. Your context stays in place.</p></div>",
  "css": ".disclosure-demo{max-width:580px;margin:auto}.disclosure-demo h2{font-size:26px;letter-spacing:-.8px;margin:9px 0 24px}.disclosure-list{border-top:1px solid var(--line)}.disclosure-list details{border-bottom:1px solid var(--line)}.disclosure-list summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:64px;padding:15px 0;cursor:pointer;font-size:13px;font-weight:550}.disclosure-list summary::-webkit-details-marker{display:none}.disclosure-list summary>span:first-child{display:flex;align-items:baseline;gap:17px}.disclosure-list summary small{font-size:10px;color:var(--muted);font-weight:400;flex-shrink:0}.disclosure-plus{font-size:21px;font-weight:350;color:var(--muted);flex-shrink:0}.disclosure-list details[open] .disclosure-plus{transform:rotate(45deg)}.disclosure-body{padding:0 28px 20px 32px;font-size:12px;line-height:1.8;color:var(--muted)}.disclosure-body p{margin:0 0 13px}.disclosure-body p:last-child{margin-bottom:0}.disclosure-body .tag{font-size:10px}.disclosure-note{font-size:11px;margin-top:18px}@media(max-width:360px){.disclosure-list summary{font-size:12px}.disclosure-list summary>span:first-child{gap:12px}.disclosure-demo h2{font-size:21px}.disclosure-body{padding-left:24px;padding-right:12px}}html[data-compact=\"true\"] .disclosure-demo h2{font-size:21px;margin-bottom:12px}html[data-compact=\"true\"] .disclosure-body{font-size:10px;padding-bottom:12px}html[data-compact=\"true\"] .disclosure-body .tag,html[data-compact=\"true\"] .disclosure-note{display:none}html[data-compact=\"true\"] .disclosure-list summary{min-height:46px;font-size:11px;padding:9px 0}.buttons-demo h2,.form-demo h2,.selection-demo h2,.tabs-demo h2,.disclosure-demo h2,.dialog-workspace h2,.table-heading h2,.command-card h2{font-size:18px!important;line-height:1.3;letter-spacing:-.3px;font-weight:550;margin:0 0 16px}.buttons-intro,.form-intro,.command-top,.command-palette,.workspace-monogram,.tab-project-icon{display:none!important}.dialog-workspace{padding:12px 0!important;background:transparent!important;border:0!important;box-shadow:none!important}.command-card{padding:18px 0!important;border-width:1px 0!important;border-radius:0!important;box-shadow:none!important}.example-tabpanel{border-radius:6px!important}.appearance-thumb{border-radius:5px!important}.light-thumb{background:#fafafa!important}.dark-thumb{background:#27272a!important}.system-thumb{background:linear-gradient(90deg,#fafafa 50%,#27272a 50%)!important}.workspace-dialog::backdrop,.command-dialog::backdrop{background:#0005;backdrop-filter:none}.form-demo,.buttons-demo,.selection-demo,.tabs-demo,.disclosure-demo,.dialog-demo,.table-demo,.command-demo{max-width:560px}.disclosure-demo>h2{margin-bottom:24px}.dialog-openers{justify-content:flex-start}.button-specimen{padding-block:14px}.button-result,.form-success,.selection-result,.dialog-result,.command-status,.table-note{font-size:12px!important}" + `
.disclosure-list { border-radius:2px; }
.disclosure-list details[open]>summary { text-decoration:underline;text-underline-offset:4px; }
.disclosure-body { border-inline-start:1px solid var(--line);padding-inline-start:14px; }
`,
  "setup": function () {
      $$('.disclosure-list details').forEach(detail => {
        let movement;
        detail.addEventListener('toggle', () => {
          movement?.cancel();
          if (detail.open) movement = animate(detail.querySelector('.disclosure-body'), [{ opacity: 0, transform: 'translateY(-5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 180, easing: 'ease-out' });
        });
      });
    },
  "usage": "Use disclosure for secondary information that should remain close to the current task. Keep the summary specific and allow people to open the sections they need. Native details and summary provide a dependable baseline without adding a custom widget.",
  "steps": [
    "Open and close individual questions.",
    "Leave multiple sections open and compare the reading flow.",
    "Operate summaries with keyboard controls."
  ],
  "accessibility": [
    "Native details and summary expose expanded state and keyboard behavior.",
    "Each summary describes the content it reveals."
  ],
  "performance": [
    "No external script or animation dependency is needed for the disclosure mechanism."
  ],
  "principles": [
    {
      "title": "Reveal in context",
      "body": "Hide secondary detail without hiding the route to the primary task."
    }
  ],
  "related": [
    "settings-layout",
    "reduced-motion"
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details"
  ]
},
{
  "id": "dialog-sheet",
  "cardHeight": 320,
  "category": "components",
  "title": "A focused moment",
  "summary": "Edit a workspace in a modal or sheet and return to the original context.",
  "tags": [
    "dialog",
    "modal",
    "sheet",
    "focus",
    "overlay"
  ],
  "featured": true,
  "html": "<div class=\"dialog-demo\"><div class=\"dialog-workspace\"><div class=\"workspace-monogram\" aria-hidden=\"true\">r.</div><h2 id=\"workspace-title\">Studio workspace</h2><p class=\"muted\">One focused decision, without losing your place.</p><div class=\"dialog-openers\"><button type=\"button\" class=\"btn btn-primary\" id=\"open-dialog\">Edit workspace</button><button type=\"button\" class=\"btn\" id=\"open-sheet\">Open as sheet</button></div><p class=\"dialog-result muted\" id=\"dialog-result\" role=\"status\">Your changes stay in this example.</p></div><dialog class=\"workspace-dialog\" id=\"workspace-dialog\" aria-labelledby=\"workspace-dialog-title\" aria-describedby=\"workspace-dialog-description\"><form id=\"workspace-dialog-form\"><div class=\"dialog-heading\"><div><h3 id=\"workspace-dialog-title\">Edit workspace</h3></div><button type=\"button\" class=\"dialog-close\" id=\"close-dialog\" aria-label=\"Close workspace editor\">×</button></div><p class=\"muted\" id=\"workspace-dialog-description\">Choose a name for this example workspace.</p><label for=\"workspace-name\">Workspace name</label><input id=\"workspace-name\" type=\"text\" required maxlength=\"60\" value=\"Studio workspace\" autocomplete=\"off\"><p class=\"dialog-hint muted\">Maximum 60 characters.</p><div class=\"dialog-footer\"><button type=\"button\" class=\"btn\" id=\"cancel-dialog\">Cancel</button><button type=\"submit\" class=\"btn btn-primary\">Save changes</button></div></form></dialog></div>",
  "css": ".dialog-demo{max-width:570px;margin:auto}.dialog-workspace{text-align:center;padding:30px 12px}.workspace-monogram{display:grid;place-items:center;width:70px;height:70px;border-radius:20px;background:var(--accent-soft);color:var(--accent);font-size:35px;font-weight:650;letter-spacing:-4px;margin:0 auto 23px}.dialog-workspace h2{font-size:28px;letter-spacing:-.9px;line-height:1.18;margin:12px auto;max-width:340px}.dialog-workspace>p.muted{font-size:12px;line-height:1.7}.dialog-openers{display:flex;justify-content:center;gap:9px;flex-wrap:wrap;margin-top:23px}.dialog-result{font-size:10px!important;margin:18px 0 0;min-height:18px}.workspace-dialog{background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:18px;padding:27px;width:min(440px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;box-shadow:0 30px 80px #0002}.workspace-dialog::backdrop{background:#10201755;backdrop-filter:blur(3px)}.workspace-dialog.sheet{margin:auto 0 0;width:100%;max-width:none;max-height:calc(100dvh - 20px);border-radius:20px 20px 0 0;padding:27px 24px 30px}.workspace-dialog.sheet form{max-width:480px;margin:auto}.dialog-heading{display:flex;align-items:start;justify-content:space-between;gap:16px}.dialog-heading h3{font-size:24px;letter-spacing:-.6px;margin:8px 0}.dialog-close{border:1px solid var(--line);border-radius:50%;width:38px;min-height:38px;background:var(--surface-2);color:var(--muted);font-size:22px;cursor:pointer}.workspace-dialog #workspace-dialog-description{font-size:12px;line-height:1.6;margin:10px 0 22px}.workspace-dialog label{display:block;font-size:12px;font-weight:550;margin-bottom:8px}.workspace-dialog input{width:100%;min-height:44px;background:var(--bg);border:1px solid var(--line);border-radius:9px;color:var(--ink);padding:11px;font-size:13px}.dialog-hint{font-size:10px}.dialog-footer{display:flex;justify-content:end;gap:8px;margin-top:24px}html[data-compact=\"true\"] .dialog-workspace{padding:10px 0}html[data-compact=\"true\"] .workspace-monogram{width:50px;height:50px;font-size:27px;margin-bottom:14px}html[data-compact=\"true\"] .dialog-workspace h2{font-size:22px}html[data-compact=\"true\"] .dialog-openers{margin-top:14px}html[data-compact=\"true\"] .dialog-openers .btn{font-size:10px;padding:8px 10px}.buttons-demo h2,.form-demo h2,.selection-demo h2,.tabs-demo h2,.disclosure-demo h2,.dialog-workspace h2,.table-heading h2,.command-card h2{font-size:18px!important;line-height:1.3;letter-spacing:-.3px;font-weight:550;margin:0 0 16px}.buttons-intro,.form-intro,.command-top,.command-palette,.workspace-monogram,.tab-project-icon{display:none!important}.dialog-workspace{padding:12px 0!important;background:transparent!important;border:0!important;box-shadow:none!important}.command-card{padding:18px 0!important;border-width:1px 0!important;border-radius:0!important;box-shadow:none!important}.example-tabpanel{border-radius:6px!important}.appearance-thumb{border-radius:5px!important}.light-thumb{background:#fafafa!important}.dark-thumb{background:#27272a!important}.system-thumb{background:linear-gradient(90deg,#fafafa 50%,#27272a 50%)!important}.workspace-dialog::backdrop,.command-dialog::backdrop{background:#0005;backdrop-filter:none}.form-demo,.buttons-demo,.selection-demo,.tabs-demo,.disclosure-demo,.dialog-demo,.table-demo,.command-demo{max-width:560px}.disclosure-demo>h2{margin-bottom:24px}.dialog-openers{justify-content:flex-start}.button-specimen{padding-block:14px}.button-result,.form-success,.selection-result,.dialog-result,.command-status,.table-note{font-size:12px!important}" + `
.workspace-monogram { border-radius:4px;transform:rotate(-7deg); }
.workspace-dialog { border-radius:6px; }
.dialog-footer { border-block-start:1px solid var(--line);padding-block-start:10px; }
`,
  "setup": function () {
      const dialog = $('#workspace-dialog');
      let opener;
      let entrance;
      const open = (button, sheet) => {
        if (typeof dialog.showModal !== 'function') {
          $('#dialog-result').textContent = 'This browser does not support native dialog. Use a current browser for this example.';
          return;
        }
        opener = button;
        dialog.classList.toggle('sheet', sheet);
        $('#workspace-name').setCustomValidity('');
        $('#workspace-name').value = $('#workspace-title').textContent;
        dialog.showModal();
        $('#workspace-name').focus();
        entrance?.cancel();
        entrance = animate(dialog, [{ opacity: 0, transform: sheet ? 'translateY(30px)' : 'translateY(8px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' });
      };
      $('#open-dialog').addEventListener('click', event => open(event.currentTarget, false));
      $('#open-sheet').addEventListener('click', event => open(event.currentTarget, true));
      $('#close-dialog').addEventListener('click', () => dialog.close('cancel'));
      $('#cancel-dialog').addEventListener('click', () => dialog.close('cancel'));
      $('#workspace-dialog-form').addEventListener('submit', event => {
        event.preventDefault();
        const input = $('#workspace-name');
        if (!input.value.trim()) { input.setCustomValidity('Enter a workspace name.'); input.reportValidity(); return; }
        input.setCustomValidity('');
        $('#workspace-title').textContent = input.value.trim();
        $('#dialog-result').textContent = 'Workspace name updated in this example.';
        dialog.close('save');
      });
      $('#workspace-name').addEventListener('input', event => event.target.setCustomValidity(''));
      dialog.addEventListener('close', () => { entrance?.cancel(); opener?.focus({ preventScroll: true }); });
    },
  "usage": "Use a modal when a focused task needs a temporary interaction boundary. A sheet can present the same task in a different position while keeping the same semantics. Preserve field values, support cancellation, and restore focus when the overlay closes.",
  "steps": [
    "Open Edit workspace and change the local name.",
    "Cancel or press Escape and inspect focus return.",
    "Open as sheet and save the change."
  ],
  "accessibility": [
    "Native dialog provides a named modal boundary and keyboard containment.",
    "The form is labeled and supports an explicit Cancel action.",
    "Closing returns focus to the appropriate opener."
  ],
  "performance": [
    "A single reusable dialog handles both presentations.",
    "Effects are short and reduced-motion aware."
  ],
  "principles": [
    {
      "title": "A focused task, a clear return",
      "body": "The overlay should make the current decision easier while preserving the underlying context."
    }
  ],
  "related": [
    "keyboard-focus",
    "onboarding-flow"
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog"
  ]
},
{
  "id": "data-table",
  "cardHeight": 470,
  "category": "components",
  "title": "Useful data, less noise",
  "summary": "Filter, sort, select, archive, and restore rows in a semantic data table.",
  "tags": [
    "table",
    "sort",
    "filter",
    "selection",
    "bulk action",
    "undo"
  ],
  "html": "<div class=\"table-demo stack\"><div class=\"table-heading\"><div><h2>Projects</h2></div><span class=\"tag\" id=\"table-count\">4 projects</span></div><div class=\"table-toolbar\"><label class=\"table-search\"><span class=\"sr-only\">Filter projects by name</span><input id=\"table-query\" type=\"search\" placeholder=\"Find a project…\" autocomplete=\"off\"></label><button class=\"btn btn-small\" type=\"button\" id=\"table-archive\" disabled>Archive selected</button><button class=\"btn btn-small\" type=\"button\" id=\"table-undo\" hidden>Undo</button></div><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Project table, scroll horizontally on narrow screens\"><table><caption class=\"sr-only\">Example projects with sortable name and progress columns</caption><thead><tr><th class=\"table-checkbox-head\"><input type=\"checkbox\" id=\"table-select-all\" aria-label=\"Select all visible projects\"></th><th scope=\"col\" aria-sort=\"ascending\" id=\"table-name-heading\"><button type=\"button\" data-sort=\"name\">Project <span aria-hidden=\"true\">↑</span></button></th><th scope=\"col\">Status</th><th scope=\"col\" id=\"table-progress-heading\" aria-sort=\"none\"><button type=\"button\" data-sort=\"progress\">Progress <span aria-hidden=\"true\">↕</span></button></th></tr></thead><tbody id=\"table-body\"></tbody></table><p class=\"table-empty muted\" id=\"table-empty\" hidden>No projects match this search. Try another name.</p></div><p class=\"table-note muted\" id=\"table-result\" role=\"status\">Select projects to enable the archive action.</p></div>",
  "css": ".table-demo{max-width:720px;margin:auto;gap:18px}.table-heading{display:flex;align-items:center;justify-content:space-between}.table-heading h2{font-size:27px;letter-spacing:-.7px;margin:7px 0}.table-toolbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.table-search{flex:1;min-width:160px}.table-search input{min-height:40px;width:100%;padding:10px 12px;font-size:12px;border:1px solid var(--line);border-radius:9px;background:var(--surface);color:var(--ink)}.table-toolbar .btn{white-space:nowrap}.table-toolbar button:disabled{opacity:.4}.table-scroll{max-width:100%;overflow:auto;border:1px solid var(--line);border-radius:12px;background:var(--surface)}.table-scroll table{width:100%;min-width:430px;border-collapse:collapse;text-align:left;font-size:12px}.table-scroll th{font-weight:500;color:var(--muted);font-size:10px;border-bottom:1px solid var(--line);padding:4px 13px;background:var(--surface-2);height:43px;white-space:nowrap}.table-scroll th button{border:0;background:none;color:inherit;padding:8px 0;min-height:36px;font-size:10px;cursor:pointer;display:flex;gap:12px;align-items:center}.table-scroll td{padding:15px 13px;border-bottom:1px solid var(--line);font-size:11px}.table-scroll tr:last-child td{border-bottom:0}.table-scroll tr.is-selected td{background:var(--accent-soft)}.table-scroll input[type=checkbox]{width:16px;height:16px;min-height:0;accent-color:var(--accent);cursor:pointer}.table-checkbox-head{width:35px}.project-name{font-weight:550;white-space:nowrap}.project-dot{display:inline-block;width:7px;height:7px;border-radius:2px;margin-right:8px;background:var(--accent)}.table-status{display:inline-flex;align-items:center;gap:5px;font-size:10px;white-space:nowrap}.table-status:before{content:'';height:5px;width:5px;border-radius:50%;background:var(--muted)}.table-status.status-active:before{background:var(--accent)}.table-progress{display:flex;gap:8px;align-items:center;min-width:90px}.table-progress progress{width:55px;height:4px;accent-color:var(--accent);border:0;border-radius:10px;overflow:hidden}.table-progress progress::-webkit-progress-bar{background:var(--line)}.table-progress progress::-webkit-progress-value{background:var(--accent)}.table-progress span{font-size:9px;color:var(--muted)}.table-note{font-size:10px;line-height:1.6;margin:0;min-height:18px}.table-empty{font-size:12px;padding:23px;margin:0}html[data-compact=\"true\"] .table-scroll table{min-width:350px}html[data-compact=\"true\"] .table-scroll td{padding:11px 9px}html[data-compact=\"true\"] .table-scroll th{padding-left:9px;padding-right:9px}html[data-compact=\"true\"] .table-heading h2{font-size:21px}html[data-compact=\"true\"] .table-demo{gap:10px}.buttons-demo h2,.form-demo h2,.selection-demo h2,.tabs-demo h2,.disclosure-demo h2,.dialog-workspace h2,.table-heading h2,.command-card h2{font-size:18px!important;line-height:1.3;letter-spacing:-.3px;font-weight:550;margin:0 0 16px}.buttons-intro,.form-intro,.command-top,.command-palette,.workspace-monogram,.tab-project-icon{display:none!important}.dialog-workspace{padding:12px 0!important;background:transparent!important;border:0!important;box-shadow:none!important}.command-card{padding:18px 0!important;border-width:1px 0!important;border-radius:0!important;box-shadow:none!important}.example-tabpanel{border-radius:6px!important}.appearance-thumb{border-radius:5px!important}.light-thumb{background:#fafafa!important}.dark-thumb{background:#27272a!important}.system-thumb{background:linear-gradient(90deg,#fafafa 50%,#27272a 50%)!important}.workspace-dialog::backdrop,.command-dialog::backdrop{background:#0005;backdrop-filter:none}.form-demo,.buttons-demo,.selection-demo,.tabs-demo,.disclosure-demo,.dialog-demo,.table-demo,.command-demo{max-width:560px}.disclosure-demo>h2{margin-bottom:24px}.dialog-openers{justify-content:flex-start}.button-specimen{padding-block:14px}.button-result,.form-success,.selection-result,.dialog-result,.command-status,.table-note{font-size:12px!important}" + `
.table-heading { border-block-end:1px solid var(--line);padding-block-end:8px; }
.table-scroll tbody tr:has(input:checked) { box-shadow:inset 3px 0 var(--ink); }
.table-scroll { font-variant-numeric:tabular-nums;border-radius:3px; }
`,
  "setup": function () {
      let projects = [
        { id: 'atlas', name: 'Atlas Workspace', status: 'In progress', progress: 68 },
        { id: 'moneta', name: 'Moneta Wallet', status: 'Review', progress: 92 },
        { id: 'retouch', name: 'Retouch UI', status: 'In progress', progress: 46 },
        { id: 'studio', name: 'Unwritten Studio', status: 'Planning', progress: 24 },
      ];
      const selected = new Set();
      let undo = null;
      let sort = { field: 'name', direction: 1 };
      const visible = () => projects.filter(project => project.name.toLowerCase().includes($('#table-query').value.toLowerCase().trim())).sort((a, b) => (sort.field === 'name' ? a.name.localeCompare(b.name) : a.progress - b.progress) * sort.direction);
      const updateSelection = () => {
        const items = visible();
        const count = items.filter(project => selected.has(project.id)).length;
        const all = $('#table-select-all');
        all.checked = items.length > 0 && count === items.length;
        all.indeterminate = count > 0 && count < items.length;
        all.disabled = items.length === 0;
        $('#table-archive').disabled = selected.size === 0;
        $('#table-archive').textContent = selected.size ? `Archive ${selected.size} selected` : 'Archive selected';
      };
      const render = () => {
        const body = $('#table-body');
        body.replaceChildren();
        const items = visible();
        items.forEach(project => {
          const row = document.createElement('tr');
          row.classList.toggle('is-selected', selected.has(project.id));
          const selectCell = document.createElement('td');
          const check = document.createElement('input');
          check.type = 'checkbox'; check.checked = selected.has(project.id);
          check.setAttribute('aria-label', 'Select ' + project.name);
          check.addEventListener('change', () => {
            if (check.checked) selected.add(project.id); else selected.delete(project.id);
            row.classList.toggle('is-selected', check.checked);
            updateSelection();
            $('#table-result').textContent = selected.size + ' projects selected.';
          });
          selectCell.append(check);
          const nameCell = document.createElement('td');
          nameCell.className = 'project-name';
          const dot = document.createElement('span'); dot.className = 'project-dot'; dot.setAttribute('aria-hidden', 'true');
          nameCell.append(dot, document.createTextNode(project.name));
          const statusCell = document.createElement('td');
          const status = document.createElement('span'); status.className = 'table-status' + (project.status === 'In progress' ? ' status-active' : ''); status.textContent = project.status; statusCell.append(status);
          const progressCell = document.createElement('td');
          const meter = document.createElement('div'); meter.className = 'table-progress';
          const progress = document.createElement('progress'); progress.max = 100; progress.value = project.progress; progress.setAttribute('aria-label', project.name + ' progress');
          const value = document.createElement('span'); value.textContent = project.progress + '%'; meter.append(progress, value); progressCell.append(meter);
          row.append(selectCell, nameCell, statusCell, progressCell); body.append(row);
        });
        $('#table-empty').hidden = items.length > 0;
        $('#table-count').textContent = items.length + ' projects';
        updateSelection();
      };
      $('#table-query').addEventListener('input', () => { render(); $('#table-result').textContent = visible().length + ' matching projects.'; });
      $('#table-select-all').addEventListener('change', event => {
        visible().forEach(project => event.target.checked ? selected.add(project.id) : selected.delete(project.id)); render();
        $('#table-result').textContent = selected.size + ' projects selected.';
      });
      $$('[data-sort]').forEach(button => button.addEventListener('click', () => {
        sort = { field: button.dataset.sort, direction: sort.field === button.dataset.sort ? -sort.direction : 1 };
        $$('[data-sort]').forEach(control => {
          const active = control.dataset.sort === sort.field;
          control.parentElement.setAttribute('aria-sort', active ? (sort.direction === 1 ? 'ascending' : 'descending') : 'none');
          control.querySelector('span').textContent = active ? (sort.direction === 1 ? '↑' : '↓') : '↕';
        });
        render(); $('#table-result').textContent = 'Sorted by ' + sort.field + ', ' + (sort.direction === 1 ? 'ascending.' : 'descending.');
      }));
      $('#table-archive').addEventListener('click', () => {
        if (!selected.size) return;
        undo = projects.filter(project => selected.has(project.id));
        projects = projects.filter(project => !selected.has(project.id));
        selected.clear(); render(); $('#table-undo').hidden = false;
        $('#table-result').textContent = undo.length + ' projects archived in this example. Undo is available.';
        $('#table-undo').focus();
      });
      $('#table-undo').addEventListener('click', () => {
        if (!undo) return;
        projects.push(...undo); undo = null; render(); $('#table-undo').hidden = true;
        $('#table-result').textContent = 'Archived projects restored.'; $('#table-query').focus();
      });
      render();
    },
  "usage": "Tables are useful when people compare repeated attributes. Keep headers, number formats, textual status, and bulk-action scope clear. The four rows are disclosed illustrative data; archiving affects only this local specimen and can be undone.",
  "steps": [
    "Search for Moneta, then clear the filter.",
    "Sort by Project or Progress in both directions.",
    "Select rows, archive them, and use Undo."
  ],
  "accessibility": [
    "Native table with caption, column headers, and aria-sort.",
    "Named row checkboxes and an indeterminate select-all state.",
    "Status uses text as well as a marker.",
    "The overflow region is focusable and scrollable at narrow widths."
  ],
  "performance": [
    "A small dataset is rendered directly; large datasets need a measured pagination or virtualization strategy.",
    "Filtering and sorting use no network.",
    "Dynamic content is inserted with textContent."
  ],
  "principles": [
    {
      "title": "Scan, compare, act",
      "body": "Column order and emphasis should support the decisions people make with the data."
    },
    {
      "title": "Bulk actions need recovery",
      "body": "Show the affected count and provide a clear way to restore a reversible action."
    }
  ],
  "related": [
    "search-states",
    "optimistic-undo"
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://www.w3.org/WAI/tutorials/tables/"
  ]
},
{
  "id": "command-search",
  "cardHeight": 360,
  "category": "components",
  "title": "Find your next action",
  "summary": "Search local commands, move through results, and execute a real example action.",
  "tags": [
    "command palette",
    "search",
    "keyboard",
    "dialog",
    "actions"
  ],
  "html": "<div class=\"command-demo\"><div class=\"command-top\"><span class=\"command-logo\">r.</span><span class=\"muted\">Your workspace, within reach.</span></div><button class=\"command-launcher\" type=\"button\" id=\"command-launcher\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 5 5\"/></svg><span>What would you like to do?</span><kbd>⌘ K</kbd></button><div class=\"command-card\" id=\"command-card\"><h2 id=\"command-current-title\">Project overview</h2><p class=\"muted\" id=\"command-current-copy\">Use search to jump to a view or change this example.</p><div class=\"command-palette\" aria-hidden=\"true\"><span></span><span></span><span></span><span></span></div></div><p class=\"command-status muted\" id=\"command-status\" role=\"status\">Try “files”, “contrast”, or “reset”.</p><dialog id=\"command-dialog\" class=\"command-dialog\" aria-label=\"Search workspace actions\"><div class=\"command-input-row\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 5 5\"/></svg><label class=\"sr-only\" for=\"command-query\">Search actions</label><input id=\"command-query\" type=\"search\" placeholder=\"Search actions…\" autocomplete=\"off\" aria-describedby=\"command-instructions\"><button type=\"button\" class=\"command-escape\" id=\"command-close\" aria-label=\"Close action search\">Esc</button></div><p class=\"command-group-title\">WORKSPACE ACTIONS</p><p id=\"command-count\" class=\"sr-only\" role=\"status\"></p><ul class=\"command-results\" id=\"command-results\" aria-label=\"Matching actions\"></ul><p id=\"command-empty\" class=\"muted command-empty\" hidden>No actions match. Try “files” or clear your search.</p><p id=\"command-instructions\" class=\"command-instructions muted\">↑ ↓ move focus · Enter select · Esc close</p></dialog></div>",
  "css": ".command-demo{max-width:540px;margin:auto}.command-top{display:flex;align-items:center;gap:12px;margin-bottom:22px;font-size:11px}.command-logo{font-size:27px;font-weight:650;letter-spacing:-3px;color:var(--accent)}.command-launcher{display:flex;align-items:center;gap:11px;min-height:52px;padding:12px 15px;width:100%;border:1px solid var(--line);border-radius:11px;background:var(--surface);color:var(--muted);cursor:pointer;text-align:left;box-shadow:0 3px 9px #00000003}.command-launcher>span{flex:1;font-size:12px}.command-launcher kbd{font-family:inherit;font-size:10px;background:var(--surface-2);border:1px solid var(--line);padding:4px 6px;border-radius:5px;white-space:nowrap}.command-card{padding:25px;margin-top:19px;border:1px solid var(--line);border-radius:14px;background:var(--surface)}.command-card h2{font-size:25px;margin:9px 0;letter-spacing:-.6px}.command-card p.muted{font-size:12px;line-height:1.6}.command-palette{display:flex;gap:8px;margin-top:25px}.command-palette span{height:32px;width:32px;border-radius:10px;background:#dce8dc}.command-palette span:nth-child(2){background:#e8ddce}.command-palette span:nth-child(3){background:#dbe3e7}.command-palette span:nth-child(4){background:#c5c7bd}.command-card.high-contrast{border:2px solid var(--ink)}.command-card.high-contrast .muted{color:var(--ink)}.command-status{font-size:10px;margin:15px 0 0;min-height:30px;line-height:1.6}.command-dialog{background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:0;width:min(500px,calc(100vw - 28px));max-height:calc(100dvh - 28px);overflow:auto;box-shadow:0 28px 80px #0002}.command-dialog::backdrop{background:#10201755;backdrop-filter:blur(3px)}.command-input-row{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid var(--line)}.command-input-row svg{color:var(--muted);flex-shrink:0}#command-query{flex:1;min-width:0;width:100%;border:0;background:transparent;color:var(--ink);font-size:13px;padding:7px 0;min-height:35px}.command-escape{font-size:10px;border:1px solid var(--line);background:var(--surface-2);color:var(--muted);border-radius:5px;padding:4px 7px;min-height:30px;cursor:pointer}.command-group-title{font-size:8px;letter-spacing:1.2px;color:var(--muted);margin:17px 18px 8px}.command-results{list-style:none;margin:0;padding:0 8px 10px}.command-results button{width:100%;display:flex;align-items:center;gap:11px;padding:12px 10px;border:0;border-radius:7px;background:none;color:var(--ink);font-size:12px;text-align:left;cursor:pointer;min-height:44px}.command-results button:hover,.command-results button:focus{background:var(--accent-soft);outline-offset:-2px}.command-results button>span:first-child{width:22px;color:var(--muted);font-size:14px}.command-results button>span:nth-child(2){flex:1}.command-results small{font-size:9px;color:var(--muted)}.command-instructions{font-size:10px;padding:13px 16px;border-top:1px solid var(--line);margin:0}.command-empty{font-size:12px;padding:12px 18px 22px;margin:0;line-height:1.6}html[data-compact=\"true\"] .command-top{display:none}html[data-compact=\"true\"] .command-card{padding:18px;margin-top:13px}html[data-compact=\"true\"] .command-card h2{font-size:21px}html[data-compact=\"true\"] .command-palette{margin-top:17px}.buttons-demo h2,.form-demo h2,.selection-demo h2,.tabs-demo h2,.disclosure-demo h2,.dialog-workspace h2,.table-heading h2,.command-card h2{font-size:18px!important;line-height:1.3;letter-spacing:-.3px;font-weight:550;margin:0 0 16px}.buttons-intro,.form-intro,.command-top,.command-palette,.workspace-monogram,.tab-project-icon{display:none!important}.dialog-workspace{padding:12px 0!important;background:transparent!important;border:0!important;box-shadow:none!important}.command-card{padding:18px 0!important;border-width:1px 0!important;border-radius:0!important;box-shadow:none!important}.example-tabpanel{border-radius:6px!important}.appearance-thumb{border-radius:5px!important}.light-thumb{background:#fafafa!important}.dark-thumb{background:#27272a!important}.system-thumb{background:linear-gradient(90deg,#fafafa 50%,#27272a 50%)!important}.workspace-dialog::backdrop,.command-dialog::backdrop{background:#0005;backdrop-filter:none}.form-demo,.buttons-demo,.selection-demo,.tabs-demo,.disclosure-demo,.dialog-demo,.table-demo,.command-demo{max-width:560px}.disclosure-demo>h2{margin-bottom:24px}.dialog-openers{justify-content:flex-start}.button-specimen{padding-block:14px}.button-result,.form-success,.selection-result,.dialog-result,.command-status,.table-note{font-size:12px!important}" + `
.command-card { border-radius:3px;border-block-end:3px solid var(--ink); }
.command-dialog { border-radius:7px; }
.command-results [aria-selected=true] { border-inline-start:2px solid var(--ink); }
`,
  "setup": function () {
      const dialog = $('#command-dialog');
      const input = $('#command-query');
      let highContrast = false;
      const setView = (title, copy) => { $('#command-current-title').textContent = title; $('#command-current-copy').textContent = copy; };
      const commands = [
        { label: 'Open project overview', keywords: 'home summary dashboard', symbol: '⌂', type: 'Navigate', run: () => setView('Project overview', 'Your starting point for a calmer, more focused workspace.') },
        { label: 'Show project files', keywords: 'files documents assets', symbol: '▤', type: 'Navigate', run: () => setView('Project files', '3 example files: foundations.css, motion.js, and guidelines.md.') },
        { label: 'Show recent activity', keywords: 'activity history timeline', symbol: '↗', type: 'Navigate', run: () => setView('Recent activity', 'Today: refined typography. Yesterday: added keyboard navigation.') },
        { label: 'Toggle stronger contrast', keywords: 'contrast accessibility border', symbol: '◐', type: 'Preference', run: () => { highContrast = !highContrast; $('#command-card').classList.toggle('high-contrast', highContrast); } },
        { label: 'Reset example workspace', keywords: 'reset restore clear', symbol: '↺', type: 'Action', run: () => { highContrast = false; $('#command-card').classList.remove('high-contrast'); setView('Project overview', 'Use search to jump to a view or change this example.'); } },
      ];
      const render = () => {
        const query = input.value.trim().toLowerCase();
        const items = commands.filter(command => (command.label + ' ' + command.keywords).toLowerCase().includes(query));
        const results = $('#command-results'); results.replaceChildren();
        items.forEach(command => {
          const item = document.createElement('li');
          const button = document.createElement('button'); button.type = 'button';
          const symbol = document.createElement('span'); symbol.textContent = command.symbol; symbol.setAttribute('aria-hidden', 'true');
          const label = document.createElement('span'); label.textContent = command.label;
          const type = document.createElement('small'); type.textContent = command.type;
          button.append(symbol, label, type);
          button.addEventListener('click', () => { command.run(); dialog.close(); $('#command-status').textContent = command.label + ' completed in this example.'; });
          item.append(button); results.append(item);
        });
        $('#command-empty').hidden = items.length > 0;
        $('#command-count').textContent = items.length + ' matching actions.';
      };
      const open = () => {
        if (typeof dialog.showModal !== 'function') { $('#command-status').textContent = 'Native dialog is unavailable in this browser.'; return; }
        if (dialog.open) return;
        input.value = ''; render(); dialog.showModal(); input.focus();
      };
      $('#command-launcher').addEventListener('click', open);
      $('#command-close').addEventListener('click', () => dialog.close());
      input.addEventListener('input', render);
      dialog.addEventListener('close', () => $('#command-launcher').focus({ preventScroll: true }));
      dialog.addEventListener('keydown', event => {
        const buttons = [...$('#command-results').querySelectorAll('button')];
        if (!buttons.length) return;
        const index = buttons.indexOf(document.activeElement);
        if (event.key === 'ArrowDown') { event.preventDefault(); buttons[(index + 1) % buttons.length].focus(); }
        else if (event.key === 'ArrowUp') { event.preventDefault(); if (index <= 0) input.focus(); else buttons[index - 1].focus(); }
        else if (event.key === 'Enter' && document.activeElement === input) { event.preventDefault(); buttons[0].click(); }
      });
      document.addEventListener('keydown', event => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); open(); }
      });
      render();
    },
  "usage": "A command palette speeds up familiar workflows while ordinary navigation remains available. This example uses a labeled search field and native result buttons inside a dialog. It deliberately avoids claiming an incomplete combobox pattern.",
  "steps": [
    "Open the launcher or press Ctrl/Command K while the preview is focused.",
    "Search for files, move down, and press Enter.",
    "Search for contrast or reset and inspect the local change."
  ],
  "accessibility": [
    "The visible launcher remains available without a shortcut.",
    "Results are native buttons with optional arrow navigation.",
    "The dialog supports Escape, containment, and focus return.",
    "The shortcut applies only to the focused preview document."
  ],
  "performance": [
    "Five local commands do not need debounce or a fuzzy-search dependency.",
    "User queries are never inserted as HTML."
  ],
  "principles": [
    {
      "title": "A shortcut, not a dependency",
      "body": "The palette accelerates work without becoming the only route to a feature."
    },
    {
      "title": "Results do something",
      "body": "Every result performs a visible action in the specimen."
    }
  ],
  "related": [
    "search-states",
    "keyboard-focus"
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/"
  ]
},
{
  "category": "components",
  "sourceModule": "components",
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/"
  ],
  "id": "combobox-filter",
  "title": "Searchable combobox",
  "summary": "Search, navigate by keyboard, and choose one workspace.",
  "tags": [
    "combobox",
    "select",
    "listbox",
    "keyboard",
    "filter"
  ],
  "html": "<div class=\"widget\"><div class=\"combo-field\"><label for=\"combo-input\">Workspace</label><div class=\"combo-input-wrap\"><input id=\"combo-input\" role=\"combobox\" aria-autocomplete=\"list\" aria-expanded=\"false\" aria-controls=\"combo-list\" autocomplete=\"off\" placeholder=\"Search workspaces…\"><button id=\"combo-toggle\" type=\"button\" aria-label=\"Show workspace choices\" tabindex=\"-1\">⌄</button></div><ul id=\"combo-list\" role=\"listbox\" aria-label=\"Workspaces\" hidden></ul><p id=\"combo-empty\" class=\"hint\" hidden>No matches. Try “studio” or clear the search.</p></div><div class=\"combo-selected\"><span class=\"combo-avatar\" aria-hidden=\"true\">S</span><div><strong id=\"combo-selection\">Studio workspace</strong><span>Selected workspace</span></div><button class=\"btn btn-small\" id=\"combo-clear\">Clear</button></div><p class=\"hint\" id=\"combo-status\" role=\"status\">Type to search. ↑ ↓ navigate, Enter selects, Escape closes.</p></div>",
  "css": ".widget{max-width:540px;margin:auto;display:grid;gap:22px;font-size:13px}.widget h2,.widget h3{font-size:16px;font-weight:550;letter-spacing:-.2px;margin:0}.widget p{line-height:1.65}.widget .hint{font-size:12px;color:var(--muted);margin:0}.widget .control-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.widget label{font-size:12px}.widget input:not([type=checkbox]):not([type=radio]),.widget select{font-size:13px}.widget button{cursor:pointer}.widget .rule{border-top:1px solid var(--line);padding-top:20px}.widget :focus-visible{outline:2px solid var(--ink);outline-offset:3px}.combo-field{position:relative;display:grid;gap:9px}.combo-input-wrap{display:flex;border:1px solid var(--line);border-radius:7px;background:var(--surface)}.combo-input-wrap input{border:0;background:transparent;min-width:0;width:100%;padding:12px}.combo-input-wrap button{border:0;background:transparent;width:42px;flex-shrink:0;color:var(--muted);font-size:19px}.combo-field ul{list-style:none;margin:0;padding:5px;border:1px solid var(--line);border-radius:7px;background:var(--surface);box-shadow:0 10px 25px #0000000b;max-height:220px;overflow:auto}.combo-field li{padding:12px 10px;border-radius:4px;cursor:pointer;display:flex;justify-content:space-between;gap:10px;font-size:13px}.combo-field li[data-active=true]{background:var(--surface-2)}.combo-field li[aria-selected=true]{font-weight:600}.combo-field li[aria-disabled=true]{opacity:.5;cursor:not-allowed}.combo-field li[aria-disabled=true]>span:last-child{font-size:10px}.combo-field ul:empty{display:none}.combo-input-wrap input{min-height:48px}.combo-input-wrap button{min-width:44px}.combo-field li{min-height:44px;align-items:center}.combo-selected>div{min-width:0}.combo-selected strong{overflow-wrap:anywhere}@media(max-width:600px),(pointer:coarse){.widget .combo-input-wrap input{font-size:16px}.combo-field li{min-height:48px}}.combo-selected{display:flex;align-items:center;gap:12px;border-top:1px solid var(--line);padding-top:22px}.combo-avatar{display:grid;place-items:center;background:var(--surface-2);border:1px solid var(--line);width:40px;height:40px;border-radius:8px;font-size:16px}.combo-selected>div{display:grid;gap:5px;flex:1}.combo-selected strong{font-size:13px;font-weight:550}.combo-selected>div>span{font-size:11px;color:var(--muted)}" + `
.combo-input-wrap { border-radius:5px; }
.combo-selected { border-radius:4px;border-inline-start:3px solid var(--ink); }
.combo-avatar { border-radius:3px; }
`,
  "cardHeight": 430,
  "previewHeight": 580,
  "setup": function(){
    const controller=new AbortController(),signal=controller.signal,on=(node,type,fn)=>node.addEventListener(type,fn,{signal});
    const items=[{name:'Studio workspace'},{name:'Moneta team'},{name:'Atlas hardware',disabled:true},{name:'Research library'},{name:'Personal notes'},{name:'Product design'}];
    const input=$('#combo-input'),list=$('#combo-list'),empty=$('#combo-empty');let selected=items[0].name,matches=[...items],active=-1;
    input.setAttribute('aria-describedby','combo-status');
    function close(restore=false){if(restore)input.value=selected;list.hidden=true;empty.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');active=-1;}
    function highlight(){const nodes=[...list.children];nodes.forEach((li,i)=>li.dataset.active=String(i===active));const item=nodes[active];if(item){input.setAttribute('aria-activedescendant',item.id);const top=item.offsetTop-list.offsetTop;if(top<list.scrollTop)list.scrollTop=top;else if(top+item.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=top+item.offsetHeight-list.clientHeight;}else input.removeAttribute('aria-activedescendant');}
    function choose(item){if(!item||item.disabled)return;selected=item.name;input.value=selected;$('#combo-selection').textContent=selected;$('.combo-avatar').textContent=selected[0];$('#combo-status').textContent=selected+' selected.';close();input.focus({preventScroll:true});}
    function render(){matches=items.filter(item=>item.name.toLowerCase().includes(input.value.trim().toLowerCase()));list.replaceChildren();matches.forEach((item,index)=>{const li=document.createElement('li');li.id='combo-option-'+index;li.setAttribute('role','option');li.setAttribute('aria-selected',String(item.name===selected));li.setAttribute('aria-disabled',String(!!item.disabled));li.dataset.index=String(index);const label=document.createElement('span');label.textContent=item.name;li.append(label);const mark=document.createElement('span');mark.textContent=item.disabled?'Unavailable':item.name===selected?'✓':'';if(!item.disabled)mark.setAttribute('aria-hidden','true');li.append(mark);list.append(li);});active=-1;list.hidden=false;empty.hidden=matches.length>0;input.setAttribute('aria-expanded','true');highlight();}
    on(input,'input',render);on(input,'focus',render);on(input,'keydown',event=>{if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){if(['Home','End'].includes(event.key)&&input.getAttribute('aria-expanded')!=='true')return;event.preventDefault();if(input.getAttribute('aria-expanded')!=='true')render();const available=matches.map((item,i)=>item.disabled?-1:i).filter(i=>i>=0);if(!available.length)return;const current=available.indexOf(active),next=event.key==='Home'?0:event.key==='End'?available.length-1:current<0?(event.key==='ArrowDown'?0:available.length-1):Math.max(0,Math.min(available.length-1,current+(event.key==='ArrowDown'?1:-1)));active=available[next];highlight();}else if(event.key==='Enter'&&active>=0){event.preventDefault();choose(matches[active]);}else if(event.key==='Escape'&&input.getAttribute('aria-expanded')==='true'){event.preventDefault();event.stopPropagation();close(true);$('#combo-status').textContent=selected?'Selection kept: '+selected+'.':'No workspace selected.';}else if(event.key==='Tab')close(true);});
    on(list,'pointerdown',event=>{if(event.target.closest('[role="option"]'))event.preventDefault();});on(list,'click',event=>{const option=event.target.closest('[role="option"]');if(option)choose(matches[Number(option.dataset.index)]);});
    on($('#combo-toggle'),'pointerdown',event=>event.preventDefault());on($('#combo-toggle'),'click',()=>{if(input.getAttribute('aria-expanded')==='true')close(true);else{input.value='';input.focus({preventScroll:true});render();}});
    on($('#combo-clear'),'click',()=>{selected='';input.value='';$('#combo-selection').textContent='No workspace selected';$('.combo-avatar').textContent='—';input.focus({preventScroll:true});render();$('#combo-status').textContent='Selection cleared. Choose an available workspace.';});
    on(document,'pointerdown',event=>{if(!$('.combo-field').contains(event.target))close(true);});on(input,'blur',event=>{if(!$('.combo-field').contains(event.relatedTarget))close(true);});on(window,'pagehide',()=>controller.abort());return()=>controller.abort();
  },
  "usage": "Use a combobox when a choice list is too long to scan comfortably. Keep focus on the input while aria-activedescendant identifies the active option. This specimen searches a short local list and does not request remote results.",
  "steps": [
    "Type st to filter the list.",
    "Use Up/Down and Enter to choose.",
    "Try an unmatched query, Escape, and Clear."
  ],
  "accessibility": [
    "Labeled combobox with listbox options and selected state.",
    "Arrow, Home, End, Enter, Escape, and Tab behavior keep focus predictable. Escape preserves the committed selection.",
    "Unavailable choices are exposed with aria-disabled and skipped by keyboard navigation. No-results feedback is provided as text."
  ],
  "performance": [
    "Filtering six items does not need a network request or debounce. Teardown aborts all listeners."
  ],
  "principles": [
    {
      "title": "Search without losing focus",
      "body": "Keep the actively navigated option separate from the committed selection."
    }
  ],
  "related": [
    "command-search",
    "selection-controls"
  ]
},
{
  "category": "components",
  "sourceModule": "components",
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/",
    "https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/"
  ],
  "id": "contextual-overlays",
  "title": "Tooltip, popover & menu",
  "summary": "Compare three overlays with different content, focus, and interaction contracts.",
  "tags": [
    "tooltip",
    "popover",
    "menu",
    "toolbar",
    "focus"
  ],
  "html": "<div class=\"widget\"><div class=\"overlay-file\"><div><strong>Interface notes</strong><p class=\"hint\">Updated just now · local example</p></div><div class=\"overlay-tools\"><span class=\"tooltip-wrap\"><button class=\"overlay-icon\" id=\"tooltip-trigger\" aria-label=\"About visibility\" aria-describedby=\"visibility-tooltip\">i</button><span id=\"visibility-tooltip\" role=\"tooltip\" hidden>Only people in this workspace can open this note.</span></span><button class=\"btn btn-small\" id=\"permission-trigger\" aria-expanded=\"false\" aria-controls=\"permission-popover\">Permissions</button><button class=\"overlay-icon\" id=\"menu-trigger\" aria-label=\"Document actions\" aria-haspopup=\"menu\" aria-expanded=\"false\" aria-controls=\"document-menu\">···</button></div></div><section id=\"permission-popover\" class=\"permission-popover\" aria-label=\"Document permissions\" hidden><h3>Who can edit?</h3><label><input type=\"radio\" name=\"document-access\" value=\"Editors\" checked> Editors only</label><label><input type=\"radio\" name=\"document-access\" value=\"Everyone\"> Everyone in workspace</label><button class=\"btn btn-small\" id=\"permission-done\">Done</button></section><div id=\"document-menu\" role=\"menu\" aria-label=\"Document actions\" hidden><button role=\"menuitem\" tabindex=\"-1\" data-action=\"duplicate\">Duplicate</button><button role=\"menuitem\" tabindex=\"-1\" data-action=\"pin\">Pin to top</button><button role=\"menuitem\" tabindex=\"-1\" data-action=\"archive\">Archive</button></div><div class=\"overlay-document\"><span class=\"overlay-sheet\" aria-hidden=\"true\">≡</span><span id=\"overlay-document-name\">Interface notes</span><span id=\"overlay-access\">Editors only</span></div><p id=\"overlay-status\" class=\"hint\" role=\"status\">A tooltip explains, a popover changes a choice, and a menu runs an action.</p></div>",
  "css": ".widget{max-width:540px;margin:auto;display:grid;gap:22px;font-size:13px}.widget h2,.widget h3{font-size:16px;font-weight:550;letter-spacing:-.2px;margin:0}.widget p{line-height:1.65}.widget .hint{font-size:12px;color:var(--muted);margin:0}.widget .control-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.widget label{font-size:12px}.widget input:not([type=checkbox]):not([type=radio]),.widget select{font-size:13px}.widget button{cursor:pointer}.widget .rule{border-top:1px solid var(--line);padding-top:20px}.widget :focus-visible{outline:2px solid var(--ink);outline-offset:3px}.overlay-file{display:flex;justify-content:space-between;gap:20px;align-items:center}.overlay-file strong{font-size:14px;font-weight:550}.overlay-file .hint{font-size:11px;margin-top:6px}.overlay-tools{display:flex;align-items:center;gap:7px}.overlay-icon{border:1px solid var(--line);border-radius:6px;background:var(--surface);color:var(--ink);min-width:44px;min-height:44px;font-size:15px}.tooltip-wrap{position:relative}.tooltip-wrap [role=tooltip]{position:absolute;z-index:4;top:50px;right:-65px;width:205px;padding:10px 12px;border-radius:6px;background:var(--ink);color:var(--surface);font-size:11px;line-height:1.6;box-shadow:0 5px 15px #0001}.permission-popover{justify-self:end;width:min(280px,100%);padding:18px;border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px #0001;background:var(--surface)}.permission-popover h3{margin-bottom:16px}.permission-popover label{display:flex;gap:9px;align-items:center;margin:8px 0;min-height:44px}.permission-popover button{margin-top:10px}#document-menu{justify-self:end;min-width:180px;padding:5px;border:1px solid var(--line);border-radius:7px;background:var(--surface);box-shadow:0 8px 22px #0001}#document-menu button{min-height:44px;display:block;width:100%;text-align:left;padding:11px 12px;border:0;background:transparent;border-radius:4px;font-size:12px}#document-menu button:hover,#document-menu button:focus{background:var(--surface-2)}.overlay-document{display:flex;align-items:center;gap:12px;border-block:1px solid var(--line);padding:24px 0;font-size:12px}.overlay-document>span:last-child{margin-left:auto;color:var(--muted);font-size:10px}.overlay-sheet{width:34px;height:42px;border:1px solid var(--line);border-radius:4px;display:grid;place-items:center;font-size:24px;color:var(--muted)}@media(max-width:520px){.overlay-file{align-items:flex-start;flex-direction:column;gap:16px}.tooltip-wrap [role=tooltip]{right:auto;left:0}.overlay-document{flex-wrap:wrap}.overlay-document>span:last-child{margin-left:0}}" + `
.overlay-file { border-radius:4px; }
.overlay-tools { border-block-start:1px solid var(--line);padding-block-start:9px; }
.permission-popover { border-radius:5px; }
`,
  "cardHeight": 390,
  "previewHeight": 610,
  "setup": function(){
    const controller=new AbortController(),signal=controller.signal,on=(node,type,fn)=>node.addEventListener(type,fn,{signal});
    const tip=$('#visibility-tooltip'),tipButton=$('#tooltip-trigger'),pop=$('#permission-popover'),popButton=$('#permission-trigger'),menu=$('#document-menu'),menuButton=$('#menu-trigger');let pointerActivation=false,savedPermission='Editors',copies=0,pinned=false,query='',queryTimer=0;
    const showTip=()=>tip.hidden=false,hideTip=()=>tip.hidden=true;
    on(tipButton,'pointerdown',()=>{pointerActivation=true;});on(tipButton,'pointercancel',()=>{pointerActivation=false;});on(tipButton,'pointerenter',event=>{if(event.pointerType==='mouse'&&matchMedia('(hover:hover)').matches)showTip();});on(tipButton,'focus',()=>{if(!pointerActivation)showTip();});on($('.tooltip-wrap'),'pointerleave',()=>{if(document.activeElement!==tipButton)hideTip();});on(tipButton,'blur',()=>{pointerActivation=false;hideTip();});on(tipButton,'click',()=>{tip.hidden=!tip.hidden;pointerActivation=false;});
    function closePop(restore=false){pop.hidden=true;popButton.setAttribute('aria-expanded','false');if(restore)popButton.focus({preventScroll:true});}
    function closeMenu(restore=false){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');clearTimeout(queryTimer);query='';if(restore)menuButton.focus({preventScroll:true});}
    function openMenu(last=false){closePop();hideTip();menu.hidden=false;menuButton.setAttribute('aria-expanded','true');const items=[...menu.querySelectorAll('button')];items[last?items.length-1:0].focus({preventScroll:true});}
    on(popButton,'click',()=>{const open=pop.hidden;closeMenu();hideTip();pop.hidden=!open;popButton.setAttribute('aria-expanded',String(open));if(open){pop.querySelectorAll('input').forEach(input=>input.checked=input.value===savedPermission);pop.querySelector('input:checked').focus({preventScroll:true});}});
    on($('#permission-done'),'click',()=>{savedPermission=$('input[name=document-access]:checked').value;$('#overlay-access').textContent=savedPermission==='Editors'?'Editors only':'Everyone can edit';$('#overlay-status').textContent='Example permissions updated: '+savedPermission+'.';closePop(true);});
    on(menuButton,'click',()=>menu.hidden?openMenu():closeMenu());on(menuButton,'keydown',event=>{if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();openMenu(event.key==='ArrowUp');}});
    on(menu,'keydown',event=>{const items=[...menu.querySelectorAll('button')],index=items.indexOf(document.activeElement);if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?items.length-1:(index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length;items[next].focus({preventScroll:true});}else if(event.key==='Tab')closeMenu(true);else if(event.key.length===1&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();clearTimeout(queryTimer);query+=event.key.toLowerCase();const next=items.find(item=>item.textContent.toLowerCase().startsWith(query));next?.focus({preventScroll:true});queryTimer=setTimeout(()=>query='',650);}});
    $$('#document-menu button').forEach(button=>on(button,'click',()=>{if(button.dataset.action==='duplicate')$('#overlay-document-name').textContent='Interface notes — copy '+(++copies);else if(button.dataset.action==='pin'){pinned=!pinned;$('#overlay-document-name').textContent=pinned?'Interface notes · pinned':'Interface notes';button.textContent=pinned?'Unpin from top':'Pin to top';}else $('#overlay-document-name').textContent='Interface notes · archived';$('#overlay-status').textContent=button.dataset.action==='pin'?(pinned?'Note pinned.':'Note unpinned.'):(button.textContent+' applied in this local example.');closeMenu(true);}));
    on(document,'keydown',event=>{if(event.key==='Escape'&&(!tip.hidden||!menu.hidden||!pop.hidden)){event.preventDefault();event.stopPropagation();hideTip();if(!menu.hidden)closeMenu(true);else if(!pop.hidden)closePop(true);}});
    on(document,'pointerdown',event=>{if(!$('.tooltip-wrap').contains(event.target)){hideTip();pointerActivation=false;}if(!pop.contains(event.target)&&!popButton.contains(event.target))closePop();if(!menu.contains(event.target)&&!menuButton.contains(event.target))closeMenu();});
    on(document,'focusin',event=>{if(!pop.hidden&&!pop.contains(event.target)&&!popButton.contains(event.target))closePop();if(!menu.hidden&&!menu.contains(event.target)&&!menuButton.contains(event.target))closeMenu();});
    function cleanup(){clearTimeout(queryTimer);controller.abort();}on(window,'pagehide',cleanup);return cleanup;
  },
  "usage": "A tooltip explains a control, a popover contains a short contextual choice, and a menu runs commands. Choose semantics and keyboard behavior from the job instead of treating every floating rectangle as the same component.",
  "steps": [
    "Hover or focus the information button, then press Escape.",
    "Open Permissions, change the choice, and select Done.",
    "Open the actions menu and use arrows followed by Enter."
  ],
  "accessibility": [
    "Tooltip content is available on focus and can be dismissed.",
    "The menu uses menu/menuitem semantics, arrow navigation, Escape, and focus return.",
    "The nonmodal popover exposes expanded state and uses native radio inputs."
  ],
  "performance": [
    "Overlays respond to events without blur animation or polling."
  ],
  "principles": [
    {
      "title": "Different jobs, different behavior",
      "body": "Select an overlay pattern from what people need to read or do inside it."
    }
  ],
  "related": [
    "dialog-sheet",
    "keyboard-focus"
  ]
},
{
  "category": "components",
  "sourceModule": "components",
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/"
  ],
  "id": "toast-feedback",
  "cardHeight": 410,
  "title": "Toast with undo",
  "summary": "Confirm a local action with persistent undo and a recovery path after dismissal.",
  "tags": [
    "toast",
    "snackbar",
    "undo",
    "status",
    "feedback"
  ],
  "html": "<div class=\"widget\"><div class=\"toast-document\" id=\"toast-document\"><span class=\"toast-document-icon\" aria-hidden=\"true\">≡</span><div><strong>Meeting notes</strong><span>Personal workspace</span></div><button class=\"btn btn-small\" id=\"toast-archive\">Archive</button></div><div id=\"toast-empty\" class=\"toast-empty\" hidden><span>No notes in this view.</span><button class=\"btn btn-small\" id=\"toast-restore\">Restore note</button></div><div class=\"toast-space\"><div class=\"toast\" id=\"toast-message\" hidden><span class=\"toast-check\" aria-hidden=\"true\">✓</span><p id=\"toast-copy\">Note archived</p><button id=\"toast-undo\" type=\"button\">Undo</button><button id=\"toast-dismiss\" type=\"button\" aria-label=\"Dismiss notification\">×</button></div></div><p id=\"toast-announcement\" class=\"hint\" role=\"status\">Archive moves the local note. The toast does not dismiss automatically.</p><button class=\"btn btn-small\" id=\"toast-reset\">Reset example</button></div>",
  "css": ".widget{max-width:540px;margin:auto;display:grid;gap:22px;font-size:13px}.widget h2,.widget h3{font-size:16px;font-weight:550;letter-spacing:-.2px;margin:0}.widget p{line-height:1.65}.widget .hint{font-size:12px;color:var(--muted);margin:0}.widget .control-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.widget label{font-size:12px}.widget input:not([type=checkbox]):not([type=radio]),.widget select{font-size:13px}.widget button{cursor:pointer}.widget .rule{border-top:1px solid var(--line);padding-top:20px}.widget :focus-visible{outline:2px solid var(--ink);outline-offset:3px}.toast-document{display:flex;align-items:center;gap:14px;padding:18px 0;border-block:1px solid var(--line)}.toast-document-icon{display:grid;place-items:center;width:36px;height:44px;border:1px solid var(--line);border-radius:5px;font-size:22px;color:var(--muted)}.toast-document>div{flex:1;display:grid;gap:6px}.toast-document strong{font-size:13px;font-weight:550}.toast-document>div>span{font-size:11px;color:var(--muted)}.toast-space{min-height:108px;display:flex;align-items:end;justify-content:center}.toast{display:flex;gap:12px;align-items:center;width:100%;padding:13px 15px;border:1px solid var(--line);border-radius:8px;background:var(--surface);box-shadow:0 5px 20px #0000000b}.toast-check{width:22px;height:22px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;font-size:11px}.toast p{font-size:12px;margin:0;flex:1}.toast button{border:0;background:transparent;min-width:32px;min-height:36px;padding:6px;font-size:12px}.toast #toast-undo{text-decoration:underline;text-underline-offset:4px}.toast-empty{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:22px 0;border-block:1px solid var(--line);font-size:12px}.widget>#toast-reset{justify-self:start}" + `
.toast-document { border-radius:4px; }
.toast-document-icon { transform:rotate(-8deg); }
.toast { border-radius:5px;border-inline-start:3px solid currentColor; }
`,
  "setup": function(){const toast=$('#toast-message');let archived=false;function render(){ $('#toast-document').hidden=archived;$('#toast-empty').hidden=!archived;}function restore(){archived=false;render();toast.hidden=true;$('#toast-announcement').textContent='The note was restored to its original position.';$('#toast-archive').focus();}$('#toast-archive').onclick=()=>{archived=true;render();toast.hidden=false;$('#toast-announcement').textContent='Meeting notes archived. Undo or Restore note is available.';$('#toast-restore').focus();if(motionAllowed())animate(toast,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:180});};$('#toast-undo').onclick=restore;$('#toast-restore').onclick=restore;$('#toast-dismiss').onclick=()=>{toast.hidden=true;$('#toast-announcement').textContent='Notification dismissed. Restore note is still available.';$('#toast-restore').focus();};$('#toast-reset').onclick=restore;},
  "usage": "Use a toast for a short result that does not need a modal. Announce the outcome without taking focus merely for the message. If an action removes its trigger, choose a logical next control. Undo here has no time limit and Restore remains available after dismissal.",
  "steps": [
    "Archive the local note.",
    "Use Undo, or dismiss the toast and use Restore note.",
    "Repeat with keyboard and reduced motion."
  ],
  "accessibility": [
    "A polite status region announces the result.",
    "Undo has no timeout; Restore survives notification dismissal.",
    "Focus moves to a logical replacement only because the original row disappears."
  ],
  "performance": [
    "One short transition and no auto-dismiss timer."
  ],
  "principles": [
    {
      "title": "Feedback with recovery",
      "body": "A result and its recovery should remain easy to discover."
    }
  ],
  "related": [
    "optimistic-undo",
    "async-states"
  ]
},
{
  "category": "components",
  "sourceModule": "components",
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete"
  ],
  "id": "verification-code",
  "cardHeight": 400,
  "title": "Verification code",
  "summary": "Present six visual slots over one input with paste and autofill support.",
  "tags": [
    "otp",
    "verification",
    "input",
    "autofill",
    "forms"
  ],
  "html": "<div class=\"widget otp-widget\"><div><h3>Verify your email</h3><p class=\"hint otp-intro\">Local example. Use code <strong>123456</strong>; no message is sent.</p></div><form id=\"otp-form\" novalidate><label for=\"otp-input\">6-digit code</label><div class=\"otp-entry\"><div class=\"otp-slots\" aria-hidden=\"true\"><span></span><span></span><span></span><span></span><span></span><span></span></div><input id=\"otp-input\" name=\"code\" type=\"text\" inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"6\" pattern=\"[0-9]{6}\" aria-describedby=\"otp-help otp-error\" required></div><p class=\"hint\" id=\"otp-help\">Type or paste the whole code. Backspace works like an ordinary input.</p><p id=\"otp-error\" class=\"otp-error\" hidden></p><button class=\"btn btn-primary\" type=\"submit\">Verify code</button></form><div class=\"control-row\"><button class=\"btn btn-small\" id=\"otp-fill\">Fill example code</button><button class=\"btn btn-small\" id=\"otp-reset\">Reset</button></div><p id=\"otp-result\" class=\"hint\" role=\"status\"></p></div>",
  "css": ".widget{max-width:540px;margin:auto;display:grid;gap:22px;font-size:13px}.widget h2,.widget h3{font-size:16px;font-weight:550;letter-spacing:-.2px;margin:0}.widget p{line-height:1.65}.widget .hint{font-size:12px;color:var(--muted);margin:0}.widget .control-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.widget label{font-size:12px}.widget input:not([type=checkbox]):not([type=radio]),.widget select{font-size:13px}.widget button{cursor:pointer}.widget .rule{border-top:1px solid var(--line);padding-top:20px}.widget :focus-visible{outline:2px solid var(--ink);outline-offset:3px}.otp-widget{max-width:400px}.otp-intro{margin-top:10px!important}.otp-widget form{display:grid;gap:13px}.otp-entry{position:relative;max-width:360px}.otp-slots{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}.otp-slots span{display:grid;place-items:center;aspect-ratio:.85;border:1px solid var(--line);border-radius:7px;font:23px ui-monospace,monospace;background:var(--surface)}.otp-entry input{position:absolute;inset:0;width:100%;height:100%;opacity:.01;caret-color:transparent;color:transparent;background:transparent;border:0}.otp-entry:focus-within .otp-slots{outline:2px solid var(--ink);outline-offset:5px;border-radius:7px}.otp-entry[data-invalid=true] .otp-slots span{border-color:var(--danger)}.otp-slots span[data-next=true]{background:var(--surface-2)}.otp-error{font-size:12px;color:var(--danger);margin:0}.otp-widget form>.btn{justify-self:start;margin-top:5px}" + `
.otp-slots { font-variant-numeric:tabular-nums; }
.otp-slots>* { border-radius:4px; }
.otp-entry:focus-within .otp-slots { outline:1px dashed var(--muted);outline-offset:4px; }
`,
  "setup": function(){const input=$('#otp-input'),error=$('#otp-error');function draw(){input.value=input.value.replace(/\D/g,'').slice(0,6);$$('.otp-slots span').forEach((slot,i)=>{slot.textContent=input.value[i]||'';slot.dataset.next=i===input.value.length;});error.hidden=true;input.removeAttribute('aria-invalid');$('.otp-entry').dataset.invalid=false;$('#otp-result').textContent='';}input.oninput=draw;$('#otp-form').onsubmit=e=>{e.preventDefault();if(input.value.length!==6||input.value!=='123456'){error.textContent=input.value.length!==6?'Enter all six digits of the code.':'The example code does not match. Use 123456.';error.hidden=false;input.setAttribute('aria-invalid','true');$('.otp-entry').dataset.invalid=true;input.focus();}else{$('#otp-result').textContent='Example code verified. No server authentication was performed.';error.hidden=true;input.removeAttribute('aria-invalid');}};$('#otp-fill').onclick=()=>{input.value='123456';draw();input.focus();};$('#otp-reset').onclick=()=>{input.value='';draw();input.focus();};draw();},
  "usage": "Keep a single native input beneath the segmented visual presentation so paste, autofill, and assistive-technology behavior remain straightforward. Sending, expiry, rate limits, and server verification are separate authentication integrations.",
  "steps": [
    "Type or paste 123456 and verify it.",
    "Try a short or incorrect code.",
    "Use Fill example code and Reset."
  ],
  "accessibility": [
    "One labeled input with autocomplete=one-time-code and numeric input mode.",
    "Decorative slots are hidden from assistive technology; the focus ring surrounds the input.",
    "Linked errors preserve the entered value."
  ],
  "performance": [
    "Only six text nodes update when the input changes."
  ],
  "principles": [
    {
      "title": "One input, less friction",
      "body": "A segmented presentation does not need six separate input controls."
    }
  ],
  "related": [
    "form-fields",
    "validation-recovery"
  ]
},
{
  "category": "components",
  "sourceModule": "components",
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file"
  ],
  "id": "upload-progress",
  "cardHeight": 440,
  "title": "File upload states",
  "summary": "Choose a local file and try progress, cancellation, failure, and retry.",
  "tags": [
    "file picker",
    "upload",
    "progress",
    "cancel",
    "retry"
  ],
  "html": "<div class=\"widget\"><label class=\"upload-zone\" for=\"upload-file\"><span class=\"upload-arrow\" aria-hidden=\"true\">↑</span><strong>Choose a file</strong><span>PDF, PNG, JPEG, or text · up to 5 MB</span><input id=\"upload-file\" type=\"file\" accept=\".pdf,.png,.jpg,.jpeg,.txt\"></label><div class=\"upload-file-row\" id=\"upload-file-row\" hidden><span class=\"upload-file-icon\" aria-hidden=\"true\">≡</span><div><strong id=\"upload-name\"></strong><span id=\"upload-size\"></span></div><button class=\"btn btn-small\" id=\"upload-remove\">Remove</button></div><div class=\"upload-progress-wrap\" id=\"upload-progress-wrap\" hidden><div class=\"control-row\"><span id=\"upload-label\">Ready</span><output id=\"upload-percent\">0%</output></div><progress id=\"upload-progress\" max=\"100\" value=\"0\" aria-label=\"Simulated upload progress\"></progress></div><label class=\"control-row\"><input type=\"checkbox\" id=\"upload-failure\"> Simulate a connection failure</label><div class=\"control-row\"><button class=\"btn btn-primary\" id=\"upload-start\" disabled>Start simulation</button><button class=\"btn\" id=\"upload-cancel\" disabled>Cancel</button></div><p class=\"hint\" id=\"upload-status\" role=\"status\">Files stay on your device. This example simulates transfer; it sends no file.</p></div>",
  "css": ".widget{max-width:540px;margin:auto;display:grid;gap:22px;font-size:13px}.widget h2,.widget h3{font-size:16px;font-weight:550;letter-spacing:-.2px;margin:0}.widget p{line-height:1.65}.widget .hint{font-size:12px;color:var(--muted);margin:0}.widget .control-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.widget label{font-size:12px}.widget input:not([type=checkbox]):not([type=radio]),.widget select{font-size:13px}.widget button{cursor:pointer}.widget .rule{border-top:1px solid var(--line);padding-top:20px}.widget :focus-visible{outline:2px solid var(--ink);outline-offset:3px}.upload-zone{display:grid;justify-items:center;gap:10px;padding:26px 20px;border:1px dashed var(--line);border-radius:8px;cursor:pointer}.upload-arrow{width:34px;height:34px;border:1px solid var(--line);border-radius:7px;display:grid;place-items:center;font-size:21px}.upload-zone strong{font-size:13px;font-weight:550}.upload-zone>span:last-of-type{font-size:11px;color:var(--muted)}.upload-zone input{max-width:100%;font-size:11px!important;margin-top:9px}.upload-file-row{display:flex;gap:12px;align-items:center}.upload-file-icon{width:34px;height:40px;border:1px solid var(--line);border-radius:5px;display:grid;place-items:center;font-size:23px;color:var(--muted)}.upload-file-row>div{flex:1;min-width:0;display:grid;gap:5px}.upload-file-row strong{font-size:12px;font-weight:550;overflow-wrap:anywhere}.upload-file-row>div>span{font-size:11px;color:var(--muted)}.upload-progress-wrap .control-row{justify-content:space-between;font-size:11px;margin-bottom:10px}.upload-progress-wrap progress{width:100%;height:6px;accent-color:var(--ink);border:0}.upload-progress-wrap progress::-webkit-progress-bar{background:var(--surface-2);border-radius:6px}.upload-progress-wrap progress::-webkit-progress-value{background:var(--ink);border-radius:6px}" + `
.upload-zone { grid-template-columns:minmax(0,1fr);border-radius:3px; }
.upload-zone input { width:min(100%,240px);min-width:0; }
.upload-file-row { border-radius:4px;border-inline-start:3px solid var(--ink); }
.upload-arrow { transform:rotate(-8deg); }
`,
  "setup": function(){let file=null,progress=0,timer=null,busy=false;const stop=()=>{clearInterval(timer);timer=null;busy=false;$('#upload-start').disabled=!file;$('#upload-cancel').disabled=true;$('#upload-remove').disabled=false;$('#upload-file').disabled=false;};const update=()=>{$('#upload-progress').value=progress;$('#upload-percent').textContent=progress+'%';};function reset(){stop();file=null;progress=0;$('#upload-file').value='';$('#upload-file-row').hidden=true;$('#upload-progress-wrap').hidden=true;$('#upload-start').disabled=true;$('#upload-start').textContent='Start simulation';$('#upload-status').textContent='Files stay on your device. No file is sent.';}$('#upload-file').onchange=e=>{stop();const candidate=e.target.files[0];if(!candidate)return;const extension=candidate.name.split('.').pop().toLowerCase();if(!['pdf','png','jpg','jpeg','txt'].includes(extension)||candidate.size>5*1024*1024){reset();$('#upload-status').textContent='Choose a PDF, PNG, JPEG, or text file no larger than 5 MB.';return;}file=candidate;progress=0;$('#upload-name').textContent=file.name;$('#upload-size').textContent=(file.size/1024).toFixed(1)+' KB · local file';$('#upload-file-row').hidden=false;$('#upload-progress-wrap').hidden=false;$('#upload-label').textContent='Ready';$('#upload-start').disabled=false;$('#upload-start').textContent='Start simulation';$('#upload-status').textContent='Ready. Only the filename and size are read.';update();};$('#upload-start').onclick=()=>{if(!file||busy)return;busy=true;progress=0;update();$('#upload-start').disabled=true;$('#upload-cancel').disabled=false;$('#upload-remove').disabled=true;$('#upload-file').disabled=true;$('#upload-label').textContent='Simulating transfer';$('#upload-status').textContent='Transfer simulation started.';const fail=$('#upload-failure').checked;timer=setInterval(()=>{progress=Math.min(100,progress+10);update();if(fail&&progress>=50){stop();$('#upload-failure').checked=false;$('#upload-label').textContent='Connection interrupted';$('#upload-start').textContent='Retry simulation';$('#upload-status').textContent='Simulated connection failure. Your selected file is preserved; retry is available.';}else if(progress===100){stop();$('#upload-label').textContent='Complete';$('#upload-start').textContent='Run again';$('#upload-status').textContent='Simulation complete. No file was uploaded.';}},160);};$('#upload-cancel').onclick=()=>{stop();$('#upload-label').textContent='Cancelled';$('#upload-start').textContent='Restart simulation';$('#upload-status').textContent='Cancelled. Your file remains selected.';};$('#upload-remove').onclick=reset;addEventListener('pagehide',stop);},
  "usage": "A real upload should validate on the server as well as the client, preserve selection on recoverable errors, and distinguish local processing from network transfer. This specimen reads file metadata and runs a disclosed progress simulation; it does not validate file content or contact a server.",
  "steps": [
    "Choose an allowed local file and start the simulation.",
    "Cancel midway, then restart.",
    "Enable connection failure and test Retry simulation."
  ],
  "accessibility": [
    "Native labeled file input and progress element.",
    "Progress has a text percentage; terminal results use a polite live region.",
    "Cancellation and retry are available through ordinary buttons."
  ],
  "performance": [
    "One bounded timer runs only during simulation and is cleared on cancellation or page exit.",
    "File contents are not loaded into memory."
  ],
  "principles": [
    {
      "title": "Progress should be honest",
      "body": "Distinguish measured transfer from a demonstration, and preserve the user’s selection through recoverable failures."
    }
  ],
  "related": [
    "offline-retry",
    "async-states"
  ]
},
{
  "category": "components",
  "sourceModule": "components",
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/",
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details"
  ],
  "id": "navigation-paths",
  "cardHeight": 420,
  "title": "Breadcrumb, tree & pagination",
  "summary": "Browse folders, keep your location, and move through a paginated list.",
  "tags": [
    "breadcrumb",
    "tree",
    "pagination",
    "navigation",
    "information architecture"
  ],
  "html": "<div class=\"widget\"><nav aria-label=\"Breadcrumb\" class=\"nav-breadcrumb\" id=\"nav-breadcrumb\"></nav><div class=\"nav-workspace\"><nav class=\"nav-folders\" aria-label=\"Folder navigation\"><details open><summary>Workspace</summary><button data-folder=\"all\" aria-current=\"page\">All documents</button><details open><summary>Design</summary><button data-folder=\"foundations\">Foundations</button><button data-folder=\"components\">Components</button></details><button data-folder=\"research\">Research</button></details></nav><div class=\"nav-results\"><h3 id=\"nav-heading\">All documents</h3><ul id=\"nav-file-list\"></ul><nav class=\"nav-pages\" aria-label=\"Document pages\"><button id=\"nav-prev\" aria-label=\"Previous page\">←</button><div id=\"nav-page-buttons\"></div><button id=\"nav-next\" aria-label=\"Next page\">→</button></nav></div></div><p id=\"nav-status\" class=\"hint\" role=\"status\"></p></div>",
  "css": ".widget{max-width:540px;margin:auto;display:grid;gap:22px;font-size:13px}.widget h2,.widget h3{font-size:16px;font-weight:550;letter-spacing:-.2px;margin:0}.widget p{line-height:1.65}.widget .hint{font-size:12px;color:var(--muted);margin:0}.widget .control-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.widget label{font-size:12px}.widget input:not([type=checkbox]):not([type=radio]),.widget select{font-size:13px}.widget button{cursor:pointer}.widget .rule{border-top:1px solid var(--line);padding-top:20px}.widget :focus-visible{outline:2px solid var(--ink);outline-offset:3px}.nav-breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:11px;color:var(--muted)}.nav-breadcrumb button{border:0;background:transparent;padding:6px 0;font-size:11px;color:inherit}.nav-breadcrumb [aria-current]{color:var(--ink)}.nav-workspace{display:grid;grid-template-columns:140px minmax(0,1fr);border-block:1px solid var(--line);min-height:290px}.nav-folders{padding:18px 15px 18px 0;border-right:1px solid var(--line);font-size:11px}.nav-folders summary{padding:9px 0;cursor:pointer;font-weight:550}.nav-folders details details{margin-left:10px}.nav-folders button{display:block;width:100%;border:0;background:transparent;text-align:left;font-size:11px;color:var(--muted);padding:10px 8px;border-radius:5px}.nav-folders button[aria-current]{background:var(--surface-2);color:var(--ink);font-weight:550}.nav-results{padding:22px 0 16px 20px;min-width:0}.nav-results h3{font-size:13px}.nav-results ul{list-style:none;padding:0;margin:16px 0}.nav-results li{display:flex;align-items:center;gap:10px;padding:13px 0;border-bottom:1px solid var(--line);font-size:11px}.nav-results li span:first-child{font:9px ui-monospace,monospace;color:var(--muted)}.nav-results li span:last-child{overflow-wrap:anywhere}.nav-pages,.nav-pages>div{display:flex;gap:4px;align-items:center}.nav-pages{justify-content:space-between}.nav-pages button{min-width:32px;min-height:34px;border:1px solid transparent;border-radius:5px;background:transparent;font-size:11px}.nav-pages button[aria-current]{border-color:var(--line);background:var(--surface-2)}@media(max-width:380px){.nav-workspace{grid-template-columns:108px minmax(0,1fr)}.nav-folders{padding-right:9px}.nav-results{padding-left:14px}.nav-folders button{font-size:10px}.nav-pages button{min-width:27px}}" + `
.nav-breadcrumb { border-block-end:1px solid var(--line);padding-block-end:8px; }
.nav-folders { border-inline-start:2px solid var(--line);padding-inline-start:10px; }
.nav-pages { flex-wrap:wrap;gap:6px; }
`,
  "setup": function(){const files=[['Colors','foundations'],['Typography','foundations'],['Spacing','foundations'],['Surfaces','foundations'],['Buttons','components'],['Fields','components'],['Navigation','components'],['Overlays','components'],['Interview notes','research'],['Usability plan','research'],['Findings','research'],['Journey map','research']];let folder='all',page=1;const labels={all:'All documents',foundations:'Foundations',components:'Components',research:'Research'};function change(value){folder=value;page=1;render();}function render(){const items=files.filter(x=>folder==='all'||x[1]===folder),pages=Math.max(1,Math.ceil(items.length/3));page=Math.min(page,pages);$('#nav-heading').textContent=labels[folder];$$('[data-folder]').forEach(b=>{if(b.dataset.folder===folder)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});const crumbs=$('#nav-breadcrumb');crumbs.replaceChildren();const home=document.createElement('button');home.textContent='Workspace';home.onclick=()=>change('all');crumbs.append(home);if(folder!=='all'){const separator=document.createElement('span');separator.textContent='/';separator.setAttribute('aria-hidden','true');const current=document.createElement('span');current.textContent=labels[folder];current.setAttribute('aria-current','page');crumbs.append(separator,current);}else home.setAttribute('aria-current','page');const list=$('#nav-file-list');list.replaceChildren();items.slice((page-1)*3,page*3).forEach((file,index)=>{const li=document.createElement('li'),n=document.createElement('span'),name=document.createElement('span');n.textContent=String((page-1)*3+index+1).padStart(2,'0');name.textContent=file[0];li.append(n,name);list.append(li);});const buttons=$('#nav-page-buttons');buttons.replaceChildren();for(let n=1;n<=pages;n++){const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-label','Page '+n);if(n===page)b.setAttribute('aria-current','page');b.onclick=()=>{page=n;render();[...$('#nav-page-buttons').children][n-1]?.focus();};buttons.append(b);}$('#nav-prev').disabled=page===1;$('#nav-next').disabled=page===pages;$('#nav-status').textContent=labels[folder]+' · page '+page+' of '+pages+' · '+items.length+' documents';}$$('[data-folder]').forEach(b=>b.onclick=()=>change(b.dataset.folder));$('#nav-prev').onclick=()=>{page--;render();if($('#nav-prev').disabled)$('#nav-page-buttons button').focus();};$('#nav-next').onclick=()=>{page++;render();if($('#nav-next').disabled)$('#nav-page-buttons button[aria-current]').focus();};render();},
  "usage": "Use breadcrumbs for location, a folder hierarchy for navigation, and pagination for a bounded result set. This tree-shaped navigation deliberately uses native disclosures and buttons rather than claiming the full ARIA tree widget pattern. A production integration should connect destinations to URLs and browser history.",
  "steps": [
    "Open Foundations and Research, then return through Workspace.",
    "Collapse and expand Design using its summary.",
    "Browse all four pages and check the disabled boundaries."
  ],
  "accessibility": [
    "Separate navigation landmarks have distinct names.",
    "Current folder, breadcrumb, and page use aria-current.",
    "Disclosure controls are native; pagination uses labeled buttons."
  ],
  "performance": [
    "Only the current three rows are rendered from a fixed local dataset."
  ],
  "principles": [
    {
      "title": "Always show the way back",
      "body": "Location and available navigation should agree, while page changes preserve the active folder."
    }
  ],
  "related": [
    "master-detail",
    "search-detail-flow"
  ]
},
{
  "category": "components",
  "sourceModule": "components",
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/"
  ],
  "id": "avatar-identity",
  "cardHeight": 400,
  "title": "Avatars & identity",
  "summary": "Test initials, presence, shape, and an expandable member group.",
  "tags": [
    "avatar",
    "presence",
    "badge",
    "brand",
    "identity"
  ],
  "html": "<div class=\"widget\"><div class=\"control-row\"><label for=\"avatar-name\">Name<input id=\"avatar-name\" value=\"Alex Morgan\" maxlength=\"40\" autocomplete=\"off\"></label><label for=\"avatar-shape\">Shape<select id=\"avatar-shape\"><option value=\"50%\">Circle</option><option value=\"8px\">Rounded</option><option value=\"0\">Square</option></select></label><label for=\"avatar-presence\">Presence<select id=\"avatar-presence\"><option>Available</option><option>Away</option><option>Busy</option><option>Offline</option></select></label></div><div class=\"avatar-person\"><div class=\"avatar-main\" aria-hidden=\"true\"><span id=\"avatar-initials\">AM</span><i id=\"avatar-dot\"></i></div><div><strong id=\"avatar-display\">Alex Morgan</strong><span id=\"avatar-state\">Available</span></div></div><div class=\"avatar-members\"><div><h3>Design workspace</h3><p class=\"hint\">6 example members</p></div><div class=\"avatar-group\" aria-label=\"Workspace members\"><span aria-label=\"Alex Morgan\">AM</span><span aria-label=\"Sam Chen\">SC</span><span aria-label=\"Jordan Lee\">JL</span><button id=\"avatar-more\" aria-label=\"Show all 6 members\">+3</button></div></div><dialog id=\"avatar-dialog\" aria-labelledby=\"avatar-dialog-title\"><h3 id=\"avatar-dialog-title\">Workspace members</h3><ul><li>Alex Morgan <span>Owner</span></li><li>Sam Chen <span>Editor</span></li><li>Jordan Lee <span>Editor</span></li><li>Robin Park <span>Viewer</span></li><li>Taylor Fox <span>Viewer</span></li><li>Casey Ray <span>Viewer</span></li></ul><button class=\"btn\" id=\"avatar-close\">Close</button></dialog><p id=\"avatar-status\" class=\"hint\" role=\"status\">Initials are a reliable fallback when a profile image is unavailable.</p></div>",
  "css": ".widget{max-width:540px;margin:auto;display:grid;gap:22px;font-size:13px}.widget h2,.widget h3{font-size:16px;font-weight:550;letter-spacing:-.2px;margin:0}.widget p{line-height:1.65}.widget .hint{font-size:12px;color:var(--muted);margin:0}.widget .control-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.widget label{font-size:12px}.widget input:not([type=checkbox]):not([type=radio]),.widget select{font-size:13px}.widget button{cursor:pointer}.widget .rule{border-top:1px solid var(--line);padding-top:20px}.widget :focus-visible{outline:2px solid var(--ink);outline-offset:3px}.widget #avatar-name{width:180px}.avatar-person{display:flex;align-items:center;gap:16px;padding:26px 0;border-block:1px solid var(--line)}.avatar-main{position:relative;display:grid;place-items:center;width:62px;height:62px;border-radius:var(--avatar-radius,50%);background:var(--surface-2);border:1px solid var(--line);font-size:20px;font-weight:500}.avatar-main i{position:absolute;bottom:0;right:1px;width:12px;height:12px;border:3px solid var(--surface);border-radius:50%;background:#407b59}.avatar-person>div:last-child{display:grid;gap:8px}.avatar-person strong{font-size:15px;font-weight:550}.avatar-person>div>span:last-child:not(#avatar-initials){font-size:12px;color:var(--muted)}.avatar-members{display:flex;justify-content:space-between;gap:18px;align-items:center}.avatar-members h3{font-size:13px}.avatar-members .hint{font-size:11px;margin-top:6px}.avatar-group{display:flex;padding-left:8px}.avatar-group>span,.avatar-group>button{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;border:2px solid var(--surface);background:var(--surface-2);color:var(--ink);font-size:10px;margin-left:-8px;box-shadow:0 0 0 1px var(--line)}.avatar-group>button{min-height:36px;z-index:1}#avatar-dialog{width:min(370px,calc(100vw - 32px));padding:24px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink)}#avatar-dialog::backdrop{background:#0005}#avatar-dialog ul{list-style:none;padding:0;margin:20px 0}#avatar-dialog li{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid var(--line);font-size:12px}#avatar-dialog li span{font-size:11px;color:var(--muted)}" + `
.avatar-person { border-radius:4px; }
.avatar-main { outline:1px solid var(--line);outline-offset:4px; }
.avatar-members { border-block-start:1px solid var(--line);padding-block-start:9px; }
`,
  "setup": function(){const colors={Available:'#407b59',Away:'#9a7229',Busy:'#a64943',Offline:'#8b8b94'};$('#avatar-name').oninput=e=>{const name=e.target.value.trim(),parts=name.split(/\s+/).filter(Boolean);$('#avatar-display').textContent=name||'Unnamed member';$('#avatar-initials').textContent=parts.length?parts.map(x=>Array.from(x)[0]).filter(Boolean).slice(0,2).join('').toUpperCase():'?';};$('#avatar-shape').onchange=e=>$('.avatar-main').style.setProperty('--avatar-radius',e.target.value);$('#avatar-presence').onchange=e=>{$('#avatar-state').textContent=e.target.value;$('#avatar-dot').style.background=colors[e.target.value];$('#avatar-status').textContent='Presence changed to '+e.target.value.toLowerCase()+'. The label communicates the same state as the dot.';};const dialog=$('#avatar-dialog');$('#avatar-more').onclick=()=>dialog.showModal();$('#avatar-close').onclick=()=>dialog.close();dialog.onclose=()=>$('#avatar-more').focus();},
  "usage": "Avatars help identify people; initials provide a useful fallback. Presence needs a text label as well as a colored dot. An overlapping group should offer a way to inspect the hidden members. All names and roles here are illustrative local data.",
  "steps": [
    "Change the name and compare fallback initials.",
    "Switch shape and presence.",
    "Open +3 and close the full member list with Escape."
  ],
  "accessibility": [
    "The main decorative avatar is hidden from assistive technology because the full name is adjacent.",
    "Presence has a text equivalent.",
    "The member dialog has a title and returns focus to its trigger."
  ],
  "performance": [
    "Initials are generated locally; no profile-image requests."
  ],
  "principles": [
    {
      "title": "Identity survives missing images",
      "body": "Preserve the name and role even when a picture, color, or presence service is unavailable."
    }
  ],
  "related": [
    "icon-language",
    "dialog-sheet"
  ]
},
{
  "category": "components",
  "sourceModule": "components",
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/",
    "https://www.w3.org/WAI/tutorials/forms/",
    "https://www.w3.org/WAI/ARIA/apg/patterns/carousel/"
  ],
  "id": "carousel-lightbox",
  "cardHeight": 430,
  "title": "Gallery & lightbox",
  "summary": "Browse a small collection and inspect a selected illustration in a modal viewer.",
  "tags": [
    "carousel",
    "gallery",
    "lightbox",
    "viewer",
    "media"
  ],
  "html": "<div class=\"widget\"><section class=\"gallery\" aria-label=\"Illustration gallery\" aria-roledescription=\"carousel\"><div class=\"gallery-art\" id=\"gallery-art\" data-scene=\"0\"><div class=\"gallery-sun\"></div><div class=\"gallery-hill gallery-hill-back\"></div><div class=\"gallery-hill\"></div><button id=\"gallery-expand\" aria-label=\"Open selected illustration in viewer\">↗</button></div><div class=\"gallery-caption\"><div><strong id=\"gallery-title\">Quiet morning</strong><span id=\"gallery-position\">1 / 4</span></div><div class=\"gallery-arrows\"><button id=\"gallery-prev\" aria-label=\"Previous illustration\">←</button><button id=\"gallery-next\" aria-label=\"Next illustration\">→</button></div></div><div class=\"gallery-thumbnails\" aria-label=\"Choose an illustration\"><button data-scene=\"0\" aria-label=\"Show Quiet morning\" aria-current=\"true\"></button><button data-scene=\"1\" aria-label=\"Show Late afternoon\"></button><button data-scene=\"2\" aria-label=\"Show Blue hour\"></button><button data-scene=\"3\" aria-label=\"Show Winter light\"></button></div></section><dialog id=\"gallery-dialog\" aria-labelledby=\"gallery-dialog-title\"><div class=\"gallery-dialog-heading\"><h3 id=\"gallery-dialog-title\">Quiet morning</h3><button id=\"gallery-close\" aria-label=\"Close viewer\">×</button></div><div class=\"gallery-art\" id=\"gallery-large\" data-scene=\"0\"><div class=\"gallery-sun\"></div><div class=\"gallery-hill gallery-hill-back\"></div><div class=\"gallery-hill\"></div></div><div class=\"gallery-dialog-footer\"><button class=\"btn\" id=\"gallery-large-prev\">← Previous</button><button class=\"btn\" id=\"gallery-large-next\">Next →</button></div></dialog><p class=\"hint\" id=\"gallery-status\" role=\"status\">Original CSS illustrations. Manual navigation; no autoplay.</p></div>",
  "css": ".widget{max-width:540px;margin:auto;display:grid;gap:22px;font-size:13px}.widget h2,.widget h3{font-size:16px;font-weight:550;letter-spacing:-.2px;margin:0}.widget p{line-height:1.65}.widget .hint{font-size:12px;color:var(--muted);margin:0}.widget .control-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.widget label{font-size:12px}.widget input:not([type=checkbox]):not([type=radio]),.widget select{font-size:13px}.widget button{cursor:pointer}.widget .rule{border-top:1px solid var(--line);padding-top:20px}.widget :focus-visible{outline:2px solid var(--ink);outline-offset:3px}.gallery-art{position:relative;aspect-ratio:1.8;overflow:hidden;border-radius:8px;background:#eae8e4;isolation:isolate}.gallery-sun{position:absolute;width:18%;aspect-ratio:1;border-radius:50%;background:#f6f4ef;left:19%;top:19%}.gallery-hill{position:absolute;width:95%;height:90%;border-radius:50% 50% 0 0;background:#adafa6;bottom:-50%;left:-20%;transform:rotate(10deg)}.gallery-hill-back{background:#d1d1c7;width:110%;left:25%;bottom:-40%;transform:rotate(-15deg)}[data-scene=\"1\"].gallery-art{background:#e9d9c6}[data-scene=\"1\"] .gallery-sun{background:#f5eee5;left:65%;top:30%}[data-scene=\"1\"] .gallery-hill{background:#a58775}[data-scene=\"1\"] .gallery-hill-back{background:#c4aa91}[data-scene=\"2\"].gallery-art{background:#cfd8e4}[data-scene=\"2\"] .gallery-sun{background:#f4f6f7;left:72%;top:16%}[data-scene=\"2\"] .gallery-hill{background:#687c94}[data-scene=\"2\"] .gallery-hill-back{background:#9faec0}[data-scene=\"3\"].gallery-art{background:#e4e6e8}[data-scene=\"3\"] .gallery-sun{background:#fff;left:34%;top:15%}[data-scene=\"3\"] .gallery-hill{background:#a4a9b0}[data-scene=\"3\"] .gallery-hill-back{background:#c6cbd0}.gallery-art>button{position:absolute;right:12px;top:12px;min-width:34px;min-height:34px;border:1px solid #ffffff77;background:#ffffffdd;color:#222;border-radius:6px;font-size:17px;z-index:2}.gallery-caption{display:flex;align-items:center;justify-content:space-between;padding:18px 0;gap:14px}.gallery-caption>div:first-child{display:grid;gap:6px}.gallery-caption strong{font-size:13px;font-weight:550}.gallery-caption span{font-size:10px;color:var(--muted);font-variant-numeric:tabular-nums}.gallery-arrows{display:flex;gap:7px}.gallery-arrows button{width:35px;height:35px;background:transparent;border:1px solid var(--line);border-radius:6px;font-size:14px}.gallery-thumbnails{display:flex;gap:9px}.gallery-thumbnails button{width:53px;height:36px;min-height:36px;border:3px solid var(--surface);border-radius:5px;background:linear-gradient(155deg,#eae8e4 50%,#adafa6 51%)}.gallery-thumbnails button:nth-child(2){background:linear-gradient(155deg,#e9d9c6 50%,#a58775 51%)}.gallery-thumbnails button:nth-child(3){background:linear-gradient(155deg,#cfd8e4 50%,#687c94 51%)}.gallery-thumbnails button:nth-child(4){background:linear-gradient(155deg,#e4e6e8 50%,#a4a9b0 51%)}.gallery-thumbnails [aria-current]{outline:1px solid var(--ink);outline-offset:2px}#gallery-dialog{width:min(720px,calc(100vw - 28px));border:1px solid var(--line);border-radius:10px;padding:20px;background:var(--surface);color:var(--ink)}#gallery-dialog::backdrop{background:#0008}.gallery-dialog-heading{display:flex;justify-content:space-between;gap:18px;align-items:center;margin-bottom:18px}.gallery-dialog-heading button{border:1px solid var(--line);background:transparent;border-radius:5px;min-height:34px;min-width:34px;font-size:20px}.gallery-dialog-footer{display:flex;justify-content:space-between;gap:12px;margin-top:18px}" + `
.gallery-art { border-radius:3px; }
.gallery-caption { font-family:Georgia,serif; }
.gallery-thumbnails [aria-pressed=true] { outline-offset:3px; }
`,
  "setup": function(){const titles=['Quiet morning','Late afternoon','Blue hour','Winter light'];let current=0;const dialog=$('#gallery-dialog');function show(index){current=(index+titles.length)%titles.length;$('#gallery-art').dataset.scene=current;$('#gallery-large').dataset.scene=current;$('#gallery-title').textContent=titles[current];$('#gallery-dialog-title').textContent=titles[current];$('#gallery-position').textContent=(current+1)+' / '+titles.length;$$('.gallery-thumbnails button').forEach((b,i)=>{if(i===current)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});$('#gallery-status').textContent=titles[current]+', illustration '+(current+1)+' of '+titles.length+'.';$('#gallery-art').setAttribute('aria-label',titles[current]+': an abstract landscape with a sun and layered hills.');$('#gallery-art').setAttribute('role','group');$('#gallery-large').setAttribute('role','img');$('#gallery-large').setAttribute('aria-label',titles[current]+': an abstract landscape with a sun and layered hills.');}$('#gallery-prev').onclick=()=>show(current-1);$('#gallery-next').onclick=()=>show(current+1);$('#gallery-large-prev').onclick=()=>show(current-1);$('#gallery-large-next').onclick=()=>show(current+1);$$('.gallery-thumbnails button').forEach(b=>b.onclick=()=>show(Number(b.dataset.scene)));$('#gallery-expand').onclick=()=>dialog.showModal();$('#gallery-close').onclick=()=>dialog.close();dialog.onclose=()=>$('#gallery-expand').focus();dialog.onkeydown=e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(current-1);}if(e.key==='ArrowRight'){e.preventDefault();show(current+1);}};show(0);},
  "usage": "A small gallery can use explicit Previous/Next controls and named thumbnails. Keep autoplay off unless there is a strong reason and a clear pause control. The modal viewer preserves selection, exposes a title, and returns focus when closed.",
  "steps": [
    "Use arrows or thumbnails to choose an illustration.",
    "Open the viewer and use keyboard arrows.",
    "Close with Escape and check that focus returns to Open viewer."
  ],
  "accessibility": [
    "Manual carousel controls have accessible names and a current-item state.",
    "Illustrations have text descriptions; the dialog has a title.",
    "Selection is announced without moving focus on every slide."
  ],
  "performance": [
    "Original CSS shapes require no image download; no autoplay or permanent animation loop."
  ],
  "principles": [
    {
      "title": "Let the user set the pace",
      "body": "Explicit navigation keeps media browsing predictable and avoids timed content changes."
    }
  ],
  "related": [
    "dialog-sheet",
    "keyboard-focus"
  ]
}
];

// A select-only control intentionally separate from the editable combobox.
componentDemos.push({
  id:'custom-select',category:'components',title:'Custom dropdown, complete',
  summary:'Assign a task through a custom select with typeahead, disabled choices, an empty state, and a touch-friendly popup.',
  tags:['dropdown','select','listbox','typeahead','popover','touch','keyboard'],featured:true,cardHeight:360,previewHeight:620,
  html:`<section class="cs-widget" aria-label="Task assignment"><div class="cs-project"><span class="cs-project-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16v13H4zM8 3h8v4H8zM4 12h16"/></svg></span><div><span class="cs-overline">IN THE STUDIO</span><h2>Website refresh</h2></div><span class="cs-project-count">04 / 08</span></div><div class="cs-progress" aria-hidden="true"><span></span></div><div class="cs-field"><span id="cs-label" class="cs-label">Assign to</span><button id="cs-trigger" class="cs-trigger" type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="cs-list" aria-labelledby="cs-label cs-value" aria-describedby="cs-help"><span class="cs-person" id="cs-avatar" aria-hidden="true">MR</span><span><strong id="cs-value">Mira Ross</strong><small id="cs-role">Product designer</small></span><svg class="cs-chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 8 4 4 4-4"/></svg></button><div id="cs-popup" class="cs-popup" popover="manual" hidden><div class="cs-popup-heading"><span>Choose an assignee</span><button id="cs-dismiss" type="button" tabindex="-1" aria-label="Close assignee choices">×</button></div><ul id="cs-list" role="listbox" aria-labelledby="cs-label"></ul><p id="cs-empty-message" class="cs-empty-message" hidden>No one is available right now. Your current assignment is kept.</p><div class="cs-popup-footer"><span>Type a name to jump to it</span><kbd>Esc</kbd></div></div></div><p id="cs-help" class="cs-help">One owner. A clear next step.</p><div class="cs-assignment"><span class="cs-assignment-dot" aria-hidden="true"></span><span id="cs-result" role="status">Mira owns the next design review.</span></div><div class="cs-example-controls"><label><input type="checkbox" id="cs-empty"> Preview an unavailable team</label><button type="button" id="cs-reset">Reset</button></div></section>`,
  css:`.cs-widget{width:100%;max-width:480px;margin:auto;display:grid;gap:15px;color:var(--ink)}.cs-project{display:flex;align-items:center;gap:12px}.cs-project-mark{width:44px;height:44px;display:grid;place-items:center;border:1px solid var(--line);border-radius:13px;background:var(--surface-2);flex-shrink:0}.cs-project-mark svg{width:22px;height:22px}.cs-project>div{min-width:0;flex:1}.cs-overline{font-size:9px;letter-spacing:.12em;color:var(--muted)}.cs-project h2{font-size:19px;line-height:1.25;letter-spacing:-.55px;margin:4px 0 0}.cs-project-count{font:10px ui-monospace,monospace;color:var(--muted);white-space:nowrap}.cs-progress{height:3px;border-radius:4px;background:var(--surface-2);overflow:hidden}.cs-progress span{display:block;width:50%;height:100%;background:var(--ink)}.cs-field{position:relative;display:grid;gap:9px}.cs-label{font-size:12px;font-weight:550}.cs-trigger{display:flex;align-items:center;gap:11px;width:100%;min-height:68px;padding:12px 14px;border:1px solid var(--line);border-radius:15px;background:var(--surface);text-align:left;box-shadow:0 2px 4px #00000003}.cs-trigger:hover{background:var(--surface-2)}.cs-trigger[aria-expanded="true"]{border-color:var(--ink)}.cs-person{display:grid;place-items:center;width:36px;height:36px;flex-shrink:0;border-radius:50%;background:#dbe8e4;color:#254d43;font-size:11px;font-weight:600}.cs-trigger>span:nth-child(2){min-width:0;flex:1;display:grid;gap:3px}.cs-trigger strong{font-size:14px;font-weight:550;line-height:1.3}.cs-trigger small{font-size:11px;color:var(--muted);font-weight:400}.cs-chevron{width:19px;height:19px;flex-shrink:0;transition:transform .18s}.cs-trigger[aria-expanded="true"] .cs-chevron{transform:rotate(180deg)}.cs-help{font-size:12px;color:var(--muted);margin:-5px 0 0;line-height:1.5}.cs-assignment{display:flex;align-items:flex-start;gap:8px;padding:13px 0;border-block:1px solid var(--line);font-size:12px;line-height:1.5}.cs-assignment-dot{width:6px;height:6px;border-radius:50%;background:var(--ink);margin-top:6px;flex-shrink:0}.cs-example-controls{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.cs-example-controls label{display:flex;gap:8px;align-items:center;font-size:11px;line-height:1.4;min-height:40px;flex:1;min-width:150px}.cs-example-controls input{flex-shrink:0}.cs-example-controls button{font-size:11px;min-height:40px;padding:8px 12px;border-radius:10px}.cs-popup{box-sizing:border-box;position:fixed;inset:auto;margin:0;padding:7px;border:1px solid var(--line);border-radius:18px;background:var(--surface);color:var(--ink);box-shadow:0 16px 48px #00000024;z-index:20;width:320px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 24px);overflow:auto}.cs-popup-heading{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:5px 5px 9px 9px;font-size:12px;font-weight:550}.cs-popup-heading button{display:grid;place-items:center;min-height:32px;width:32px;padding:0;border:0;border-radius:50%;font-size:20px;color:var(--muted);background:var(--surface-2)}.cs-popup ul{list-style:none;padding:0;margin:0;max-height:220px;overflow:auto;overscroll-behavior:contain;scroll-padding-block:6px}.cs-popup li{display:flex;align-items:center;gap:10px;min-height:56px;padding:9px;border-radius:11px;cursor:pointer;outline-offset:-2px}.cs-popup li[data-active="true"]{background:var(--surface-2);outline:1px solid var(--line)}.cs-popup li[aria-disabled="true"]{opacity:.48;cursor:not-allowed}.cs-popup li>span:nth-child(2){display:grid;gap:2px;min-width:0;flex:1}.cs-popup li strong{font-size:13px;font-weight:500}.cs-popup li small{font-size:10px;color:var(--muted);line-height:1.4}.cs-popup li .cs-check{font-size:15px;width:18px;text-align:center}.cs-popup-footer{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 8px 5px;border-top:1px solid var(--line);margin-top:6px;font-size:10px;color:var(--muted)}.cs-popup-footer kbd{border:1px solid var(--line);padding:1px 5px;border-radius:4px;font:10px ui-monospace,monospace}.cs-empty-message{padding:22px 12px;font-size:13px;line-height:1.6;color:var(--muted);margin:0}.cs-popup::backdrop{background:transparent}html[data-compact="true"] .cs-widget{gap:11px}html[data-compact="true"] .cs-project h2{font-size:17px}html[data-compact="true"] .cs-trigger{min-height:62px}html[data-compact="true"] .cs-assignment{padding-block:9px}@media(max-width:520px),(pointer:coarse){.cs-popup{border-radius:20px;max-height:calc(100dvh - 24px)}.cs-popup li{min-height:58px}.cs-popup ul{max-height:min(280px,calc(100dvh - 150px))}.cs-popup-heading button{width:40px;min-height:40px}.cs-trigger{min-height:68px}.cs-example-controls label,.cs-example-controls button{min-height:44px}}@media(prefers-reduced-motion:reduce){.cs-chevron{transition:none}}` + `
.cs-project { border-radius:4px; }
.cs-trigger { border-radius:5px; }
.cs-popup { border-radius:6px; }
`,
  setup:function(){
    const trigger=$('#cs-trigger'),popup=$('#cs-popup'),list=$('#cs-list');
    const controller=new AbortController(),signal=controller.signal;
    const people=[{id:'mira',name:'Mira Ross',role:'Product designer',initials:'MR',color:'#dbe8e4'},{id:'theo',name:'Theo Park',role:'Design engineer',initials:'TP',color:'#e2e3f2'},{id:'aya',name:'Aya Chen',role:'Content designer',initials:'AC',color:'#f1e2d5'},{id:'eli',name:'Eli Reed',role:'On leave · unavailable',initials:'ER',color:'#e4e4e7',disabled:true},{id:'jules',name:'Jules Ford',role:'Research lead',initials:'JF',color:'#e4e9d4'}];
    let selected='mira',active=-1,opened=false,query='',queryTimer=0,disposed=false;
    const on=(node,type,fn)=>node.addEventListener(type,fn,{signal});
    const choices=()=>$('#cs-empty').checked?[]:people;
    const enabled=()=>choices().map((p,i)=>p.disabled?-1:i).filter(i=>i>=0);
    function clearQuery(){clearTimeout(queryTimer);queryTimer=0;query='';}
    function place(){
      if(!opened||disposed)return;
      const r=trigger.getBoundingClientRect(),viewport=window.visualViewport,w=viewport?.width||window.innerWidth,h=viewport?.height||window.innerHeight,leftEdge=viewport?.offsetLeft||0,topEdge=viewport?.offsetTop||0;
      const phone=w<=520||matchMedia('(pointer:coarse)').matches||document.documentElement.dataset.compact==='true';
      popup.style.width=Math.min(phone?w-24:Math.max(300,r.width),w-24)+'px';popup.style.maxHeight=Math.max(48,h-24)+'px';
      const height=popup.getBoundingClientRect().height;
      if(phone){popup.style.left=(leftEdge+12)+'px';popup.style.top=Math.max(topEdge+12,topEdge+h-height-12)+'px';popup.style.bottom='auto';return;}
      const left=Math.max(leftEdge+12,Math.min(r.left,leftEdge+w-popup.getBoundingClientRect().width-12));
      popup.style.left=left+'px';popup.style.bottom='auto';popup.style.top=(r.bottom+height+8<=topEdge+h-12?r.bottom+8:Math.max(topEdge+12,r.top-height-8))+'px';
    }
    function highlight(){
      const nodes=[...list.children];nodes.forEach((node,i)=>node.dataset.active=String(i===active));
      const item=nodes[active];
      if(item){trigger.setAttribute('aria-activedescendant',item.id);const top=item.offsetTop-list.offsetTop;if(top<list.scrollTop)list.scrollTop=top;else if(top+item.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=top+item.offsetHeight-list.clientHeight;}
      else trigger.removeAttribute('aria-activedescendant');
    }
    function render(){
      list.replaceChildren();
      choices().forEach((person,index)=>{const option=document.createElement('li');option.id='cs-option-'+person.id;option.setAttribute('role','option');option.setAttribute('aria-selected',String(person.id===selected));option.setAttribute('aria-disabled',String(!!person.disabled));
        const avatar=document.createElement('span');avatar.className='cs-person';avatar.setAttribute('aria-hidden','true');avatar.textContent=person.initials;avatar.style.background=person.color;
        const copy=document.createElement('span'),name=document.createElement('strong'),role=document.createElement('small');name.textContent=person.name;role.textContent=person.role;copy.append(name,role);
        const mark=document.createElement('span');mark.className='cs-check';mark.setAttribute('aria-hidden','true');mark.textContent=person.id===selected?'✓':'';option.append(avatar,copy,mark);
        on(option,'pointerdown',event=>event.preventDefault());on(option,'click',()=>{if(!person.disabled)commit(index);});on(option,'pointermove',event=>{if(event.pointerType==='mouse'&&!person.disabled){active=index;highlight();}});list.append(option);
      });
      $('#cs-empty-message').hidden=choices().length>0;highlight();place();
    }
    function close(){
      if(!opened)return;opened=false;clearQuery();
      try{if(popup.matches(':popover-open'))popup.hidePopover();}catch{}
      popup.hidden=true;trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-activedescendant');active=-1;
    }
    function open(){
      if(opened||disposed)return;opened=true;popup.hidden=false;trigger.setAttribute('aria-expanded','true');
      active=choices().findIndex(person=>person.id===selected&&!person.disabled);if(active<0)active=enabled()[0]??-1;render();
      try{popup.showPopover?.();}catch{}place();
      if(typeof animate==='function')animate(popup,[{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:170,easing:'ease-out'});
    }
    function commit(index){
      const person=choices()[index];if(!person||person.disabled)return;
      selected=person.id;$('#cs-value').textContent=person.name;$('#cs-role').textContent=person.role;$('#cs-avatar').textContent=person.initials;$('#cs-avatar').style.background=person.color;$('#cs-result').textContent=person.name.split(' ')[0]+' owns the next design review.';close();trigger.focus({preventScroll:true});
    }
    on(trigger,'click',()=>opened?close():open());
    on(trigger,'keydown',event=>{
      const keys=['ArrowDown','ArrowUp','Home','End','Enter',' '];
      if(keys.includes(event.key))event.preventDefault();
      if(event.key==='Escape'){if(opened){event.preventDefault();event.stopPropagation();close();}return;}
      if(event.key==='Tab'){if(opened&&active>=0)commit(active);else close();return;}
      if(event.key==='Enter'||event.key===' '){if(opened)commit(active);else open();return;}
      if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
        const wasOpen=opened;open();const available=enabled();if(!available.length)return;let n=available.indexOf(active);
        if(event.key==='Home')n=0;else if(event.key==='End')n=available.length-1;else if(wasOpen)n=Math.max(0,Math.min(available.length-1,n+(event.key==='ArrowDown'?1:-1)));
        active=available[Math.max(0,n)];highlight();return;
      }
      if(event.key.length===1&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();open();clearTimeout(queryTimer);query+=event.key.toLowerCase();queryTimer=setTimeout(clearQuery,650);const repeated=[...query].every(c=>c===query[0]),needle=repeated?query[0]:query;const available=enabled(),from=repeated?available.indexOf(active)+1:0;for(let i=0;i<available.length;i++){const candidate=available[(from+i)%available.length];if(choices()[candidate].name.toLowerCase().startsWith(needle)){active=candidate;highlight();break;}}}
    });
    on($('#cs-dismiss'),'click',()=>{close();trigger.focus({preventScroll:true});});
    on(document,'pointerdown',event=>{if(opened&&!popup.contains(event.target)&&!trigger.contains(event.target))close();});
    on(trigger,'blur',event=>{if(!popup.contains(event.relatedTarget))close();});
    on($('#cs-empty'),'change',()=>{close();$('#cs-result').textContent=$('#cs-empty').checked?'No available people. The existing assignment is preserved.':people.find(p=>p.id===selected).name.split(' ')[0]+' owns the next design review.';});
    on($('#cs-reset'),'click',()=>{$('#cs-empty').checked=false;commit(0);});
    on(window,'resize',place);on(window,'scroll',place);if(window.visualViewport){on(window.visualViewport,'resize',place);on(window.visualViewport,'scroll',place);}
    function cleanup(){if(disposed)return;close();disposed=true;clearQuery();controller.abort();}
    on(window,'pagehide',cleanup);return cleanup;
  },
  usage:'Use a custom select when a choice needs meaningful supporting detail, such as a person’s role and availability. This select-only combobox keeps the committed assignee separate from the option being explored. It uses a native popover top layer where supported and a positioned popup fallback. On a narrow or touch viewport, the same list becomes a reachable bottom panel. It updates a local assignment only; it does not contact a team service.',
  steps:['Open Assign to and choose another available teammate. The local design-review owner changes.','Use Arrow keys, Home, End, and a typed name to explore. Enter or Tab commits; Escape cancels the uncommitted highlight.','Try the unavailable-team state, then Reset. The existing owner remains intact while there are no choices.'],
  accessibility:['The select-only combobox exposes its label, current value, expanded state, listbox relationship, and active descendant.','Keyboard exploration is separate from selection; disabled options remain visible but cannot be selected.','Tab commits and leaves normally. Escape cancels and keeps focus on the trigger. Outside dismissal preserves the committed value.','All options support a single tap; the popup adapts to short, narrow, and touch viewports without disabling browser zoom.'],
  performance:['The small option list renders on open; there is no remote query or polling.','Popup positioning is measured only on open, resize, or scroll while open.','Typeahead uses one bounded timer, and page teardown aborts listeners and clears pending work.'],
  principles:[{title:'Keep exploration reversible',body:'A highlighted option becomes the value only after an explicit commit. Escape keeps the previous owner.'},{title:'Adapt the surface, keep the task',body:'A touch-friendly panel changes placement and target size while preserving the same choices, state, and semantics.'}],
  sources:['https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/','https://developer.mozilla.org/en-US/docs/Web/API/Popover_API','https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html'],related:['combobox-filter','contextual-overlays','selection-controls']
});
