import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Button, ButtonGroup, Text, TextHeading, Tag } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const CardBody = () => {
  return (
    <div className="card-body">
      <div className="card-body-section-1">
        <Text>
          The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
        </Text>
      </div>
      <div className="card-body-subsection">
        <div className="card-body-section-2">
          <Text><strong>Release by Dev Team</strong></Text>
          <div className="card-body-tags">
            <Tag variant="positive">Live</Tag>
            <Tag variant="neutral">Update</Tag>
            <Tag variant="neutral">Release</Tag>
          </div>
        </div>
      </div>
    </div>
  );
};

const FigmaMCP = () => {
  return (
    <div>  
        <Card asset={<IconEdit size="24" />} direction="horizontal">
          <TextHeading>New Feature Deployed</TextHeading>
          <div className="card-content-wrapper">
            <CardBody />
          </div>
        </Card>
        <ButtonGroup align="end">
          <Button onPress={() => {}} variant="primary">
            Open Details
          </Button>
        </ButtonGroup>
    </div>
  );
}

export default FigmaMCP;