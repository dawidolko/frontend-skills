/*
 * The worker of /check/: loads the audit engine built from the repository and runs it on the text it is sent. It has
 * no other job and makes no request besides loading that one file from this site.
 */
importScripts("/assets/engine.js" + self.location.search);
self.postMessage({ ready: true, version: self.frontendSkills.version });
self.onmessage = function (event) {
  var job = event.data;
  var result = self.frontendSkills.audit({ text: job.text, kind: job.kind });
  var rules = {};
  self.frontendSkills.rules.forEach(function (rule) {
    rules[rule.id] = { title: rule.title, fix: rule.fix };
  });
  result.findings.forEach(function (f) {
    f.title = rules[f.id] ? rules[f.id].title : f.id;
    f.fix = rules[f.id] ? rules[f.id].fix : "";
  });
  self.postMessage({ id: job.id, result: result });
};
