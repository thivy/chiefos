import { Card, CardFooter } from "../../components/card";
import { ContentContainer, SurfaceContainer } from "../../components/container";
import { SourceMetadata, SourceMetadataCode } from "../../components/source-metadata";
import { Text } from "../../components/text";
import { BriefingImage } from "./briefing-image";

function VisualOutputSection() {
  return (
    <SurfaceContainer>
      <ContentContainer>
        <section className="flex flex-col gap-8 md:gap-12" aria-labelledby="visual-output-heading">
          <div className="space-y-4">
            <Text as="h1" id="visual-output-heading" variant="display-lg">
              A visual output for instant clarity
            </Text>
            <Text as="p" variant="lead">
              Each run turns your tasks into one illustrated page, with a hand-drawn vignette and a
              short note for every task. It sits beside your overview in the app and arrives
              attached to your summary email.
            </Text>
          </div>
          <Card className="bg-surface">
            <BriefingImage />
            <CardFooter>
              <SourceMetadata>
                <SourceMetadataCode>artifact-image.png</SourceMetadataCode>
              </SourceMetadata>
            </CardFooter>
          </Card>
        </section>
      </ContentContainer>
    </SurfaceContainer>
  );
}

export { VisualOutputSection };
