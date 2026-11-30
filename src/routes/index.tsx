import { useEffect, useRef, useState, type FormEvent } from "react";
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
    setNotice("Demo only");
    if (noticeTimer.current !== undefined) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 2400);
  };

  const handleJoin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (meetingCode.trim()) showDemoNotice();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 py-2 sm:flex sm:gap-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 shrink-0 rounded-full"
            aria-label="Open menu"
            title="Menu"
          >
            <Menu className="size-[18px]" />
          </Button>
          <MeetMark />
          <span className="h-5 w-px shrink-0 bg-border" aria-hidden="true" />
        </div>

        <nav className="flex shrink-0 items-center justify-end gap-1 sm:ml-auto sm:gap-2" aria-label="Account and help">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 shrink-0 rounded-full"
            aria-label="Help"
            title="Help"
          >
            <CircleHelp className="size-[17px]" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 shrink-0 rounded-full"
            aria-label="Settings"
            title="Settings"
          >
            <Settings className="size-[17px]" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="h-[30px] shrink-0 rounded-full bg-primary/10 px-4 text-[11px] font-medium text-primary hover:bg-primary/15"
          >
            Upgrade
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 shrink-0 rounded-full"
            aria-label="Google apps"
            title="Google apps"
          >
            <Grid3X3 className="size-[16px]" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 shrink-0 rounded-full bg-meet-profile text-primary-foreground hover:bg-meet-profile/90"
            aria-label="Profile: T"
            title="Profile"
          >
            <span className="text-[13px] font-medium">T</span>
          </Button>
        </nav>
      </header>

      <main className="px-3 pt-3 sm:px-6 sm:pt-5">
        <div className="grid w-full max-w-[500px] grid-cols-[minmax(0,1fr)_36px] items-center gap-1.5">
          <form
            className="flex h-9 min-w-0 items-center gap-2 rounded-full border border-border bg-muted/75 px-3"
            onSubmit={handleJoin}
          >
            <Keyboard className="size-[15px] shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              aria-label="Enter a code or link"
              autoComplete="off"
              className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-foreground outline-none placeholder:text-muted-foreground"
              onChange={(event) => setMeetingCode(event.target.value)}
              placeholder="Enter a code or link"
              value={meetingCode}
            />
            <Button
              type="submit"
              variant="ghost"
              disabled={!meetingCode.trim()}
              className="h-7 shrink-0 rounded-full bg-muted-foreground/10 px-4 text-[11px] font-medium text-muted-foreground hover:bg-muted-foreground/15 disabled:opacity-100 enabled:bg-primary enabled:text-primary-foreground enabled:hover:bg-primary/90"
            >
              Join
            </Button>
          </form>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-9 w-9 shrink-0 rounded-full bg-meet-green text-primary-foreground hover:bg-meet-green/90"
                aria-label="Meeting options"
                title="Meeting options"
              >
                <Plus className="size-[18px]" strokeWidth={2.5} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={8} className="w-60">
              {meetingActions.map(({ label, icon: Icon }) => (
                <DropdownMenuItem key={label} onSelect={showDemoNotice} className="min-h-10 gap-3">
                  <Icon className="text-muted-foreground" aria-hidden="true" />
                  <span>{label}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="mt-4 flex min-h-6 items-center gap-2 pl-3 text-[16px] text-foreground">
          <CalendarDays className="size-[16px] shrink-0 text-muted-foreground" aria-hidden="true" />
          <time>{today}</time>
        </div>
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

function MeetMark() {
  return (
    <span className="flex h-7 shrink-0 items-center" aria-label="Meet" role="img">
      <svg className="h-5 w-[27px]" viewBox="0 0 32 24" aria-hidden="true">
        <path
          className="fill-meet-yellow"
          d="M3 2h13a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H3a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Z"
        />
        <path
          className="fill-meet-green"
          d="m18 8 10-5a2.5 2.5 0 0 1 3.7 2.2v13.6A2.5 2.5 0 0 1 28 21l-10-5Z"
        />
        <path className="fill-meet-blue" d="M4 5h10v14H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      </svg>
    </span>
  );
}
