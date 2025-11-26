import {} from "react-aria-components";

import { Card } from "compositions";
import { ButtonGroup, Button, Text, TextHeading, Tag } from "primitives";
import { IconEdit } from "icons";

import "./FigmaMCP.css";

const FigmaMCP = () => {
  return (
    <div>
      <Card asset={<IconEdit size="24" />} direction="horizontal">
        <div className="figma-card-body">
          <div className="figma-card-section1">
            <Text color="#757575">
              The latest feature rollout has been successfully deployed to all
              environments. Users can now explore the new functionality without
              data loss.
            </Text>
          </div>
          <div className="figma-card-section2">
            <Text>Release by Dev Team</Text>
            <div className="figma-card-tags">
              <Tag variant="secondary" scheme="positive">
                Live
              </Tag>
              <Tag variant="secondary">Update</Tag>
              <Tag variant="secondary">Release</Tag>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default FigmaMCP;
