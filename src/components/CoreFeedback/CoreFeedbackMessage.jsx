import { useContext, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { FeedbackContext } from "./FeedbackContext.js";
import { CoreFeedbackDialog } from "../CoreFeedbackDialog/CoreFeedbackDialog.jsx";
import { CoreButton } from "../CoreButton/CoreButton.jsx";

export function CoreFeedbackMessage(props) {
  const context = useContext(FeedbackContext);
  return context ? <QueuedMessage {...props} context={context} /> : <StandaloneMessage key={props.notificationKey} {...props} />;
}

function QueuedMessage({ children, tone = "error", title, notificationKey, context }) {
  const id = useId();
  const current = useRef({ id,children,tone,title });
  const { show,update,remove } = context;
  useLayoutEffect(() => { current.current = { id,children,tone,title }; update(current.current); }, [id,children,tone,title,update]);
  useEffect(() => { show(current.current); return () => remove(id); }, [id,notificationKey,show,remove]);
  return <CoreButton variant="secondary" size="sm" onClick={() => show(current.current)}>{tone === "warning" ? "View warning" : "View error"}</CoreButton>;
}

function StandaloneMessage({ children,tone = "error",title }) {
  const [open,setOpen] = useState(true);
  return <><CoreButton variant="secondary" size="sm" onClick={() => setOpen(true)}>{tone === "warning" ? "View warning" : "View error"}</CoreButton>
    <CoreFeedbackDialog isOpen={open} title={title} tone={tone} onClose={() => setOpen(false)}>{children}</CoreFeedbackDialog></>;
}
