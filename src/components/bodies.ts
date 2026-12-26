import type { ComponentType } from "react";
import type { Article } from "@/lib/understanding";
import HowPainWorks from "./science/HowPainWorks";
import BodyAches from "./science/BodyAches";
import Tingling from "./science/Tingling";
import PainComparison from "./science/PainComparison";
import ThreeTypesOfPain from "./science/ThreeTypesOfPain";
import IntermittentPain from "./science/IntermittentPain";
import NormalTests from "./science/NormalTests";
import AcuteVsChronic from "./science/AcuteVsChronic";
import MigratoryPain from "./science/MigratoryPain";
import MeasuringPain from "./science/MeasuringPain";
import SkinTouch from "./science/SkinTouch";
import OneSidedPain from "./science/OneSidedPain";
import PainAndSleep from "./science/PainAndSleep";
import MorningPain from "./science/MorningPain";
import PainAndEmotion from "./science/PainAndEmotion";
import ThePlaceboEffect from "./science/ThePlaceboEffect";
import TheNoceboEffect from "./science/TheNoceboEffect";
import RegenerativeMedicine from "./future/RegenerativeMedicine";
import Psychedelics from "./future/Psychedelics";
import Longevity from "./future/Longevity";
import Glp1 from "./future/Glp1";
import Microbiome from "./future/Microbiome";
import Neuroinflammation from "./future/Neuroinflammation";
import Mitochondria from "./future/Mitochondria";
import Epigenetics from "./future/Epigenetics";
import Peptides from "./future/Peptides";
import GrowthHormone from "./future/GrowthHormone";
import ReadingClinicalTrials from "./future/ReadingClinicalTrials";
import Vx993 from "./future/Vx993";
import Cebranopadol from "./future/Cebranopadol";
import PipelineTracker from "./future/PipelineTracker";
import Neuromodulation from "./future/Neuromodulation";
import BiologicsGeneTherapy from "./future/BiologicsGeneTherapy";
import PrecisionPainMedicine from "./future/PrecisionPainMedicine";
import MindAndBrain from "./future/MindAndBrain";
import ThePainTeam from "./specialty/ThePainTeam";
import YourFirstVisit from "./specialty/YourFirstVisit";
import ReferralTiming from "./specialty/ReferralTiming";
import ChoosingDoctor from "./specialty/ChoosingDoctor";
import PainDoctor from "./specialty/PainDoctor";
import HowPainPhysiciansTrain from "./specialty/HowPainPhysiciansTrain";
import PainClinicsVsPainMedicine from "./specialty/PainClinicsVsPainMedicine";
import Kratom from "./treatments/Kratom";
import TaperingOpioids from "./treatments/TaperingOpioids";
import CannabisAndCannabinoids from "./treatments/CannabisAndCannabinoids";
import PainManagementWithoutOpioids from "./treatments/PainManagementWithoutOpioids";
import MedicationsForPain from "./treatments/MedicationsForPain";
import InterventionalProcedures from "./treatments/InterventionalProcedures";
import PhysicalBehavioralTherapies from "./treatments/PhysicalBehavioralTherapies";
import ComparingYourOptions from "./treatments/ComparingYourOptions";
import PainMedicinesAndKidneyDisease from "./treatments/PainMedicinesAndKidneyDisease";
import PainMedicinesAndLiverDisease from "./treatments/PainMedicinesAndLiverDisease";
import MedicationOrganSafety from "./treatments/MedicationOrganSafety";
import OpioidStewardship from "./treatments/OpioidStewardship";
import PiriformisSyndrome from "./treatments/PiriformisSyndrome";
import LowBackPain from "./conditions/LowBackPain";
import Sciatica from "./conditions/Sciatica";
import NeuropathicPain from "./conditions/NeuropathicPain";
import Migraine from "./conditions/Migraine";
import ArthritisPain from "./conditions/ArthritisPain";
import Fibromyalgia from "./conditions/Fibromyalgia";
import CancerPain from "./conditions/CancerPain";
import Crps from "./conditions/Crps";
import NeckPain from "./conditions/NeckPain";
import SpinalStenosis from "./conditions/SpinalStenosis";
import DiabeticNeuropathy from "./conditions/DiabeticNeuropathy";
import Endometriosis from "./conditions/Endometriosis";
import PersistentPostsurgicalPain from "./conditions/PersistentPostsurgicalPain";
import TmjDisorders from "./conditions/TmjDisorders";
import ChronicPelvicPain from "./conditions/ChronicPelvicPain";
import CentralPostStrokePain from "./conditions/CentralPostStrokePain";
import OpioidsForAcutePain from "./treatments/OpioidsForAcutePain";
import AttentionAndDistraction from "./science/AttentionAndDistraction";
import CentralSensitization from "./science/CentralSensitization";
import ShoulderPain from "./conditions/ShoulderPain";
import ShinglesPain from "./conditions/ShinglesPain";
import KneeAndHipOsteoarthritis from "./conditions/KneeAndHipOsteoarthritis";
import TensionAndClusterHeadache from "./conditions/TensionAndClusterHeadache";
import TrigeminalNeuralgia from "./conditions/TrigeminalNeuralgia";
import Ketamine from "./treatments/Ketamine";
import BuprenorphineForPain from "./treatments/BuprenorphineForPain";
import SpinalCordStimulation from "./treatments/SpinalCordStimulation";
import CgrpAndHeadacheTreatments from "./treatments/CgrpAndHeadacheTreatments";
import AntidepressantsAndAnticonvulsants from "./treatments/AntidepressantsAndAnticonvulsants";
import TopicalsForPain from "./treatments/TopicalsForPain";
import NerveBlocksAndRfa from "./treatments/NerveBlocksAndRfa";
import EpiduralSteroidInjections from "./treatments/EpiduralSteroidInjections";
import MuscleRelaxantsForPain from "./treatments/MuscleRelaxantsForPain";
import JointSteroidInjections from "./treatments/JointSteroidInjections";
import Suzetrigine from "./treatments/Suzetrigine";
import VertebroplastyAndKyphoplasty from "./treatments/VertebroplastyAndKyphoplasty";
import IntrathecalPumps from "./treatments/IntrathecalPumps";
import AcetaminophenAndNsaids from "./treatments/AcetaminophenAndNsaids";
import MovementAsMedicine from "./treatments/MovementAsMedicine";
import PacingForPain from "./treatments/PacingForPain";
import CbtAndMindfulnessForPain from "./treatments/CbtAndMindfulnessForPain";
import ComplementaryPainTreatments from "./treatments/ComplementaryPainTreatments";

/**
 * Maps an article slug to the component that renders its illustrated body.
 * Keep the keys in sync with the slugs in the content modules
 * (src/lib/understanding.ts, src/lib/future.ts). Slugs are unique site-wide.
 */
export const ARTICLE_BODIES: Record<string, ComponentType<{ article: Article }>> = {
  "how-pain-works": HowPainWorks,
  "why-does-my-body-ache-all-over": BodyAches,
  "burning-tingling-pins-and-needles": Tingling,
  "nerve-pain-vs-muscle-pain-vs-joint-pain": PainComparison,
  "types-of-pain": ThreeTypesOfPain,
  "why-does-pain-come-and-go": IntermittentPain,
  "pain-despite-normal-tests": NormalTests,
  "acute-vs-chronic-pain": AcuteVsChronic,
  "why-does-pain-move-around-my-body": MigratoryPain,
  "measuring-pain": MeasuringPain,
  "why-does-my-skin-hurt-to-touch": SkinTouch,
  "pain-on-one-side-of-the-body": OneSidedPain,
  "pain-and-sleep": PainAndSleep,
  "why-do-i-wake-up-in-pain": MorningPain,
  "pain-and-emotion": PainAndEmotion,
  "the-placebo-effect": ThePlaceboEffect,
  "the-nocebo-effect": TheNoceboEffect,
  pipeline: PipelineTracker,
  "regenerative-medicine": RegenerativeMedicine,
  psychedelics: Psychedelics,
  longevity: Longevity,
  "glp-1": Glp1,
  microbiome: Microbiome,
  neuroinflammation: Neuroinflammation,
  mitochondria: Mitochondria,
  epigenetics: Epigenetics,
  "peptides": Peptides,
  "growth-hormone": GrowthHormone,
  "reading-clinical-trials": ReadingClinicalTrials,
  "vx-993": Vx993,
  cebranopadol: Cebranopadol,
  neuromodulation: Neuromodulation,
  "biologics-and-gene-therapy": BiologicsGeneTherapy,
  "precision-pain-medicine": PrecisionPainMedicine,
  "mind-and-brain": MindAndBrain,
  "the-pain-team": ThePainTeam,
  "your-first-visit": YourFirstVisit,
  "when-to-see-a-pain-specialist": ReferralTiming,
  "what-kind-of-doctor-should-i-see-for-pain": ChoosingDoctor,
  "what-does-a-pain-management-doctor-do": PainDoctor,
  "how-pain-physicians-train": HowPainPhysiciansTrain,
  "pain-clinics-vs-pain-medicine": PainClinicsVsPainMedicine,
  kratom: Kratom,
  "tapering-opioids": TaperingOpioids,
  "cannabis-and-cannabinoids": CannabisAndCannabinoids,
  "pain-management-without-opioids": PainManagementWithoutOpioids,
  "medications-for-pain": MedicationsForPain,
  "interventional-procedures": InterventionalProcedures,
  "physical-and-behavioral-therapies": PhysicalBehavioralTherapies,
  "comparing-your-options": ComparingYourOptions,
  "pain-medicines-and-kidney-disease": PainMedicinesAndKidneyDisease,
  "pain-medicines-and-liver-disease": PainMedicinesAndLiverDisease,
  "medication-organ-safety": MedicationOrganSafety,
  "opioid-stewardship": OpioidStewardship,
  "piriformis-syndrome": PiriformisSyndrome,
  "low-back-pain": LowBackPain,
  sciatica: Sciatica,
  "neuropathic-pain": NeuropathicPain,
  migraine: Migraine,
  "arthritis-pain": ArthritisPain,
  fibromyalgia: Fibromyalgia,
  "cancer-pain": CancerPain,
  crps: Crps,
  "neck-pain": NeckPain,
  "spinal-stenosis": SpinalStenosis,
  "diabetic-neuropathy": DiabeticNeuropathy,
  endometriosis: Endometriosis,
  "persistent-postsurgical-pain": PersistentPostsurgicalPain,
  "tmj-disorders": TmjDisorders,
  "chronic-pelvic-pain": ChronicPelvicPain,
  "central-post-stroke-pain": CentralPostStrokePain,
  "opioids-for-acute-pain": OpioidsForAcutePain,
  "attention-and-distraction": AttentionAndDistraction,
  "central-sensitization": CentralSensitization,
  "shoulder-pain": ShoulderPain,
  "shingles-pain": ShinglesPain,
  "knee-and-hip-osteoarthritis": KneeAndHipOsteoarthritis,
  "tension-and-cluster-headache": TensionAndClusterHeadache,
  "trigeminal-neuralgia": TrigeminalNeuralgia,
  "ketamine": Ketamine,
  "buprenorphine-for-pain": BuprenorphineForPain,
  "spinal-cord-stimulation": SpinalCordStimulation,
  "cgrp-and-headache-treatments": CgrpAndHeadacheTreatments,
  "antidepressants-and-anticonvulsants": AntidepressantsAndAnticonvulsants,
  "topicals-for-pain": TopicalsForPain,
  "nerve-blocks-and-rfa": NerveBlocksAndRfa,
  "epidural-steroid-injections": EpiduralSteroidInjections,
  "muscle-relaxants-for-pain": MuscleRelaxantsForPain,
  "joint-steroid-injections": JointSteroidInjections,
  suzetrigine: Suzetrigine,
  "vertebroplasty-and-kyphoplasty": VertebroplastyAndKyphoplasty,
  "intrathecal-pumps": IntrathecalPumps,
  "acetaminophen-and-nsaids": AcetaminophenAndNsaids,
  "movement-as-medicine": MovementAsMedicine,
  "pacing-for-pain": PacingForPain,
  "cbt-and-mindfulness-for-pain": CbtAndMindfulnessForPain,
  "complementary-pain-treatments": ComplementaryPainTreatments,
};
