var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  __defProp(target, "default", { value: mod, enumerable: true }) ,
  mod
));

// node_modules/plantuml-encoder/lib/deflate.js
var require_deflate = __commonJS({
  "node_modules/plantuml-encoder/lib/deflate.js"(exports, module) {
    var zlib = __require("zlib");
    module.exports = function(data) {
      return zlib.deflateRawSync(data, { level: 9 }).toString("binary");
    };
  }
});

// node_modules/plantuml-encoder/lib/encode64.js
var require_encode64 = __commonJS({
  "node_modules/plantuml-encoder/lib/encode64.js"(exports, module) {
    function encode6bit(b) {
      if (b < 10) {
        return String.fromCharCode(48 + b);
      }
      b -= 10;
      if (b < 26) {
        return String.fromCharCode(65 + b);
      }
      b -= 26;
      if (b < 26) {
        return String.fromCharCode(97 + b);
      }
      b -= 26;
      if (b === 0) {
        return "-";
      }
      if (b === 1) {
        return "_";
      }
      return "?";
    }
    function append3bytes(b1, b2, b3) {
      var c1 = b1 >> 2;
      var c2 = (b1 & 3) << 4 | b2 >> 4;
      var c3 = (b2 & 15) << 2 | b3 >> 6;
      var c4 = b3 & 63;
      var r = "";
      r += encode6bit(c1 & 63);
      r += encode6bit(c2 & 63);
      r += encode6bit(c3 & 63);
      r += encode6bit(c4 & 63);
      return r;
    }
    module.exports = function(data) {
      var r = "";
      for (var i = 0; i < data.length; i += 3) {
        if (i + 2 === data.length) {
          r += append3bytes(data.charCodeAt(i), data.charCodeAt(i + 1), 0);
        } else if (i + 1 === data.length) {
          r += append3bytes(data.charCodeAt(i), 0, 0);
        } else {
          r += append3bytes(
            data.charCodeAt(i),
            data.charCodeAt(i + 1),
            data.charCodeAt(i + 2)
          );
        }
      }
      return r;
    };
  }
});

// node_modules/plantuml-encoder/lib/encoder.js
var require_encoder = __commonJS({
  "node_modules/plantuml-encoder/lib/encoder.js"(exports, module) {
    var deflate = require_deflate();
    var encode64 = require_encode64();
    module.exports.encode = function(puml) {
      var deflated = deflate(puml);
      return encode64(deflated);
    };
  }
});

// node_modules/plantuml-encoder/lib/inflate.js
var require_inflate = __commonJS({
  "node_modules/plantuml-encoder/lib/inflate.js"(exports, module) {
    var zlib = __require("zlib");
    module.exports = function(data) {
      return zlib.inflateRawSync(Buffer.from(data, "binary")).toString();
    };
  }
});

// node_modules/plantuml-encoder/lib/decode64.js
var require_decode64 = __commonJS({
  "node_modules/plantuml-encoder/lib/decode64.js"(exports, module) {
    function decode6bit(cc) {
      var c = cc.charCodeAt(0);
      if (cc === "_") return 63;
      if (cc === "-") return 62;
      if (c >= 97) return c - 61;
      if (c >= 65) return c - 55;
      if (c >= 48) return c - 48;
      return "?";
    }
    function extract3bytes(data) {
      var c1 = decode6bit(data[0]);
      var c2 = decode6bit(data[1]);
      var c3 = decode6bit(data[2]);
      var c4 = decode6bit(data[3]);
      var b1 = c1 << 2 | c2 >> 4 & 63;
      var b2 = c2 << 4 & 240 | c3 >> 2 & 15;
      var b3 = c3 << 6 & 192 | c4 & 63;
      return [b1, b2, b3];
    }
    module.exports = function(data) {
      var r = "";
      var i = 0;
      for (i = 0; i < data.length; i += 4) {
        var t = extract3bytes(data.substring(i, i + 4));
        r = r + String.fromCharCode(t[0]);
        r = r + String.fromCharCode(t[1]);
        r = r + String.fromCharCode(t[2]);
      }
      return r;
    };
  }
});

// node_modules/plantuml-encoder/lib/decoder.js
var require_decoder = __commonJS({
  "node_modules/plantuml-encoder/lib/decoder.js"(exports, module) {
    var inflate = require_inflate();
    var decode64 = require_decode64();
    module.exports.decode = function(encoded) {
      var deflated = decode64(encoded);
      return inflate(deflated);
    };
  }
});

// node_modules/plantuml-encoder/index.js
var require_plantuml_encoder = __commonJS({
  "node_modules/plantuml-encoder/index.js"(exports, module) {
    module.exports = {
      encode: require_encoder().encode,
      decode: require_decoder().decode
    };
  }
});

// node_modules/unist-util-is/lib/index.js
var convert = (
  // Note: overloads in JSDoc can’t yet use different `@template`s.
  /**
   * @type {(
   *   (<Condition extends string>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & {type: Condition}) &
   *   (<Condition extends Props>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Condition) &
   *   (<Condition extends TestFunction>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Predicate<Condition, Node>) &
   *   ((test?: null | undefined) => (node?: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node) &
   *   ((test?: Test) => Check)
   * )}
   */
  /**
   * @param {Test} [test]
   * @returns {Check}
   */
  (function(test) {
    if (test === null || test === void 0) {
      return ok;
    }
    if (typeof test === "function") {
      return castFactory(test);
    }
    if (typeof test === "object") {
      return Array.isArray(test) ? anyFactory(test) : (
        // Cast because `ReadonlyArray` goes into the above but `isArray`
        // narrows to `Array`.
        propertiesFactory(
          /** @type {Props} */
          test
        )
      );
    }
    if (typeof test === "string") {
      return typeFactory(test);
    }
    throw new Error("Expected function, string, or object as test");
  })
);
function anyFactory(tests) {
  const checks = [];
  let index = -1;
  while (++index < tests.length) {
    checks[index] = convert(tests[index]);
  }
  return castFactory(any);
  function any(...parameters) {
    let index2 = -1;
    while (++index2 < checks.length) {
      if (checks[index2].apply(this, parameters)) return true;
    }
    return false;
  }
}
function propertiesFactory(check) {
  const checkAsRecord = (
    /** @type {Record<string, unknown>} */
    check
  );
  return castFactory(all);
  function all(node) {
    const nodeAsRecord = (
      /** @type {Record<string, unknown>} */
      /** @type {unknown} */
      node
    );
    let key;
    for (key in check) {
      if (nodeAsRecord[key] !== checkAsRecord[key]) return false;
    }
    return true;
  }
}
function typeFactory(check) {
  return castFactory(type);
  function type(node) {
    return node && node.type === check;
  }
}
function castFactory(testFunction) {
  return check;
  function check(value, index, parent) {
    return Boolean(
      looksLikeANode(value) && testFunction.call(
        this,
        value,
        typeof index === "number" ? index : void 0,
        parent || void 0
      )
    );
  }
}
function ok() {
  return true;
}
function looksLikeANode(value) {
  return value !== null && typeof value === "object" && "type" in value;
}

// node_modules/unist-util-visit-parents/lib/color.node.js
function color(d) {
  return "\x1B[33m" + d + "\x1B[39m";
}

// node_modules/unist-util-visit-parents/lib/index.js
var empty = [];
var CONTINUE = true;
var EXIT = false;
var SKIP = "skip";
function visitParents(tree, test, visitor, reverse) {
  let check;
  if (typeof test === "function" && typeof visitor !== "function") {
    reverse = visitor;
    visitor = test;
  } else {
    check = test;
  }
  const is2 = convert(check);
  const step = reverse ? -1 : 1;
  factory(tree, void 0, [])();
  function factory(node, index, parents) {
    const value = (
      /** @type {Record<string, unknown>} */
      node && typeof node === "object" ? node : {}
    );
    if (typeof value.type === "string") {
      const name = (
        // `hast`
        typeof value.tagName === "string" ? value.tagName : (
          // `xast`
          typeof value.name === "string" ? value.name : void 0
        )
      );
      Object.defineProperty(visit2, "name", {
        value: "node (" + color(node.type + (name ? "<" + name + ">" : "")) + ")"
      });
    }
    return visit2;
    function visit2() {
      let result = empty;
      let subresult;
      let offset;
      let grandparents;
      if (!test || is2(node, index, parents[parents.length - 1] || void 0)) {
        result = toResult(visitor(node, parents));
        if (result[0] === EXIT) {
          return result;
        }
      }
      if ("children" in node && node.children) {
        const nodeAsParent = (
          /** @type {UnistParent} */
          node
        );
        if (nodeAsParent.children && result[0] !== SKIP) {
          offset = (reverse ? nodeAsParent.children.length : -1) + step;
          grandparents = parents.concat(nodeAsParent);
          while (offset > -1 && offset < nodeAsParent.children.length) {
            const child = nodeAsParent.children[offset];
            subresult = factory(child, offset, grandparents)();
            if (subresult[0] === EXIT) {
              return subresult;
            }
            offset = typeof subresult[1] === "number" ? subresult[1] : offset + step;
          }
        }
      }
      return result;
    }
  }
}
function toResult(value) {
  if (Array.isArray(value)) {
    return value;
  }
  if (typeof value === "number") {
    return [CONTINUE, value];
  }
  return value === null || value === void 0 ? empty : [value];
}

// node_modules/unist-util-visit/lib/index.js
function visit(tree, testOrVisitor, visitorOrReverse, maybeReverse) {
  let reverse;
  let test;
  let visitor;
  if (typeof testOrVisitor === "function" && typeof visitorOrReverse !== "function") {
    test = void 0;
    visitor = testOrVisitor;
    reverse = visitorOrReverse;
  } else {
    test = testOrVisitor;
    visitor = visitorOrReverse;
    reverse = maybeReverse;
  }
  visitParents(tree, test, overload, reverse);
  function overload(node, parents) {
    const parent = parents[parents.length - 1];
    const index = parent ? parent.children.indexOf(node) : void 0;
    return visitor(node, index, parent);
  }
}

// src/index.ts
var import_plantuml_encoder = __toESM(require_plantuml_encoder());
var defaultOptions = {
  server: "https://www.plantuml.com/plantuml",
  format: "svg"
};
function Plantuml(userOptions = {}) {
  const opts = { ...defaultOptions, ...userOptions };
  function makePlantumlImg(uml) {
    const encoded = (0, import_plantuml_encoder.encode)(uml);
    const url = `${opts.server}/${opts.format}/${encoded}`;
    return `<div class="plantuml-container"><img src="${url}" alt="PlantUML diagram" loading="lazy" /></div>`;
  }
  return {
    name: "plantuml",
    userOptions: opts,
    markdownPlugins() {
      return [
        () => {
          return (tree) => {
            visit(tree, "code", (node, index, parent) => {
              if (node.lang !== "plantuml" && node.lang !== "puml" || !parent || index === null) return;
              const html = makePlantumlImg(node.value);
              if (parent && index !== void 0) {
                parent.children[index] = {
                  type: "html",
                  value: html
                };
              }
            });
            visit(tree, "html", (node, index, parent) => {
              if (!node.value || !node.value.includes("{% plantuml %}")) return;
              const regex = /\{%\s*plantuml\s*%\}([\s\S]*?)\{%\s*endplantuml\s*%\}/g;
              let newValue = node.value;
              let match;
              while ((match = regex.exec(node.value)) !== null) {
                const uml = match[1].trim();
                const img = makePlantumlImg(uml);
                newValue = newValue.replace(match[0], img);
              }
              node.value = newValue;
            });
            visit(tree, "paragraph", (node, index, parent) => {
              if (!parent || index === null || index === void 0) return;
              const children = node.children;
              let hasPlantuml = false;
              for (const child of children) {
                if (child.type === "text" && child.value && child.value.includes("{% plantuml %}")) {
                  hasPlantuml = true;
                  break;
                }
              }
              if (!hasPlantuml) return;
              const fullText = children.map((c) => c.type === "text" ? c.value || "" : "").join("");
              const regex = /\{%\s*plantuml\s*%\}([\s\S]*?)\{%\s*endplantuml\s*%\}/g;
              const parts = [];
              let lastIndex = 0;
              let match;
              while ((match = regex.exec(fullText)) !== null) {
                if (match.index > lastIndex) {
                  parts.push({ type: "text", value: fullText.slice(lastIndex, match.index) });
                }
                const uml = match[1].trim();
                parts.push({ type: "html", value: makePlantumlImg(uml) });
                lastIndex = regex.lastIndex;
              }
              if (lastIndex < fullText.length) {
                parts.push({ type: "text", value: fullText.slice(lastIndex) });
              }
              if (parts.length === 0) return;
              const newNodes = parts.map((p) => {
                if (p.type === "html") {
                  return { type: "html", value: p.value };
                }
                return { type: "text", value: p.value };
              });
              parent.children.splice(index, 1, ...newNodes);
            });
          };
        }
      ];
    },
    externalResources() {
      return {
        css: [
          {
            content: `
              .plantuml-container {
                display: flex;
                justify-content: center;
                align-items: center;
                margin: 1.5em 0;
                padding: 1em;
                border: 1px solid var(--lightgray);
                border-radius: 8px;
                overflow: auto;
                background: var(--light);
              }
              .plantuml-container img {
                max-width: 100%;
                height: auto;
              }
            `,
            inline: true
          }
        ]
      };
    }
  };
}
var src_default = Plantuml;

export { Plantuml, src_default as default };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map