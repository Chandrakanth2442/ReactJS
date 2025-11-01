import { useState } from "react";
import CoreConcepts from "./CoreConcepts/CoreConcepts.jsx";
import TabButton from "./TabButton.jsx";
import { EXAMPLES } from "../data.js";
import Section from "./Section.jsx";
import Tabs from "./Tabs.jsx";

export default function Examples() {
  const [selectedTopic, setSelectedTopic] = useState();

  function onSelect(topic) {
    setSelectedTopic(topic);
  }

  let tabContent = !selectedTopic ? (
    <p>Please select a topic</p>
  ) : (
    <div id="tab-content">
      <h3>{EXAMPLES[selectedTopic].title}</h3>
      <p>{EXAMPLES[selectedTopic].description}</p>
      <pre>{EXAMPLES[selectedTopic].code}</pre>
    </div>
  );

  return (
    <Section title="Examples" id="examples">
      <Tabs
        button={
          <div>
            <TabButton
              isSelected={selectedTopic === "components" ? "active" : undefined}
              onSelect={() => onSelect("components")}
            >
              Components
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "state" ? "active" : undefined}
              onSelect={() => onSelect("state")}
            >
              States
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "jsx" ? "active" : undefined}
              onSelect={() => onSelect("jsx")}
            >
              JSX
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "props" ? "active" : undefined}
              onSelect={() => onSelect("props")}
            >
              Props
            </TabButton>
          </div>
        }
      >
        {tabContent}
      </Tabs>
    </Section>
  );
}
