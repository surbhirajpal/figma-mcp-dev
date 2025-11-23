import { Card } from "compositions";
import { Button, ButtonGroup } from "primitives";
import { Text, TextHeading } from "primitives";
import { IconEdit } from "icons";

export default function CardFeatureDeployed() {
  return (
    <Card asset={<IconEdit size="24" />} direction="horizontal">
      <TextHeading>New Feature Deployed</TextHeading>
      <Text></Text>
      <ButtonGroup align="end">
        <Button onPress={() => {}} variant="primary">
          Open Details
        </Button>
      </ButtonGroup>
    </Card>
  );
}
