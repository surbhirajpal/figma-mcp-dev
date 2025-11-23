import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const FigmaMCP = () => {
  return (
    <div>  
      <Card 
        asset={<IconEdit size="24" />} 
        direction="horizontal" 
        padding="800"
        style={{width: '512px', height: '360px', border: '1px solid #d9d9d9', borderRadius: '8px'}}
      >
        <TextHeading>New Feature Deployed</TextHeading>
        <div style={{width: '100%'}}>
          <div style={{borderBottom: '1px solid #d9d9d9', paddingBottom: '16px', marginBottom: '16px'}}>
            <Text>
              The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
            </Text>
          </div>
          <div>
            <Text>Release by Dev Team</Text>
            <div style={{display: 'flex', gap: '10px', marginTop: '8px'}}>
              <Tag variant="secondary" scheme="positive">
                Live
              </Tag>
              <Tag variant="secondary">
                Update
              </Tag>
              <Tag variant="secondary">
                Release
              </Tag>
            </div>
          </div>
        </div>
        <ButtonGroup align="end" style={{marginTop: 'auto'}}>
          <Button onPress={() => {}} variant="primary">
            Open Details
          </Button>
        </ButtonGroup>
      </Card>
    </div>
  );
}

export default FigmaMCP;