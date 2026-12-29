export interface FeedbackType {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  answered: string;
  answer: string;
  date: string;
}

export interface TeamMemberType {
  id: string;
  name: string;
  status: string;
  desc: string;
  photo: {
    url: string;
    storage: string;
  };
  order: number;
  active: boolean;
}

export interface ServiceType {
  id: string;
  alias: string;
  order: number;
  active: boolean;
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
  };
}

export interface AboutUsSectionType {
  title: string;
  toptext: string;
  bottext: string;
  items?: {
    [key: string]: {
      num: string;
      sub: string;
    }
  }
}