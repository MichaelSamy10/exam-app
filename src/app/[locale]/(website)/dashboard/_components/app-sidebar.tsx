import Image from 'next/image';
import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { authOptions } from '@/auth';
import { getServerSession } from 'next-auth';
import SidebarDetails from './sidebar-details';
import Dropdown from './dropdown';

import { getLocale } from 'next-intl/server';

export default async function AppSidebar() {
  const session = await getServerSession(authOptions);
  const locale = await getLocale();

  return (
    <Sidebar
      collapsible="icon"
      side={locale === 'ar' ? 'right' : 'left'}
    >
      <SidebarHeader className="ms-10 mt-10">
        <Image
          src="/assets/images/Logo.png"
          alt="logo"
          priority
          width={192}
          height={77}
        />
      </SidebarHeader>
      <SidebarDetails />
      <SidebarFooter>
        <div className="flex min-w-0 flex-row gap-2 md:mb-10 md:ms-10">
          <div className="shrink-0">
            <Image
              src="/assets/images/Avatar.svg"
              alt="logo"
              width={54}
              height={54}
            />
          </div>
          {/* min-w-0 lets long names and emails truncate instead of overflowing */}
          <div className="flex min-w-0 flex-1 flex-row gap-1 md:me-1 md:mt-2">
            <div className="min-w-0 flex-1">
              <h3
                className="truncate font-medium text-primary"
                dir="auto"
                title={session?.user?.firstName}
              >
                {session?.user?.firstName}
              </h3>
              <p
                className="truncate text-sm text-gray-500"
                dir="auto"
                title={session?.user?.email}
              >
                {session?.user?.email}
              </p>
            </div>
            <div className="shrink-0">
              <Dropdown />
            </div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
