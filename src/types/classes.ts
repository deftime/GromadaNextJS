import { FeedbackType, ServiceType, TeamMemberType } from "@/types/firebase-data";

// Конструктор-класс, который создает объект Фидбека
export class FeObject implements FeedbackType {
  name: string;
  phone: string;
  email: string;
  message: string;
  answered: string = '';
  answer: string = '';
  readonly date: string = this.getFormattedDate();
  readonly id: string = this.genId();

  constructor(name: string, phone: string = '', email: string, text: string) {
    this.name = name;
    this.phone = phone;
    this.email = email;
    this.message = text;
  }

  private getFormattedDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return `${day}.${month}.${year}`;
  }

  private genId() {
    return `${Math.floor(Math.random() * 100000)}`;
  }

}

// Конструктор-класс, который создает объект Тиммейта
export class MemberObject implements TeamMemberType {
  name: string;
  status: string;
  desc: string;
  photo: {
    url: string;
    storage: string;
  };
  order: number;
  active: boolean;
  readonly id: string = this.genId();

  constructor(name: string, status: string, desc: string, photoUrl: string, photoRef: string, order: number, active: boolean) {
    this.name = name;
    this.status = status;
    this.desc = desc;
    this.photo = {
      url: photoUrl,
      storage: photoRef,
    };
    this.order = order;
    this.active = active;
  }

  private genId() {
    return `${Math.floor(Math.random() * 100000)}`;
  }

}

// Конструктор-класс, который создает объект Услуги
export class ServiceObject implements ServiceType {
  title: string;
  sub: string;
  desc: string;
  descList: string;
  imgBg: {
    url: string;
    storage: string;
  };
  imgIcon: {
    url: string;
    storage: string;
  };
  alias: string;
  order: number;
  active: boolean;
  features?: {
    [key: string]: string;
  };
  activities?: {
    [key: string]: {
      category: string;
      title: string;
      text: string;
      isPopuped: boolean;
    };
  }
  readonly id: string = this.genId();

  constructor(title: string,
              sub: string,
              desc: string,
              descList: string,
              bgUrl: string,
              bgRef: string,
              iconUrl: string,
              iconRef: string,
              alias: string,
              order: number,
              active: boolean,
              features: {
                [key: string]: string;
              } | undefined,
              activities: {
                [key: string]: {
                  category: string;
                  title: string;
                  text: string;
                  isPopuped: boolean;
                }
              } | undefined) {
    this.title = title;
    this.sub = sub;
    this.desc = desc;
    this.descList = descList;
    this.imgBg = {
      url: bgUrl,
      storage: bgRef,
    };
    this.imgIcon = {
      url: iconUrl,
      storage: iconRef,
    }
    this.alias = alias;
    this.order = order;
    this.active = active;
    if (features) this.features = features;
    if (activities) this.activities = activities;
  }

  private genId() {
    return `${Math.floor(Math.random() * 100000)}`;
  }

}