import { IconEdit } from 'icons';
import { Card } from 'compositions';
import { Button, ButtonGroup, TextHeading } from 'primitives';
import CardBody from './CardBody';

import './FigmaMCP.css';

const FigmaMCP = () => {
  return (
    <Card
      className="figma-mcp-card"
      asset={<IconEdit size="24" />}
      direction="horizontal"
      padding="800"
      align="start"
      variant="stroke"
    >
      <TextHeading>New Feature Deployed</TextHeading>
      <CardBody />
      <ButtonGroup align="end">
        <Button onPress={() => {}} variant="primary">
          Open Details
        </Button>
      </ButtonGroup>
    </Card>
  );
}

export default FigmaMCP;