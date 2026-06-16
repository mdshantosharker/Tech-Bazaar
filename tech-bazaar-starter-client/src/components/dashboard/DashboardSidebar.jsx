import { auth } from "@/lib/auth";
import {
  Bars,
  Bell,
  Envelope,
  Gear,
  House,
  Magnifier,
  Person,
} from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";
import { headers } from "next/headers";
import Image from "next/image";
import { ChartArea, User2 } from "lucide-react";
import { BiMoney } from "react-icons/bi";
import { TbAsset } from "react-icons/tb";

export default async function DashboardSidebar() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;
  const role = user?.role;
  console.log(user);
  
  const dashboardItems = {
    seller: [
      { icon: ChartArea, label: "Overview", link: "/dashboard/seller" },
      { icon: TbAsset, label: "Products", link: "/dashboard/seller/products" },
      {
        icon: BiMoney,
        label: "Transaction",
        link: "/dashboard/seller/transaction",
      },
    ],

    buyer: [
      { icon: ChartArea, label: "Overview", link: "/dashboard/buyer" },
      { icon: TbAsset, label: "Products", link: "/dashboard/buyer/products" },
      {
        icon: BiMoney,
        label: "Transaction",
        link: "/dashboard/buyer/transaction",
      },
    ],

    admin: [
      { icon: ChartArea, label: "Overview", link: "/dashboard/buyer" },
      { icon: User2, label: "User Manage", link: "/dashboard/buyer/products" },
      {
        icon: BiMoney,
        label: "Transaction",
        link: "/dashboard/buyer/transaction",
      },
    ],
  };

  const navItems = dashboardItems[role];

  return (
    <Drawer>
      <Button variant="secondary" className={"md:hidden sm:block"}>
        <Bars />
        Menu
      </Button>

      <nav className=" flex-col gap-1 hidden md:block w-50 border border-r">
        <div className="border-b py-3">
          <Image
            src="/logo-xl.png"
            width={100}
            height={100}
            className="h-10 w-full object-cover"
            alt="logo"
          />
        </div>
        {navItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
            type="button"
          >
            <item.icon className="size-5 text-muted" />
            {item.label}
          </button>
        ))}
      </nav>

      <Drawer.Backdrop className={"block"}>
        <Drawer.Content placement="left">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Navigation</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
                    type="button"
                  >
                    <item.icon className="size-5 text-muted" />
                    {item.label}
                  </button>
                ))}
              </nav>
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}
