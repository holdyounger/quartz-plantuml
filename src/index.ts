import type { Root, Code, Parent } from "mdast";
import type { Node } from "unist";
import { visit } from "unist-util-visit";
import { encode } from "plantuml-encoder";

export interface PlantumlOptions {
  /** PlantUML server base URL */
  server: string;
  /** Output format: svg | png */
  format: string;
}

const defaultOptions: PlantumlOptions = {
  server: "https://www.plantuml.com/plantuml",
  format: "svg",
};

/**
 * Quartz transformer plugin for rendering PlantUML diagrams.
 *
 * Converts:
 * - ```plantuml code blocks
 * - ```puml code blocks
 * - {% plantuml %}...{% endplantuml %} Hexo tag blocks
 *
 * into <img> tags pointing to a PlantUML server for server-side rendering.
 */
export function Plantuml(userOptions: Partial<PlantumlOptions> = {}) {
  const opts = { ...defaultOptions, ...userOptions };

  function makePlantumlImg(uml: string): string {
    // Strip @startuml/@enduml if present, the encoder handles both
    const encoded = encode(uml);
    const url = `${opts.server}/${opts.format}/${encoded}`;
    return `<div class="plantuml-container"><img src="${url}" alt="PlantUML diagram" loading="lazy" /></div>`;
  }

  return {
    name: "plantuml",
    userOptions: opts,

    markdownPlugins() {
      return [
        () => {
          return (tree: Root) => {
            // 1. Handle ```plantuml and ```puml code blocks
            visit(tree, "code", (node: Code, index: number | undefined, parent: Parent | undefined) => {
              if ((node.lang !== "plantuml" && node.lang !== "puml") || !parent || index === null) return;

              const html = makePlantumlImg(node.value);

              if (parent && index !== undefined) {
                (parent as unknown as { children: Node[] }).children[index] = {
                  type: "html",
                  value: html,
                } as Node;
              }
            });

            // 2. Handle {% plantuml %}...{% endplantuml %} Hexo tag blocks
            // These appear as HTML nodes or paragraph text in the mdast tree
            visit(tree, "html", (node: { value: string }, index: number | undefined, parent: Parent | undefined) => {
              if (!node.value || !node.value.includes("{% plantuml %}")) return;

              // Extract content between {% plantuml %} and {% endplantuml %}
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

            // 3. Handle cases where {% plantuml %} appears in paragraph text nodes
            // (when not wrapped in HTML, micromark may treat it as paragraph text)
            visit(tree, "paragraph", (node: Node, index: number | undefined, parent: Parent | undefined) => {
              if (!parent || index === null || index === undefined) return;

              // Check if any child text node contains {% plantuml %}
              const children = (node as unknown as { children: { type: string; value?: string }[] }).children;
              let hasPlantuml = false;
              for (const child of children) {
                if (child.type === "text" && child.value && child.value.includes("{% plantuml %}")) {
                  hasPlantuml = true;
                  break;
                }
              }

              if (!hasPlantuml) return;

              // Reconstruct the full text, process plantuml blocks, split into nodes
              const fullText = children
                .map((c) => (c.type === "text" ? c.value || "" : ""))
                .join("");

              const regex = /\{%\s*plantuml\s*%\}([\s\S]*?)\{%\s*endplantuml\s*%\}/g;
              const parts: { type: string; value: string }[] = [];
              let lastIndex = 0;
              let match;

              while ((match = regex.exec(fullText)) !== null) {
                // Text before the plantuml block
                if (match.index > lastIndex) {
                  parts.push({ type: "text", value: fullText.slice(lastIndex, match.index) });
                }
                // The plantuml image
                const uml = match[1].trim();
                parts.push({ type: "html", value: makePlantumlImg(uml) });
                lastIndex = regex.lastIndex;
              }

              // Remaining text
              if (lastIndex < fullText.length) {
                parts.push({ type: "text", value: fullText.slice(lastIndex) });
              }

              if (parts.length === 0) return;

              // Replace the paragraph with the new nodes
              const newNodes = parts.map((p) => {
                if (p.type === "html") {
                  return { type: "html", value: p.value } as Node;
                }
                return { type: "text", value: p.value } as Node;
              });

              (parent as unknown as { children: Node[] }).children.splice(index, 1, ...newNodes);
            });
          };
        },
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
            inline: true,
          },
        ],
      };
    },
  };
}

export default Plantuml;
