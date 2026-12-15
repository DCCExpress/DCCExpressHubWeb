const fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const { example, validate, path, plan, compile } = vm.runInNewContext(
  fs.readFileSync(__dirname + "/studio/engine.js", "utf8") +
    ";({example,validate,path,plan,compile})",
);
const p = example();
validate(p);
assert.match(compile(p), /DCCX_SIGNAL\(5, 0, 1, 16\)/);
assert.match(compile(p), /IFCLOSED\(1\)/);
assert.match(compile(p), /IF\(102\)/);
assert.equal(path(p, "C1", "A1").length, 2);
assert.throws(() => path(p, "A1", "missing"));
let a = plan(p, "A1", "C1", 12, 35, 10, "FWD", 101);
assert.equal(
  JSON.stringify(a.steps),
  JSON.stringify([
    ["CLOSE", 1],
    ["CLOSE", 2],
    ["DELAY", 800],
    ["FWD", 35],
    ["AT", 102],
    ["FWD", 10],
    ["AT", 103],
    ["STOP", 0],
  ]),
);
p.routes.push(a);
assert.match(compile(p), /SETLOCO\(12\)/);
a.steps.pop();
assert.throws(() => compile(p), /STOP/);
a.steps.push(["STOP", 0], ["RED", 5]);
assert.throws(() => compile(p), /jelző/);
p.signals[0][8] = false;
assert.doesNotMatch(compile(p), /AUTOSTART/);
a.steps.push(["DELAY", 0]);
assert.throws(() => validate(p));
a.steps.pop();
a.name = 'bad"';
assert.throws(() => validate(p));
p.edges[1][2] = 1;
p.edges[1][3] = "THROW";
assert.throws(() => plan(p, "A1", "C1", 12, 35, 10, "FWD", 101), /váltó/);
console.log("Studio engine checks passed");


const roster = example();
roster.locos[0][3] = true;
assert.match(compile(roster), /REV\(40\)/);
assert.doesNotMatch(compile(roster), /FWD\(40\)/);
roster.locos[0][3] = "false";
assert.throws(() => validate(roster));
roster.locos[0][3] = false;
roster.locos[0][2] = "https://example.com/image.jpg";
assert.throws(() => validate(roster));
roster.locos[0][2] = "data:image/svg+xml;base64,YQ==";
assert.throws(() => validate(roster));
console.log("Locomotive profile checks passed");
