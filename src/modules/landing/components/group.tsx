import type { ReactNode } from 'react';
import { Crowd } from '@/modules/landing/components/crowd';

type CrowdProps = Parameters<typeof Crowd>[0];

interface GroupProps extends CrowdProps {
  id?: string;
  /** The scene over the people. */
  children: ReactNode;
}

/** One colour of the page: a scene, and under it people who hold up what else there is. The rope folds through it, from one edge to the other. */
export const Group = ({ id, children, ...crowd }: GroupProps) => (
  <div id={id} data-fold={crowd.way} className={`${crowd.ground} group`}>
    {children}
    <Crowd {...crowd} />
  </div>
);

/** The same without a scene. */
export const Lines = ({ title, ...crowd }: CrowdProps & { title: string }) => {
  const id = `lines-${crowd.from}`;
  return (
    <section aria-labelledby={id} data-fold={crowd.way} className={`${crowd.ground} group`}>
      <h2 id={id} className="wide headline lines-title">
        {title}
      </h2>
      <Crowd {...crowd} />
    </section>
  );
};

interface WordsProps {
  id: string;
  /** What the group is about, in the words somebody would look for. */
  name?: string;
  title: string;
  says: string;
  children?: ReactNode;
}

export const Words = ({ id, name, title, says, children }: WordsProps) => (
  <div className="scene-words">
    {name && <p className="scene-name">{name}</p>}
    <h2 id={id} className="headline">
      {title}
    </h2>
    <p className="say">{says}</p>
    {children}
  </div>
);
