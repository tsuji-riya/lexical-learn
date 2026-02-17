import './App.css'
import {type InitialConfigType, LexicalComposer} from "@lexical/react/LexicalComposer";
import {RichTextPlugin} from "@lexical/react/LexicalRichTextPlugin";
import {ContentEditable} from "@lexical/react/LexicalContentEditable";
import {HistoryPlugin} from "@lexical/react/LexicalHistoryPlugin";
import {AutoFocusPlugin} from "@lexical/react/LexicalAutoFocusPlugin";
import {LexicalErrorBoundary} from "@lexical/react/LexicalErrorBoundary";
import {OnChangePlugin} from "@lexical/react/LexicalOnChangePlugin";
import {useEffect, useState} from "react";
import {BLUR_COMMAND, COMMAND_PRIORITY_LOW, type EditorState, type LexicalEditor} from "lexical";
import {BoldNodePlugin, INSERT_BOLD_NODE_COMMAND} from "./BoldNodePlugin.ts";
import {BoldNode} from "./BoldNode.tsx";
import {EditorRefPlugin} from "./EditorRefPlugin.ts";
import {BoldEditorContext, type BoldEditorState, BoldEditorView} from "./BoldEditor.tsx";

function App() {
  const [boldEditorState, setBoldEditorState] = useState<BoldEditorState>({
    show: false,
    value: "",
    onChange: () => {}
  });
  const [editor, setEditor] = useState<LexicalEditor | null>(null);
  const [value, setValue] = useState<EditorState>();
  const json = JSON.stringify(value?.toJSON());

  useEffect(() => {
    return editor?.registerCommand(BLUR_COMMAND, (event, editor) => {
      console.log("blur");
      return true;
    }, COMMAND_PRIORITY_LOW);
  }, [editor]);

  const onChange = (editorState: EditorState, editor: LexicalEditor, tags: Set<string>) => {
    setValue(editorState)
  };

  const onClick = () => {
    editor?.dispatchCommand(INSERT_BOLD_NODE_COMMAND, 'bold text');
  }

  const initialConfig = {
    namespace: 'MyEditor',
    editorState: value,
    nodes: [BoldNode],
    theme: {},
    onError: (error: Error) => console.error(error)
  } satisfies InitialConfigType;

  return (
    <>
      <BoldEditorContext.Provider value={boldEditorState} >
        <span>{json}</span>
        <button onClick={onClick}>Insert Bold</button>
        <LexicalComposer initialConfig={initialConfig}>
          <RichTextPlugin
            contentEditable={
              <ContentEditable
                aria-placeholder={'Enter some text...'}
                placeholder={<div>Enter some text...</div>}
              />
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
          <HistoryPlugin />
          <AutoFocusPlugin />
          <OnChangePlugin onChange={onChange} />
          <EditorRefPlugin onReady={setEditor} />
          <BoldNodePlugin setState={setBoldEditorState} />
          <BoldEditorView state={boldEditorState} setState={setBoldEditorState} />
        </LexicalComposer>
      </BoldEditorContext.Provider>
    </>
  );
}

export default App
