import clsx from "clsx";
import '@/styles/admin/Msg.scss';

export type MsgProps = {
  msg: string;
  status: 'error' | 'success' | 'info';
}

export function Msg({ msg, status = 'info' }: MsgProps) {
  return (
    <div className={clsx("admin-msg", status)}>{msg}</div>
  );
}