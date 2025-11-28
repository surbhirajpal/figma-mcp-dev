import { Card } from 'compositions';
import { Button, ButtonGroup, TextHeading, Text, TextSmall, Tag } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const FigmaMCP = () => {
  return (
    <div>  

        {/* Card with Heading and Button */}
        <Card direction="horizontal" variant="stroke" padding="600" asset={<IconEdit size="24" />}>
          <TextHeading>New Feature Deployed</TextHeading>
         <div className="card-body">
            {/* Section 1: Description */}
            <section className="card-section section1">
              <Text>
                The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
              </Text>
            </section>

            {/* Section 2: Release Info and Tags */}
            <section className="card-section section2">
              <TextSmall>
                Release by Dev Team
              </TextSmall>
              <div className="tags-container">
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
            </section>
          </div>
          <ButtonGroup align="end">
            <Button variant="primary" onPress={() => {}}>
              Open Details
            </Button>
          </ButtonGroup>
        </Card>
    </div>
  );
}

export default FigmaMCP;