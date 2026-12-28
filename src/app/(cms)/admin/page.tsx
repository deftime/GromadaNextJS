import { UserInfo } from "@/components/admin/UserInfo";
import { NavBrick } from "@/components/admin/NavBrick";

import teamLogo from "@/assets/team.svg";
import serviceLogo from "@/assets/services.svg";
import formLogo from "@/assets/form.svg";
import '@/styles/admin/PanelPage.scss';

export default function Panel() {

  return (
    <>
      <div className="sector-title">Welcome to admin panel!</div>
      <UserInfo />
      <div className="sector-title"></div>
      <div className="brick-list">
        <NavBrick title="Team" href="/admin/team" icon={teamLogo.src} desc="Керування списком Людей. Це команда адвокатів, які розміщені на Головній сторінці сайту. У цьому розділі ми бачимо їх список та можемо змінювати, створювати, видаляти чи вимикати членів команди." />
        <NavBrick title="Services" href="/admin/services" icon={serviceLogo.src} desc="Керування Послугами компанії. Тут ми змніюємо як список-плитку у відповідній секції Головної, так і кожну Послугу окремо. Кожна Послуга - це окрема сторінка з усіма деталями всередені." />
        <NavBrick title="Feedback Form" href="/admin/feedback-form" icon={formLogo.src} desc="Керування повідомленнями, які надійшли з Форми зворотнього звязку. Кожен елемент списку це окрема заявка від окремої людини. Ми бачим дані людини і можемо зберегти в системі відповідь для неї. Але надсилати відповідь треба вручну, кнопка Відправити допомагає лише відкрити поштову програму на комп'ютері адміністратора." />
      </div>
    </>
  )
}