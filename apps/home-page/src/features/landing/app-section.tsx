import { ContentContainer, SurfaceContainer } from "../../components/container";
import { Text } from "../../components/text";
import { AppPreview } from "./app-preview";

const APP_FEATURES = [
  {
    title: "Colour means a task",
    description:
      "Cards that hold a task take a pastel colour. Cards for your information only stay white.",
  },
  {
    title: "Mark as done, saved for you",
    description:
      "Each change saves straight to chiefos/todo.md in your OneDrive, with a spinner while it saves.",
  },
  {
    title: "Done cards step back",
    description:
      "A finished card fades while its Done button stays clear, so you can undo it at once.",
  },
  {
    title: "Nothing slips off the page",
    description: "Open tasks with no new message today gather under Other Tasks.",
  },
  {
    title: "The image beside your overview",
    description: "Open the briefing image full screen, then drag or swipe to explore it.",
  },
  {
    title: "Straight to the source",
    description: "Every subject opens the email, event, chat, or recap behind it.",
  },
  {
    title: "Calm, consistent motion",
    description:
      "Cards fade in once, in order. Nothing moves while you read, and reduced motion is respected.",
  },
];

function AppSection() {
  return (
    <SurfaceContainer>
      <ContentContainer>
        <section
          id="app"
          className="flex scroll-mt-8 flex-col gap-8 md:gap-12"
          aria-labelledby="app-heading"
        >
          <div className="space-y-4">
            <Text as="h1" id="app-heading" variant="display-lg">
              Your day, one card at a time
            </Text>
            <Text as="p" variant="lead">
              Every run rebuilds the chiefos app with the App skill in Copilot Cowork. Each email,
              event, chat, and meeting recap becomes a card, and the cards that need you carry their
              own Mark as done button.
            </Text>
          </div>
          <AppPreview />
          <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {APP_FEATURES.map((feature) => (
              <li key={feature.title} className="flex flex-col gap-1.5">
                <Text as="span" variant="display-xs">
                  {feature.title}
                </Text>
                <p className="text-sm text-pretty text-foreground/75">{feature.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </ContentContainer>
    </SurfaceContainer>
  );
}

export { AppSection };
