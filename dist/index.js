import { deflateRawSync } from 'zlib';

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
var defaultOptions = {
  server: "https://www.plantuml.com/plantuml",
  format: "svg"
};
function encode6bit(b) {
  if (b < 10) return String.fromCharCode(48 + b);
  b -= 10;
  if (b < 26) return String.fromCharCode(65 + b);
  b -= 26;
  if (b < 26) return String.fromCharCode(97 + b);
  b -= 26;
  if (b === 0) return "-";
  if (b === 1) return "_";
  return "?";
}
function append3bytes(b1, b2, b3) {
  const c1 = b1 >> 2;
  const c2 = (b1 & 3) << 4 | b2 >> 4;
  const c3 = (b2 & 15) << 2 | b3 >> 6;
  const c4 = b3 & 63;
  return encode6bit(c1 & 63) + encode6bit(c2 & 63) + encode6bit(c3 & 63) + encode6bit(c4 & 63);
}
function encode64(data) {
  let r = "";
  for (let i = 0; i < data.length; i += 3) {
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
}
function encodePlantuml(uml) {
  const deflated = deflateRawSync(uml, { level: 9 }).toString("binary");
  return encode64(deflated);
}
function Plantuml(userOptions = {}) {
  const opts = { ...defaultOptions, ...userOptions };
  function makePlantumlImg(uml) {
    const encoded = encodePlantuml(uml);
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
            visit(
              tree,
              "code",
              (node, index, parent) => {
                if (node.lang !== "plantuml" && node.lang !== "puml" || !parent || index === null)
                  return;
                const html = makePlantumlImg(node.value);
                if (parent && index !== void 0) {
                  parent.children[index] = {
                    type: "html",
                    value: html
                  };
                }
              }
            );
            visit(
              tree,
              "html",
              (node, index, parent) => {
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
              }
            );
            visit(
              tree,
              "paragraph",
              (node, index, parent) => {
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
                parent.children.splice(
                  index,
                  1,
                  ...newNodes
                );
              }
            );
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