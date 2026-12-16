import type { ComponentType } from "react";
import { GeneratorsFigure } from "./conditions/LowBackPain";
import { PathFigure } from "./conditions/Sciatica";
import { WiringFigure } from "./conditions/NeuropathicPain";
import { EngineFigure } from "./conditions/Migraine";
import { JointsFigure } from "./conditions/ArthritisPain";
import { WidespreadFigure } from "./conditions/Fibromyalgia";
import { SourcesFigure } from "./conditions/CancerPain";
import { TransitionFigure } from "./conditions/PersistentPostsurgicalPain";
import { PainLayersFigure } from "./conditions/Endometriosis";
import { LengthFigure } from "./conditions/DiabeticNeuropathy";
import { PostureFigure } from "./conditions/SpinalStenosis";
import { PatternFigure } from "./conditions/NeckPain";
import { SignsFigure } from "./conditions/Crps";
import { JawMapFigure } from "./conditions/TmjDisorders";
import { NeighborhoodFigure } from "./conditions/ChronicPelvicPain";
import { PathwayLesionFigure } from "./conditions/CentralPostStrokePain";
import { ShoulderFigure } from "./conditions/ShoulderPain";
import { TimelineFigure } from "./conditions/ShinglesPain";
import { BranchesFigure } from "./conditions/TrigeminalNeuralgia";
import { TwoHeadachesFigure } from "./conditions/TensionAndClusterHeadache";
import { LadderFigure } from "./conditions/KneeAndHipOsteoarthritis";

// Render the original guide figures on the server. Switching guides needs no requests.
export const atlasFigures: Record<string, ComponentType> = {
  "low-back-pain": GeneratorsFigure,
  "sciatica": PathFigure,
  "neuropathic-pain": WiringFigure,
  "migraine": () => <EngineFigure sourceHref="/conditions/migraine#refs-heading" />,
  "arthritis-pain": JointsFigure,
  "fibromyalgia": WidespreadFigure,
  "cancer-pain": SourcesFigure,
  "persistent-postsurgical-pain": TransitionFigure,
  "endometriosis": PainLayersFigure,
  "diabetic-neuropathy": LengthFigure,
  "spinal-stenosis": PostureFigure,
  "neck-pain": PatternFigure,
  "crps": SignsFigure,
  "tmj-disorders": JawMapFigure,
  "chronic-pelvic-pain": NeighborhoodFigure,
  "central-post-stroke-pain": PathwayLesionFigure,
  "shoulder-pain": ShoulderFigure,
  "shingles-pain": TimelineFigure,
  "trigeminal-neuralgia": BranchesFigure,
  "tension-and-cluster-headache": TwoHeadachesFigure,
  "knee-and-hip-osteoarthritis": LadderFigure,
};
