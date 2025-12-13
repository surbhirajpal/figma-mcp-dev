import { Card } from 'compositions';
import { TextHeading, Button, ButtonGroup } from 'primitives';
import { IconEdit } from 'icons';
import CardBody from './CardBody';

import './FigmaMCP.css';

const FigmaMCP = () => {
  const cardBodyData = {
    description: "The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.",
    releaseInfo: "Release by Dev Team",
    tags: [
      { label: "Live", variant: "secondary", scheme: "positive" },
      { label: "Update", variant: "secondary" },
      { label: "Release", variant: "secondary" }
    ]
  };

  return (
    <div className="figma-mcp-container">  
      <Card asset={<IconEdit size="24" />} direction="horizontal" padding="600" variant="stroke">
        <TextHeading>New Feature Deployed</TextHeading>
        <CardBody 
          description={cardBodyData.description}
          releaseInfo={cardBodyData.releaseInfo}
          tags={cardBodyData.tags}
        />
        <ButtonGroup align="end">
          <Button onPress={() => {}} variant="primary">
            Open Details
          </Button>
        </ButtonGroup>
      </Card>
    </div>
  );
}

export default FigmaMCP;