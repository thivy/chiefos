import hero from "../../assets/hero.avif";
import heroSmall from "../../assets/hero-small.avif";
import logo from "../../assets/logo.webp";
import { Button } from "../../components/button";
import { Card, CardContent, CardFooter, CardHeader } from "../../components/card";
import { ContentContainer, SurfaceContainer } from "../../components/container";
import {
  CalendarIcon,
  ImageIcon,
  ListTodoIcon,
  MailIcon,
  MessageIcon,
  NewspaperIcon,
  NotebookPenIcon,
  VideoIcon,
} from "../../components/icons";
import {
  SourceMetadata,
  SourceMetadataCode,
  SourceMetadataIcon,
  SourceMetadataLabel,
} from "../../components/source-metadata";
import { Text } from "../../components/text";

function HeroSection() {
  return (
    <div className="flex flex-col gap-12 md:gap-16">
      <SurfaceContainer className="pb-8 sm:pb-10 md:pb-12">
        <div className="mx-auto max-w-5xl space-y-4 px-4 pt-8 pb-4 lg:px-0">
          <img src={logo} alt="" width={192} height={192} className="size-30 shrink-0" />

          <Text as="h2" variant="display-sm" className="text-foreground/60">
            Your work, already triaged
          </Text>
          <Text as="h1" id="hero-heading" variant="display-lg">
            A digital chief of staff for Copilot Cowork. Nothing important chases you twice.
          </Text>
          <Text as="p" variant="lead">
            ChiefOS scans your inbox, calendar, chat, and meeting recaps twice a day to surface what
            matters, draft the replies you owe, and keep your tasks current so nothing slips.
          </Text>
          <nav aria-label="Project links" className="flex flex-wrap items-center gap-2 pt-2">
            <Button as="a" href="docs.html?topic=get-started">
              Get started
            </Button>
            <Button
              as="a"
              variant="secondary"
              href="https://github.com/thivy/chiefos"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
            </Button>
          </nav>
        </div>
        <picture>
          <source
            type="image/avif"
            srcSet={`${heroSmall} 768w, ${hero} 1632w`}
            sizes="(max-width: 1561px) 100vw, 1561px"
          />
          <img
            src={`${import.meta.env.BASE_URL}hero-image.jpg`}
            alt="ChiefOS bringing email, calendar, chat, and tasks together"
            width={1632}
            height={628}
            fetchPriority="high"
            className="mx-auto h-auto w-full max-w-[1561px]"
          />
        </picture>
      </SurfaceContainer>
      <ContentContainer>
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="bg-card-lemon">
            <CardHeader>
              <SourceMetadata>
                <SourceMetadataIcon>
                  <MailIcon />
                </SourceMetadataIcon>
                <SourceMetadataLabel>Email triage and draft replies</SourceMetadataLabel>
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                See the messages that need a decision, response, or follow-up first. ChiefOS
                prepares grounded replies in Outlook and leaves every draft for you to review and
                send.
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card-sage">
            <CardHeader>
              <SourceMetadata>
                <SourceMetadataIcon>
                  <CalendarIcon />
                </SourceMetadataIcon>
                <SourceMetadataLabel>Calendar intelligence</SourceMetadataLabel>
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                Start the day knowing which meetings matter, where the conflicts are, and what needs
                preparation. ChiefOS turns your schedule into a plan, not another list to scan.
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card-lilac">
            <CardHeader>
              <SourceMetadata>
                <SourceMetadataIcon>
                  <MessageIcon />
                </SourceMetadataIcon>
                <SourceMetadataLabel>Chat follow-up</SourceMetadataLabel>
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                Bring important conversations out of the scroll. ChiefOS finds open questions,
                blocked colleagues, and commitments that could otherwise disappear inside busy chat
                threads.
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card-sky">
            <CardHeader>
              <SourceMetadata>
                <SourceMetadataIcon>
                  <VideoIcon />
                </SourceMetadataIcon>
                <SourceMetadataLabel>Meeting follow-through</SourceMetadataLabel>
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                Decisions and commitments from the last two days of meetings come back as clear next
                steps, taken only from the recap, transcript, notes, or meeting chat.
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card-sand">
            <CardHeader>
              <SourceMetadata>
                <SourceMetadataIcon>
                  <ListTodoIcon />
                </SourceMetadataIcon>
                <SourceMetadataLabel>A task list that keeps itself current</SourceMetadataLabel>
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                Actions from email, meetings, calendar, and chat become one living task list in your
                OneDrive. Unfinished work carries forward until you mark it done, so commitments do
                not quietly expire.
              </div>
            </CardContent>
            <CardFooter>
              <SourceMetadata>
                <SourceMetadataCode>chiefos/todo.md</SourceMetadataCode>
              </SourceMetadata>
            </CardFooter>
          </Card>

          <Card className="bg-card-blush">
            <CardHeader>
              <SourceMetadata>
                <SourceMetadataIcon>
                  <NotebookPenIcon />
                </SourceMetadataIcon>
                <SourceMetadataLabel>Memory that makes every brief better</SourceMetadataLabel>
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                ChiefOS remembers durable context such as key people, customer domains, and how you
                like to communicate. It stays visible and editable in your OneDrive, so future
                triage reflects how you actually work.
              </div>
            </CardContent>
            <CardFooter>
              <SourceMetadata>
                <SourceMetadataCode>chiefos/memory.md</SourceMetadataCode>
              </SourceMetadata>
            </CardFooter>
          </Card>

          <Card className="bg-card-lemon sm:col-span-2 lg:col-span-1">
            <CardHeader>
              <SourceMetadata>
                <SourceMetadataIcon>
                  <NewspaperIcon />
                </SourceMetadataIcon>
                <SourceMetadataLabel>A briefing you can work in</SourceMetadataLabel>
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                Every email, event, chat, and recap gets a card. Cards that hold a task are coloured
                and carry a Mark as done button that saves straight to your task list.
              </div>
            </CardContent>
            <CardFooter>
              <SourceMetadata>
                <SourceMetadataCode>chiefos app</SourceMetadataCode>
              </SourceMetadata>
            </CardFooter>
          </Card>

          <Card className="bg-card-lilac sm:col-span-2">
            <CardHeader>
              <SourceMetadata>
                <SourceMetadataIcon>
                  <ImageIcon />
                </SourceMetadataIcon>
                <SourceMetadataLabel>Meetings you can take in at a glance</SourceMetadataLabel>
              </SourceMetadata>
            </CardHeader>
            <CardContent>
              <div>
                Turn a meeting into one illustrated page instead of a wall of notes. The key moments
                are drawn along the meeting timeline, with the follow-up actions in their own band
                beneath, each carrying the owner and date exactly as they were recorded.
              </div>
            </CardContent>
            <CardFooter>
              <SourceMetadata>
                <SourceMetadataCode>visual-minutes.png</SourceMetadataCode>
              </SourceMetadata>
            </CardFooter>
          </Card>
        </div>
      </ContentContainer>
    </div>
  );
}

export { HeroSection };
