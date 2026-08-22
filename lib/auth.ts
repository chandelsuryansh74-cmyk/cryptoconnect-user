type UserWithPublicFields = {
  id: number
  name: string
  email: string
  phone: string | null
  createdAt: Date
}

export function toPublicUser(user: UserWithPublicFields) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    createdAt: user.createdAt,
  }
}
