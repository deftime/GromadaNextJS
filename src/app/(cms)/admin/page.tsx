import { UserInfo } from "@/components/admin/UserInfo";
import '@/styles/admin/PanelPage.scss';

export default function Panel() {

  return (
    <>
      <div className="sector-title">Welcome to admin panel!</div>
      <UserInfo />
    </>
  )
}