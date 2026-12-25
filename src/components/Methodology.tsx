import styled from "styled-components";
import { Eye, BadgeCheck, ChartLine } from "lucide-react";
import { useTranslation } from "../i18n";
import { colors, breakpoints } from "../styles/tokens";
import { Container } from "./ui/Section";
import { Subheading, Heading } from "./ui/SectionHeading";

const HeaderRow = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  text-align: center;
`;

// Same fluid grid as Services: 1 to 3 columns depending on the available
// width, with no fixed breakpoints.
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: 32px;
  max-width: 1280px;
  margin: 48px auto 0;
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 32px;

  @media (min-width: ${breakpoints.sm}) {
    flex-direction: row;
  }
`;

const IconContainer = styled.span`
  flex-shrink: 0;
  display: inline-flex;
  margin-bottom: 16px;
  background-color: rgba(6, 51, 7, 0.1);
  color: ${colors.brandGreen};
  padding: 16px;
  border-radius: 9999px;

  @media (min-width: ${breakpoints.sm}) {
    margin-bottom: 0;
    margin-right: 16px;
  }
`;

// min-width: 0 lets the flex item shrink below its longest word, so
// overflow-wrap can break long PT/SV words instead of overflowing.
const CardContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const Title = styled.h3`
  font-weight: 700;
  font-size: 1.25rem;
  color: ${colors.headingDark};
  margin-bottom: 8px;
  overflow-wrap: break-word;
`;

const Text = styled.p`
  line-height: 1.6;
  color: ${colors.bodyMuted};
  overflow-wrap: break-word;
`;

const PILLARS = [
  {
    id: "transparency",
    icon: <Eye size={24} strokeWidth={2.5} />,
    titleKey: "methodology_transparency_title",
    descriptionKey: "methodology_transparency_description",
  },
  {
    id: "quality-first",
    icon: <BadgeCheck size={24} strokeWidth={2.5} />,
    titleKey: "methodology_quality_first_title",
    descriptionKey: "methodology_quality_first_description",
  },
  {
    id: "data-driven",
    icon: <ChartLine size={24} strokeWidth={2.5} />,
    titleKey: "methodology_data_driven_title",
    descriptionKey: "methodology_data_driven_description",
  },
] as const;

export default function Methodology() {
  const { t } = useTranslation();

  return (
    <Container as="section" id="how-we-work">
      <HeaderRow>
        <Subheading>{t("methodology_subheading")}</Subheading>
        <Heading>{t("methodology_heading")}</Heading>
      </HeaderRow>
      <Grid>
        {PILLARS.map((pillar) => (
          <Card key={pillar.id}>
            <IconContainer>{pillar.icon}</IconContainer>
            <CardContent>
              <Title>{t(pillar.titleKey)}</Title>
              <Text>{t(pillar.descriptionKey)}</Text>
            </CardContent>
          </Card>
        ))}
      </Grid>
    </Container>
  );
}
