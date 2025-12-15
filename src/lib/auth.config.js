export const authConfig = {
  providers: [],
  callbacks: {
    async authorized({ auth, request }) {
      return !!auth?.user;
    },
  },
  pages: {
    signIn: "/login",
  },
};