import { useCallback, useMemo, useState } from "react";
import { FeedbackContext } from "./FeedbackContext.js";
import { CoreFeedbackDialog } from "../CoreFeedbackDialog/CoreFeedbackDialog.jsx";

/** Queue generic messages so concurrent failures never stack blocking dialogs. */
export function CoreFeedbackProvider({ children }) {
  const [items,setItems] = useState([]);
  const show = useCallback(item => setItems(previous => previous.some(entry => entry.id === item.id) ? previous.map(entry => entry.id === item.id ? item : entry) : [...previous,item]), []);
  const update = useCallback(item => setItems(previous => {
    const current = previous.find(entry => entry.id === item.id);
    if (!current || (current.children === item.children && current.title === item.title && current.tone === item.tone)) return previous;
    return previous.map(entry => entry.id === item.id ? item : entry);
  }), []);
  const remove = useCallback(id => setItems(previous => previous.some(item => item.id === id) ? previous.filter(item => item.id !== id) : previous), []);
  const value = useMemo(() => ({ show,update,remove }), [show,update,remove]);
  const active = items[0];
  return <FeedbackContext.Provider value={value}>{children}
    {active && <CoreFeedbackDialog key={active.id} isOpen title={active.title} tone={active.tone} onClose={() => remove(active.id)}>{active.children}</CoreFeedbackDialog>}
  </FeedbackContext.Provider>;
}
