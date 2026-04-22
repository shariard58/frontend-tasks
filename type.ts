interface UserAddress {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}

interface UserCompnay {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface User {
  id: number;
  name: string;
  usernam: string;
  email: string;
  address: UserAddress;
  phone: string;
  websites: string;
  company: UserCompnay;
}
