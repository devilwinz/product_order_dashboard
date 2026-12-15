class UserResource {
  static make(user) {
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      createdAt: user.created_at,
      updatedAt: user.updated_at,
    };
  }

  static collection(users) {
    return users.map((user) => this.make(user));
  }
}

module.exports = UserResource;