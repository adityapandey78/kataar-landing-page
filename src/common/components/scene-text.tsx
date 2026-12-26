import type { SceneTextProps } from '@/common/types/components';

export const SceneText = ({ titleId, topic, title, text, children }: SceneTextProps) => (
  <div className="scene-text">
    {topic && <p className="scene-topic">{topic}</p>}
    <h2 id={titleId} className="headline">
      {title}
    </h2>
    <p className="lead">{text}</p>
    {children}
  </div>
);
