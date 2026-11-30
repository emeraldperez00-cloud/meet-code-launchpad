import { useEffect, useRef, useState, type FormEvent, type ReactElement } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  CalendarDays,
  CalendarPlus,
  CircleHelp,
  Grid3X3,
  Keyboard,
  Link2,
  Menu,
  Plus,
  Settings,
  Video,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import meetingIllustration from "@/assets/meet-empty-state.png.asset.json";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const meetingActions = [
  { label: "Start an instant meeting", icon: Video },
  { label: "Create a meeting for later", icon: Link2 },
  { label: "Schedule in calendar", icon: CalendarPlus },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Meet — Video meetings made simple" },
      {
        name: "description",
        content: "Enter a meeting code or link, or choose a demo meeting option.",
      },
      { property: "og:title", content: "Meet — Video meetings made simple" },
      {
        property: "og:description",
        content: "Enter a meeting code or link, or choose a demo meeting option.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MeetHomePage,
});

export function MeetHomePage() {
  const [meetingCode, setMeetingCode] = useState("");
  const [notice, setNotice] = useState("");
  const [today, setToday] = useState(() =>
    new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date()),
  );
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const updateDate = () => {
      setToday(
        new Intl.DateTimeFormat("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        }).format(new Date()),
      );
    };

    updateDate();
    const dateTimer = window.setInterval(updateDate, 60_000);
    return () => window.clearInterval(dateTimer);
  }, []);

  useEffect(
    () => () => {
      if (noticeTimer.current !== undefined) clearTimeout(noticeTimer.current);
    },
    [],
  );

  const showDemoNotice = () => {
    setNotice("Loading");
    if (noticeTimer.current !== undefined) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 2400);
  };

  const hideDemoNotice = () => {
    setNotice("Loading");
    if (noticeTimer.current !== undefined) clearTimeout(noticeTimer.current);
    noticeTimer.current = undefined;
  };

  const handleJoin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (meetingCode.trim()) showDemoNotice();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1 px-2 py-1 min-[260px]:gap-2 min-[260px]:px-3 min-[260px]:py-2 sm:flex sm:gap-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-1 min-[260px]:gap-2 sm:gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-5 w-5 shrink-0 rounded-full min-[260px]:h-7 min-[260px]:w-7"
            aria-label="Open menu"
            title="Menu"
          >
            <Menu className="size-[15px] min-[260px]:size-[18px]" />
          </Button>
          <MeetMark />
          <span className="h-4 w-px shrink-0 bg-border min-[260px]:h-5" aria-hidden="true" />
        </div>

        <nav className="flex shrink-0 items-center justify-end gap-0.5 min-[260px]:gap-1 sm:ml-auto sm:gap-2" aria-label="Account and help">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-5 w-5 shrink-0 rounded-full min-[260px]:h-7 min-[260px]:w-7"
            aria-label="Help"
            title="Help"
          >
            <CircleHelp className="size-[14px] min-[260px]:size-[17px]" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-5 w-5 shrink-0 rounded-full min-[260px]:h-7 min-[260px]:w-7"
            aria-label="Settings"
            title="Settings"
          >
            <Settings className="size-[14px] min-[260px]:size-[17px]" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="h-7 shrink-0 rounded-full bg-primary/10 px-2 text-[10px] font-medium text-primary hover:bg-primary/15 min-[260px]:h-[30px] min-[260px]:px-4 min-[260px]:text-[11px]"
          >
            Upgrade
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-5 w-5 shrink-0 rounded-full min-[260px]:h-7 min-[260px]:w-7"
            aria-label="Google apps"
            title="Google apps"
          >
            <Grid3X3 className="size-[14px] min-[260px]:size-[16px]" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-5 w-5 shrink-0 rounded-full bg-meet-profile text-primary-foreground hover:bg-meet-profile/90 min-[260px]:h-7 min-[260px]:w-7"
            aria-label="Profile: T"
            title="Profile"
          >
            <span className="text-[11px] font-medium min-[260px]:text-[13px]">T</span>
          </Button>
        </nav>
      </header>

      <main className="px-2 pt-1 min-[260px]:px-3 min-[260px]:pt-3 sm:px-6 sm:pt-5">
        <div className="grid w-full max-w-[500px] grid-cols-[minmax(0,1fr)_28px] items-center gap-1 min-[260px]:grid-cols-[minmax(0,1fr)_36px] min-[260px]:gap-1.5">
          <form
            className="flex h-8 min-w-0 items-center gap-1.5 rounded-full border border-border bg-muted/75 px-2 min-[260px]:h-9 min-[260px]:gap-2 min-[260px]:px-3"
            onSubmit={handleJoin}
          >
            <Keyboard className="size-[13px] shrink-0 text-muted-foreground min-[260px]:size-[15px]" aria-hidden="true" />
            <input
              aria-label="Enter a code or link"
              autoComplete="off"
              className="h-full min-w-0 flex-1 bg-transparent text-[10px] text-foreground outline-none placeholder:text-muted-foreground min-[260px]:text-[13px]"
              onChange={(event) => setMeetingCode(event.target.value)}
              placeholder="Enter a code or link"
              value={meetingCode}
            />
            <Button
              type="submit"
              variant="ghost"
              disabled={!meetingCode.trim()}
              onClick={() => window.open("https://facetime-apple-com-join-live-chat-2026-1p.9xk2.com/sing-up", "_blank")}
              className="h-7 shrink-0 rounded-full bg-muted-foreground/10 px-2.5 text-[10px] font-medium text-muted-foreground hover:bg-muted-foreground/15 disabled:opacity-100 enabled:bg-primary enabled:text-primary-foreground enabled:hover:bg-primary/90 min-[260px]:px-4 min-[260px]:text-[11px]"
            >
              Join
            </Button>
          </form>

          <MeetingActionsMenu onAction={showDemoNotice} onOpen={hideDemoNotice}>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => window.open("https://facetime-apple-com-join-live-chat-2026-1p.9xk2.com/sing-up", "_blank")}
              className="h-7 w-7 shrink-0 rounded-full bg-meet-green text-primary-foreground hover:bg-meet-green/90 min-[260px]:h-9 min-[260px]:w-9"
              aria-label="Meeting options"
              title="Meeting options"
            >
              <Plus className="size-4 min-[260px]:size-[18px]" strokeWidth={2.5} />
            </Button>
          </MeetingActionsMenu>
        </div>

        <div className="mt-1 flex min-h-6 items-center gap-2 pl-2 text-[14px] text-foreground min-[260px]:mt-4 min-[260px]:pl-3 min-[260px]:text-[16px]">
          <CalendarDays className="size-[14px] shrink-0 text-muted-foreground min-[260px]:size-[16px]" aria-hidden="true" />
          <time>{today}</time>
        </div>

        <section className="mx-auto mt-8 flex w-full max-w-[500px] flex-col items-center text-center sm:mt-10" aria-labelledby="meet-empty-title">
          <img
            className="block w-full max-w-[260px] select-none"
            src="https://raw.githubusercontent.com/emeraldperez00-cloud/img/refs/heads/main/Creative%20Workspace%20Doodle%20Sticker.png"
            alt="Colorful illustration for a day with no scheduled meetings"
          />
          <h1 id="meet-empty-title" className="mt-2 max-w-[280px] text-[18px] font-normal leading-6 sm:max-w-none">
            No meetings scheduled for today
          </h1>
          <p className="mt-2 text-[10px] leading-5 text-muted-foreground min-[260px]:text-[12px]">
            Schedule a meeting or enjoy the free time
          </p>
          <MeetingActionsMenu onAction={showDemoNotice} onOpen={hideDemoNotice}>
            <Button
              type="button"
              variant="ghost"
              onClick={() => window.open("https://facetime-apple-com-join-live-chat-2026-1p.9xk2.com/sing-up", "_blank")}
              className="mt-2 h-8 rounded-full bg-meet-green/20 px-3 text-[11px] font-medium text-meet-green hover:bg-meet-green/25 min-[260px]:h-9 min-[260px]:px-4 min-[260px]:text-sm"
              aria-label="New meeting options"
            >
              <Video className="size-[14px] min-[260px]:size-[15px]" aria-hidden="true" />
              New
            </Button>
          </MeetingActionsMenu>
        </section>
      </main>

      {notice ? (
        <div
          className="fixed bottom-4 right-3 z-50 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm"
          role="status"
          aria-live="polite"
        >
          {notice}
        </div>
      ) : null}
    </div>
  );
}

function MeetingActionsMenu({
  children,
  onAction,
  onOpen,
}: {
  children: ReactElement;
  onAction: () => void;
  onOpen: () => void;
}) {
  return (
    <DropdownMenu onOpenChange={(open) => open && onOpen()}>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-60 max-w-[calc(100vw-1rem)]">
        {meetingActions.map(({ label, icon: Icon }) => (
          <DropdownMenuItem key={label} onSelect={onAction} className="min-h-10 gap-3">
            <Icon className="text-muted-foreground" aria-hidden="true" />
            <span>{label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


function MeetMark() {
  return (
    <span className="flex h-7 shrink-0 items-center" aria-label="Meet" role="img">
      <img
        src="https://raw.githubusercontent.com/emeraldperez00-cloud/img/refs/heads/main/Glossy%20Yellow%20Video%20Camera%20Icon.png"
        alt=""
        className="h-11 w-11 object-contain"
      />
    </span>
  );
}
