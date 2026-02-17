import {useCallback} from "react";
import {
  $applyNodeReplacement,
  DecoratorNode,
  type LexicalNode,
  type NodeKey,
  type SerializedLexicalNode
} from "lexical";
import {useLexicalComposerContext} from "@lexical/react/LexicalComposerContext";
import {EDIT_BOLD_NODE_COMMAND} from "./BoldNodePlugin.ts";

interface SerializedBoldNode extends SerializedLexicalNode {
  value: string;
}

export class BoldNode extends DecoratorNode<React.ReactNode> {
  __value: string;

  static getType(): string {
    return "bold";
  }

  static clone(node: BoldNode): BoldNode {
    return new BoldNode(node.__value, node.__key);
  }

  static importJSON(serializedNode: SerializedBoldNode): BoldNode {
    return new BoldNode(serializedNode.value);
  }

  exportJSON(): SerializedBoldNode {
    return {
      type: "bold",
      version: 1,
      value: this.__value,
    };
  }

  constructor(value: string, key?: NodeKey) {
    super(key);
    this.__value = value;
  }

  createDOM(): HTMLElement {
    return document.createElement("div");
  }

  updateDOM(): false {
    return false;
  }

  decorate(): React.ReactNode {
    // pass stable identity (nodeKey) + display value
    return <BoldChip node={this} />;
  }
}

function BoldChip({node}: {node: BoldNode}) {
  const [editor] = useLexicalComposerContext();

  const onClick = useCallback(() => {
    editor.dispatchCommand(EDIT_BOLD_NODE_COMMAND, node);
  }, [editor]);

  return (
    <span
      style={{ fontWeight: "bold", display: "inline-block" }}
      onClick={onClick}
    >
      {node.__value}
    </span>
  );
}

export function $createBoldNode(value: string): BoldNode {
  return $applyNodeReplacement(new BoldNode(value));
}

export function $isBoldNode(
  node: LexicalNode | null | undefined,
): node is BoldNode {
  return node instanceof BoldNode;
}