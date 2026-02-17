import { useEffect } from "react";
import type { LexicalEditor } from "lexical";
import {useLexicalComposerContext} from "@lexical/react/LexicalComposerContext";

export const EditorRefPlugin = ({onReady}: {
  onReady: (editor: LexicalEditor) => void;
}) => {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    onReady(editor);
  }, [editor, onReady]);

  return null;
}
