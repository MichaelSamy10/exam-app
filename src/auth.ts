import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { LoginResponse } from "./lib/types/auth";

async function signInWithApi(email?: string, password?: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/signin`,
    {
      method: "POST",
      body: JSON.stringify({ email, password }),
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const payload: ApiResponse<LoginResponse> = await response.json();

  if ("code" in payload) {
    throw new Error(payload.message);
  }

  return {
    id: payload.user._id,
    accessToken: payload.token,
    user: payload.user,
  };
}

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/login",
    signOut: "/login",
    error: "/login",
  },
  providers: [
    Credentials({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) =>
        signInWithApi(credentials?.email, credentials?.password),
    }),
    // Demo login for visitors (e.g. recruiters). The credentials stay on the server.
    Credentials({
      id: "demo",
      name: "Demo",
      credentials: {},
      authorize: async () => {
        const email = process.env.DEMO_EMAIL;
        const password = process.env.DEMO_PASSWORD;

        if (!email || !password) {
          throw new Error("Demo account is not configured");
        }

        const user = await signInWithApi(email, password);
        return { ...user, isDemo: true };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) {
        token.accessToken = user?.accessToken;
        token.user = user?.user;
        token.isDemo = user?.isDemo ?? false;
      }

      if (trigger === "update") {
        try {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/auth/profileData`,
            {
              headers: {
                "Content-Type": "application/json",
                token: token.accessToken as string,
              },
            }
          );

          if (response.ok) {
            const updatehUserData = await response.json();
            token.user = updatehUserData.user;
          }
        } catch (error) {
          console.error("Failed to fetch user data:", error);
        }
      }

      return token;
    },
    session: ({ session, token }) => {
      session.user = token.user;
      session.isDemo = token.isDemo ?? false;

      return session;
    },
  },
};
