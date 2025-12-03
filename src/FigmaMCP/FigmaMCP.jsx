import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { IconEdit } from 'icons';
import { Flex } from 'layout';

import './FigmaMCP.css';

const FigmaMCP = () => {
  return (
    <div style={{ 
      padding: '24px',
      background: 'linear-gradient(135deg, #f8faff 0%, #f1f5ff 100%)',
      minHeight: '100vh'
    }}>  
        <Card 
          asset={<IconEdit size="24" />} 
          direction="horizontal"
          variant="stroke"
          padding="800"
          style={{
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)',
            border: '1px solid var(--sds-color-border-default-default, #e5e5e5)',
            borderRadius: 'var(--sds-size-radius-400, 12px)',
            background: 'white',
            maxWidth: '600px',
            margin: '0 auto'
          }}
        >
          <TextHeading style={{ marginBottom: '16px', color: 'var(--sds-color-text-default-default, #1e1e1e)' }}>
            New Feature Deployed
          </TextHeading>
          
          {/* CardBody Content */}
          <Flex direction="column" gap="400">
            {/* Section 1 */}
            <Flex direction="column" gap="200" style={{ 
              paddingBottom: '16px', 
              borderBottom: '1px solid var(--sds-color-border-default-default, #d9d9d9)',
              position: 'relative'
            }}>
              <Text style={{ lineHeight: '1.4', color: 'var(--sds-color-text-default-secondary, #757575)' }}>
                The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
              </Text>
            </Flex>
            
            {/* Section 2 */}
            <Flex direction="column" gap="200">
              <Text style={{ fontWeight: '500', color: 'var(--sds-color-text-default-default, #1e1e1e)' }}>
                Release by Dev Team
              </Text>
              <Flex gap="200">
                <Tag 
                  variant="secondary" 
                  scheme="positive"
                  style={{ 
                    boxShadow: '0 2px 4px rgba(0, 128, 0, 0.1)',
                    fontWeight: '500'
                  }}
                >
                  Live
                </Tag>
                <Tag 
                  variant="secondary"
                  style={{ 
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
                    fontWeight: '500'
                  }}
                >
                  Update
                </Tag>
                <Tag 
                  variant="secondary"
                  style={{ 
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
                    fontWeight: '500'
                  }}
                >
                  Release
                </Tag>
              </Flex>
            </Flex>
          </Flex>
          
          <ButtonGroup align="end" style={{ marginTop: '20px' }}>
            <Button 
              onPress={() => {}} 
              variant="primary"
              style={{
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25), 0 2px 4px rgba(59, 130, 246, 0.1)',
                borderRadius: 'var(--sds-size-radius-200, 8px)'
              }}
            >
              Open Details
            </Button>
          </ButtonGroup>
        </Card>
    </div>
  );
}

export default FigmaMCP;