import { Root } from 'mdast';

interface PlantumlOptions {
    /** PlantUML server base URL */
    server: string;
    /** Output format: svg | png */
    format: string;
}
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
declare function Plantuml(userOptions?: Partial<PlantumlOptions>): {
    name: string;
    userOptions: {
        server: string;
        format: string;
    };
    markdownPlugins(): (() => (tree: Root) => void)[];
    externalResources(): {
        css: {
            content: string;
            inline: boolean;
        }[];
    };
};

export { Plantuml, type PlantumlOptions, Plantuml as default };
