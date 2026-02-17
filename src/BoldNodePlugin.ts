import {useLexicalComposerContext} from "@lexical/react/LexicalComposerContext";
import {type Dispatch, type SetStateAction, useEffect} from "react";
import {
  $getRoot,
  $getSelection,
  $isRangeSelection,
  COMMAND_PRIORITY_EDITOR,
  createCommand,
  type LexicalCommand,
  mergeRegister
} from "lexical";
import {$createBoldNode, BoldNode} from "./BoldNode.tsx";
import type {BoldEditorState} from "./BoldEditor.tsx";

export const INSERT_BOLD_NODE_COMMAND: LexicalCommand<string> = createCommand();
export const EDIT_BOLD_NODE_COMMAND: LexicalCommand<BoldNode> = createCommand();

export const BoldNodePlugin = ({setState}: {setState:  Dispatch<SetStateAction<BoldEditorState>>}) => {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    return mergeRegister(
      editor.registerCommand(
        INSERT_BOLD_NODE_COMMAND,
        (payload, editor) => {
          editor.update(() => {
            const selection = $getSelection();
            const node = $createBoldNode(payload);

            if ($isRangeSelection(selection)) {
              // カーソル位置に挿入（選択範囲あれば置換/分割が起きる）
              selection.insertNodes([node]);
            } else {
              $getRoot().append(node)
            }
          });
          return true;
        },
        COMMAND_PRIORITY_EDITOR
      ),
      editor.registerCommand(
        EDIT_BOLD_NODE_COMMAND,
        (boldNode, editor) => {
          setState({show: true, node: boldNode});
          return true;
        },
        COMMAND_PRIORITY_EDITOR
      )
    )
  })

  return null;
}