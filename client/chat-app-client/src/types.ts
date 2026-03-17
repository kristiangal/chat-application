export type User = {
  name: string;
};

export type Room = {
  id: number;
  name: string;
  users: User[];
  owner: User;
  messages: Message[];
};

export type Message = {
  content: string;
  sender: User;
  sent: Date;
};
