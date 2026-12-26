export interface SceneScreen {
  isWide: boolean;
  /** Seconds a scene takes to catch up with the scroll. */
  scrub: number | true;
}

export type StopScene = () => void;
export type PlayScene<Scene> = (scene: Scene, screen: SceneScreen) => StopScene | void;
export type ShowSceneAtRest<Scene> = (scene: Scene) => StopScene | void;
