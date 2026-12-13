export interface ChatMessage {
  bookId: number
  userId: number
  name: string
  text: string
  sentAt: number
}

export interface ChatJoined {
  bookId: number
  userId: number
  name: string
  sentAt: number
}

export interface ChatTyping {
  bookId: number
  userId: number
  name: string
}

export interface OnlineUser {
  id: string
  name: string
  ip: string
}

export interface ClientToServerEvents {
  'chat:join': (payload: { bookId: number }) => void
  'chat:message': (payload: { bookId: number; text: string }) => void
  'chat:typing': (payload: { bookId: number }) => void
}

export interface ServerToClientEvents {
  'chat:joined': (payload: ChatJoined) => void
  'chat:message': (payload: ChatMessage) => void
  'chat:typing': (payload: ChatTyping) => void
  'presence:list': (payload: OnlineUser[]) => void
  'chat:error': (payload: { error: string }) => void
}

export type ChatFeedItem =
  | { kind: 'message'; message: ChatMessage }
  | { kind: 'joined'; join: ChatJoined }
