import {type ChangeEventHandler, createContext, type Dispatch, type SetStateAction} from "react";
import {$createBoldNode, BoldNode} from "./BoldNode.tsx";
import {useLexicalComposerContext} from "@lexical/react/LexicalComposerContext";

export type BoldEditorState = {
  show: boolean,
  node: BoldNode | null,
}

export const BoldEditorContext = createContext<BoldEditorState>({
  show: false,
  node: null,
});

export const BoldEditorView = ({state, setState}: {state: BoldEditorState, setState: Dispatch<SetStateAction<BoldEditorState>>}) => {
  const [editor] = useLexicalComposerContext();

  const onChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement> = (event) => {
    editor.update(() => {
    const newNode = $createBoldNode(event.target.value);
      state.node?.replace(newNode);
    setState({...state, node: newNode})
    })
  }

  if (state.show) {
    return <input value={state.node?.__value} onChange={onChange} />
  }
}

