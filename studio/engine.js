"use strict";
const ops = {
  CLOSE: "Váltó · egyenes",
  THROW: "Váltó · kitérő",
  RED: "Jelző · vörös",
  AMBER: "Jelző · sárga",
  GREEN: "Jelző · zöld",
  FWD: "Előre",
  REV: "Hátra",
  AT: "Szenzor aktív",
  AFTER: "Aktív, majd szabad",
  STOP: "Megállás",
  DELAY: "Várakozás (ms)",
  FON: "Funkció be",
  FOFF: "Funkció ki",
};
const images = ["szergej", "bobo", "csorgo", "traxx"];
function example() {
  return {
    version: 1,
    locos: [
      ["Szergej", 12, "szergej"],
      ["Bobó", 18, "bobo"],
      ["Csörgő", 10, "csorgo"],
    ],
    blocks: [
      ["A1", 101],
      ["B1", 102],
      ["C1", 103],
      ["B2", 104],
    ],
    edges: [
      ["A1", "B1", 1, "CLOSE"],
      ["B1", "C1", 2, "CLOSE"],
      ["A1", "B2", 1, "THROW"],
      ["B2", "C1", 2, "THROW"],
    ],
    signals: [[5, 0, 1, 16, 102, 103, 1, "CLOSE", true]],
    routes: [
      {
        id: 100,
        name: "A1 - C1",
        cab: 12,
        steps: [
          ["CLOSE", 1],
          ["CLOSE", 2],
          ["DELAY", 800],
          ["FWD", 40],
          ["AT", 102],
          ["FWD", 15],
          ["AT", 103],
          ["STOP", 0],
        ],
      },
    ],
  };
}
function int(n, min = 1, max = 32767) {
  return Number.isInteger(n) && n >= min && n <= max;
}
function check(ok, msg) {
  if (!ok) throw Error(msg);
}
function unique(a) {
  return new Set(a).size === a.length;
}
function nameOK(s) {
  return (
    typeof s === "string" &&
    s.trim() !== "" &&
    s.length <= 42 &&
    !/[\x00-\x1f"\\<>]/.test(s)
  );
}
function validPicture(pic) {
  return (
    images.includes(pic) ||
    (typeof pic === "string" &&
      pic.length <= 400000 &&
      /^data:image\/(?:webp|png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(pic))
  );
}
function inverted(p, cab) {
  return p.locos.find((l) => l[1] === cab)?.[3] === true;
}
function validateRoster(p, required=false) {
  check(
    Array.isArray(p.locos) && (!required || p.locos.length>0) && p.locos.length<=200 && p.locos.every(Array.isArray) &&
      unique(p.locos.map((a) => a[1])) &&
      p.locos.every(
        ([n, id, pic, invert = false]) =>
          nameOK(n) &&
          int(id, 1, 10239) &&
          validPicture(pic) &&
          typeof invert === "boolean",
      ),
    "Ellenőrizd a nevet, a képet és az egyedi DCC-címet (1–10239).",
  );
}
function validate(p) {
  check(
    p.version === 1 &&
      ["locos", "blocks", "edges", "signals", "routes"].every(
        (k) => Array.isArray(p[k]) && p[k].length <= 200,
      ),
    "Ismeretlen projektformátum.",
  );
  for (let k of ["locos", "blocks", "edges", "signals"])
    check(
      p[k].every((a) => Array.isArray(a)),
      "Hibás táblázat.",
    );
  validateRoster(p, true);
  let names = p.blocks.map((a) => a[0]);
  check(
    unique(names) &&
      unique(p.blocks.map((a) => a[1])) &&
      p.blocks.every(([n, id]) => nameOK(n) && int(id)),
    "Egyedi blokknév és érzékelő VPIN szükséges.",
  );
  check(
    p.edges.every(
      ([a, b, id, op]) =>
        a !== b &&
        names.includes(a) &&
        names.includes(b) &&
        int(id, 0) &&
        ["CLOSE", "THROW"].includes(op),
    ),
    "Hibás vágánykapcsolat.",
  );
  check(
    unique(p.signals.map((s) => s[0])) &&
      p.signals.every(
        ([id, r, a, g, v, w, t, o, auto]) =>
          int(id, 1, 2044) &&
          [r, a, g].every((n) => int(n, 0, 31)) &&
          unique([r, a, g]) &&
          int(v) &&
          int(w) &&
          v !== w &&
          int(t, 0) &&
          ["CLOSE", "THROW"].includes(o) &&
          typeof auto === "boolean",
      ),
    "Ellenőrizd a jelzőcímet, a három különböző aspektust (0–31) és a két eltérő VPIN-t.",
  );
  check(
    p.routes.length && unique(p.routes.map((a) => a.id)),
    "Legalább egy menet és egyedi menetazonosítók szükségesek.",
  );
  for (let a of p.routes) {
    check(
      int(a.id, 1, 29999) &&
        nameOK(a.name) &&
        int(a.cab, 1, 10239) &&
        Array.isArray(a.steps) &&
        a.steps.length <= 500,
      "Ellenőrizd a menet nevét, címét és azonosítóját.",
    );
    for (let [op, n] of a.steps) {
      let range = {
        STOP: [0, 0],
        FWD: [1, 126],
        REV: [1, 126],
        FON: [0, 28],
        FOFF: [0, 28],
        DELAY: [1, 30000],
      }[op] || [1, 32767];
      check(
        Object.hasOwn(ops, op) && int(n, ...range),
        op + " – megengedett érték " + range.join("–"),
      );
    }
  }
}
function path(p, a, b) {
  let q = [[a, []]],
    seen = new Set([a]);
  for (let [here, steps] of q) {
    if (here === b && steps.length) return steps;
    for (let edge of p.edges) {
      let [u, v] = edge,
        next = here === u ? v : here === v ? u : null;
      if (next && !seen.has(next)) {
        q.push([next, [...steps, [next, ...edge.slice(2)]]]);
        seen.add(next);
      }
    }
  }
  throw Error("Nincs út a két különböző blokk között.");
}
function plan(p, a, b, cab, speed, slow, dir, id) {
  let list = path(p, a, b),
    switches = new Map(),
    steps = [];
  for (let [, t, op] of list)
    if (t) {
      check(
        !switches.has(t) || switches.get(t) === op,
        "A kiválasztott úton ugyanaz a váltó két állást igényel.",
      );
      switches.set(t, op);
    }
  for (let [t, op] of switches) steps.push([op, t]);
  if (switches.size) steps.push(["DELAY", 800]);
  steps.push([dir, speed]);
  list.forEach(([n], i) => {
    steps.push(["AT", p.blocks.find((x) => x[0] === n)[1]]);
    if (i === list.length - 2) steps.push([dir, slow]);
  });
  steps.push(["STOP", 0]);
  return { id, name: a + " - " + b, cab, steps };
}
function compile(p) {
  validate(p);
  let lines = [
    "// DCC-EX Studio | myAutomation.h",
    "// Configure turnouts and sensor VPINs on the station first.",
    "// AT waits without a timeout. No route locking.",
    "",
  ];
  for (let [id, r, a, g] of p.signals)
    lines.push("DCCX_SIGNAL(" + [id, r, a, g].join(", ") + ")");
  p.signals.forEach(([id, r, a, g, v, w, t, o, auto], i) => {
    if (!auto) return;
    let seq = 30000 + i;
    function show(color, n = 8) {
      const indent = " ".repeat(n);
      return [
        "IF" + color + "(" + id + ")",
        "  // Already set",
        "ELSE",
        "  " + color + "(" + id + ")",
        "ENDIF",
      ].join("\n" + indent);
    }
    lines.push(
      "",
      "// Signal " + id + " | occupancy VPINs " + v + " / " + w,
      "AUTOSTART",
      "  RED(" + id + ")",
      "  DELAY(1000)",
      "  FOLLOW(" + seq + ")",
      "SEQUENCE(" + seq + ")",
    );
    if (t)
      lines.push(
        "  IF" + (o === "CLOSE" ? "CLOSED" : "THROWN") + "(" + t + ")",
      );
    lines.push(
      "    IF(" + v + ")",
      "      " + show("RED", 6),
      "    ELSE",
      "      IF(" + w + ")",
      "        " + show("AMBER"),
      "      ELSE",
      "        " + show("GREEN"),
      "      ENDIF",
      "    ENDIF",
    );
    if (t) lines.push("  ELSE", "    " + show("RED", 4), "  ENDIF");
    lines.push("  DELAY(500)", "  FOLLOW(" + seq + ")");
  });
  for (let { id, name, cab, steps } of p.routes) {
    check(steps.length, name + " – üres menet.");
    lines.push(
      "",
      "AUTOMATION(" + id + ', "' + name + '")',
      "  SETLOCO(" + cab + ")",
    );
    const flip = inverted(p, cab);
    if (flip) lines.push("  // Invertált mozdony · FWD és REV felcserélve");
    let moving = false;
    for (let [op, n] of steps) {
      if (["RED", "AMBER", "GREEN"].includes(op)) {
        let s = p.signals.find((s) => s[0] === n);
        check(
          s && !s[8],
          "A(z) " + n + ". jelző nincs megadva, vagy automata szabály vezérli.",
        );
      }
      if (["FWD", "REV"].includes(op)) {
        check(!moving || moving === op, "Irányváltás előtt állj meg.");
        moving = op;
      }
      if (op === "STOP") moving = false;
      const command = flip ? { FWD: "REV", REV: "FWD" }[op] || op : op;
      lines.push(
        "  " +
          (op === "STOP" ? op : command + "(" + n + ")") +
          "  // " +
          ops[op],
      );
    }
    check(!moving, name + " – hiányzik a STOP.");
    lines.push("DONE");
  }
  return lines.join("\n") + "\n";
}
class Link {
  constructor(onFrame, onEnd) {
    this.frame = onFrame;
    this.end = onEnd;
    this.tail = Promise.resolve();
  }
  async open() {
    let port = await navigator.serial.requestPort();
    await port.open({ baudRate: 115200 });
    this.port = port;
    try {
      this.reader = port.readable.getReader();
      this.writer = port.writable.getWriter();
      this.loop = this.read();
    } catch (e) {
      this.reader?.releaseLock();
      await port.close();
      throw e;
    }
  }
  async read() {
    let buffer = "",
      decoder = new TextDecoder(),
      err = "";
    try {
      while (!this.closing) {
        let { value, done } = await this.reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        buffer = buffer
          .replace(/<([^<>]*)>/g, (_, s) => {
            this.frame(s.trim());
            return "";
          })
          .slice(-4096);
      }
    } catch (e) {
      err = e.message;
    } finally {
      this.reader.releaseLock();
      if (!this.closing) queueMicrotask(() => this.close(err));
    }
  }
  write(msg) {
    let task = this.tail.then(() => {
      check(!this.closing, "A port lezárult.");
      return this.writer.write(new TextEncoder().encode(msg));
    });
    this.tail = task.catch(() => {});
    return task;
  }
  async close(reason) {
    if (this.closing) return;
    this.closing = true;
    try {
      await this.reader.cancel();
    } catch {}
    await this.loop;
    await this.tail;
    try {
      this.writer.releaseLock();
      await this.port.close();
    } catch {}
    this.end(reason);
  }
}
