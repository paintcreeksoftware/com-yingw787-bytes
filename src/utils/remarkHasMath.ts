type Node = { type: string; children?: Node[] };

const containsMath = (node: Node): boolean =>
  node.type === "math" ||
  node.type === "inlineMath" ||
  (node.children?.some(containsMath) ?? false);

/** Flags posts that render math so their page can load the KaTeX stylesheet. */
export default function remarkHasMath() {
  return (
    tree: Node,
    file: { data: { astro?: { frontmatter?: Record<string, unknown> } } }
  ) => {
    if (file.data.astro?.frontmatter) {
      file.data.astro.frontmatter.hasMath = containsMath(tree);
    }
  };
}
