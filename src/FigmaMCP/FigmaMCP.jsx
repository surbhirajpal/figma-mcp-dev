import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag, TextSmall } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const FigmaMCP = () => {
  return (
    <div style={{ width: '400px', height: '351px' }}>  
        <Card 
          asset={<IconEdit size="24" />} 
          direction="horizontal"
          padding="800"
          variant="stroke"
        >
          <TextHeading>New Feature Deployed</TextHeading>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
            <div style={{ borderBottom: '1px solid #d9d9d9', paddingBottom: '16px' }}>
              <Text style={{ color: '#757575' }}>
                The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
              </Text>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <TextSmall>Release by Dev Team</TextSmall>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Tag variant="secondary" scheme="positive">Live</Tag>
                <Tag variant="secondary">Update</Tag>
                <Tag variant="secondary">Release</Tag>
              </div>
            </div>
          </div>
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