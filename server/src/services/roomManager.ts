type User = {
  name: string;
};

type Message = {
  content: string;
  sender: User;
  sent: Date;
};

type Room = {
  id: number;
  name: string;
  users: User[];
  owner: User;
  messages: Message[];
};

export let rooms: Room[] = [];
let currentId = 1;

export const createRoom = (roomName: string, user: User) => {
  const roomToAdd = {
    id: currentId++,
    name: roomName,
    users: [],
    owner: user,
    messages: [],
  };
  rooms.push(roomToAdd);
  return roomToAdd;
};

export const deleteRoom = (roomName: string) => {
  rooms = rooms.filter((room) => room.name !== roomName);
};

export const addUserToRoom = (roomName: string, username: string) => {
  rooms.find((room) => room.name === roomName)?.users.push({ name: username });
};

export const removeUserFromRoom = (roomName: string, username: string) => {
  const room = rooms.find((room) => room.name === roomName);
  if (room) {
    room.users = room.users.filter((user) => user.name !== username);
  }
};

export const getAllRooms = () => {
  return rooms;
};

export const getOneRoom = (roomName: string) => {
  return rooms.find((room) => room.name === roomName);
};

export const existsRoom = (roomName: string) => {
  const exists: boolean = rooms.some((room) => room.name === roomName);
  return exists;
};
