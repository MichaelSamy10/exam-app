import { useLocale } from 'next-intl';
import { signOut } from 'next-auth/react';

export default function useLogout() {
  const locale = useLocale();

  return async () => {
    // Don't let NextAuth pick the redirect: when NEXTAUTH_URL doesn't match the
    // current origin, it sends the user to NEXTAUTH_URL instead of this app.
    await signOut({ redirect: false });
    window.location.href = `/${locale}/login`;
  };
}
